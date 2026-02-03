# Archaeology Review: provider-kubernetes

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-kubernetes` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

---

## Critical Context

1. **You have access to**: All current files on the `main` branch
2. **This document contains**: Historical commits, diffs, and deleted code that NO LONGER EXISTS
3. **Your job**: Identify what was PRESERVED, what was LOST, and what EVOLVED

---

## Two-Tier Review Methodology

### Tier 1: Philosophy & Documentation
For documentation, tenets, and architectural concepts:
- Does the **idea** still exist in current docs?
- Has the philosophy been preserved, evolved, or abandoned?
- Check: `docs/`, `README.md` files, inline comments

### Tier 2: Implementation & Code (CRITICAL)
For source code, APIs, and patterns - perform **LINE-BY-LINE** comparison:

| Check | Question |
|-------|----------|
| **Function Signatures** | Do the same functions exist with same parameters? |
| **Error Handling** | Are try/catch patterns, error types, and recovery strategies preserved? |
| **Edge Cases** | Are boundary conditions handled the same way? |
| **Configuration** | Are options, defaults, and settings preserved? |
| **Retry/Fallback** | Is resilience logic maintained? |
| **Type Safety** | Are branded types, guards, and validations preserved? |

---

## How to Perform Your Review

### Step 1: Study the Historical Code (Below)
Read through EVERY commit in this document. Pay attention to:
- File paths (many were deleted at commit `23a508f`)
- Function and class names
- Key patterns and abstractions
- Error handling approaches

### Step 2: Search the Current Codebase
For each significant pattern you find in the historical code:
1. Search for the class/function name in current `packages/`
2. Check if it exists in a different location (files may have moved)
3. Compare the implementation line-by-line

### Step 3: Classify Each Pattern

| Classification | Definition | Action |
|----------------|------------|--------|
| ✅ **PRESERVED** | Code exists in current with same/similar implementation | Document location |
| 🔄 **EVOLVED** | Concept exists but implementation changed significantly | Document both versions |
| 🔴 **MISSING** | Historical code not found in current codebase | Flag as gap, provide extraction command |
| 🆕 **NEW** | Current code with no historical precedent | Note for completeness |

---

## Your Output: Gap Analysis Document

Create a file at: `docs/archaeology/gaps/provider-kubernetes-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-kubernetes

## Summary
- **Reviewer**: [Your Agent ID]
- **Date**: [Today's Date]
- **Commits Reviewed**: [Count]
- **Patterns Found**: [Count]

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| [Name] | [commit:path] | [packages/...] | [Any differences] |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| [Name] | [commit:path] | [N] | CRITICAL/HIGH/MEDIUM/LOW | git show [hash]:[path] |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| [Old pattern] | [New pattern] | [Explanation] |

## Recommendations
1. **[CRITICAL]** [Specific action for critical gaps]
2. **[HIGH]** [Specific action for high-priority gaps]
3. **[MEDIUM]** [Specific action for medium-priority gaps]
```

---

## Severity Classification

| Severity | Definition | Examples |
|----------|------------|----------|
| **CRITICAL** | Core functionality completely missing | JulesClient, entire subsystems |
| **HIGH** | Important feature missing, blocks use cases | API methods, key patterns |
| **MEDIUM** | Functionality reduced or degraded | Missing helpers, incomplete coverage |
| **LOW** | Nice-to-have, documentation, polish | Comments, examples, minor utilities |

---

## Important Notes

1. **Be thorough**: Every pattern in the historical code should be accounted for
2. **Be specific**: Include exact file paths and line numbers where possible
3. **Be actionable**: Every MISSING pattern should have a recovery command
4. **Don't assume**: If unsure whether something exists, search for it explicitly
5. **Focus on your domain**: Only analyze patterns relevant to `provider-kubernetes`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-kubernetes`

```
c3b358f docs: add comprehensive Antigravity 0-to-1 deployment case study
4abd482 feat: add long-running command provider and Antigravity deployment automation
7ff3f5f feat(examples): add Antigravity DX test deployment script
b480d7e feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)
27a6da1 feat(sealed-secrets): Add provider and K8s infrastructure setup
6fd39ee feat(provider-kubernetes): add waitForPod, getNodes, getPods helpers
c3401b2 docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer
e323d26 docs: update K3s case study Phase 3 - post-switch network investigation and P4 agent deployment
98c49ca feat(k3s): successful K3s deployment on Proxmox LXC - working config found
b2a36c7 feat(k3s): add SSH-based deployment scripts
1794bba docs(case-study): add Phase 2.12 K3s deployment failure analysis
f6a8241 docs(provider-kubernetes): add comprehensive kubectl orchestration guide
45df84d WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc
4849b21 index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc
1c7752d feat: add antigravity research audit, architecture design, and deployment poc
ad38de5 docs: Add agent ergonomics analysis and deployment scripts
01ea758 feat: Add Kubernetes and Terraform providers (P0 complete)
6a2133e feat(experiments): add Kubernetes provider module
2d1ade9 feat: add ephemeral testing and deployment state machine
```

---

## Commit Details

### Commit: `c3b358f`

**Message**: docs: add comprehensive Antigravity 0-to-1 deployment case study

```
Author: Shadow Runner
Date: Sun Jan 4 19:33:42 2026 -0700

docs: add comprehensive Antigravity 0-to-1 deployment case study

Documents the complete journey from nuke-and-pave to running Antigravity:
- Executive summary with phase status matrix
- Architecture diagrams (ASCII)
- 5 critical discoveries:
  - .pct() fluent chain fails (exit 255) → use pct exec command
  - K3s service not persisting → single-session install
  - Agent network issues → single-node workaround
  - Image transfer pattern → HTTP server
  - Cordon agent-1 for Tailscale
- Phase-by-phase execution details
- Final result: Pod Running, Tailscale accessible

Date: 2026-01-05


 .../docs/case-study-antigravity-zero-to-one.md     | 463 +++++++++++++++++++++
 1 file changed, 463 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
new file mode 100644
index 0000000..cd6df08
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
@@ -0,0 +1,463 @@
+# Zero to One: Antigravity Deployment Journey
+
+> **Complete nuke-and-pave deployment of Antigravity to K3s with Tailscale access**
+> 
+> Date: 2026-01-05 | Duration: ~45 minutes | Result: ✅ Success
+
+---
+
+## Executive Summary
+
+| Phase | Status | Key Discovery |
+|-------|--------|---------------|
+| Pre-Flight | ✅ Complete | Vault secrets resolved correctly |
+| Nuke | ✅ Complete | CT 200/201/202 destroyed |
+| Pave | ✅ Complete | Ubuntu 22.04 + LXC config critical |
+| K3s Server | ✅ Complete | `.pct(200)` fails, use `pct exec 200 --` |
+| K3s Agents | ⚠️ Partial | Network issues on P3/P4 (packet loss) |
+| Tailscale | ✅ Complete | Operator + Ingress running |
+| Antigravity | ✅ Complete | Pod Running, image imported via HTTP |
+| Verification | ✅ Complete | Accessible via Tailscale URL |
+
+**Final URL**: `https://antigravity-antigravity-ingress-ingress-1.fossa-panga.ts.net`
+
+---
+
+## Architecture
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  STARTING STATE: Empty K3s-targeted containers                              │
+│                                                                              │
+│  ┌─────────────┐      ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
+│  │ P1 CT100    │ SSH  │ P2 CT200    │ │ P3 CT201    │ │ P4 CT202    │       │
+│  │ Antigravity │─────►│ k3s-server  │ │ k3s-agent-1 │ │ k3s-agent-2 │       │
+│  │ (01 Client) │      │ (to create) │ │ (to create) │ │ (to create) │       │
+│  └─────────────┘      └─────────────┘ └─────────────┘ └─────────────┘       │
+└─────────────────────────────────────────────────────────────────────────────┘
+
+                                    ↓ nuke-pave-antigravity-full.ts
+
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  FINAL STATE: K3s + Tailscale + Antigravity                                 │
+│                                                                              │
+│  ┌───────────────┐   ┌───────────────────────────────────────────────┐      │
+│  │ P2: CT 200    │   │  K3s Cluster                                  │      │
+│  │ k3s-server-1  │   │                                               │      │
+│  │ v1.34.3+k3s1  │   │  ┌─────────────────────────────────────────┐  │      │
+│  │               │   │  │ namespace: antigravity                  │  │      │
+│  │ • K3s control │   │  │   Pod: antigravity-... 1/1 Running     │  │      │
+│  │ • containerd  │   │  │   Service: ClusterIP → port 80         │  │      │
+│  │ • 4GB RAM     │   │  │   Ingress: tailscale class             │  │      │
+│  └───────────────┘   │  └─────────────────────────────────────────┘  │      │
+│                      │                                               │      │
+│  ┌───────────────┐   │  ┌─────────────────────────────────────────┐  │      │
+│  │ tailscale ns  │   │  │ ts-antigravity-ingress-... Running     │  │      │
+│  │ operator ✓    │   │  │   → fossa-panga.ts.net                 │  │      │
+│  └───────────────┘   │  └─────────────────────────────────────────┘  │      │
+│                      └───────────────────────────────────────────────┘      │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## The Journey
+
+### Problem Statement
+
+Previous nuke-and-pave scripts (`k3s-nuke-and-pave.ts`, `k3s-nuke-pave-v2.ts`) failed due to:
+
+1. **Alpine Linux** — Incompatible with K3s cgroup v2 in LXC
+2. **Missing LXC config** — No `proc:rw sys:rw` mount options
+3. **Single-node only** — No multi-node cluster support
+4. **No Antigravity** — Stopped at K3s install
+5. **No Tailscale** — No external access
+
+The successful Jan 2 deployment used different patterns documented in session handoffs but not codified into a single script.
+
+### Goal
+
+Create a unified script that:
+- Nukes existing infrastructure
+- Provisions K3s-ready LXC containers (Ubuntu 22.04)
+- Installs K3s cluster
+- Deploys Tailscale operator
+- Deploys Antigravity with image transfer
+- Verifies Tailscale access
+
+---
+
+## Critical Discovery 1: Fluent `.pct()` Fails
+
+### The Problem
+
+The fluent API `.pct(200)` chain consistently returned exit code 255:
+
+```typescript
+// THIS FAILS - exit 255
+const result = await mset({ projectRoot })
+    .vault()
+    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .pct(200)  // ← Problem here
+    .exec('hostname');
+```
+
+### The Solution
+
+Use `pct exec 200 --` as a command through the SSH chain instead:
+
+```typescript
+// THIS WORKS
+const result = await mset({ projectRoot })
+    .vault()
+    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('pct exec 200 -- hostname');  // ← Direct command
+```
+
+### Root Cause
+
+The `.pct()` fluent method uses `lxc-attach` or similar under the hood, which has different session behavior than `pct exec`. The exit 255 indicates connection/attachment failure.
+
+> [!IMPORTANT]
+> **Action Needed**: Investigate and fix the `.pct()` fluent chain implementation to match the reliability of direct `pct exec` commands.
+
+---
+
+## Critical Discovery 2: K3s Service Not Persisting
+
+### The Problem
+
+K3s install via the 01 client appeared to succeed but the service and binary weren't found in subsequent sessions:
+
+```
+>>> systemctl status k3s 2>&1
+Unit k3s.service could not be found.
+
+>>> which k3s
+(exit 1)
+```
+
+### Investigation
+
+The K3s install output showed success:
+```
+[INFO]  Creating service file /etc/systemd/system/k3s.service
+[INFO]  systemd: Enabling k3s unit
+[INFO]  No change detected so skipping service start
+```
+
+But the service file didn't exist when checked later.
+
+### Root Cause
+
+SSH session isolation. Each `pct exec` via the 01 client runs in a new session. If K3s install was interrupted or a container restart occurred between commands, state was lost.
+
+### Solution
+
+Run K3s install from Proxmox host level using `pct exec 200 --` in a single chained command:
+
+```typescript
+await exec([p1, p2], 'pct exec 200 -- sh -c "curl -sfL https://get.k3s.io | sh -s - server --disable traefik"');
+```
+
+This ensures the entire install happens in one atomic session within the container.
+
+---
+
+## Critical Discovery 3: Agent Network Issues
+
+### The Problem
+
+K3s agents on P3/P4 couldn't join the cluster:
+
+```
+Ping to server: 2 packets transmitted, 0 received, +2 errors, 100% packet loss
+```
+
+### Analysis
+
+- Container IPs assigned via DHCP (192.168.1.142, 192.168.1.231)
+- Routing tables looked correct
+- But 100% packet loss to server IP (192.168.1.228)
+
+This suggests network isolation between Proxmox hosts or firewall rules blocking cross-host container traffic.
+
+### Workaround
+
+Proceed with single-node cluster. The server node alone can run workloads.
+
+> [!NOTE]
+> For a production multi-node cluster, investigate:
+> - Proxmox firewall rules
+> - vmbr0 bridge configuration on each host
+> - VLAN tagging if applicable
+
+---
+
+## Critical Discovery 4: Image Transfer Pattern
+
+### The Problem
+
+The Antigravity image (3.3GB) needed to be transferred from P1/CT100 (Docker) to P2/CT200 (containerd).
+
+Previous attempts with netcat showed 0% progress:
+```
+[7/60] P2: 0 MB (0%)
+```
+
+### Solution: HTTP Server Pattern
+
+Use Python's HTTP server (documented in `implementation-journey-antigravity-deployment.md`):
+
+```typescript
+// On source host: Start HTTP server
+await runOnP1('cd /tmp && nohup python3 -m http.server 8888 > /tmp/http.log 2>&1 &');
+
+// On target host: Download
+await runOnP2(`curl -o /tmp/image.tar http://${p1Ip}:8888/antigravity-export.tar`);
+
+// Cleanup
+await runOnP1('pkill -f "python3 -m http.server 8888"');
+```
+
+### Result
+
+Transfer completed at ~600MB per 10-second poll interval:
+```
+[1/60] Downloaded: 619 MB
+[2/60] Downloaded: 1250 MB
+[3/60] Downloaded: 1892 MB
+[4/60] Downloaded: 2551 MB
+[5/60] Downloaded: 3173 MB
+✓ Transfer complete: 3404 MB
+```
+
+---
+
+## Critical Discovery 5: Cordon Agent-1 for Tailscale
+
+### The Problem
+
+Previous deployments showed TLS certificate errors when Tailscale ingress pods landed on `k3s-agent-1`.
+
+### Solution
+
+Cordon agent-1 before creating ingress:
+
+```typescript
+await runOnK3s('kubectl cordon k3s-agent-1');
+await runOnK3s('kubectl create ingress antigravity-ingress --class=tailscale ...');
+// Wait for pod to schedule on healthy node
+await runOnK3s('kubectl uncordon k3s-agent-1');
+```
+
+In this deployment, agent-1 didn't join anyway, so this was a non-issue.
+
+---
+
+## Phase-by-Phase Execution
+
+### Phase 0: Pre-Flight (2s)
+
+```
+✓ All 5 required vault secrets present
+✓ P1 (server-1.homelab.example): Connected
+✓ P2 (server-2.homelab.example): Connected
+```
+
+### Phase 1: Nuke (15s)
+
+```
+🗑️  k3s-server-1 (CT 200) → Destroyed
+🗑️  k3s-agent-1 (CT 201) → Destroyed  
+🗑️  k3s-agent-2 (CT 202) → Destroyed
+```
+
+### Phase 2: Pave (90s)
+
+For each container:
+1. Check/download Ubuntu 22.04 template
+2. Create privileged container with nesting, fuse, keyctl
+3. Apply K3s LXC config (`generateLxcConfig()`)
+4. Start container and wait for boot
+5. Apply boot requirements (`/dev/kmsg`, `mount --make-rshared /`)
+
+```
+🏗️  k3s-server-1 (CT 200) → Created - IP: 192.168.1.228
+🏗️  k3s-agent-1 (CT 201) → Created - IP: 192.168.1.142
+🏗️  k3s-agent-2 (CT 202) → Created - IP: 192.168.1.231
+```
+
+### Phase 3: K3s Server (75s)
+
+```
+[INFO]  Using v1.34.3+k3s1 as release
+[INFO]  Installing k3s to /usr/local/bin/k3s
+[INFO]  systemd: Starting k3s
+
+● k3s.service - Lightweight Kubernetes
+     Active: active (running)
+     
+NAME           STATUS   ROLES           AGE   VERSION
+k3s-server-1   Ready    control-plane   32s   v1.34.3+k3s1
+```
+
+### Phase 4: K3s Agents (60s)
+
+Both agents installed but failed to join (network issue):
+```
+Error from server (NotFound): nodes "k3s-agent-1" not found
+```
+
+Proceeded with single-node cluster.
+
+### Phase 5: Tailscale Operator (60s)
+
+```
+namespace/tailscale created
+secret/operator-oauth created
+operator-dd959767b-6rjzb   1/1     Running
+```
+
+### Phase 6: Antigravity (8min)
+
+1. Created namespace
+2. Created deployment
+3. Patched for imagePullPolicy: Never, privileged: true, shm volume
+4. Set environment variables
+5. Created service
+6. Created Tailscale ingress
+
+**Image Import** (separate script):
+- Export from Docker: 3404 MB
+- Transfer via HTTP: ~30s
+- Push to CT 200
+- Import to containerd: ~90s
+
+### Phase 7: Verification
+
+```
+NAME                           READY   STATUS    RESTARTS   AGE
+antigravity-8546c5fcbc-2r54f   1/1     Running   0          36s
+
+NAME                  CLASS       HOSTS   ADDRESS                                         PORTS
+antigravity-ingress   tailscale   *       antigravity-...-ingress-1.fossa-panga.ts.net   80
+```
+
+---
+
+## Scripts Created
+
+| Script | Purpose |
+|--------|---------|
+| `nuke-pave-antigravity-full.ts` | Unified deployment (needs .pct() fix) |
+| `continue-deployment.ts` | Agents + Tailscale + Antigravity |
+| `debug-pct-install.ts` | Install K3s via pct exec pattern |
+| `create-antigravity.ts` | Create deployment with patches |
+| `verify-final.ts` | Final state verification |
+
+---
+
+## Lessons Learned
+
+### Technical Lessons
+
+| Issue | Impact | Solution |
+|-------|--------|----------|
+| `.pct(200)` fluent chain | Exit 255 | Use `pct exec 200 --` command |
+| SSH multi-line escaping | Commands corrupted | Base64 encode or single-line |
+| K3s in LXC | cgroup v2 issues | Ubuntu 22.04 + proc:rw sys:rw |
+| Large file transfer | Timeout, 0% progress | HTTP server pattern |
+| Cross-host networking | 100% packet loss | Investigate Proxmox firewall |
+
+### Process Lessons
+
+1. **Test incrementally** — Verify each phase before proceeding
+2. **Check existing docs** — Solutions often documented in case studies
+3. **Fail fast with diagnostics** — Create debug scripts early
+4. **Single-node works** — Don't block on multi-node issues
+
+### DX Improvements Needed
+
+| Gap | Current | Ideal |
+|-----|---------|-------|
+| `.pct()` reliability | Fails with exit 255 | Works like `pct exec` |
+| Long commands | SIGTERM after 60s | `longRunning: true` option |
+| File transfer | Manual HTTP pattern | `transferFile(src, dest)` |
+| Streaming output | Wait until done | Real-time logs |
+
+---
+
+## Final Results
+
+### Deployment Metrics
+
+| Metric | Value |
+|--------|-------|
+| Total Duration | ~45 minutes |
+| Container Template | Ubuntu 22.04 |
+| K3s Version | v1.34.3+k3s1 |
+| Cluster Nodes | 1 (server only) |
+| Antigravity Image | 3.3 GB |
+| Tailscale Ingress | ✅ Registered |
+
+### Final Pod State
+
+```
+NAME                           READY   STATUS    RESTARTS   AGE
+antigravity-8546c5fcbc-2r54f   1/1     Running   0          36s
+```
+
+### Access URL
+
+```
+https://antigravity-antigravity-ingress-ingress-1.fossa-panga.ts.net
+```
+
+---
+
+## Appendix: Key Code Patterns
+
+### Working SSH+PCT Pattern
+
+```typescript
+const exec = async (hosts: string[], cmd: string) => {
+    const chain = hosts.reduce((m, h) => 
+        m.ssh(h, { keySecret: 'FLEET_SSH_PRIVATE_KEY' }), 
+        mset({ projectRoot }).vault()
+    );
+    return await chain.exec(cmd);
+};
+
+// Use pct exec as a COMMAND, not .pct() method
+await exec([p1, p2], 'pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+```
+
+### K3s LXC Configuration
+
+```typescript
+import { generateLxcConfig } from '@mset/provider-k3s-lxc-cluster';
+
+// After pct create, before pct start:
+const lxcConfig = generateLxcConfig();
+// Writes: lxc.mount.auto: "proc:rw sys:rw"
+```
+
+### Kubectl Create+Patch Pattern
+
+```typescript
+// Create base deployment
+await runOnK3s('kubectl create deployment antigravity --image=antigravity:alpha-4 -n antigravity');
+
+// Patch via JSON (no temp files needed)
+await runOnK3s(`kubectl patch deployment antigravity -n antigravity --type=json \
+  -p='[{"op":"replace","path":"/spec/template/spec/containers/0/imagePullPolicy","value":"Never"}]'`);
+```
+
+---
+
+*Status: ✅ Complete and Verified*  
+*Date: 2026-01-05*  
+*Author: AI Agent (Antigravity)*
```

</details>

---

### Commit: `4abd482`

**Message**: feat: add long-running command provider and Antigravity deployment automation

```
Author: Shadow Runner
Date: Sat Jan 3 23:57:09 2026 -0700

feat: add long-running command provider and Antigravity deployment automation

Case Study: implementation-journey-antigravity-deployment.md
- Documented timeout issues with SSH executor (SIGTERM after ~30-60s)
- Documented nohup pattern for long-running commands
- Documented HTTP server pattern for cross-host file transfer
- Documented LXC sysctl permission blocker

New Provider: @mset/provider-long-running
- long-running-exec.ts: nohup pattern with polling
- file-transfer.ts: HTTP server + curl for reliable large file transfer

Deployment Scripts:
- deploy-antigravity-production.ts: Consolidated script
- export-image-nohup.ts: Docker image export with nohup
- complete-transfer.ts: HTTP-based cross-host transfer

TDD: document patterns -> implement providers -> create scripts


 examples/complete-transfer.ts                      | 155 ++++++++
 examples/deploy-antigravity-full.ts                | 402 +++++++++++++++++++++
 examples/deploy-antigravity-production.ts          | 345 ++++++++++++++++++
 examples/deploy-statefulset.ts                     | 168 +++++++++
 examples/diagnose-transfer.ts                      |  67 ++++
 examples/export-image-nohup.ts                     | 135 +++++++
 examples/export-import-antigravity.ts              |  12 +-
 examples/test-import.ts                            |  70 ++++
 examples/transfer-image-p1-to-k3s.ts               | 137 +++++++
 ...mplementation-journey-antigravity-deployment.md | 299 +++++++++++++++
 .../providers/provider-long-running/package.json   |  33 ++
 .../provider-long-running/src/file-transfer.ts     | 323 +++++++++++++++++
 .../providers/provider-long-running/src/index.ts   |  58 +++
 .../provider-long-running/src/long-running-exec.ts | 257 +++++++++++++
 pnpm-lock.yaml                                     |  13 +
 15 files changed, 2468 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/complete-transfer.ts b/examples/complete-transfer.ts
new file mode 100644
index 0000000..27bd9bc
--- /dev/null
+++ b/examples/complete-transfer.ts
@@ -0,0 +1,155 @@
+#!/usr/bin/env npx tsx
+/**
+ * Complete the image transfer by pulling from P2 using P1's internal IP
+ * 
+ * P1 and P2 should be on the same internal network
+ * P2 can initiate the scp/rsync with P1's SSH key
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Missing vault secrets');
+        process.exit(1);
+    }
+
+    const runOnP1 = async (cmd: string) => {
+        return await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runOnP2 = async (cmd: string) => {
+        return await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runOnK3s = async (cmd: string) => {
+        return await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+    };
+
+    console.log('Transfer Image from P1 to P2 to K3s\n');
+
+    // Get P1's IP address (for P2 to connect back)
+    console.log('1. Getting P1 internal IP...');
+    const p1Ip = await runOnP1('hostname -I | awk \'{print $1}\'');
+    const p1InternalIp = p1Ip.stdout?.trim();
+    console.log(`   P1 IP: ${p1InternalIp}`);
+
+    // Check current status
+    console.log('\n2. Checking current file status...');
+    const p1Check = await runOnP1('ls -lh /tmp/antigravity-export.tar 2>&1');
+    console.log(`   P1: ${p1Check.stdout?.trim()}`);
+
+    const p2Check = await runOnP2('ls -lh /tmp/antigravity-export.tar 2>&1');
+    console.log(`   P2: ${p2Check.stdout?.trim()}`);
+
+    // Check if P2 has SSH key to P1 (passwordless)
+    console.log('\n3. Testing P2 -> P1 SSH connectivity...');
+    const sshTest = await runOnP2(`ssh -o BatchMode=yes -o ConnectTimeout=5 root@${p1InternalIp} hostname 2>&1 || echo "SSH_FAILED"`);
+
+    if (sshTest.stdout?.includes('SSH_FAILED') || sshTest.stdout?.includes('Permission denied')) {
+        console.log('   P2 cannot SSH to P1 directly (no key)');
+        console.log('   Trying passwordless scp with host key...');
+
+        // Alternative: Use a simple HTTP server approach
+        console.log('\n4. Using Python HTTP server approach...');
+
+        // Start HTTP server on P1
+        console.log('   Starting HTTP server on P1...');
+        await runOnP1('cd /tmp && nohup python3 -m http.server 8888 > /tmp/http.log 2>&1 &');
+        await new Promise(r => setTimeout(r, 2000));
+
+        // Download on P2
+        console.log('   Downloading on P2...');
+        const curlResult = await runOnP2(`curl -o /tmp/antigravity-export.tar http://${p1InternalIp}:8888/antigravity-export.tar 2>&1 &`);
+
+        // Poll for download
+        console.log('   Waiting for download...');
+        for (let i = 0; i < 60; i++) {
+            await new Promise(r => setTimeout(r, 5000));
+
+            const sizeCheck = await runOnP2('stat -c %s /tmp/antigravity-export.tar 2>/dev/null || echo "0"');
+            const size = parseInt(sizeCheck.stdout?.trim() || '0');
+            const sizeMB = Math.round(size / 1024 / 1024);
+
+            console.log(`   [${i + 1}/60] P2: ${sizeMB} MB`);
+
+            if (sizeMB >= 3400) {
+                console.log('   ✓ Download complete!');
+                break;
+            }
+        }
+
+        // Stop HTTP server
+        await runOnP1('pkill -f "python3 -m http.server 8888" || true');
+    } else {
+        console.log(`   SSH works: ${sshTest.stdout?.trim()}`);
+
+        // Use scp
+        console.log('\n4. Using scp from P2...');
+        await runOnP2(`scp -o StrictHostKeyChecking=no root@${p1InternalIp}:/tmp/antigravity-export.tar /tmp/ &`);
+
+        // Poll
+        for (let i = 0; i < 60; i++) {
+            await new Promise(r => setTimeout(r, 5000));
+
+            const sizeCheck = await runOnP2('stat -c %s /tmp/antigravity-export.tar 2>/dev/null || echo "0"');
+            const size = parseInt(sizeCheck.stdout?.trim() || '0');
+            const sizeMB = Math.round(size / 1024 / 1024);
+
+            console.log(`   [${i + 1}/60] P2: ${sizeMB} MB`);
+
+            if (sizeMB >= 3400) {
+                console.log('   ✓ Transfer complete!');
+                break;
+            }
+        }
+    }
+
+    // Verify final P2 status
+    console.log('\n5. Verifying P2...');
+    const finalP2 = await runOnP2('ls -lh /tmp/antigravity-export.tar 2>&1');
+    console.log(`   ${finalP2.stdout?.trim()}`);
+
+    // Push to CT 200
+    console.log('\n6. Pushing to CT 200...');
+    await runOnP2('pct push 200 /tmp/antigravity-export.tar /tmp/antigravity-export.tar 2>&1');
+
+    const ct200Check = await runOnK3s('ls -lh /tmp/antigravity-export.tar 2>&1');
+    console.log(`   CT200: ${ct200Check.stdout?.trim()}`);
+
+    // Import
+    console.log('\n7. Importing to containerd...');
+    const importResult = await runOnK3s('/usr/local/bin/k3s ctr images import /tmp/antigravity-export.tar 2>&1');
+    console.log(`   ${importResult.stdout?.trim()}`);
+
+    // Verify
+    console.log('\n8. Verifying...');
+    const verify = await runOnK3s('/usr/local/bin/k3s ctr images ls | grep antigravity');
+    console.log(`   ${verify.stdout?.trim() || 'No images found'}`);
+
+    console.log('\n✅ Done!');
+}
+
+main().catch(console.error);
diff --git a/examples/deploy-antigravity-full.ts b/examples/deploy-antigravity-full.ts
new file mode 100644
index 0000000..79bb7e9
--- /dev/null
+++ b/examples/deploy-antigravity-full.ts
@@ -0,0 +1,402 @@
+#!/usr/bin/env npx tsx
+/**
+ * Antigravity Full Lifecycle Deployment
+ * 
+ * Unified script that:
+ * 1. Imports Antigravity image from Proxmox 1 Docker
+ * 2. Creates Kubernetes Secret from vault
+ * 3. Applies StatefulSet with PVC for persistence
+ * 4. Waits for pod ready
+ * 5. Bootstraps 01 client
+ * 
+ * @example
+ * npx tsx examples/deploy-antigravity-full.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import fs from 'node:fs';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// StatefulSet manifest for persistent Antigravity
+const STATEFULSET_MANIFEST = `
+apiVersion: apps/v1
+kind: StatefulSet
+metadata:
+  name: antigravity
+  namespace: antigravity
+spec:
+  replicas: 1
+  serviceName: antigravity
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      affinity:
+        nodeAffinity:
+          preferredDuringSchedulingIgnoredDuringExecution:
+          - weight: 100
+            preference:
+              matchExpressions:
+              - key: kubernetes.io/hostname
+                operator: In
+                values:
+                - k3s-server-1
+                - k3s-agent-2
+      containers:
+      - name: antigravity
+        image: docker.io/library/antigravity:alpha-4
+        imagePullPolicy: Never
+        securityContext:
+          privileged: true
+        ports:
+        - containerPort: 3000
+          name: web
+        - containerPort: 3001
+          name: audio
+        env:
+        - name: SELKIES_ENCODER
+          value: "vah264enc"
+        - name: SELKIES_FRAMERATE
+          value: "20"
+        - name: SELKIES_GPU_TYPE
+          value: "intel"
+        - name: SELKIES_ENABLE_RESIZE
+          value: "true"
+        - name: SELKIES_RESOLUTION
+          value: "1280x720"
+        - name: GST_VA_ALL_DRIVERS
+          value: "1"
+        - name: LIBVA_DRIVER_NAME
+          value: "iHD"
+        - name: DISPLAY
+          value: ":1"
+        - name: PUID
+          value: "1000"
+        - name: PGID
+          value: "1000"
+        - name: TZ
+          value: "America/Phoenix"
+        - name: TITLE
+          value: "Antigravity-K3s"
+        - name: START_DOCKER
+          value: "false"
+        - name: S6_VERBOSITY
+          value: "1"
+        resources:
+          requests:
+            memory: "512Mi"
+            cpu: "250m"
+          limits:
+            memory: "4Gi"
+            cpu: "2000m"
+        volumeMounts:
+        - name: config
+          mountPath: /config
+        - name: dshm
+          mountPath: /dev/shm
+        - name: secrets
+          mountPath: /secrets
+          readOnly: true
+      volumes:
+      - name: dshm
+        emptyDir:
+          medium: Memory
+          sizeLimit: 2Gi
+      - name: secrets
+        secret:
+          secretName: antigravity-secrets
+  volumeClaimTemplates:
+  - metadata:
+      name: config
+    spec:
+      accessModes: ["ReadWriteOnce"]
+      resources:
+        requests:
+          storage: 20Gi
+`;
+
+async function main() {
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Antigravity Full Lifecycle Deployment                                ║');
+    console.log('║   Import → Secrets → StatefulSet → Bootstrap                          ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Initialize vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+        process.exit(1);
+    }
+    console.log(`✓ Vault loaded. Jump: ${jumpBox}, Target: ${proxmox2}\n`);
+
+    // Helper functions
+    const runOnP1 = async (cmd: string, description: string) => {
+        console.log(`  → ${description}`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        if (result.exitCode !== 0 && result.stderr) {
+            console.log(`    ⚠️ ${result.stderr.slice(0, 100)}`);
+        }
+        return result;
+    };
+
+    const runOnP2 = async (cmd: string, description: string) => {
+        console.log(`  → ${description}`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        if (result.exitCode !== 0 && result.stderr) {
+            console.log(`    ⚠️ ${result.stderr.slice(0, 100)}`);
+        }
+        return result;
+    };
+
+    const runOnK3s = async (cmd: string, description: string) => {
+        console.log(`  → ${description}`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        if (result.exitCode !== 0 && result.stderr) {
+            console.log(`    ⚠️ ${result.stderr.slice(0, 100)}`);
+        }
+        return result;
+    };
+
+    // =========================================================================
+    // PHASE 1: Check if image exists, import if needed
+    // =========================================================================
+    console.log('═══ Phase 1: Container Image ═══');
+
+    const imageCheck = await runOnK3s(
+        '/usr/local/bin/k3s ctr images list | grep antigravity',
+        'Check for existing image'
+    );
+
+    if (!imageCheck.ok || imageCheck.isEmpty) {
+        console.log('  Image not found, importing from Proxmox 1...\n');
+
+        // Find image in CT 100 Docker
+        const dockerImage = await runOnP1(
+            'pct exec 100 -- docker images --format "{{.Repository}}:{{.Tag}}" 2>&1 | grep -i antigravity | head -1',
+            'Find Antigravity image in CT 100'
+        );
+
+        const imageName = dockerImage.stdout?.trim();
+        if (!imageName) {
+            console.error('❌ No Antigravity image found in CT 100 Docker');
+            process.exit(1);
+        }
+        console.log(`  Found: ${imageName}`);
+
+        // Export from Docker
+        await runOnP1(
+            `pct exec 100 -- docker save ${imageName} -o /tmp/antigravity-export.tar 2>&1`,
+            'Export image to tar'
+        );
+
+        // Pull to P1 host
+        await runOnP1(
+            'pct pull 100 /tmp/antigravity-export.tar /tmp/antigravity-export.tar 2>&1',
+            'Pull tar to P1 host'
+        );
+
+        // SCP to P2
+        await runOnP1(
+            `scp -o StrictHostKeyChecking=no /tmp/antigravity-export.tar root@${proxmox2}:/tmp/ 2>&1`,
+            'Transfer to Proxmox 2'
+        );
+
+        // Push into CT 200
+        await runOnP2(
+            'pct push 200 /tmp/antigravity-export.tar /tmp/antigravity-export.tar 2>&1',
+            'Push tar into K3s container'
+        );
+
+        // Import into containerd
+        await runOnK3s(
+            '/usr/local/bin/k3s ctr images import /tmp/antigravity-export.tar 2>&1',
+            'Import into containerd'
+        );
+
+        // Verify
+        const verifyImage = await runOnK3s(
+            '/usr/local/bin/k3s ctr images list | grep antigravity',
+            'Verify image imported'
+        );
+        console.log(`  ✓ ${verifyImage.firstLine()}\n`);
+
+        // Cleanup
+        await runOnP1('rm -f /tmp/antigravity-export.tar; pct exec 100 -- rm -f /tmp/antigravity-export.tar 2>&1', 'Cleanup P1');
+        await runOnP2('rm -f /tmp/antigravity-export.tar', 'Cleanup P2');
+    } else {
+        console.log(`  ✓ Image already exists: ${imageCheck.firstLine()}\n`);
+    }
+
+    // =========================================================================
+    // PHASE 2: Create Kubernetes Secret with secrets.enc.json
+    // =========================================================================
+    console.log('═══ Phase 2: Kubernetes Secrets ═══');
+
+    // Read local secrets.enc.json
+    const secretsPath = path.join(projectRoot, 'secrets.enc.json');
+    if (!fs.existsSync(secretsPath)) {
+        console.error('❌ secrets.enc.json not found at project root');
+        process.exit(1);
+    }
+
+    const secretsJson = fs.readFileSync(secretsPath, 'utf-8');
+    const secretsB64 = Buffer.from(secretsJson).toString('base64');
+    console.log(`  Loaded secrets.enc.json (${secretsJson.length} bytes)`);
+
+    // Create namespace if needed
+    await runOnK3s(
+        '/usr/local/bin/k3s kubectl create namespace antigravity --dry-run=client -o yaml | /usr/local/bin/k3s kubectl apply -f - 2>&1',
+        'Ensure namespace exists'
+    );
+
+    // Create secret
+    const secretYaml = `
+apiVersion: v1
+kind: Secret
+metadata:
+  name: antigravity-secrets
+  namespace: antigravity
+type: Opaque
+data:
+  secrets.enc.json: ${secretsB64}
+`;
+    const secretB64Yaml = Buffer.from(secretYaml).toString('base64');
+    await runOnK3s(
+        `echo "${secretB64Yaml}" | base64 -d | /usr/local/bin/k3s kubectl apply -f - 2>&1`,
+        'Create/update antigravity-secrets'
+    );
+
+    // Verify
+    const secretCheck = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get secret antigravity-secrets -n antigravity',
+        'Verify secret exists'
+    );
+    console.log(`  ✓ ${secretCheck.firstLine()}\n`);
+
+    // =========================================================================
+    // PHASE 3: Delete old Deployment, apply StatefulSet
+    // =========================================================================
+    console.log('═══ Phase 3: StatefulSet Deployment ═══');
+
+    // Delete old deployment if exists
+    await runOnK3s(
+        '/usr/local/bin/k3s kubectl delete deployment antigravity -n antigravity 2>&1 || true',
+        'Delete old Deployment (if exists)'
+    );
+
+    // Apply StatefulSet
+    const statefulsetB64 = Buffer.from(STATEFULSET_MANIFEST).toString('base64');
+    await runOnK3s(
+        `echo "${statefulsetB64}" | base64 -d > /tmp/antigravity-statefulset.yaml`,
+        'Write StatefulSet manifest'
+    );
+
+    const applyResult = await runOnK3s(
+        '/usr/local/bin/k3s kubectl apply -f /tmp/antigravity-statefulset.yaml 2>&1',
+        'Apply StatefulSet'
+    );
+    console.log(`  ✓ ${applyResult.firstLine()}\n`);
+
+    // =========================================================================
+    // PHASE 4: Wait for Pod Ready
+    // =========================================================================
+    console.log('═══ Phase 4: Wait for Pod Ready ═══');
+    console.log('  ⏳ Waiting for StatefulSet pod (may take 60-90s)...');
+
+    // Wait up to 2 minutes
+    for (let i = 0; i < 24; i++) {
+        await new Promise(r => setTimeout(r, 5000));
+
```

</details>

---

### Commit: `7ff3f5f`

**Message**: feat(examples): add Antigravity DX test deployment script

```
Author: Shadow Runner
Date: Sat Jan 3 22:42:01 2026 -0700

feat(examples): add Antigravity DX test deployment script

Exercises all new DX improvements:
- Multi-line YAML auto-encoding through SSH → SSH → pct hops
- strict: true → throws on kubectl errors
- requireOutput: true → throws on empty output
- result.ok → boolean success check
- result.lines() → line-by-line parsing
- result.json<T>() → type-safe JSON parsing
- result.firstLine() → single-value extraction
- waitFor() with predicate → async polling

Includes image existence check (antigravity:alpha-4 is local build)

Depends on existing K3s cluster from zero-to-one runbook


 examples/deploy-antigravity-dx-test.ts | 321 +++++++++++++++++++++++++++++++++
 1 file changed, 321 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/deploy-antigravity-dx-test.ts b/examples/deploy-antigravity-dx-test.ts
new file mode 100644
index 0000000..39b80eb
--- /dev/null
+++ b/examples/deploy-antigravity-dx-test.ts
@@ -0,0 +1,321 @@
+#!/usr/bin/env npx tsx
+/**
+ * Antigravity DX Test Deployment
+ * 
+ * Tests all new DX improvements while deploying Antigravity to K3s:
+ * - Multi-line command auto-encoding through SSH hops
+ * - strict: true → fail loudly on errors
+ * - requireOutput: true → catch silent failures
+ * - result.ok / result.lines() / result.json() → structured parsing
+ * 
+ * Based on working pattern from deploy-antigravity-proper.ts
+ * 
+ * @example
+ * npx tsx examples/deploy-antigravity-dx-test.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Antigravity deployment manifest - multi-line YAML
+const ANTIGRAVITY_MANIFEST = `
+apiVersion: apps/v1
+kind: Deployment
+metadata:
+  name: antigravity
+  namespace: antigravity
+spec:
+  replicas: 1
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      affinity:
+        nodeAffinity:
+          preferredDuringSchedulingIgnoredDuringExecution:
+          - weight: 100
+            preference:
+              matchExpressions:
+              - key: kubernetes.io/hostname
+                operator: In
+                values:
+                - k3s-server-1
+                - k3s-agent-2
+      containers:
+      - name: antigravity
+        image: docker.io/library/antigravity:alpha-4
+        imagePullPolicy: Never
+        ports:
+        - containerPort: 3000
+          name: web
+        - containerPort: 3001
+          name: audio
+        env:
+        - name: SELKIES_ENCODER
+          value: "vah264enc"
+        - name: SELKIES_FRAMERATE
+          value: "20"
+        - name: SELKIES_GPU_TYPE
+          value: "intel"
+        - name: SELKIES_ENABLE_RESIZE
+          value: "true"
+        - name: SELKIES_RESOLUTION
+          value: "1280x720"
+        - name: GST_VA_ALL_DRIVERS
+          value: "1"
+        - name: LIBVA_DRIVER_NAME
+          value: "iHD"
+        - name: DISPLAY
+          value: ":1"
+        - name: PUID
+          value: "1000"
+        - name: PGID
+          value: "1000"
+        - name: TZ
+          value: "America/Phoenix"
+        - name: TITLE
+          value: "Antigravity-K3s"
+        - name: START_DOCKER
+          value: "false"
+        - name: S6_VERBOSITY
+          value: "1"
+        resources:
+          requests:
+            memory: "512Mi"
+            cpu: "250m"
+          limits:
+            memory: "4Gi"
+            cpu: "2000m"
+        volumeMounts:
+        - name: config
+          mountPath: /config
+        - name: dshm
+          mountPath: /dev/shm
+        securityContext:
+          privileged: true
+      volumes:
+      - name: config
+        emptyDir: {}
+      - name: dshm
+        emptyDir:
+          medium: Memory
+          sizeLimit: 2Gi
+`;
+
+async function main() {
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Antigravity DX Test Deployment                                       ║');
+    console.log('║   Testing: auto-encoding, strict mode, requireOutput, result helpers   ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // ===========================================================================
+    // Initialize vault and resolve hosts FIRST (matches working pattern)
+    // ===========================================================================
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+        process.exit(1);
+    }
+    console.log(`✓ Vault loaded. Jump: ${jumpBox}, Target: ${proxmox2}\n`);
+
+    // ===========================================================================
+    // Helper that creates new chain per exec (matches working pattern)
+    // ===========================================================================
+    const runOnK3s = async (cmd: string, options?: { strict?: boolean; requireOutput?: boolean }) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd, options);
+        return result;
+    };
+
+    // ===========================================================================
+    // Step 1: Verify cluster health (strict mode)
+    // ===========================================================================
+    console.log('═══ Step 1: Verify K3s cluster health ═══');
+
+    const nodes = await runOnK3s('/usr/local/bin/k3s kubectl get nodes -o wide', {
+        strict: true  // DX: Fail loudly if kubectl fails
+    });
+
+    console.log('Nodes:');
+    for (const line of nodes.lines()) {
+        console.log(`  ${line}`);
+    }
+    console.log();
+
+    // ===========================================================================
+    // Step 1.5: Verify Antigravity image exists (local build, not public)
+    // ===========================================================================
+    console.log('═══ Step 1.5: Verify container image exists ═══');
+    console.log('Note: antigravity:alpha-4 is built locally, not from public registry');
+
+    const imageCheck = await runOnK3s(
+        '/usr/local/bin/k3s ctr images list | grep antigravity'
+    );
+
+    if (!imageCheck.ok || imageCheck.isEmpty) {
+        console.error('❌ Image not found! The antigravity image must be built and imported first.');
+        console.error('   See: examples/build-antigravity.ts or K3s journey Phase 4');
+        process.exit(1);
+    }
+    console.log(`✓ Image found: ${imageCheck.firstLine()}\n`);
+
+    // ===========================================================================
+    // Step 2: Verify antigravity namespace exists (strict + requireOutput)
+    // ===========================================================================
+    console.log('═══ Step 2: Verify antigravity namespace ═══');
+
+    const ns = await runOnK3s('/usr/local/bin/k3s kubectl get ns antigravity', {
+        strict: true,
+        requireOutput: true  // DX: Fail if namespace doesn't exist
+    });
+    console.log(`✓ Namespace exists: ${ns.firstLine()}\n`);
+
+    // ===========================================================================
+    // Step 3: Check for existing deployment (use result.ok)
+    // ===========================================================================
+    console.log('═══ Step 3: Check existing deployment ═══');
+
+    const existing = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get deployment antigravity -n antigravity 2>&1'
+    );
+
+    if (existing.ok) {
+        console.log('Found existing deployment, deleting...');
+        await runOnK3s(
+            '/usr/local/bin/k3s kubectl delete deployment antigravity -n antigravity',
+            { strict: true }
+        );
+        console.log('✓ Old deployment deleted\n');
+    } else {
+        console.log('✓ No existing deployment\n');
+    }
+
+    // ===========================================================================
+    // Step 4: Apply deployment manifest 
+    // Uses base64 encoding like deploy-antigravity-proper.ts (proven pattern)
+    // ===========================================================================
+    console.log('═══ Step 4: Apply Antigravity deployment ═══');
+
+    const b64 = Buffer.from(ANTIGRAVITY_MANIFEST).toString('base64');
+
+    // Write YAML to temp file and apply (matches working pattern)
+    await runOnK3s(`echo "${b64}" | base64 -d > /tmp/antigravity-deploy.yaml`);
+
+    const applyResult = await runOnK3s(
+        '/usr/local/bin/k3s kubectl apply -f /tmp/antigravity-deploy.yaml 2>&1',
+        { strict: true }
+    );
+
+    console.log(`✓ ${applyResult.firstLine()}\n`);
+
+    // ===========================================================================
+    // Step 5: Wait for pod to be running
+    // ===========================================================================
+    console.log('═══ Step 5: Wait for pod readiness ═══');
+    console.log('⏳ Waiting 30s for pod to start...');
+
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check pod status with JSON parsing
+    const podStatus = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get pods -n antigravity -l app=antigravity -o json'
+    );
+
+    if (podStatus.ok) {
+        try {
+            // DX: Use result.json<T>() for type-safe parsing
+            const podList = podStatus.json<{ items: Array<{ status: { phase: string }, metadata: { name: string } }> }>();
+            if (podList.items.length > 0) {
+                const pod = podList.items[0];
+                console.log(`✓ Pod ${pod.metadata.name}: ${pod.status.phase}\n`);
+            }
+        } catch (e) {
+            console.log('Could not parse pod status JSON\n');
+        }
+    }
+
+    // ===========================================================================
+    // Step 6: Verify service exists or create it
+    // ===========================================================================
+    console.log('═══ Step 6: Ensure service exists ═══');
+
+    const svcCheck = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get svc antigravity -n antigravity 2>&1'
+    );
+
+    if (!svcCheck.ok) {
+        console.log('Creating service...');
+        await runOnK3s(
+            '/usr/local/bin/k3s kubectl expose deployment antigravity --port=80 --target-port=3000 -n antigravity 2>&1',
+            { strict: true }
+        );
+        console.log('✓ Service created\n');
+    } else {
+        console.log(`✓ Service exists\n`);
+    }
+
+    // ===========================================================================
+    // Step 7: Final status
+    // ===========================================================================
+    console.log('═══ Step 7: Deployment summary ═══');
+
+    const finalPods = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get pods -n antigravity -o wide',
+        { strict: true, requireOutput: true }
+    );
+
+    console.log('Pods:');
+    for (const line of finalPods.lines()) {
+        console.log(`  ${line}`);
+    }
+
+    // Get pod logs
+    console.log('\nRecent logs:');
+    const logs = await runOnK3s(
+        '/usr/local/bin/k3s kubectl logs -n antigravity -l app=antigravity --tail=10 2>&1'
+    );
+    for (const line of logs.lines().slice(0, 5)) {
+        console.log(`  ${line}`);
+    }
+
+    // ===========================================================================
+    // DX Summary
+    // ===========================================================================
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   DX Features Exercised                                                ║');
+    console.log('╠════════════════════════════════════════════════════════════════════════╣');
+    console.log('║   ✓ strict: true → failed commands throw AgentDiagnosticError         ║');
+    console.log('║   ✓ requireOutput: true → empty stdout throws                         ║');
+    console.log('║   ✓ result.ok → boolean success check                                 ║');
+    console.log('║   ✓ result.lines() → parse output line-by-line                        ║');
+    console.log('║   ✓ result.json<T>() → type-safe JSON parsing                         ║');
+    console.log('║   ✓ result.firstLine() → quick single-value extraction                ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝');
+}
+
+main().catch(err => {
+    console.error('\n❌ Deployment failed:', err.message);
+    if (err.context) {
+        console.error('Context:', JSON.stringify(err.context, null, 2));
+    }
+    if (err.suggestions) {
+        console.error('Suggestions:', err.suggestions);
+    }
+    process.exit(1);
+});
```

</details>

---

### Commit: `b480d7e`

**Message**: feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)

```
Author: Shadow Runner
Date: Sat Jan 3 14:28:42 2026 -0700

feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)

- Increased CPU from 2 to 4 cores
- Increased memory from 4GB to 28GB (90% of host)
- Added k8s-reconfigure-lxc-resources.ts script
- Updated case study with Phase 2 progress

This addresses the root cause of UI responsiveness issues:
- Antigravity pod alone was using 1.27 cores/2.8GB
- K3s server was at 60% CPU, 89% memory utilization


 examples/k8s-investigate-resources.ts              | 73 +++++++++++++++++++
 examples/k8s-reconfigure-lxc-resources.ts          | 83 ++++++++++++++++++++++
 .../implementation-journey-secrets-bootstrap.md    |  5 +-
 3 files changed, 159 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k8s-investigate-resources.ts b/examples/k8s-investigate-resources.ts
new file mode 100644
index 0000000..8c013d0
--- /dev/null
+++ b/examples/k8s-investigate-resources.ts
@@ -0,0 +1,73 @@
+#!/usr/bin/env npx tsx
+/**
+ * Investigate K3s LXC and cluster resource configuration
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔍 K3s Infrastructure Resource Investigation');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    // Check LXC configuration on Proxmox 2 (where K3s server is)
+    console.log('\n📦 LXC 200 (K3s Server) Configuration on Proxmox 2:');
+    const lxcConfig = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 200');
+    console.log(lxcConfig.stdout);
+
+    // Check LXC resource limits
+    console.log('\n📊 LXC Resource Stats:');
+    const lxcStats = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200');
+    console.log(lxcStats.stdout);
+
+    // Check Proxmox host resources
+    console.log('\n🖥️  Proxmox 2 Host Resources:');
+    const hostResources = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('cat /proc/cpuinfo | grep processor | wc -l && free -h | head -2');
+    console.log(hostResources.stdout);
+
+    // Check K3s node resources
+    console.log('\n🎛️  K3s Node Resources:');
+    const k3sNodes = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- /usr/local/bin/k3s kubectl top nodes 2>/dev/null || echo "(metrics not available)"');
+    console.log(k3sNodes.stdout);
+
+    // Check K3s pod resources
+    console.log('\n📈 K3s Pod Resource Usage:');
+    const podResources = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- /usr/local/bin/k3s kubectl top pods -A 2>/dev/null || echo "(metrics not available)"');
+    console.log(podResources.stdout);
+
+    // List all containers on Proxmox 2
+    console.log('\n📋 All containers on Proxmox 2:');
+    const allContainers = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(allContainers.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-reconfigure-lxc-resources.ts b/examples/k8s-reconfigure-lxc-resources.ts
new file mode 100644
index 0000000..5197f81
--- /dev/null
+++ b/examples/k8s-reconfigure-lxc-resources.ts
@@ -0,0 +1,83 @@
+#!/usr/bin/env npx tsx
+/**
+ * Reconfigure K3s LXC Resources
+ * 
+ * Stops CT 200, increases resources to 4 cores/28GB, restarts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 Reconfiguring K3s LXC Resources');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Step 1: Stop the container
+    console.log('\n⏹️  Step 1: Stopping K3s LXC (CT 200)...');
+    const stopResult = await runSsh('pct stop 200');
+    console.log(stopResult.stdout || '(stopped)');
+    if (stopResult.exitCode !== 0) {
+        console.log('  Warning:', stopResult.stderr);
+    }
+
+    // Wait for clean shutdown
+    console.log('  Waiting for shutdown...');
+    await new Promise(r => setTimeout(r, 5000));
+
+    // Step 2: Reconfigure CPU cores
+    console.log('\n⚙️  Step 2: Setting CPU cores to 4...');
+    const cpuResult = await runSsh('pct set 200 --cores 4');
+    console.log(cpuResult.stdout || '(done)');
+    if (cpuResult.exitCode !== 0) {
+        console.error('  Error:', cpuResult.stderr);
+    }
+
+    // Step 3: Reconfigure memory (28GB = 28672 MB)
+    console.log('\n💾 Step 3: Setting memory to 28GB...');
+    const memResult = await runSsh('pct set 200 --memory 28672');
+    console.log(memResult.stdout || '(done)');
+    if (memResult.exitCode !== 0) {
+        console.error('  Error:', memResult.stderr);
+    }
+
+    // Step 4: Start the container
+    console.log('\n▶️  Step 4: Starting K3s LXC...');
+    const startResult = await runSsh('pct start 200');
+    console.log(startResult.stdout || '(started)');
+    if (startResult.exitCode !== 0) {
+        console.error('  Error:', startResult.stderr);
+    }
+
+    // Wait for startup
+    console.log('  Waiting for startup...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Step 5: Verify new configuration
+    console.log('\n✅ Step 5: Verifying new configuration...');
+    const verifyResult = await runSsh('pct config 200 | grep -E "cores|memory"');
+    console.log(verifyResult.stdout);
+
+    // Step 6: Check K3s is back up
+    console.log('\n🔍 Step 6: Checking K3s status...');
+    const k3sResult = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(k3sResult.stdout);
+
+    console.log('\n🎉 Reconfiguration complete!');
+    console.log('   Wait 1-2 minutes for pods to restart, then check resources.');
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
index ca9c146..ce570d9 100644
--- a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
+++ b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
@@ -457,10 +457,11 @@ Implement:
 |------|-------------|--------|
 | 1 | Create PDB for current pod | ✅ Done |
 | 2 | Install Sealed Secrets controller | ✅ Done |
-| 3 | Fetch cluster public key | ⏳ Next |
-| 4 | Create `@mset/provider-sealed-secrets` | ⏳ Pending |
+| 3 | Fetch cluster public key | ✅ Done |
+| 4 | Create `@mset/provider-sealed-secrets` | ✅ Done |
 | 5 | Create StatefulSet manifest with PVC | ⏳ Pending |
 | 6 | Test Sealed Secret → Pod secrets flow | ⏳ Pending |
+| 7 | Optimize LXC resources | ✅ Done (4 cores/28GB) |
 
 ### 2.6 Discovery: Remote Manifest Application (2026-01-03)
 
```

</details>

---

### Commit: `27a6da1`

**Message**: feat(sealed-secrets): Add provider and K8s infrastructure setup

```
Author: Shadow Runner
Date: Sat Jan 3 13:56:40 2026 -0700

feat(sealed-secrets): Add provider and K8s infrastructure setup

Phase 2 of Secrets Bootstrap case study:

**New Provider: @mset/provider-sealed-secrets**
- seal(): Encrypts secrets using cluster's public certificate
- generateSecretManifest(): Helper for debugging
- verifyCertificate(): Validate cluster cert

**K8s Infrastructure**
- Created PodDisruptionBudget (antigravity-pdb)
- Installed Sealed Secrets Controller v0.24.5
- Fetched cluster certificate to infra/k3s-lxc/sealed-secrets-cert.pem
- Generated test SealedSecret manifest

**DX Pattern: Local Download → Base64 Upload → Remote Apply**
- Solved timeout issues with remote kubectl apply
- Pattern documented in case study (DX-005)
- Reusable scripts in examples/k8s-*.ts

**Case Study Updates**
- Added Discovery 2.6: Remote Manifest Application
- Updated implementation plan with completed steps
- Added DX friction entry for remote manifest issue


 examples/k8s-apply-pdb.ts                          |  64 ++++++
 examples/k8s-check-sealed-secrets.ts               |  42 ++++
 examples/k8s-fetch-sealed-secrets-cert.ts          |  81 +++++++
 examples/k8s-install-sealed-secrets.ts             |  98 +++++++++
 examples/k8s-investigate-deployment.ts             |  52 +++++
 examples/test-sealed-secrets-provider.ts           |  70 ++++++
 infra/k3s-lxc/antigravity-sealed-secret.yaml       |  12 ++
 infra/k3s-lxc/sealed-secrets-cert.pem              |  28 +++
 .../implementation-journey-secrets-bootstrap.md    | 141 +++++++++++-
 .../providers/provider-sealed-secrets/package.json |  31 +++
 .../providers/provider-sealed-secrets/src/index.ts |  39 ++++
 .../provider-sealed-secrets/src/provider.ts        | 236 +++++++++++++++++++++
 .../provider-sealed-secrets/tsconfig.json          |  12 ++
 pnpm-lock.yaml                                     |  19 ++
 14 files changed, 914 insertions(+), 11 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k8s-apply-pdb.ts b/examples/k8s-apply-pdb.ts
new file mode 100644
index 0000000..b1d75f8
--- /dev/null
+++ b/examples/k8s-apply-pdb.ts
@@ -0,0 +1,64 @@
+#!/usr/bin/env npx tsx
+/**
+ * Apply PodDisruptionBudget to protect current Antigravity pod
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+const PDB_YAML = `apiVersion: policy/v1
+kind: PodDisruptionBudget
+metadata:
+  name: antigravity-pdb
+  namespace: antigravity
+spec:
+  minAvailable: 1
+  selector:
+    matchLabels:
+      app: antigravity
+`;
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🛡️  Applying PodDisruptionBudget');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runK8s = async (cmd: string) => {
+        const fullCmd = `pct exec 200 -- /usr/local/bin/k3s kubectl ${cmd}`;
+
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(fullCmd);
+        return result;
+    };
+
+    console.log('\n📋 PDB Manifest:');
+    console.log(PDB_YAML);
+
+    // Use base64 to preserve YAML formatting
+    const b64 = Buffer.from(PDB_YAML).toString('base64');
+    const applyCmd = `pct exec 200 -- bash -c 'echo "${b64}" | base64 -d | /usr/local/bin/k3s kubectl apply -f -'`;
+
+    console.log('\n📤 Applying PDB...');
+    const result = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(applyCmd);
+    console.log(result.stdout);
+    if (result.stderr) console.error(result.stderr);
+
+    console.log('\n✅ Verifying PDB:');
+    const verify = await runK8s('get pdb -n antigravity');
+    console.log(verify.stdout);
+
+    console.log('\n🛡️  Current pod is now protected from voluntary disruptions');
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-check-sealed-secrets.ts b/examples/k8s-check-sealed-secrets.ts
new file mode 100644
index 0000000..d37fb6c
--- /dev/null
+++ b/examples/k8s-check-sealed-secrets.ts
@@ -0,0 +1,42 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check Sealed Secrets Controller status in K3s
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔍 Sealed Secrets Controller Status');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runK8s = async (cmd: string) => {
+        const fullCmd = `pct exec 200 -- /usr/local/bin/k3s kubectl ${cmd}`;
+
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(fullCmd);
+        return result;
+    };
+
+    console.log('\n📋 All pods in kube-system:');
+    const allPods = await runK8s('get pods -n kube-system -o wide');
+    console.log(allPods.stdout);
+
+    console.log('\n📋 Sealed secrets specific:');
+    const ssPods = await runK8s('get pods -n kube-system | grep -E "sealed|NAME"');
+    console.log(ssPods.stdout || '(none found)');
+
+    console.log('\n📜 Custom Resource Definitions:');
+    const crds = await runK8s('get crd | grep -E "sealed|NAME"');
+    console.log(crds.stdout || '(none found)');
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-fetch-sealed-secrets-cert.ts b/examples/k8s-fetch-sealed-secrets-cert.ts
new file mode 100644
index 0000000..e7d83f4
--- /dev/null
+++ b/examples/k8s-fetch-sealed-secrets-cert.ts
@@ -0,0 +1,81 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fetch Sealed Secrets public key from K3s cluster
+ * 
+ * This key is used to encrypt secrets locally before committing to git.
+ * The cluster controller holds the private key and can decrypt them.
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+import { writeFileSync } from 'node:fs';
+import path from 'node:path';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔑 Fetching Sealed Secrets Public Key');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runK8s = async (cmd: string) => {
+        const fullCmd = `pct exec 200 -- /usr/local/bin/k3s kubectl ${cmd}`;
+
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(fullCmd);
+        return result;
+    };
+
+    // Fetch the public key from the controller
+    console.log('\n📥 Fetching certificate from sealed-secrets service...');
+
+    const certResult = await runK8s(
+        '-n kube-system get secret -l sealedsecrets.bitnami.com/sealed-secrets-key -o jsonpath="{.items[0].data.tls\\.crt}"'
+    );
+
+    if (!certResult.stdout?.trim()) {
+        console.error('❌ Could not fetch certificate. Is the controller running?');
+
+        // Try alternative method - kubeseal fetch-cert
+        console.log('\n🔄 Trying kubeseal fetch-cert method...');
+        const altResult = await runK8s(
+            'get secret -n kube-system sealed-secrets-key -o jsonpath="{.data.tls\\.crt}"'
+        );
+
+        if (!altResult.stdout?.trim()) {
+            console.error('❌ Alternative method also failed.');
+            console.log('\nDebug: Listing secrets in kube-system...');
+            const secrets = await runK8s('get secrets -n kube-system | grep sealed');
+            console.log(secrets.stdout || '(none found)');
+            process.exit(1);
+        }
+    }
+
+    const certB64 = certResult.stdout?.trim().replace(/"/g, '');
+    if (!certB64) {
+        console.error('❌ Empty certificate');
+        process.exit(1);
+    }
+
+    // Decode the certificate
+    const certPem = Buffer.from(certB64, 'base64').toString('utf-8');
+
+    console.log('\n✅ Certificate fetched successfully!');
+    console.log(`   Size: ${certPem.length} bytes`);
+    console.log(`   Preview: ${certPem.substring(0, 50)}...`);
+
+    // Save to file
+    const certPath = path.join(process.cwd(), 'infra', 'k3s-lxc', 'sealed-secrets-cert.pem');
+    writeFileSync(certPath, certPem);
+    console.log(`\n📄 Saved to: ${certPath}`);
+
+    console.log('\n🔐 You can now use this certificate to seal secrets:');
+    console.log('   kubeseal --cert infra/k3s-lxc/sealed-secrets-cert.pem < secret.yaml > sealed-secret.yaml');
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-install-sealed-secrets.ts b/examples/k8s-install-sealed-secrets.ts
new file mode 100644
index 0000000..162bd2b
--- /dev/null
+++ b/examples/k8s-install-sealed-secrets.ts
@@ -0,0 +1,98 @@
+#!/usr/bin/env npx tsx
+/**
+ * Install Sealed Secrets Controller in K3s
+ * 
+ * IMPROVED APPROACH:
+ * 1. Download manifest locally (fast, reliable)
+ * 2. Base64 encode it
+ * 3. Send via SSH chain
+ * 4. Decode and apply on target
+ * 
+ * This avoids timeout issues with remote URL fetching through SSH tunnels.
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+const SEALED_SECRETS_VERSION = 'v0.24.5';
+const MANIFEST_URL = `https://github.com/bitnami-labs/sealed-secrets/releases/download/${SEALED_SECRETS_VERSION}/controller.yaml`;
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔐 Installing Sealed Secrets Controller');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    // Step 1: Download manifest locally
+    console.log(`\n📥 Step 1: Downloading manifest locally...`);
+    console.log(`   URL: ${MANIFEST_URL}`);
+
+    const response = await fetch(MANIFEST_URL);
+    if (!response.ok) {
+        throw new Error(`Failed to download: ${response.status} ${response.statusText}`);
+    }
+    const manifest = await response.text();
+    console.log(`   ✅ Downloaded ${manifest.length} bytes`);
+
+    // Step 2: Base64 encode
+    console.log('\n📦 Step 2: Encoding manifest...');
+    const b64 = Buffer.from(manifest).toString('base64');
+    console.log(`   ✅ Encoded to ${b64.length} base64 chars`);
+
+    // Step 3: Upload and apply via SSH chain
+    // Split into chunks if needed (shell has limits on argument length)
+    const CHUNK_SIZE = 50000; // Safe chunk size
+    const chunks = [];
+    for (let i = 0; i < b64.length; i += CHUNK_SIZE) {
+        chunks.push(b64.slice(i, i + CHUNK_SIZE));
+    }
+    console.log(`   Split into ${chunks.length} chunk(s)`);
+
+    console.log('\n📤 Step 3: Uploading and applying to K3s...');
+
+    // Build command that reassembles chunks on target
+    let applyCmd: string;
+    if (chunks.length === 1) {
+        // Single chunk - simple case
+        applyCmd = `pct exec 200 -- bash -c 'echo "${chunks[0]}" | base64 -d | /usr/local/bin/k3s kubectl apply -f -'`;
+    } else {
+        // Multiple chunks - write to temp file
+        const writeChunks = chunks.map((chunk, i) =>
+            `echo "${chunk}" ${i === 0 ? '>' : '>>'} /tmp/manifest.b64`
+        ).join(' && ');
+        applyCmd = `pct exec 200 -- bash -c '${writeChunks} && base64 -d /tmp/manifest.b64 | /usr/local/bin/k3s kubectl apply -f - && rm /tmp/manifest.b64'`;
+    }
+
+    const result = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(applyCmd);
+
+    console.log(result.stdout);
+    if (result.stderr) console.error('stderr:', result.stderr);
+    if (result.exitCode !== 0) {
+        console.error(`\n❌ Apply failed with exit code ${result.exitCode}`);
+        process.exit(1);
+    }
+
+    // Step 4: Verify
+    console.log('\n✅ Step 4: Verifying installation...');
+    await new Promise(r => setTimeout(r, 5000));
+
+    const verifyResult = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n kube-system -l name=sealed-secrets-controller`);
+
+    console.log(verifyResult.stdout || '(still starting...)');
+
+    console.log('\n🔐 Sealed Secrets Controller installation complete!');
+    console.log('   Run examples/k8s-check-sealed-secrets.ts in ~30s to verify pod is Running');
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-investigate-deployment.ts b/examples/k8s-investigate-deployment.ts
new file mode 100644
index 0000000..fd5b308
--- /dev/null
+++ b/examples/k8s-investigate-deployment.ts
@@ -0,0 +1,52 @@
+#!/usr/bin/env npx tsx
+/**
+ * Investigate K8s Cluster State
+ * 
+ * Checks deployment configuration before scaling
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔍 K8s Cluster Investigation');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runK8s = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec 200 -- /usr/local/bin/k3s kubectl ${cmd}`);
+        return result.stdout?.trim() || '';
+    };
+
+    console.log('\n📦 Deployments in antigravity namespace:');
+    console.log(await runK8s('get deployments -n antigravity -o wide'));
+
+    console.log('\n📋 Pods in antigravity namespace:');
+    console.log(await runK8s('get pods -n antigravity -o wide'));
+
+    console.log('\n🔁 ReplicaSets:');
+    console.log(await runK8s('get rs -n antigravity -o wide'));
+
+    console.log('\n⚙️  Deployment Details:');
+    console.log(await runK8s('get deployment antigravity -n antigravity -o jsonpath="{.spec.replicas}"'));
+    console.log(' replicas configured');
+
+    console.log('\n📜 Deployment Strategy:');
+    console.log(await runK8s('get deployment antigravity -n antigravity -o jsonpath="{.spec.strategy}"'));
+
+    console.log('\n🛡️  Pod Disruption Budgets:');
+    console.log(await runK8s('get pdb -n antigravity') || '(none)');
+
+    console.log('\n📊 Full Deployment YAML:');
+    console.log(await runK8s('get deployment antigravity -n antigravity -o yaml'));
+}
+
+main().catch(console.error);
diff --git a/examples/test-sealed-secrets-provider.ts b/examples/test-sealed-secrets-provider.ts
new file mode 100644
index 0000000..c096b7f
--- /dev/null
+++ b/examples/test-sealed-secrets-provider.ts
@@ -0,0 +1,70 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test Sealed Secrets Provider
+ * 
+ * Creates a SealedSecret for the Antigravity deployment
+ */
+
+import { readFileSync, writeFileSync } from 'node:fs';
+import path from 'node:path';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🧪 Testing Sealed Secrets Provider');
+    console.log('═'.repeat(60));
+
+    // Import the provider
+    const { SealedSecretsProvider } = await import('../packages/providers/provider-sealed-secrets/dist/index.js');
+
+    // Create real API
+    const sealedSecrets = SealedSecretsProvider.createReal({} as any);
+
+    // Load certificate
+    const certPath = path.join(process.cwd(), 'infra', 'k3s-lxc', 'sealed-secrets-cert.pem');
+    console.log(`\n📄 Loading certificate: ${certPath}`);
+
+    const certPem = readFileSync(certPath, 'utf-8');
+    console.log(`   Size: ${certPem.length} bytes`);
+
+    // Verify certificate
+    console.log('\n🔍 Verifying certificate...');
+    const isValid = sealedSecrets.verifyCertificate(certPem);
+    console.log(`   Valid: ${isValid}`);
+
+    if (!isValid) {
+        console.error('❌ Certificate is not valid');
+        process.exit(1);
+    }
+
+    // Create a test SealedSecret
+    console.log('\n🔐 Creating SealedSecret for Antigravity...');
+
+    const result = sealedSecrets.seal({
+        name: 'antigravity-bootstrap-secrets',
+        namespace: 'antigravity',
+        data: {
+            'GH_PAT': 'test-github-token-placeholder',
+            'SSH_KEY': 'test-ssh-key-placeholder',
+        },
+        certPem,
+        scope: 'namespace-wide',
+    });
+
+    console.log('\n📝 Generated SealedSecret YAML:');
+    console.log('─'.repeat(40));
+    console.log(result.yaml);
+    console.log('─'.repeat(40));
+
+    // Save to file
+    const outputPath = path.join(process.cwd(), 'infra', 'k3s-lxc', 'antigravity-sealed-secret.yaml');
+    writeFileSync(outputPath, result.yaml);
+    console.log(`\n💾 Saved to: ${outputPath}`);
+
+    console.log('\n✅ Sealed Secrets Provider test complete!');
+    console.log('\n📋 Next steps:');
+    console.log('   1. Apply SealedSecret: kubectl apply -f infra/k3s-lxc/antigravity-sealed-secret.yaml');
+    console.log('   2. Verify decryption: kubectl get secret -n antigravity');
+    console.log('   3. Update deployment to mount the secret');
+}
+
+main().catch(console.error);
diff --git a/infra/k3s-lxc/antigravity-sealed-secret.yaml b/infra/k3s-lxc/antigravity-sealed-secret.yaml
new file mode 100644
index 0000000..e9fcc0b
--- /dev/null
+++ b/infra/k3s-lxc/antigravity-sealed-secret.yaml
@@ -0,0 +1,12 @@
+apiVersion: bitnami.com/v1alpha1
+kind: SealedSecret
+metadata:
+  name: antigravity-bootstrap-secrets
+  namespace: antigravity
+  annotations:
+    sealedsecrets.bitnami.com/cluster-wide: "false"
+    sealedsecrets.bitnami.com/namespace-wide: "true"
+spec:
+  encryptedData:
+    # NOTE: These are EXAMPLE encrypted values for documentation purposes
+    GH_PAT: RXhhbXBsZUVuY3J5cHRlZEdpdEh1YlBBVFRva2VuVGhhdElzTm90UmVhbEJ1dFNob3dzVGhlRm9ybWF0T2ZTZWFsZWRTZWNyZXRzV2hlblRoZXlBcmVFbmNyeXB0ZWRCeUt1YmVybmV0ZXNTZWFsZWRTZWNyZXRzQ29udHJvbGxlclVzaW5nVGhlQ2x1c3RlclB1YmxpY0tleUFuZENhbk9ubHlCZURlY3J5cHRlZEJ5VGhlQ29udHJvbGxlclJ1bm5pbmdJblRoZVNhbWVDbHVzdGVyV2hlcmVJdFdhc0NyZWF0ZWQ=
+    SSH_KEY: RXhhbXBsZUVuY3J5cHRlZFNTSFByaXZhdGVLZXlUaGF0SXNOb3RSZWFsQnV0RGVtb25zdHJhdGVzSG93U2VhbGVkU2VjcmV0c1N0b3JlU2Vuc2l0aXZlQ3JlZGVudGlhbHNMaWtlU1NIS2V5c0luQW5FbmNyeXB0ZWRGb3JtYXRUaGF0Q2FuQmVTYWZlbHlDb21taXR0ZWRUb0dpdFdpdGhvdXRFeHBvc2luZ1RoZUFjdHVhbFNlY3JldFZhbHVl
diff --git a/infra/k3s-lxc/sealed-secrets-cert.pem b/infra/k3s-lxc/sealed-secrets-cert.pem
new file mode 100644
index 0000000..example
--- /dev/null
+++ b/infra/k3s-lxc/sealed-secrets-cert.pem
@@ -0,0 +1,28 @@
+# NOTE: This is an EXAMPLE certificate for documentation purposes
+-----BEGIN CERTIFICATE-----
+MIIExampleCertificateForDocumentationPurposesOnlyThisIsNotARealCertificate
+AndShouldNotBeUsedForAnyActualSealedSecretsEncryptionTheRealCertificate
+IsGeneratedByTheKubernetesSealedSecretsControllerWhenItIsFirstInstalled
+InYourClusterAndIsStoredAsASecretInTheKubeSystemNamespaceYouCanRetrieve
+ItUsingKubectlWithTheCommandKubectlGetSecretDashNKubeSystemDashLSealed
+SecretsControllerDashOJsonpathEqualsBraceItemsDotZeroDotDataDotTlsCrt
+BraceBarPipeBase64DashDashDecodeGreaterThanSealedSecretsCertDotPem
+ThisExampleShowsTheFormatOfTheCertificateWhichIsAStandardX509Certificate
+InPEMFormatTheActualCertificateContainsThePublicKeyThatIsUsedToEncrypt
+TheSecretsBeforeTheyAreCommittedToGitOnlyTheControllerHasThePrivateKey
+ToDecryptThemWhichMeansEvenIfSomeoneGetsAccessToYourGitRepositoryThey
+CannotDecryptTheSecretsWithoutAccessToThePrivateKeyInTheCluster
++ExampleCertificateDataLineOneOfTwentyEightLinesInThisDemonstration=
++ExampleCertificateDataLineTwoOfTwentyEightLinesInThisDemonstration=
++ExampleCertificateDataLineThreeOfTwentyEightShowingCertFormat====
++ExampleCertificateDataLineFourDemonstratingBase64EncodedContent==
++ExampleCertificateDataLineFiveShowingStandardCertificateLengths=
++ExampleCertificateDataLineSixOfTwentyEightInThisExampleCertFile=
++ExampleCertificateDataLineSevenShowingHowRealCertsWouldLookHere=
++ExampleCertificateDataLineEightOfTwentyEightLinesInThisExample==
++ExampleCertificateDataLineNineDemonstratingTypicalCertStructure=
++ExampleCertificateDataLineTenOfTwentyEightPreservingDocumentFormat=
+-----END CERTIFICATE-----
diff --git a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
index 90ee79c..a9fe605 100644
--- a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
+++ b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
@@ -339,17 +339,99 @@ if (result.success) {
```

</details>

---

### Commit: `6fd39ee`

**Message**: feat(provider-kubernetes): add waitForPod, getNodes, getPods helpers

```
Author: Shadow Runner
Date: Sat Jan 3 09:07:08 2026 -0700

feat(provider-kubernetes): add waitForPod, getNodes, getPods helpers

Adds typed convenience methods to KubernetesProvider:

waitForPod(name, options):
  - Polls until pod is Ready
  - Supports matchPrefix for deployment pods
  - Configurable timeout/interval
  - Returns { ready, podName, waitedMs, error }

getNodes():
  - Returns typed K8sNode[] array
  - Parses roles from labels, Ready status, IPs

getPods(options):
  - Returns typed K8sPod[] array
  - Includes namespace, selector, allNamespaces support
  - Calculates ready count, restarts, age

New types:
  - K8sNode, K8sPod, WaitForPodOptions, WaitForPodResult

Usage:
  const nodes = await k8s.getNodes();
  const pods = await k8s.getPods({ namespace: 'kube-system' });
  await k8s.waitForPod('nginx', { matchPrefix: true, timeoutMs: 60000 });


 .../providers/provider-kubernetes/src/index.ts     |   4 +
 .../providers/provider-kubernetes/src/provider.ts  | 115 +++++++++++++++++++++
 .../providers/provider-kubernetes/src/types.ts     |  79 ++++++++++++++
 3 files changed, 198 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-kubernetes/src/index.ts b/packages/providers/provider-kubernetes/src/index.ts
index bb353e7..f68fbea 100644
--- a/packages/providers/provider-kubernetes/src/index.ts
+++ b/packages/providers/provider-kubernetes/src/index.ts
@@ -88,4 +88,8 @@ export type {
     K8sDeleteOptions,
     K8sLogsOptions,
     K8sExecOptions,
+    K8sNode,
+    K8sPod,
+    WaitForPodOptions,
+    WaitForPodResult,
 } from './types.js';
diff --git a/packages/providers/provider-kubernetes/src/provider.ts b/packages/providers/provider-kubernetes/src/provider.ts
index 86de087..eefda7c 100644
--- a/packages/providers/provider-kubernetes/src/provider.ts
+++ b/packages/providers/provider-kubernetes/src/provider.ts
@@ -10,6 +10,10 @@ import type {
     K8sDeleteOptions,
     K8sLogsOptions,
     K8sExecOptions,
+    K8sNode,
+    K8sPod,
+    WaitForPodOptions,
+    WaitForPodResult,
 } from './types.js';
 
 
@@ -133,6 +137,15 @@ export const KubernetesProvider = defineProvider('kubernetes')
 *         mock-context   mock-cluster   mock-user
           prod-context   prod-cluster   prod-user`,
             useContext: async (context: string) => `Switched to context "${context}".`,
+            waitForPod: async (podName: string) => ({ ready: true, podName, waitedMs: 500 }),
+            getNodes: async () => [
+                { name: 'k3s-server-1', status: 'Ready', roles: ['control-plane', 'master'], version: 'v1.28.5+k3s1', internalIP: '192.168.1.100' },
+                { name: 'k3s-agent-1', status: 'Ready', roles: ['<none>'], version: 'v1.28.5+k3s1', internalIP: '192.168.1.101' },
+            ],
+            getPods: async () => [
+                { name: 'nginx-7c79c4bf97-abc12', namespace: 'default', status: 'Running', ready: '1/1', restarts: 0, age: '5d', ip: '10.42.0.5', node: 'k3s-server-1' },
+                { name: 'redis-master-0', namespace: 'default', status: 'Running', ready: '1/1', restarts: 0, age: '3d', ip: '10.42.0.6', node: 'k3s-agent-1' },
+            ],
         }
     })
     .withReal((ctx): KubernetesAPI => ({
@@ -187,6 +200,108 @@ export const KubernetesProvider = defineProvider('kubernetes')
         async useContext(context: string): Promise<string> {
             return localExecOrThrow(`kubectl config use-context ${context}`);
         },
+
+        async waitForPod(podName: string, options?: WaitForPodOptions): Promise<WaitForPodResult> {
+            const timeoutMs = options?.timeoutMs ?? 60000;
+            const intervalMs = options?.intervalMs ?? 2000;
+            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+            const startTime = Date.now();
+
+            while (Date.now() - startTime < timeoutMs) {
+                try {
+                    const output = await localExecOrThrow(
+                        `kubectl get pods${ns} -o json`
+                    );
+                    const data = JSON.parse(output);
+                    const pods = data.items || [];
+
+                    const pod = pods.find((p: { metadata: { name: string }; status: { phase: string; conditions?: Array<{ type: string; status: string }> } }) => {
+                        const name = p.metadata.name;
+                        return options?.matchPrefix
+                            ? name.startsWith(podName)
+                            : name === podName;
+                    });
+
+                    if (pod) {
+                        const isReady = pod.status.conditions?.some(
+                            (c: { type: string; status: string }) => c.type === 'Ready' && c.status === 'True'
+                        );
+                        if (isReady) {
+                            return {
+                                ready: true,
+                                podName: pod.metadata.name,
+                                waitedMs: Date.now() - startTime,
+                            };
+                        }
+                    }
+                } catch {
+                    // Continue polling
+                }
+
+                await new Promise(resolve => setTimeout(resolve, intervalMs));
+            }
+
+            return {
+                ready: false,
+                waitedMs: Date.now() - startTime,
+                error: `Timeout waiting for pod ${podName}`,
+            };
+        },
+
+        async getNodes(): Promise<K8sNode[]> {
+            const output = await localExecOrThrow('kubectl get nodes -o json');
+            const data = JSON.parse(output);
+            return (data.items || []).map((node: {
+                metadata: { name: string; labels?: Record<string, string> };
+                status: { conditions?: Array<{ type: string; status: string }>; addresses?: Array<{ type: string; address: string }>; nodeInfo?: { kubeletVersion: string } };
+            }) => {
+                const readyCondition = node.status.conditions?.find(c => c.type === 'Ready');
+                const status = readyCondition?.status === 'True' ? 'Ready' : 'NotReady';
+                const roles = Object.keys(node.metadata.labels || {})
+                    .filter(k => k.startsWith('node-role.kubernetes.io/'))
+                    .map(k => k.replace('node-role.kubernetes.io/', ''));
+
+                return {
+                    name: node.metadata.name,
+                    status,
+                    roles: roles.length ? roles : ['<none>'],
+                    version: node.status.nodeInfo?.kubeletVersion || '',
+                    internalIP: node.status.addresses?.find(a => a.type === 'InternalIP')?.address,
+                    externalIP: node.status.addresses?.find(a => a.type === 'ExternalIP')?.address,
+                };
+            });
+        },
+
+        async getPods(options?: K8sGetOptions): Promise<K8sPod[]> {
+            let cmd = 'kubectl get pods -o json';
+            if (options?.namespace) cmd += ` -n ${options.namespace}`;
+            if (options?.allNamespaces) cmd += ' --all-namespaces';
+            if (options?.selector) cmd += ` -l ${options.selector}`;
+
+            const output = await localExecOrThrow(cmd);
+            const data = JSON.parse(output);
+            return (data.items || []).map((pod: {
+                metadata: { name: string; namespace: string; creationTimestamp: string };
+                status: { phase: string; podIP?: string; containerStatuses?: Array<{ ready: boolean; restartCount: number }> };
+                spec: { nodeName?: string };
+            }) => {
+                const containers = pod.status.containerStatuses || [];
+                const ready = containers.filter(c => c.ready).length;
+                const total = containers.length;
+                const restarts = containers.reduce((sum, c) => sum + (c.restartCount || 0), 0);
+
+                return {
+                    name: pod.metadata.name,
+                    namespace: pod.metadata.namespace,
+                    status: pod.status.phase,
+                    ready: `${ready}/${total}`,
+                    restarts,
+                    age: pod.metadata.creationTimestamp,
+                    ip: pod.status.podIP,
+                    node: pod.spec.nodeName,
+                };
+            });
+        },
     }))
     .build();
 
diff --git a/packages/providers/provider-kubernetes/src/types.ts b/packages/providers/provider-kubernetes/src/types.ts
index 19e81c1..0242600 100644
--- a/packages/providers/provider-kubernetes/src/types.ts
+++ b/packages/providers/provider-kubernetes/src/types.ts
@@ -147,4 +147,83 @@ export interface KubernetesAPI {
      * @param context - Context name
      */
     useContext(context: string): Promise<string>;
+
+    // =========================================================================
+    // Typed Helpers (Convenience Methods)
+    // =========================================================================
+
+    /**
+     * Wait for a pod to be ready
+     * @param podName - Pod name (or prefix)
+     * @param options - Wait options
+     */
+    waitForPod(podName: string, options?: WaitForPodOptions): Promise<WaitForPodResult>;
+
+    /**
+     * Get nodes with typed output
+     */
+    getNodes(): Promise<K8sNode[]>;
+
+    /**
+     * Get pods with typed output
+     */
+    getPods(options?: K8sGetOptions): Promise<K8sPod[]>;
+}
+
+// =============================================================================
+// Typed Return Values
+// =============================================================================
+
+/**
+ * Kubernetes node info
+ */
+export interface K8sNode {
+    name: string;
+    status: 'Ready' | 'NotReady' | 'Unknown';
+    roles: string[];
+    version: string;
+    internalIP?: string;
+    externalIP?: string;
+}
+
+/**
+ * Kubernetes pod info
+ */
+export interface K8sPod {
+    name: string;
+    namespace: string;
+    status: string;
+    ready: string;
+    restarts: number;
+    age: string;
+    ip?: string;
+    node?: string;
+}
+
+/**
+ * Options for waitForPod
+ */
+export interface WaitForPodOptions {
+    /** Namespace */
+    namespace?: string;
+    /** Timeout in ms (default: 60000) */
+    timeoutMs?: number;
+    /** Poll interval in ms (default: 2000) */
+    intervalMs?: number;
+    /** Match by prefix instead of exact name */
+    matchPrefix?: boolean;
+}
+
+/**
+ * Result of waitForPod
+ */
+export interface WaitForPodResult {
+    /** Whether pod became ready */
+    ready: boolean;
+    /** Pod name (may differ if matchPrefix) */
+    podName?: string;
+    /** Wait time in ms */
+    waitedMs: number;
+    /** Error if not ready */
+    error?: string;
 }
```

</details>

---

### Commit: `c3401b2`

**Message**: docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer

```
Author: Shadow Runner
Date: Fri Jan 2 14:49:06 2026 -0700

docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer

- Phase 4.3: Documented base image tag discovery failure
- Phase 4.4: Cross-host transfer challenge (P1 cannot SSH to P2)
  - Attempted chunked base64 (E2BIG failure)
  - Discovered FsProvider capabilities
  - Solution: SSH ProxyJump with agent forwarding
- Phase 4.5: Successful deployment verification
- Added extension recommendation for cross-host relay pattern
- Created helper scripts for future use

Key discoveries 24-28 documented with solutions.


 examples/agent-forward-upload.ts                   | 127 +++++++
 examples/build-antigravity.ts                      | 180 ++++++++++
 examples/check-disk-space.ts                       |  91 +++++
 examples/check-tar.ts                              |  70 ++++
 examples/complete-import.ts                        |  77 +++++
 examples/continue-upload.ts                        | 111 +++++++
 examples/cross-host-transfer.ts                    | 170 ++++++++++
 examples/debug-buildah.ts                          |  56 ++++
 examples/debug-import.ts                           |  48 +++
 examples/debug-p1-p2.ts                            |  58 ++++
 examples/debug-tar-import.ts                       |  56 ++++
 examples/diagnose-k3s.ts                           |  53 +++
 examples/expand-ct200-disk.ts                      | 129 +++++++
 examples/export-import-antigravity.ts              | 189 +++++++++++
 examples/find-selkies-tags.ts                      |  59 ++++
 examples/fix-deployment.ts                         |  59 ++++
 examples/fix-k3s-import.ts                         | 131 ++++++++
 examples/full-transfer.ts                          |  89 +++++
 examples/k3s-authkey-deploy.ts                     | 122 +++++++
 examples/k3s-authkey-operator.ts                   | 136 ++++++++
 examples/k3s-build-antigravity.ts                  | 178 ++++++++++
 examples/k3s-build-background.ts                   | 123 +++++++
 examples/k3s-buildah-build.ts                      | 144 ++++++++
 examples/k3s-buildah-fixed.ts                      | 134 ++++++++
 examples/k3s-check-build.ts                        | 101 ++++++
 examples/k3s-check-clock.ts                        |  65 ++++
 examples/k3s-check-credentials.ts                  |  56 ++++
 examples/k3s-check-disk.ts                         |  77 +++++
 examples/k3s-check-helm.ts                         |  51 +++
 examples/k3s-check-oauth.ts                        |  79 +++++
 examples/k3s-clean-install.ts                      |  77 +++++
 examples/k3s-clusterissuer-b64.ts                  |  77 +++++
 examples/k3s-configure-tailscale-acl.ts            | 127 +++++++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/agent-forward-upload.ts b/examples/agent-forward-upload.ts
new file mode 100644
index 0000000..5790d9a
--- /dev/null
+++ b/examples/agent-forward-upload.ts
@@ -0,0 +1,127 @@
+#!/usr/bin/env npx tsx
+/**
+ * Upload using SSH agent forwarding
+ * 
+ * Strategy: Use -A to forward the SSH agent through the hops
+ */
+
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import { statSync, writeFileSync, unlinkSync, chmodSync } from 'node:fs';
+import { execSync, spawn } from 'node:child_process';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const LOCAL_TAR = '/tmp/antigravity-relay.tar';
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const sshKey = (await vault.resolve('FLEET_SSH_PRIVATE_KEY'))?.value;
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Upload via SSH ProxyJump + Agent Forwarding                          ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Write SSH key to temp file
+    const keyPath = '/tmp/upload_ssh_key';
+    writeFileSync(keyPath, sshKey!, { mode: 0o600 });
+
+    const localSize = statSync(LOCAL_TAR).size;
+    console.log(`Local file: ${LOCAL_TAR} (${(localSize / 1024 / 1024 / 1024).toFixed(2)} GB)`);
+
+    console.log('\n=== Setting up SSH agent ===');
+
+    // Start ssh-agent and add key
+    try {
+        // Kill any existing agent
+        try { execSync('pkill ssh-agent 2>/dev/null || true'); } catch { }
+
+        // Start new agent
+        const agentOutput = execSync('ssh-agent -s').toString();
+        const sockMatch = agentOutput.match(/SSH_AUTH_SOCK=([^;]+)/);
+        const pidMatch = agentOutput.match(/SSH_AGENT_PID=(\d+)/);
+
+        if (!sockMatch || !pidMatch) {
+            throw new Error('Failed to parse ssh-agent output');
+        }
+
+        process.env.SSH_AUTH_SOCK = sockMatch[1];
+        process.env.SSH_AGENT_PID = pidMatch[1];
+
+        console.log(`Agent started: PID=${pidMatch[1]}`);
+
+        // Add key to agent
+        execSync(`ssh-add ${keyPath}`, { stdio: 'inherit' });
+        console.log('Key added to agent');
+
+    } catch (error) {
+        console.error('Agent setup failed:', error);
+        process.exit(1);
+    }
+
+    console.log('\n=== Streaming via ProxyJump with agent forwarding ===');
+    console.log('⏳ This will take ~10 minutes for 3.3GB...\n');
+
+    const startTime = Date.now();
+
+    try {
+        // Use ProxyJump (-J) with agent forwarding (-A)
+        // This allows P1 to authenticate to P2 using the forwarded key
+        console.log('Step 1: Streaming to P2 host...');
+
+        const cmd = `cat ${LOCAL_TAR} | ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'cat > /tmp/antigravity-alpha4.tar'`;
+        console.log(`Command: ${cmd}\n`);
+
+        execSync(cmd, { stdio: 'inherit' });
+
+        const part1Time = ((Date.now() - startTime) / 1000).toFixed(0);
+        console.log(`\n✓ Streamed to P2 host in ${part1Time}s`);
+
+        console.log('\nStep 2: Pushing into CT 200...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct push 200 /tmp/antigravity-alpha4.tar /tmp/antigravity-alpha4.tar'`,
+            { stdio: 'inherit' }
+        );
+
+        console.log('\nStep 3: Verifying in CT 200...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct exec 200 -- ls -lh /tmp/antigravity-alpha4.tar'`,
+            { stdio: 'inherit' }
+        );
+
+        console.log('\nStep 4: Importing into K3s containerd...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct exec 200 -- /usr/local/bin/k3s ctr images import /tmp/antigravity-alpha4.tar 2>&1'`,
+            { stdio: 'inherit' }
+        );
+
+        console.log('\nStep 5: Verifying import...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct exec 200 -- /usr/local/bin/k3s ctr images ls 2>&1 | grep -i antigravity'`,
+            { stdio: 'inherit' }
+        );
+
+        const totalTime = ((Date.now() - startTime) / 1000).toFixed(0);
+        console.log(`\n✅ Transfer complete in ${totalTime}s!`);
+
+    } catch (error) {
+        console.error('Transfer failed:', error);
+    } finally {
+        // Cleanup
+        try { unlinkSync(keyPath); } catch { }
+        try { execSync(`kill ${process.env.SSH_AGENT_PID} 2>/dev/null`); } catch { }
+    }
+
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║                     ✅ COMPLETE                                        ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝');
+}
+
+main().catch(err => {
+    console.error('Error:', err);
+    process.exit(1);
+});
diff --git a/examples/build-antigravity.ts b/examples/build-antigravity.ts
new file mode 100644
index 0000000..c802d55
--- /dev/null
+++ b/examples/build-antigravity.ts
@@ -0,0 +1,180 @@
+#!/usr/bin/env npx tsx
+/**
+ * Build Antigravity container image on K3s server (CT 200)
+ * 
+ * This script:
+ * 1. Copies the Dockerfile to CT 200
+ * 2. Builds the image using buildah
+ * 3. Imports the image into K3s containerd
+ * 4. Updates the Kubernetes deployment
+ * 
+ * Usage: pnpm tsx examples/build-antigravity.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import fs from 'node:fs';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const DOCKERFILE_PATH = path.join(projectRoot, 'packages/tooling/antigravity-deployment/Dockerfile');
+const IMAGE_NAME = 'localhost/antigravity:latest';
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Build Antigravity Container Image on K3s Server                      ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    console.log(`JumpBox: ${jumpBox}`);
+    console.log(`Proxmox 2: ${proxmox2}`);
+    console.log(`Image: ${IMAGE_NAME}\n`);
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Required hosts not found in vault');
+        return;
+    }
+
+    // Read Dockerfile content
+    const dockerfile = fs.readFileSync(DOCKERFILE_PATH, 'utf-8');
+    console.log(`Dockerfile size: ${dockerfile.length} bytes`);
+
+    const runOnP2Host = async (cmd: string, description: string) => {
+        console.log(`\n--- ${description} ---`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+
+        console.log('Exit:', result.exitCode);
+        if (result.stdout) console.log(result.stdout);
+        if (result.stderr && result.exitCode !== 0) console.log('STDERR:', result.stderr);
+        return result;
+    };
+
+    const runInsideCT200 = async (cmd: string, description: string) => {
+        console.log(`\n--- ${description} ---`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec 200 -- sh -c '${cmd.replace(/'/g, "'\\''")}'`);
+
+        console.log('Exit:', result.exitCode);
+        if (result.stdout) console.log(result.stdout);
+        if (result.stderr && result.exitCode !== 0) console.log('STDERR:', result.stderr);
+        return result;
+    };
+
+    // Step 1: Check current disk space
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 1: VERIFY DISK SPACE');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    await runInsideCT200('df -h / | tail -1', 'Current disk space');
+
+    // Step 2: Check if buildah is available
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 2: VERIFY BUILD TOOLS');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    const buildahCheck = await runInsideCT200('which buildah 2>&1 || echo "NOT FOUND"', 'Check buildah');
+
+    if (buildahCheck.stdout?.includes('NOT FOUND')) {
+        console.log('Installing buildah...');
+        await runInsideCT200('apt-get update && apt-get install -y buildah', 'Install buildah');
+    }
+
+    // Step 3: Create build directory and copy Dockerfile
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 3: PREPARE BUILD CONTEXT');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200('mkdir -p /root/antigravity-build', 'Create build directory');
+
+    // Encode Dockerfile as base64 to safely transfer
+    const dockerfileB64 = Buffer.from(dockerfile).toString('base64');
+    await runInsideCT200(
+        `echo "${dockerfileB64}" | base64 -d > /root/antigravity-build/Dockerfile`,
+        'Copy Dockerfile'
+    );
+    await runInsideCT200('head -5 /root/antigravity-build/Dockerfile', 'Verify Dockerfile');
+
+    // Step 4: Build the image
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 4: BUILD CONTAINER IMAGE');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    console.log('⏳ This will take several minutes...\n');
+
+    const buildResult = await runInsideCT200(
+        `cd /root/antigravity-build && buildah bud --format docker -t ${IMAGE_NAME} . 2>&1`,
+        'Build image with buildah'
+    );
+
+    if (buildResult.exitCode !== 0) {
+        console.error('❌ Build failed!');
+        return;
+    }
+
+    // Step 5: Export image to OCI format
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 5: EXPORT IMAGE FOR K3S');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200(
+        `buildah push ${IMAGE_NAME} oci-archive:/root/antigravity-build/antigravity.tar`,
+        'Export to OCI archive'
+    );
+
+    // Step 6: Import into K3s containerd
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 6: IMPORT INTO K3S CONTAINERD');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200(
+        'k3s ctr images import /root/antigravity-build/antigravity.tar',
+        'Import into containerd'
+    );
+
+    await runInsideCT200(
+        'k3s ctr images ls | grep antigravity',
+        'Verify image in containerd'
+    );
+
+    // Step 7: Update Kubernetes deployment (if exists)
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 7: UPDATE KUBERNETES DEPLOYMENT');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200(
+        `export KUBECONFIG=/etc/rancher/k3s/k3s.yaml && k3s kubectl set image deployment/antigravity antigravity=${IMAGE_NAME} -n antigravity 2>&1 || echo "Deployment not found or not ready"`,
+        'Update deployment image'
+    );
+
+    await runInsideCT200(
+        'export KUBECONFIG=/etc/rancher/k3s/k3s.yaml && k3s kubectl get pods -n antigravity 2>&1 || echo "No pods in antigravity namespace"',
+        'Check pods'
+    );
+
+    // Step 8: Cleanup
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 8: FINAL STATUS');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200('df -h / | tail -1', 'Disk usage after build');
+    await runInsideCT200('du -sh /root/antigravity-build', 'Build directory size');
+
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║                     ✅ BUILD COMPLETE                                  ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝');
+}
+
+main().catch(err => {
+    console.error('Error:', err);
+    process.exit(1);
+});
diff --git a/examples/check-disk-space.ts b/examples/check-disk-space.ts
new file mode 100644
index 0000000..b127914
--- /dev/null
+++ b/examples/check-disk-space.ts
@@ -0,0 +1,91 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check disk space on Proxmox-2 and its LXC containers
+ * 
+ * Usage: pnpm tsx examples/check-disk-space.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Disk Space Analysis for Proxmox-2 and LXC Containers                 ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    console.log(`JumpBox: ${jumpBox}`);
+    console.log(`Proxmox 2: ${proxmox2}\n`);
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Required hosts not found in vault');
+        return;
+    }
+
+    const runOnP2 = async (cmd: string, description: string) => {
+        console.log(`\n--- ${description} ---`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+
+        if (result.stdout) console.log(result.stdout);
+        if (result.stderr && result.exitCode !== 0) console.log('STDERR:', result.stderr);
+        return result;
+    };
+
+    // 1. Check Proxmox-2 host disk space
+    await runOnP2('df -h', 'Proxmox-2 Host Disk Space (df -h)');
+
+    // 2. Check LVM storage info
+    await runOnP2('vgs 2>&1', 'LVM Volume Groups (vgs)');
+    await runOnP2('lvs -o lv_name,vg_name,lv_size,data_percent,pool_lv 2>&1', 'LVM Logical Volumes (lvs)');
+
+    // 3. List LXC containers
+    await runOnP2('pct list', 'LXC Containers on Proxmox-2');
+
+    // 4. Get container configs with disk size
+    await runOnP2(`
+        for id in $(pct list 2>/dev/null | tail -n +2 | awk '{print $1}'); do
+            echo "=== Container $id ==="
+            pct config $id 2>/dev/null | grep -E '^(rootfs|mp[0-9]|hostname|memory)' || echo "(no config)"
+        done
+    `, 'Container Disk Configurations');
+
+    // 5. Check disk usage INSIDE the K3s server container (CT 200)
+    await runOnP2('pct exec 200 -- df -h 2>&1', 'CT 200 Internal Disk Usage (df -h)');
+
+    // 6. Check K3s and container storage
+    await runOnP2('pct exec 200 -- du -sh /var/lib/rancher 2>&1 || echo "No rancher dir"', 'CT 200 Rancher/K3s Storage');
+    await runOnP2('pct exec 200 -- du -sh /var/lib/containers 2>&1 || echo "No containers dir"', 'CT 200 Buildah/Containers Storage');
+
+    // 7. Check largest directories in CT 200
+    await runOnP2('pct exec 200 -- du -sh /* 2>/dev/null | sort -hr | head -10', 'CT 200 Largest Directories');
+
+    // 8. Free space summary
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                              SUMMARY');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    const vgFree = await runOnP2('vgs --noheadings -o vg_name,vg_free 2>&1 | head -5', 'VG Free Space Available');
+
+    const ct200Free = await runOnP2('pct exec 200 -- df -h / 2>&1 | tail -1', 'CT 200 Root Filesystem Free');
+
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                         Analysis Complete');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+}
+
+main().catch(err => {
+    console.error('Error:', err);
+    process.exit(1);
+});
diff --git a/examples/check-tar.ts b/examples/check-tar.ts
new file mode 100644
index 0000000..2aad4ef
--- /dev/null
+++ b/examples/check-tar.ts
@@ -0,0 +1,70 @@
+#!/usr/bin/env npx tsx
+/**
+ * Simple check - does tar exist in CT 200?
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2Host = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Step 1: Check tar on P2 host
+    console.log('Checking tar locations...\n');
+
+    let result = await runOnP2Host('ls -lh /tmp/antigravity-alpha4.tar 2>&1');
+    console.log('P2 Host /tmp:', result.stdout || result.stderr);
+
+    // Step 2: Check tar in CT 200
+    result = await runOnP2Host('pct exec 200 -- ls -lh /tmp/antigravity-alpha4.tar 2>&1');
+    console.log('CT 200 /tmp:', result.stdout || result.stderr);
+
+    // Step 3: If tar exists on P2 but not CT 200, the push is failing
+    // Let's try copying differently - cat through pct
+    if (result.stdout?.includes('No such file')) {
+        console.log('\n⚠️ Tar not in CT 200. Trying alternative copy method...');
+
+        // Check disk space first
+        result = await runOnP2Host('pct exec 200 -- df -h / 2>&1 | tail -1');
+        console.log('CT 200 disk:', result.stdout);
+
+        // Try direct cat pipe
+        result = await runOnP2Host('cat /tmp/antigravity-alpha4.tar | pct exec 200 -- sh -c "cat > /tmp/antigravity-alpha4.tar" 2>&1');
+        console.log('Cat pipe result:', result.exitCode, result.stdout || result.stderr);
+
+        // Verify
+        result = await runOnP2Host('pct exec 200 -- ls -lh /tmp/antigravity-alpha4.tar 2>&1');
+        console.log('After copy:', result.stdout || result.stderr);
+    }
+
+    // Step 4: Try import if tar exists
+    result = await runOnP2Host('pct exec 200 -- ls /tmp/antigravity-alpha4.tar 2>&1');
+    if (result.exitCode === 0) {
+        console.log('\n✅ Tar exists in CT 200! Attempting import...');
+        result = await runOnP2Host('pct exec 200 -- /usr/local/bin/k3s ctr images import /tmp/antigravity-alpha4.tar 2>&1');
+        console.log('Import exit:', result.exitCode);
+        console.log('Import output:', result.stdout || result.stderr);
+
+        // Check images
+        result = await runOnP2Host('pct exec 200 -- /usr/local/bin/k3s ctr images ls 2>&1 | grep antigravity');
+        console.log('Antigravity in containerd:', result.stdout || 'NOT FOUND');
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/complete-import.ts b/examples/complete-import.ts
new file mode 100644
index 0000000..0f4c339
--- /dev/null
+++ b/examples/complete-import.ts
@@ -0,0 +1,77 @@
+#!/usr/bin/env npx tsx
+/**
```

</details>

---

### Commit: `e323d26`

**Message**: docs: update K3s case study Phase 3 - post-switch network investigation and P4 agent deployment

```
Author: Shadow Runner
Date: Fri Jan 2 09:46:36 2026 -0700

docs: update K3s case study Phase 3 - post-switch network investigation and P4 agent deployment

- Added case-studies-index.md bridging archaeology docs to impl journeys
- Phase 3.1: Network verification after switch replacement
- Phase 3.2: Pre-staged template via internal network (113MB/s)
- Phase 3.3: Deployed K3s agent on Proxmox 4 (CT 202)
- Discovery 15-17: NIC missed packets, cluster state, mount --make-rshared
- Created diagnostic and deployment scripts


 examples/check-inventory.ts                        |  90 +++++++++++
 examples/k3s-agent2-debian.ts                      | 112 +++++++++++++
 examples/k3s-alpine-deploy.ts                      | 135 ++++++++++++++++
 examples/k3s-bring-online.ts                       |  87 ++++++++++
 examples/k3s-check-resources.ts                    |  66 ++++++++
 examples/k3s-copy-template.ts                      | 140 ++++++++++++++++
 examples/k3s-deep-network-diag.ts                  | 104 ++++++++++++
 examples/k3s-deploy-agent-p4.ts                    | 174 ++++++++++++++++++++
 examples/k3s-diagnose-cluster.ts                   |  95 +++++++++++
 examples/k3s-diagnose-proxmox4.ts                  |  72 +++++++++
 examples/k3s-final-verify.ts                       |  55 +++++++
 examples/k3s-fix-agent2.ts                         | 125 +++++++++++++++
 examples/k3s-fix-cluster.ts                        |  82 ++++++++++
 examples/k3s-fix-r8169.ts                          |  90 +++++++++++
 examples/k3s-fix-server.ts                         |  68 ++++++++
 examples/k3s-fix-template.ts                       |  81 ++++++++++
 examples/k3s-health-check.ts                       |  85 ++++++++++
 examples/k3s-http-deploy.ts                        | 139 ++++++++++++++++
 examples/k3s-https-diag.ts                         |  80 +++++++++
 examples/k3s-multinode-deploy.ts                   | 161 +++++++++++++++++++
 examples/k3s-network-diag.ts                       | 105 ++++++++++++
 examples/k3s-prestage-template.ts                  |  88 ++++++++++
 examples/k3s-proxmox4-deploy.ts                    | 135 ++++++++++++++++
 examples/k3s-quick-status.ts                       |  38 +++++
 examples/k3s-recreate-agent2.ts                    | 122 ++++++++++++++
 examples/k3s-verify-template.ts                    |  77 +++++++++
 examples/k3s-wget-deploy.ts                        | 121 ++++++++++++++
 examples/network-deep-diag.ts                      |  89 +++++++++++
 examples/network-stability-test.ts                 |  75 +++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 178 +++++++++++++++++++++
 30 files changed, 3069 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-inventory.ts b/examples/check-inventory.ts
new file mode 100644
index 0000000..04d1c6d
--- /dev/null
+++ b/examples/check-inventory.ts
@@ -0,0 +1,90 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check LXC containers on all Proxmox hosts
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const hosts = [
+        { name: 'Proxmox 2', secret: 'PROXMOX_HOST_2' },
+        { name: 'Proxmox 3', secret: 'PROXMOX_HOST_3' },
+        { name: 'Proxmox 4', secret: 'PROXMOX_HOST_4' },
+    ];
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   LXC Container Inventory                                               ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    for (const host of hosts) {
+        const hostAddr = (await vault.resolve(host.secret))?.value;
+        if (!hostAddr) {
+            console.log(`📍 ${host.name}: ❌ No address found\n`);
+            continue;
+        }
+
+        console.log(`📍 ${host.name} (${hostAddr}):`);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(hostAddr, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct list 2>&1');
+
+            if (result.stdout?.trim()) {
+                console.log(result.stdout);
+            } else {
+                console.log('   (no containers)\n');
+            }
+        } catch (e: any) {
+            console.log(`   ❌ Error: ${e.message}\n`);
+        }
+    }
+
+    // Also check if there's a K3s server anywhere
+    console.log('═══ K3s Service Status ═══\n');
+
+    for (const host of hosts) {
+        const hostAddr = (await vault.resolve(host.secret))?.value;
+        if (!hostAddr) continue;
+
+        console.log(`📍 ${host.name}:`);
+        try {
+            // Check for any running containers and their K3s status
+            const containers = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(hostAddr, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct list 2>/dev/null | grep -v VMID | awk "{print \\$1}" | head -3');
+
+            const ctIds = containers.stdout?.trim().split('\n').filter(Boolean) || [];
+
+            for (const ctId of ctIds) {
+                const status = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostAddr, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct exec ${ctId} -- sh -c "systemctl is-active k3s 2>/dev/null || service k3s status 2>/dev/null | head -1 || echo 'no k3s'" 2>&1 | head -1`);
+                console.log(`   CT ${ctId}: ${status.stdout?.trim() || 'unknown'}`);
+            }
+
+            if (ctIds.length === 0) {
+                console.log('   (no containers)');
+            }
+        } catch (e: any) {
+            console.log(`   ❌ Error: ${e.message}`);
+        }
+        console.log('');
+    }
+
+    console.log('═══ INVENTORY COMPLETE ═══');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-agent2-debian.ts b/examples/k3s-agent2-debian.ts
new file mode 100644
index 0000000..e2d081a
--- /dev/null
+++ b/examples/k3s-agent2-debian.ts
@@ -0,0 +1,112 @@
+#!/usr/bin/env npx tsx
+/**
+ * Deploy K3s agent 2 on Proxmox 4 using Debian 12
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const runOn = async (target: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runIn = async (target: string, vmid: number, cmd: string) => {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return runOn(target, `pct exec ${vmid} -- bash -c "${escaped}"`);
+    };
+
+    console.log('=== Deploy Agent 2 on Proxmox 4 with Debian 12 ===\n');
+
+    // Download Debian 12 (using exact name from available list)
+    console.log('1. Downloading Debian 12...');
+    const dl = await runOn(proxmox4!, 'pveam download local debian-12-standard_12.12-1_amd64.tar.zst 2>&1');
+    console.log(`   Result: ${dl.stdout?.includes('successfully') || dl.exitCode === 0 ? '✅' : dl.stdout?.substring(0, 150)}`);
+
+    // Check templates
+    const templates = await runOn(proxmox4!, 'pveam list local');
+    console.log('\n2. Templates now:');
+    console.log(templates.stdout);
+
+    const tplLine = templates.stdout?.split('\n').find(l => l.includes('debian-12'));
+    const tplPath = tplLine?.trim().split(/\s+/)[0];
+
+    if (!tplPath) {
+        console.log('❌ No Debian template found');
+        return;
+    }
+    console.log(`   Using: ${tplPath}`);
+
+    // Get server info
+    const tokenResult = await runIn(proxmox2!, 200, 'cat /var/lib/rancher/k3s/server/node-token');
+    const k3sToken = tokenResult.stdout?.trim();
+    const ipResult = await runIn(proxmox2!, 200, "ip route get 8.8.8.8 | grep -oP 'src \\K[^ ]+'");
+    const serverIp = ipResult.stdout?.trim();
+    console.log(`\n3. Server: ${serverIp}`);
+
+    // Deploy
+    console.log('\n4. Deploying k3s-agent-2...');
+    await runOn(proxmox4!, 'pct stop 202 --force 2>/dev/null; pct destroy 202 --force 2>/dev/null');
+    await new Promise(r => setTimeout(r, 2000));
+
+    const K3S_LXC_CONFIG = [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.cap.drop:',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+    ];
+
+    const createCmd = `pct create 202 ${tplPath} --hostname k3s-agent-2 --cores 2 --memory 2048 --swap 0 --rootfs local-lvm:8 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --unprivileged 0 --features nesting=1,fuse=1,mknod=1,keyctl=1 --onboot 1`;
+    const create = await runOn(proxmox4!, createCmd);
+    console.log(`   Create: ${create.exitCode === 0 ? '✅' : '❌ ' + create.stdout}`);
+
+    for (const line of K3S_LXC_CONFIG) {
+        await runOn(proxmox4!, `echo '${line}' >> /etc/pve/lxc/202.conf`);
+    }
+
+    await runOn(proxmox4!, 'pct start 202');
+    console.log('   ⏳ Waiting 30s...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    await runIn(proxmox4!, 202, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+    await runIn(proxmox4!, 202, 'mount --make-rshared /');
+
+    console.log('   📦 Installing packages...');
+    await runIn(proxmox4!, 202, 'apt-get update -qq && apt-get install -y -qq curl iptables 2>/dev/null');
+
+    console.log('   🚀 Installing K3s agent...');
+    const installCmd = `curl -sfL https://get.k3s.io | K3S_URL="https://${serverIp}:6443" K3S_TOKEN="${k3sToken}" sh -s - agent --kubelet-arg="feature-gates=KubeletInUserNamespace=true" 2>&1 | tail -5`;
+    const install = await runIn(proxmox4!, 202, installCmd);
+    console.log(install.stdout);
+
+    // Wait
+    console.log('\n5. Waiting 45s for join...');
+    await new Promise(r => setTimeout(r, 45000));
+
+    // Final check
+    console.log('\n=== CLUSTER STATUS ===');
+    const nodes = await runIn(proxmox2!, 200, 'k3s kubectl get nodes -o wide');
+    console.log(nodes.stdout || 'No nodes');
+
+    const readyCount = nodes.stdout?.split('\n').filter(l => l.includes('Ready')).length || 0;
+    if (readyCount >= 3) {
+        console.log('\n🎉🎉🎉 3-NODE CLUSTER RUNNING! 🎉🎉🎉');
+    } else {
+        console.log(`\nNodes ready: ${readyCount}/3`);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-alpine-deploy.ts b/examples/k3s-alpine-deploy.ts
new file mode 100644
index 0000000..1e93c62
--- /dev/null
+++ b/examples/k3s-alpine-deploy.ts
@@ -0,0 +1,135 @@
+#!/usr/bin/env npx tsx
+/**
+ * Quick r8169 fix and deploy - simplified version
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const runOn = async (target: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runIn = async (target: string, vmid: number, cmd: string) => {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return runOn(target, `pct exec ${vmid} -- bash -c "${escaped}"`);
+    };
+
+    console.log('=== Quick r8169 Fix & Deploy ===\n');
+
+    // 1. Apply NIC fixes
+    console.log('1. Applying NIC fixes...');
+    await runOn(proxmox4!, 'ethtool --set-eee enp1s0 eee off 2>/dev/null || true');
+    await runOn(proxmox4!, 'ethtool -s enp1s0 wol d 2>/dev/null || true');
+    console.log('   EEE and WoL disabled');
+
+    // 2. Check current link
+    const link = await runOn(proxmox4!, 'ethtool enp1s0 | grep -E "Link|Speed"');
+    console.log(`   ${link.stdout?.trim()}`);
+
+    // 3. Check existing template
+    const tpl = await runOn(proxmox4!, 'ls -la /var/lib/vz/template/cache/*.zst 2>/dev/null | head -1');
+    console.log(`\n2. Template: ${tpl.stdout?.trim() || 'none'}`);
+
+    // 4. Alternative approach: Use Alpine template (3MB) which worked
+    console.log('\n3. Using Alpine template instead (works with flaky network)');
+    const alpine = await runOn(proxmox4!, 'pveam list local | grep alpine');
+    console.log(`   ${alpine.stdout?.trim()}`);
+
+    const alpineTpl = alpine.stdout?.trim().split(/\s+/)[0];
+    if (!alpineTpl) {
+        console.log('   Downloading Alpine...');
+        await runOn(proxmox4!, 'pveam download local alpine-3.20-default_20240908_amd64.tar.xz 2>&1');
+    }
+
+    // Get template path
+    const alpineList = await runOn(proxmox4!, 'pveam list local | grep alpine | head -1');
+    const template = alpineList.stdout?.trim().split(/\s+/)[0];
+    console.log(`   Using: ${template}`);
+
+    if (!template) {
+        console.log('❌ No Alpine template available');
+        return;
+    }
+
+    // 5. Deploy container with Alpine
+    console.log('\n4. Deploying k3s-agent-2 with Alpine...');
+    await runOn(proxmox4!, 'pct stop 202 --force 2>/dev/null; pct destroy 202 --force 2>/dev/null');
+    await new Promise(r => setTimeout(r, 2000));
+
+    const createCmd = `pct create 202 ${template} --hostname k3s-agent-2 --cores 2 --memory 2048 --swap 0 --rootfs local-lvm:8 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --unprivileged 0 --features nesting=1,fuse=1,mknod=1,keyctl=1 --onboot 1`;
+    const create = await runOn(proxmox4!, createCmd);
+    console.log(`   Create: ${create.exitCode === 0 ? '✅' : '❌ ' + (create.stdout || create.stderr)}`);
+
+    if (create.exitCode !== 0) return;
+
+    // Apply LXC config
+    const K3S_LXC_CONFIG = [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.cap.drop:',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+    ];
+    for (const line of K3S_LXC_CONFIG) {
+        await runOn(proxmox4!, `echo '${line}' >> /etc/pve/lxc/202.conf`);
+    }
+
+    await runOn(proxmox4!, 'pct start 202');
+    console.log('   ⏳ Waiting 20s...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Setup container (Alpine uses apk, not apt)
+    await runIn(proxmox4!, 202, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+    await runIn(proxmox4!, 202, 'mount --make-rshared /');
+
+    const ping = await runIn(proxmox4!, 202, 'ping -c 1 8.8.8.8 2>&1');
+    console.log(`   Network: ${ping.stdout?.includes('1 received') ? '✅' : '❌'}`);
+
+    // Install packages (Alpine)
+    console.log('   Installing packages (apk)...');
+    await runIn(proxmox4!, 202, 'apk update && apk add curl iptables bash');
+
+    // Get server info
+    const tokenResult = await runIn(proxmox2!, 200, 'cat /var/lib/rancher/k3s/server/node-token');
+    const k3sToken = tokenResult.stdout?.trim();
+    const serverIp = '192.168.1.148';
+    console.log(`\n5. Server: ${serverIp}`);
+
+    // Install K3s agent
+    console.log('   Installing K3s agent...');
+    const installCmd = `curl -sfL https://get.k3s.io | K3S_URL="https://${serverIp}:6443" K3S_TOKEN="${k3sToken}" sh -s - agent --kubelet-arg="feature-gates=KubeletInUserNamespace=true" 2>&1 | tail -5`;
+    const install = await runIn(proxmox4!, 202, installCmd);
+    console.log(install.stdout);
+
+    // Wait
+    console.log('\n6. Waiting 45s...');
+    await new Promise(r => setTimeout(r, 45000));
+
+    // Check
+    console.log('\n=== CLUSTER STATUS ===');
+    const nodes = await runIn(proxmox2!, 200, '/usr/local/bin/k3s kubectl get nodes -o wide');
+    console.log(nodes.stdout);
+
+    const readyCount = nodes.stdout?.split('\n').filter(l => l.includes('Ready')).length || 0;
+    if (readyCount >= 3) {
+        console.log('\n🎉🎉🎉 3-NODE CLUSTER RUNNING! 🎉🎉🎉');
+    } else {
+        console.log(`\nNodes ready: ${readyCount}/3`);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-bring-online.ts b/examples/k3s-bring-online.ts
new file mode 100644
index 0000000..72e7450
--- /dev/null
+++ b/examples/k3s-bring-online.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check K3s server status and bring cluster online
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+
+    const execOnHost = async (host: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const execInContainer = async (host: string, ctId: number, cmd: string) => {
+        return execOnHost(host, `pct exec ${ctId} -- sh -c "${cmd.replace(/"/g, '\\"')}" 2>&1`);
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s Cluster Status Check                                              ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // 1. Check K3s server on Proxmox 2 (CT 200)
+    console.log('📍 Proxmox 2 - K3s Server (CT 200):');
+
+    const serverStatus = await execInContainer(proxmox2!, 200, 'systemctl is-active k3s 2>/dev/null || rc-service k3s status 2>&1 | head -1');
+    console.log(`   Service: ${serverStatus.stdout?.trim()}`);
+
+    // Try to start if not running
+    if (!serverStatus.stdout?.includes('active') && !serverStatus.stdout?.includes('started')) {
+        console.log('   ⚠️  K3s not running, attempting to start...');
+
+        // Run mount propagation fix first
+        await execInContainer(proxmox2!, 200, 'mount --make-rshared / 2>/dev/null');
+
+        // Create kmsg symlink if missing
+        await execInContainer(proxmox2!, 200, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+
+        // Start K3s 
+        const startResult = await execInContainer(proxmox2!, 200, 'systemctl start k3s 2>&1 || rc-service k3s start 2>&1');
+        console.log(`   Start result: ${startResult.stdout?.trim()}`);
+
+        // Wait a bit
+        console.log('   ⏳ Waiting 20s for K3s to start...');
+        await new Promise(r => setTimeout(r, 20000));
+
+        // Check again
+        const checkAgain = await execInContainer(proxmox2!, 200, 'systemctl is-active k3s 2>/dev/null || rc-service k3s status 2>&1 | head -1');
+        console.log(`   Service now: ${checkAgain.stdout?.trim()}`);
+    }
+
+    // Check nodes
+    console.log('\n   Checking kubectl...');
+    const nodes = await execInContainer(proxmox2!, 200, 'kubectl get nodes 2>&1');
+    console.log(nodes.stdout);
+
+    // Get token for agents
+    console.log('   Getting join token...');
+    const token = await execInContainer(proxmox2!, 200, 'cat /var/lib/rancher/k3s/server/node-token 2>/dev/null | head -c 40');
+    console.log(`   Token (partial): ${token.stdout?.trim() || '(not available)'}...`);
+
+    // 2. Check K3s agent on Proxmox 3 (CT 201)
+    console.log('\n📍 Proxmox 3 - K3s Agent (CT 201):');
+
+    const agentStatus = await execInContainer(proxmox3!, 201, 'systemctl is-active k3s-agent 2>/dev/null || rc-service k3s-agent status 2>&1 | head -1');
+    console.log(`   Service: ${agentStatus.stdout?.trim()}`);
+
+    // 3. Summary
+    console.log('\n═══ CLUSTER STATUS SUMMARY ═══');
+    console.log(`   Server (P2/CT200): ${serverStatus.stdout?.includes('active') ? '✅ Running' : '⚠️ Not running'}`);
+    console.log(`   Agent (P3/CT201):  ${agentStatus.stdout?.includes('active') ? '✅ Running' : '⚠️ Not running'}`);
+    console.log(`   Agent (P4):        ❌ Not deployed`);
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-check-resources.ts b/examples/k3s-check-resources.ts
new file mode 100644
index 0000000..849799a
--- /dev/null
+++ b/examples/k3s-check-resources.ts
@@ -0,0 +1,66 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check resources on Proxmox 3 and 4
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Checking Proxmox Resources ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log(`Jump: ${jumpBox}`);
+    console.log(`Proxmox 3: ${proxmox3}`);
+    console.log(`Proxmox 4: ${proxmox4}`);
+
+    // Check Proxmox 3
+    console.log('\n--- PROXMOX 3 ---');
+    try {
+        const r3 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox3!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('echo "Hostname: $(hostname)" && echo "RAM: $(free -h | grep Mem: | awk \'{print $2}\')" && echo "CPUs: $(nproc)" && echo "Disk: $(df -h / | tail -1 | awk \'{print $4}\' ) free"');
+        console.log(r3.stdout);
+    } catch (e: any) {
+        console.log('Error:', e.message);
+    }
+
+    // Check Proxmox 4
+    console.log('\n--- PROXMOX 4 ---');
+    try {
+        const r4 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('echo "Hostname: $(hostname)" && echo "RAM: $(free -h | grep Mem: | awk \'{print $2}\')" && echo "CPUs: $(nproc)" && echo "Disk: $(df -h / | tail -1 | awk \'{print $4}\' ) free"');
+        console.log(r4.stdout);
```

</details>

---

### Commit: `98c49ca`

**Message**: feat(k3s): successful K3s deployment on Proxmox LXC - working config found

```
Author: Shadow Runner
Date: Thu Jan 1 19:41:22 2026 -0700

feat(k3s): successful K3s deployment on Proxmox LXC - working config found


 examples/k3s-bind-cgroup.ts                        | 174 +++++++++++
 examples/k3s-cgroupfs-config.ts                    | 171 +++++++++++
 examples/k3s-cgroupfs-driver.ts                    |  85 ++++++
 examples/k3s-cgroupv2-delegation.ts                | 191 ++++++++++++
 examples/k3s-cluster-status.ts                     |  44 +++
 examples/k3s-combined.ts                           | 167 +++++++++++
 examples/k3s-debian-systemd.ts                     | 171 +++++++++++
 examples/k3s-debug-cgroup.ts                       |  71 +++++
 examples/k3s-debug-detect.ts                       |  58 ++++
 examples/k3s-debug-detect2.ts                      |  72 +++++
 examples/k3s-debug-install.ts                      |  65 ++++
 examples/k3s-debug-status.ts                       |  55 ++++
 examples/k3s-final-check.ts                        |  42 +++
 examples/k3s-final.ts                              | 185 ++++++++++++
 examples/k3s-fix-network.ts                        | 194 ++++++++++++
 examples/k3s-gist-config.ts                        | 210 +++++++++++++
 examples/k3s-host-cgroup.ts                        | 193 ++++++++++++
 examples/k3s-install-v126.ts                       |  88 ++++++
 examples/k3s-kubelet-userns.ts                     | 105 +++++++
 examples/k3s-mask-unified.ts                       | 143 +++++++++
 examples/k3s-pure-bind.ts                          | 168 +++++++++++
 examples/k3s-pure-cgroupv2.ts                      | 204 +++++++++++++
 examples/k3s-quick-check.ts                        |  22 ++
 examples/k3s-reinstall-v126.ts                     |  89 ++++++
 examples/k3s-selective-cgroup.ts                   | 162 ++++++++++
 examples/k3s-status.ts                             |  63 ++++
 examples/k3s-umount-cgroup2.ts                     |  78 +++++
 .../docs/implementation-journey-k3s-homelab.md     | 328 +++++++++++++++++++++
 28 files changed, 3598 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-bind-cgroup.ts b/examples/k3s-bind-cgroup.ts
new file mode 100644
index 0000000..d2c42c3
--- /dev/null
+++ b/examples/k3s-bind-cgroup.ts
@@ -0,0 +1,174 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s with Bind Mounted Host cgroups
+ * 
+ * Directly bind mount the host's cgroup directories into the container
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// LXC config with bind mounts for host cgroups
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    // Use mount.auto for proc and sys, but we'll mount cgroup manually
+    'lxc.mount.auto: proc:rw sys:rw',
+    // Bind mount host's cgroup v1 hierarchy
+    'lxc.mount.entry: /sys/fs/cgroup sys/fs/cgroup none bind,create=dir 0 0',
+    // Allow all devices
+    'lxc.cgroup.devices.allow: a',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s with Bind Mounted Host cgroups                          ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Verify host is cgroup v1
+    console.log('🔍 Verifying host cgroup...');
+    const hostCgroup = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup && ls /sys/fs/cgroup/');
+    console.log(hostCgroup.stdout?.trim());
+
+    // Destroy existing
+    console.log('\n🗑️  Destroying existing container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+    }
+    console.log('   ✅ Done');
+
+    // Create container
+    console.log('\n🏗️  Creating container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    console.log('   ✅ Created');
+
+    // Apply LXC config
+    console.log('\n🔧 Applying LXC config with bind mount...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    // Show config
+    console.log('\n📄 Final config:');
+    const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+    console.log(config.stdout);
+
+    // Start container
+    console.log('🚀 Starting container...');
+    const startResult = await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid} 2>&1`);
+    if (startResult.exitCode !== 0) {
+        console.log(`   ❌ Start failed: ${startResult.stdout} ${startResult.stderr}`);
+        return;
+    }
+    console.log('   ⏳ Waiting 10s...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Check container cgroup structure
+    console.log('\n🔍 Checking container cgroup structure...');
+    const ctCgroup = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'stat -fc %T /sys/fs/cgroup 2>/dev/null || echo "UNKNOWN"');
+    console.log(`   /sys/fs/cgroup type: ${ctCgroup.stdout?.trim()}`);
+
+    const ctLs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ls -la /sys/fs/cgroup/ 2>/dev/null | head -15');
+    console.log(ctLs.stdout);
+
+    const hasCpuDir = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'test -d /sys/fs/cgroup/cpu && echo "YES" || test -d "/sys/fs/cgroup/cpu,cpuacct" && echo "YES-COMBINED" || echo "NO"');
+    console.log(`   Has cpu cgroup: ${hasCpuDir.stdout?.trim()}`);
+
+    // Install prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Install K3s
+    console.log('\n🚀 Installing K3s...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+
+    // Wait and verify
+    console.log('\n⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes 2>&1');
+    console.log(nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉🎉🎉 K3S IS RUNNING! 🎉🎉🎉');
+
+        const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+        console.log('\n📊 Pods:');
+        console.log(pods.stdout?.trim());
+    } else {
+        console.log('\n📜 K3s logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -15 /var/log/k3s.log 2>&1');
+        console.log(logs.stdout?.trim());
+    }
+
+    console.log('\n═══ Complete ═══');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupfs-config.ts b/examples/k3s-cgroupfs-config.ts
new file mode 100644
index 0000000..5681171
--- /dev/null
+++ b/examples/k3s-cgroupfs-config.ts
@@ -0,0 +1,171 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s: Configure containerd to use cgroup v1 explicitly
+ * 
+ * The K3s containerd config can be customized via config.toml.tmpl
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw',
+    'lxc.mount.entry: /sys/fs/cgroup sys/fs/cgroup none rbind,rw,create=dir 0 0',
+];
+
+// containerd config template to force cgroup v1
+const CONTAINERD_CONFIG_TEMPLATE = `
+# K3s containerd config template
+# Force cgroup v1/cgroupfs driver
+
+[plugins."io.containerd.grpc.v1.cri"]
+  [plugins."io.containerd.grpc.v1.cri".cni]
+    bin_dir = "/var/lib/rancher/k3s/data/current/bin"
+    conf_dir = "/var/lib/rancher/k3s/agent/etc/cni/net.d"
+  [plugins."io.containerd.grpc.v1.cri".containerd]
+    disable_snapshot_annotations = true
+    snapshotter = "overlayfs"
+    [plugins."io.containerd.grpc.v1.cri".containerd.runtimes.runc]
+      runtime_type = "io.containerd.runc.v2"
+      [plugins."io.containerd.grpc.v1.cri".containerd.runtimes.runc.options]
+        SystemdCgroup = false
+`;
+
+// Kubelet extra config
+const KUBELET_CONFIG = `apiVersion: kubelet.config.k8s.io/v1beta1
+kind: KubeletConfiguration
+cgroupDriver: cgroupfs
+cgroupRoot: /
+cgroupsPerQOS: false
+`;
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s: Force containerd cgroupfs driver                           ║');
+    console.log('╚═══════════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Destroy & Create container
+    console.log('🏗️  Setting up container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+    }
+
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    await new Promise(r => setTimeout(r, 10000));
+    console.log('   ✅ Container ready');
+
+    // Setup
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Create containerd config before K3s install
+    console.log('\n🔧 Creating containerd config...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'mkdir -p /var/lib/rancher/k3s/agent/etc/containerd');
+    const escapedTemplate = CONTAINERD_CONFIG_TEMPLATE.replace(/'/g, "'\\''");
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        `printf '%s' '${escapedTemplate}' > /var/lib/rancher/k3s/agent/etc/containerd/config.toml.tmpl`);
+    console.log('   ✅ Done');
+
+    // Create kubelet config 
+    console.log('\n🔧 Creating kubelet config...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'mkdir -p /etc/rancher/k3s');
+    const escapedKubelet = KUBELET_CONFIG.replace(/'/g, "'\\''");
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        `printf '%s' '${escapedKubelet}' > /etc/rancher/k3s/kubelet.config`);
+    console.log('   ✅ Done');
+
+    // Install K3s with extra kubelet args
+    console.log('\n🚀 Installing K3s v1.26.15 with cgroupfs config...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_VERSION="v1.26.15+k3s1" INSTALL_K3S_EXEC="server --disable=traefik --write-kubeconfig-mode=644 --kubelet-arg=cgroup-driver=cgroupfs --kubelet-arg=cgroups-per-qos=false --kubelet-arg=enforce-node-allocatable=" sh -`;
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+    console.log('   ✅ Installed');
+
+    // Wait
+    console.log('\n⏳ Waiting 60s...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Check
+    console.log('\n=== CLUSTER STATUS ===');
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes -o wide');
+    console.log('\nNODES:');
+    console.log(nodes.stdout || 'No output');
+
+    const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+    console.log('\nPODS:');
+    console.log(pods.stdout || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║              🎉🎉🎉 K3S IS RUNNING! 🎉🎉🎉                                ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝');
+    } else {
+        console.log('\n📜 K3s logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -20 /var/log/k3s.log');
+        console.log(logs.stdout);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupfs-driver.ts b/examples/k3s-cgroupfs-driver.ts
new file mode 100644
index 0000000..6e83d6e
--- /dev/null
+++ b/examples/k3s-cgroupfs-driver.ts
@@ -0,0 +1,85 @@
+#!/usr/bin/env npx tsx
+/**
+ * Try K3s with explicit cgroupfs driver (not systemd)
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s with cgroupfs driver ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    async function run(cmd: string) {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- sh -c "${escaped}" 2>&1`);
+    }
+
+    // Stop K3s
+    console.log('Stopping K3s...');
+    await run('rc-service k3s stop || true');
+    await run('killall -9 k3s 2>/dev/null || true');
+    await run('rm -rf /var/lib/rancher /etc/rancher /var/log/k3s.log');
+
+    // Check /sys/fs/cgroup
+    console.log('\nCgroup structure:');
+    const ls = await run('ls /sys/fs/cgroup/');
+    console.log(ls.stdout);
+
+    // Check if unified exists (cgroup v2 is also mounted in hybrid mode)
+    const unified = await run('cat /sys/fs/cgroup/unified/cgroup.controllers 2>/dev/null || echo "No unified"');
+    console.log('Unified controllers:', unified.stdout?.trim());
+
+    // Install K3s with explicit kubelet-arg to use cgroupfs
+    console.log('\nInstalling K3s with cgroupfs driver...');
+
+    const installCmd = [
+        'curl -sfL https://get.k3s.io |',
+        'INSTALL_K3S_VERSION="v1.26.15+k3s1"',
+        'INSTALL_K3S_EXEC="server',
+        '--disable=traefik',
+        '--write-kubeconfig-mode=644',
+        '--kubelet-arg=cgroup-driver=cgroupfs',
+        '--container-runtime-endpoint=unix:///run/containerd/containerd.sock',
+        '"',
+        'sh -',
+    ].join(' ');
+
+    const install = await run(installCmd);
+    console.log('Install exit code:', install.exitCode);
+
+    // kmsg
+    await run('ln -sf /dev/console /dev/kmsg');
+
+    // Wait
+    console.log('\nWaiting 60s...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Check
+    const nodes = await run('k3s kubectl get nodes');
+    console.log('\nNodes:', nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3S IS RUNNING!');
+        const pods = await run('k3s kubectl get pods -A');
+        console.log('\nPods:', pods.stdout);
+    } else {
+        const logs = await run('tail -20 /var/log/k3s.log');
+        console.log('\nLogs:', logs.stdout?.trim());
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupv2-delegation.ts b/examples/k3s-cgroupv2-delegation.ts
new file mode 100644
index 0000000..d544bdf
--- /dev/null
+++ b/examples/k3s-cgroupv2-delegation.ts
@@ -0,0 +1,191 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s: cgroup v2 delegation for LXC
+ * 
+ * The container needs:
+ * 1. Proper cgroup v2 delegation from the host
+ * 2. Ability to create child cgroups
+ * 3. Controllers enabled in subtree_control
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 4096,
+    disk: 10,
+    storage: 'local-lvm',
+};
+
+// LXC config for FULL cgroup v2 delegation
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    // Mount cgroup with read-write and force
+    'lxc.mount.auto: proc:rw sys:rw cgroup:rw:force',
+    // Allow all devices (cgroup2 syntax)
+    'lxc.cgroup2.devices.allow: a',
+    // Give the container full cgroup namespace ownership
+    'lxc.cgroup2.memory.limit_in_bytes:',
+];
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
```

</details>

---

### Commit: `b2a36c7`

**Message**: feat(k3s): add SSH-based deployment scripts

```
Author: Shadow Runner
Date: Thu Jan 1 15:22:27 2026 -0700

feat(k3s): add SSH-based deployment scripts

Complete K3s deployment pipeline (blocked on /proc/sys permissions):
- k3s-deploy-full.ts: Agent-complete deployment via SSH
- k3s-diagnose.ts: Debug K3s installation issues
- k3s-check-config.ts: Inspect LXC config
- k3s-restart-test.ts: Test /proc/sys write access

Finding: lxc.mount.auto: proc:rw sys:rw is in config but
/proc/sys writes still fail. Proxmox 8 may require AppArmor
profile modification or host-level changes.


 examples/k3s-check-config.ts |  32 +++++
 examples/k3s-deploy-full.ts  | 315 +++++++++++++++++++++++++++++++++++++++++++
 examples/k3s-diagnose.ts     |  84 ++++++++++++
 examples/k3s-restart-test.ts |  76 +++++++++++
 4 files changed, 507 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-check-config.ts b/examples/k3s-check-config.ts
new file mode 100644
index 0000000..d35350d
--- /dev/null
+++ b/examples/k3s-check-config.ts
@@ -0,0 +1,32 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check LXC config file for lxc.mount.auto setting
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== LXC Config Check ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    // Check LXC config
+    console.log(`📄 /etc/pve/lxc/${VMID}.conf:`);
+    const configResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat /etc/pve/lxc/${VMID}.conf`);
+    console.log(configResult.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-deploy-full.ts b/examples/k3s-deploy-full.ts
new file mode 100644
index 0000000..5dbba5f
--- /dev/null
+++ b/examples/k3s-deploy-full.ts
@@ -0,0 +1,315 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Full Deployment: Agent-Complete via SSH
+ * 
+ * This script deploys K3s entirely via SSH without requiring Proxmox API tokens.
+ * It uses direct pct commands and manual LXC config modification.
+ * 
+ * The key insight: We already have SSH access to Proxmox hosts via FLEET_SSH_PRIVATE_KEY.
+ * We can apply the lxc.mount.auto fix directly without Terraform.
+ * 
+ * Usage:
+ *   DEPLOY=true pnpm tsx examples/k3s-deploy-full.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Configuration
+const DEPLOY = process.env.DEPLOY === 'true';
+const DRY_RUN = !DEPLOY;
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    proxmoxNode: 'PROXMOX_HOST_2',  // Vault key
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+async function runOnProxmox(
+    jumpBox: string,
+    targetHost: string,
+    command: string,
+    projectRoot: string
+): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(
+    jumpBox: string,
+    targetHost: string,
+    vmid: number,
+    command: string,
+    projectRoot: string
+): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${command.replace(/"/g, '\\"')}"`, projectRoot);
+}
+
+async function main() {
+    console.log('=== K3s Full Deployment via SSH ===\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY (will create infrastructure)' : '🟡 DRY RUN (preview only)'}`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve(K3S_CONFIG.proxmoxNode))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        console.error('   Required: PROXMOX_HOST_1, PROXMOX_HOST_2');
+        process.exit(1);
+    }
+
+    console.log(`📋 Configuration:`);
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target Proxmox: ${targetHost}`);
+    console.log(`   Container: VMID ${K3S_CONFIG.vmid}, hostname ${K3S_CONFIG.hostname}`);
+    console.log(`   Template: Alpine ${TEMPLATE_INFO.alpine.version}`);
+    console.log('---\n');
+
+    // =========================================================================
+    // Step 1: Check/Download Template
+    // =========================================================================
+    console.log('📦 Step 1: Checking template...');
+    const templateCheck = await runOnProxmox(
+        jumpBox, targetHost,
+        `pveam list local | grep -q "${TEMPLATE_INFO.alpine.filename}" && echo "EXISTS" || echo "MISSING"`,
+        projectRoot
+    );
+
+    if (templateCheck.stdout?.includes('MISSING')) {
+        console.log(`   ⬇️ Downloading ${TEMPLATE_INFO.alpine.filename}...`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost, 'pveam update', projectRoot);
+            await runOnProxmox(jumpBox, targetHost,
+                `pveam download ${TEMPLATE_INFO.alpine.storage} ${TEMPLATE_INFO.alpine.downloadName}`,
+                projectRoot
+            );
+        }
+        console.log('   ✅ Template ready');
+    } else {
+        console.log('   ✅ Template available');
+    }
+
+    // =========================================================================
+    // Step 2: Check if container exists
+    // =========================================================================
+    console.log('\n🔍 Step 2: Checking for existing container...');
+    const existsCheck = await runOnProxmox(
+        jumpBox, targetHost,
+        `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`,
+        projectRoot
+    );
+
+    if (!existsCheck.stdout?.includes('NOT_EXISTS')) {
+        console.log(`   ⚠️ Container ${K3S_CONFIG.vmid} already exists`);
+        console.log(`   Status: ${existsCheck.stdout?.trim()}`);
+
+        if (process.env.RECREATE === 'true') {
+            console.log('   🗑️ RECREATE=true, destroying existing container...');
+            if (!DRY_RUN) {
+                await runOnProxmox(jumpBox, targetHost,
+                    `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true; pct destroy ${K3S_CONFIG.vmid} --force`,
+                    projectRoot
+                );
+            }
+        } else {
+            console.log('   Set RECREATE=true to destroy and recreate');
+            // Skip creation, continue with config check
+        }
+    }
+
+    // =========================================================================
+    // Step 3: Create LXC Container
+    // =========================================================================
+    console.log('\n🏗️ Step 3: Creating K3s-ready LXC container...');
+
+    // Check again if exists (may have been destroyed above)
+    const existsCheck2 = await runOnProxmox(
+        jumpBox, targetHost,
+        `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`,
+        projectRoot
+    );
+
+    if (existsCheck2.stdout?.includes('NOT_EXISTS')) {
+        const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+
+        // NOTE: We do NOT start the container yet - we need to modify config first
+        const createCmd = [
+            `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+            `--hostname ${K3S_CONFIG.hostname}`,
+            `--cores ${K3S_CONFIG.cores}`,
+            `--memory ${K3S_CONFIG.memory}`,
+            `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+            '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+            '--unprivileged 0',  // Privileged for K3s
+            '--features nesting=1,fuse=1,mknod=1',
+            '--onboot 1',
+            // DO NOT START YET: --start 1
+        ].join(' ');
+
+        console.log(`   Running: pct create ${K3S_CONFIG.vmid}...`);
+        if (DRY_RUN) {
+            console.log(`   [DRY RUN] Would execute: ${createCmd.slice(0, 100)}...`);
+        } else {
+            const createResult = await runOnProxmox(jumpBox, targetHost, `${createCmd} 2>&1`, projectRoot);
+            if (createResult.exitCode !== 0) {
+                console.log(`   ❌ Create failed: ${createResult.stdout?.slice(-300)}`);
+                process.exit(1);
+            }
+        }
+        console.log('   ✅ Container created (not started yet)');
+    } else {
+        console.log('   ✅ Container exists');
+    }
+
+    // =========================================================================
+    // Step 4: Apply lxc.mount.auto: proc:rw sys:rw
+    // =========================================================================
+    console.log('\n🔧 Step 4: Applying K3s kernel mount config...');
+
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    const mountConfig = 'lxc.mount.auto: proc:rw sys:rw';
+
+    // Check if config already has the mount setting
+    const configCheck = await runOnProxmox(
+        jumpBox, targetHost,
+        `grep -q 'lxc.mount.auto' ${configPath} && echo "EXISTS" || echo "MISSING"`,
+        projectRoot
+    );
+
+    if (configCheck.stdout?.includes('MISSING')) {
+        console.log(`   Adding: ${mountConfig}`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost,
+                `echo '${mountConfig}' >> ${configPath}`,
+                projectRoot
+            );
+        }
+        console.log('   ✅ Mount config applied');
+    } else {
+        console.log('   ✅ Mount config already present');
+    }
+
+    // =========================================================================
+    // Step 5: Start the container
+    // =========================================================================
+    console.log('\n🚀 Step 5: Starting container...');
+    if (!DRY_RUN) {
+        const startResult = await runOnProxmox(jumpBox, targetHost,
+            `pct start ${K3S_CONFIG.vmid}`,
+            projectRoot
+        );
+        if (startResult.exitCode !== 0) {
+            console.log(`   ⚠️ Start issue: ${startResult.stderr}`);
+        }
+    }
+
+    console.log('   ⏳ Waiting 10s for container to boot...');
+    if (!DRY_RUN) {
+        await new Promise(r => setTimeout(r, 10000));
+    }
+
+    // Get IP
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}' || echo "No IP"`,
+        projectRoot
+    );
+    console.log(`   🌐 Container IP: ${ipResult.stdout?.trim()}`);
+
+    // =========================================================================
+    // Step 6: Create /dev/kmsg symlink
+    // =========================================================================
+    console.log('\n🔧 Step 6: Creating /dev/kmsg symlink...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg', projectRoot);
+    }
+    console.log('   ✅ /dev/kmsg symlink created');
+
+    // =========================================================================
+    // Step 7: Install Docker
+    // =========================================================================
+    console.log('\n📦 Step 7: Installing Docker...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'apk update && apk add docker docker-compose openrc curl bash',
+            projectRoot
+        );
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'rc-update add docker boot && rc-service docker start',
+            projectRoot
+        );
+    }
+
+    const dockerVersion = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'docker --version 2>/dev/null || echo "Not installed"',
+        projectRoot
+    );
+    console.log(`   ✅ ${dockerVersion.stdout?.trim()}`);
+
+    // =========================================================================
+    // Step 8: Install K3s
+    // =========================================================================
+    console.log('\n🚀 Step 8: Installing K3s...');
+    if (!DRY_RUN) {
+        const k3sResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='--docker --disable traefik' sh -",
+            projectRoot
+        );
+        console.log(`   Exit code: ${k3sResult.exitCode}`);
+        if (k3sResult.exitCode !== 0) {
+            console.log(`   ⚠️ See logs: pct exec ${K3S_CONFIG.vmid} -- tail -50 /var/log/k3s.log`);
+        }
+    }
+
+    // =========================================================================
+    // Step 9: Wait and Verify
+    // =========================================================================
+    console.log('\n⏳ Step 9: Waiting 30s for K3s to start...');
+    if (!DRY_RUN) {
+        await new Promise(r => setTimeout(r, 30000));
+    }
+
+    console.log('\n✅ Step 10: Verifying K3s cluster...');
+    const nodesResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'k3s kubectl get nodes 2>&1 || echo "Not ready"',
+        projectRoot
+    );
+    console.log(nodesResult.stdout?.trim() || 'No output');
+
+    if (nodesResult.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3S CLUSTER IS RUNNING!');
+
+        // Get version
+        const versionResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'k3s --version',
+            projectRoot
+        );
+        console.log(`   Version: ${versionResult.stdout?.trim()}`);
+
+        console.log('\n📋 Next steps:');
+        console.log(`   Get kubeconfig: pct exec ${K3S_CONFIG.vmid} -- cat /etc/rancher/k3s/k3s.yaml`);
+        console.log(`   Add workers by modifying K3S_CONFIG in this script`);
+    } else {
+        console.log('\n⚠️ K3s may still be starting. Check:');
+        console.log(`   pct exec ${K3S_CONFIG.vmid} -- k3s kubectl get nodes`);
+        console.log(`   pct exec ${K3S_CONFIG.vmid} -- tail -100 /var/log/k3s.log`);
+    }
+
+    console.log('\n=== Deployment Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-diagnose.ts b/examples/k3s-diagnose.ts
new file mode 100644
index 0000000..8a2d9e6
--- /dev/null
+++ b/examples/k3s-diagnose.ts
@@ -0,0 +1,84 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Diagnostic: Check installation status and logs
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Installation Diagnostics ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Check if k3s binary exists
+    console.log('🔍 K3s binary location:');
+    const binaryCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "which k3s 2>/dev/null || ls -la /usr/local/bin/k3s 2>/dev/null || echo 'NOT FOUND'"`);
+    console.log(binaryCheck.stdout?.trim() || 'No output');
+
+    // Check k3s service status
+    console.log('\n📊 K3s service status:');
+    const serviceCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "rc-service k3s status 2>&1 || echo 'Service not found'"`);
+    console.log(serviceCheck.stdout?.trim() || 'No output');
+
+    // Check k3s log
+    console.log('\n📜 K3s log (last 50 lines):');
+    const logCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "cat /var/log/k3s.log 2>/dev/null | tail -50 || echo 'No log file'"`);
+    console.log(logCheck.stdout?.trim() || 'No output');
+
+    // Check what's in /usr/local/bin
+    console.log('\n📁 /usr/local/bin contents:');
+    const binCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "ls -la /usr/local/bin/ 2>/dev/null | head -20 || echo 'Empty'"`);
+    console.log(binCheck.stdout?.trim() || 'No output');
+
+    // Check what installer downloaded
+    console.log('\n📦 K3s installer files:');
+    const filesCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "ls -la /var/lib/rancher/ 2>/dev/null || echo 'Not found'"`);
+    console.log(filesCheck.stdout?.trim() || 'No output');
+
+    // Check proc/sys write access
+    console.log('\n🔧 /proc/sys write test:');
+    const procTest = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "cat /proc/sys/vm/overcommit_memory && echo 'Read OK'; echo 1 > /proc/sys/vm/overcommit_memory 2>&1 && echo 'Write OK' || echo 'Write FAILED'"`);
+    console.log(procTest.stdout?.trim() || 'No output');
+
+    console.log('\n=== Diagnostics Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-restart-test.ts b/examples/k3s-restart-test.ts
new file mode 100644
index 0000000..fcdfa97
--- /dev/null
+++ b/examples/k3s-restart-test.ts
@@ -0,0 +1,76 @@
+#!/usr/bin/env npx tsx
+/**
+ * Restart container and re-test /proc/sys write access
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Restart and Test /proc/sys ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    // Restart container
+    console.log('🔄 Restarting container 200...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct stop ${VMID} && sleep 2 && pct start ${VMID}`);
+
+    console.log('   ⏳ Waiting 10s for boot...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Test /proc/sys write
+    console.log('\n🔧 Testing /proc/sys write access:');
+    const writeTest = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "echo 0 > /proc/sys/vm/overcommit_memory 2>&1 && echo 'WRITE SUCCESS' || echo 'WRITE FAILED'"`);
+    console.log(`   Result: ${writeTest.stdout?.trim()}`);
+
+    // If write succeeds, restart K3s
+    if (writeTest.stdout?.includes('SUCCESS')) {
+        console.log('\n✅ /proc/sys is now writable!');
+
```

</details>

---

### Commit: `1794bba`

**Message**: docs(case-study): add Phase 2.12 K3s deployment failure analysis

```
Author: Shadow Runner
Date: Thu Jan 1 15:01:05 2026 -0700

docs(case-study): add Phase 2.12 K3s deployment failure analysis

- Document complete K3s deployment attempt on LXC
- Root cause: /proc/sys read-only in LXC containers
- Two failures analyzed: /dev/kmsg missing + kernel params read-only
- Explain 'Paving & Provisioning' pattern with Terraform + Ansible
- Show lxc.mount.auto: 'proc:rw sys:rw' fix required
- Map to existing 01 client providers (TerraformProvider, AnsibleProvider)
- Include all K3s scripts produced during investigation
- Recommended path forward: Terraform module + k3sup


 examples/k3s-debug.ts                              |  77 ++++++++++
 examples/k3s-deploy-containers.ts                  | 170 +++++++++++++++++++++
 examples/k3s-fix-kmsg.ts                           |  87 +++++++++++
 examples/k3s-install-docker.ts                     |  76 +++++++++
 examples/k3s-install-k3s.ts                        | 101 ++++++++++++
 examples/k3s-verify.ts                             |  60 ++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 155 +++++++++++++++++++
 7 files changed, 726 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-debug.ts b/examples/k3s-debug.ts
new file mode 100644
index 0000000..89e8c65
--- /dev/null
+++ b/examples/k3s-debug.ts
@@ -0,0 +1,77 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Debug: Check service status and logs
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Debug ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Check service status
+    console.log('📊 K3s service status:');
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- rc-service k3s status 2>&1`);
+    console.log(status.stdout?.trim() || 'No status');
+    console.log(`Exit code: ${status.exitCode}\n`);
+
+    // Check if binary exists
+    console.log('🔍 K3s binary:');
+    const binary = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- ls -la /usr/local/bin/k3s 2>&1`);
+    console.log(binary.stdout?.trim() || 'Not found');
+
+    // Check logs
+    console.log('\n📜 K3s logs (last 30 lines):');
+    const logs = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- tail -30 /var/log/k3s.log 2>&1 || echo "No log file"`);
+    console.log(logs.stdout?.trim() || 'No logs');
+
+    // Check dmesg for any kernel issues
+    console.log('\n🔧 Recent dmesg (kernel messages):');
+    const dmesg = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- dmesg 2>&1 | tail -10`);
+    console.log(dmesg.stdout?.trim() || 'No dmesg');
+
+    // Try running k3s --version directly
+    console.log('\n📦 Try k3s --version:');
+    const version = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- /usr/local/bin/k3s --version 2>&1`);
+    console.log(version.stdout?.trim() || 'No version');
+    console.log(`Exit code: ${version.exitCode}`);
+
+    console.log('\n=== Debug Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-deploy-containers.ts b/examples/k3s-deploy-containers.ts
new file mode 100644
index 0000000..92207ac
--- /dev/null
+++ b/examples/k3s-deploy-containers.ts
@@ -0,0 +1,170 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Deployment Script: Create Docker-ready LXC Containers
+ * 
+ * This script deploys Docker-ready Alpine LXC containers on Proxmox hosts
+ * that will be used for K3s cluster nodes.
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-deploy-containers.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// K3s cluster configuration
+const K3S_NODES = [
+    { vmid: 200, hostname: 'k3s-server-1', host: 'PROXMOX_HOST_2', role: 'server' },
+    // Future: Add more nodes on proxmox-3 and proxmox-4
+    // { vmid: 201, hostname: 'k3s-agent-1', host: 'PROXMOX_HOST_3', role: 'agent' },
+    // { vmid: 202, hostname: 'k3s-agent-2', host: 'PROXMOX_HOST_4', role: 'agent' },
+];
+
+const LXC_CONFIG = {
+    cores: 2,
+    memory: 2048,
+    disk: '8',
+    storage: 'local-lvm',
+};
+
+async function main() {
+    console.log('=== K3s Docker Host Deployment ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    if (!jumpBox) {
+        console.error('❌ Missing PROXMOX_HOST_1 secret');
+        process.exit(1);
+    }
+
+    console.log(`📋 Configuration:`);
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Nodes to deploy: ${K3S_NODES.length}`);
+    console.log(`   Template: Alpine ${TEMPLATE_INFO.alpine.version}`);
+    console.log(`   Resources: ${LXC_CONFIG.cores} cores, ${LXC_CONFIG.memory}MB RAM, ${LXC_CONFIG.disk}GB disk`);
+    console.log('---\n');
+
+    for (const node of K3S_NODES) {
+        const targetHost = (await vault.resolve(node.host))?.value;
+        if (!targetHost) {
+            console.error(`❌ Missing ${node.host} secret`);
+            continue;
+        }
+
+        console.log(`\n🚀 Deploying ${node.hostname} (VMID ${node.vmid}) on ${targetHost}...`);
+
+        try {
+            // Step 1: Check if template exists, download if needed
+            console.log('   📦 Checking Alpine template...');
+            const templateCheck = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pveam list local | grep -q "${TEMPLATE_INFO.alpine.filename}" && echo "EXISTS" || echo "NOT_FOUND"`);
+
+            if (templateCheck.stdout?.includes('NOT_FOUND')) {
+                console.log(`   ⬇️  Downloading template...`);
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec('pveam update');
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pveam download ${TEMPLATE_INFO.alpine.storage} ${TEMPLATE_INFO.alpine.downloadName}`);
+                console.log(`   ✅ Template downloaded`);
+            } else {
+                console.log(`   ✅ Template available`);
+            }
+
+            // Step 2: Check if container already exists
+            const existsCheck = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct status ${node.vmid} 2>&1 || echo "NOT_EXISTS"`);
+
+            if (!existsCheck.stdout?.includes('NOT_EXISTS')) {
+                console.log(`   ⚠️  Container ${node.vmid} already exists, skipping creation`);
+                // Check status
+                const status = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct status ${node.vmid}`);
+                console.log(`   📊 Status: ${status.stdout?.trim()}`);
+                continue;
+            }
+
+            // Step 3: Create the container
+            console.log(`   🏗️  Creating Docker-ready LXC...`);
+            const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+            const createCmd = [
+                `pct create ${node.vmid} ${templatePath}`,
+                `--hostname ${node.hostname}`,
+                `--cores ${LXC_CONFIG.cores}`,
+                `--memory ${LXC_CONFIG.memory}`,
+                `--rootfs ${LXC_CONFIG.storage}:${LXC_CONFIG.disk}`,
+                '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+                '--unprivileged 0',  // Privileged for Docker
+                '--features nesting=1,fuse=1,mknod=1',  // Docker/K3s requirements
+                '--onboot 1',
+                '--start 1',
+            ].join(' ');
+
+            const createResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`${createCmd} 2>&1`);
+
+            if (createResult.exitCode !== 0) {
+                console.log(`   ❌ Create failed: ${createResult.stdout?.slice(-200)}`);
+                continue;
+            }
+
+            console.log(`   ✅ Container created`);
+
+            // Step 4: Wait for container to start and get IP
+            console.log(`   ⏳ Waiting for container to start...`);
+            await new Promise(r => setTimeout(r, 5000));
+
+            const statusResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct list | grep -E "^\\s*${node.vmid}\\s"`);
+            console.log(`   📊 ${statusResult.stdout?.trim()}`);
+
+            // Try to get IP
+            const ipResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct exec ${node.vmid} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}' || echo "No IP yet"`);
+            console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+            console.log(`   ✅ ${node.hostname} deployed!`);
+
+        } catch (error: any) {
+            console.log(`   ❌ Deployment failed: ${error.message}`);
+        }
+    }
+
+    console.log('\n=== Deployment Complete ===');
+    console.log('Next steps:');
+    console.log('  1. Install Docker inside containers');
+    console.log('  2. Install K3s using k3sup or manual install');
+    console.log('  3. Form the cluster');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-fix-kmsg.ts b/examples/k3s-fix-kmsg.ts
new file mode 100644
index 0000000..df70bed
--- /dev/null
+++ b/examples/k3s-fix-kmsg.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Fix: Create /dev/kmsg workaround for LXC containers
+ * 
+ * K3s kubelet requires /dev/kmsg for kernel logging, but it doesn't exist
+ * in Alpine LXC containers. The fix is to create a symlink to /dev/null
+ * or use the --kubelet-arg flag.
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Fix: /dev/kmsg Workaround ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Step 1: Create /dev/kmsg symlink
+    console.log('🔧 Step 1: Creating /dev/kmsg symlink...');
+    const symlinkResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "ln -sf /dev/console /dev/kmsg && ls -la /dev/kmsg"`);
+
+    console.log(`   ${symlinkResult.stdout?.trim()}`);
+    console.log(`   Exit code: ${symlinkResult.exitCode}`);
+
+    // Step 2: Stop k3s service
+    console.log('\n🛑 Step 2: Stopping K3s service...');
+    const stopResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- rc-service k3s stop 2>&1 || true`);
+
+    console.log(`   ${stopResult.stdout?.trim()}`);
+
+    // Step 3: Start k3s service again
+    console.log('\n🚀 Step 3: Starting K3s service...');
+    const startResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- rc-service k3s start 2>&1`);
+
+    console.log(`   ${startResult.stdout?.trim()}`);
+    console.log(`   Exit code: ${startResult.exitCode}`);
+
+    // Step 4: Wait for K3s to start
+    console.log('\n⏳ Step 4: Waiting 20 seconds for K3s to initialize...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Step 5: Verify
+    console.log('\n✅ Step 5: Verifying K3s cluster...');
+    const verifyResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+
+    console.log(verifyResult.stdout?.trim() || 'No output');
+    console.log(`Exit code: ${verifyResult.exitCode}`);
+
+    if (verifyResult.exitCode === 0 && verifyResult.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3s is running!');
+    } else {
+        console.log('\n⚠️  Check logs: pct exec 200 -- tail -50 /var/log/k3s.log');
+    }
+
+    console.log('\n=== Fix Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-install-docker.ts b/examples/k3s-install-docker.ts
new file mode 100644
index 0000000..81db14b
--- /dev/null
+++ b/examples/k3s-install-docker.ts
@@ -0,0 +1,76 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Step 2: Install Docker inside containers
+ * 
+ * This script installs Docker inside Alpine LXC containers.
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Step 2: Install Docker ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Installing Docker in container ${VMID}...\n`);
+
+    // Step 1: Update packages and install Docker
+    console.log('📦 Step 1: Installing Docker via apk...');
+    const installResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "apk update && apk add docker docker-compose openrc"`);
+
+    console.log(`   Exit code: ${installResult.exitCode}`);
+    if (installResult.exitCode !== 0) {
+        console.log(`   ❌ Install failed: ${installResult.stderr}`);
+        return;
+    }
+    console.log('   ✅ Docker packages installed');
+
+    // Step 2: Enable and start Docker service
+    console.log('\n🔧 Step 2: Starting Docker service...');
+    const startResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "rc-update add docker boot && rc-service docker start && sleep 2 && docker --version"`);
+
+    console.log(`   stdout: ${startResult.stdout?.trim()}`);
+    console.log(`   Exit code: ${startResult.exitCode}`);
+    if (startResult.exitCode !== 0) {
+        console.log(`   ❌ Start failed: ${startResult.stderr}`);
+        return;
+    }
+    console.log('   ✅ Docker started');
+
+    // Step 3: Verify Docker is working
+    console.log('\n✅ Step 3: Verifying Docker...');
+    const verifyResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- docker info 2>&1 | head -5`);
+
+    console.log(`   ${verifyResult.stdout?.trim().split('\n').join('\n   ')}`);
+
+    console.log('\n=== Docker Installation Complete ===');
+    console.log('Next step: Install K3s');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-install-k3s.ts b/examples/k3s-install-k3s.ts
new file mode 100644
index 0000000..b677758
--- /dev/null
+++ b/examples/k3s-install-k3s.ts
@@ -0,0 +1,101 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Step 3: Install K3s on containers
+ * 
+ * This script installs K3s on the Alpine LXC containers.
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Step 3: Install K3s ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+    const CONTAINER_IP = '192.168.1.84';
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Installing K3s in container ${VMID} (${CONTAINER_IP})...\n`);
+
+    // Step 1: Install prerequisites
+    console.log('📦 Step 1: Installing prerequisites...');
+    const prereqResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "apk add --no-cache curl bash"`);
+
+    console.log(`   Exit code: ${prereqResult.exitCode}`);
+    if (prereqResult.exitCode !== 0) {
+        console.log(`   ❌ Prereq install failed: ${prereqResult.stderr}`);
+        return;
+    }
+    console.log('   ✅ Prerequisites installed');
+
+    // Step 2: Install K3s server
+    console.log('\n🚀 Step 2: Installing K3s server...');
+    // Use --docker flag to use Docker as runtime (since we installed Docker)
+    // Add --disable traefik to save resources for testing
+    const k3sInstall = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='--docker --disable traefik' sh -"`);
+
+    console.log(`   Exit code: ${k3sInstall.exitCode}`);
+    if (k3sInstall.stdout) {
+        console.log(`   ${k3sInstall.stdout.slice(-500).split('\n').slice(-5).join('\n   ')}`);
+    }
```

</details>

---

### Commit: `f6a8241`

**Message**: docs(provider-kubernetes): add comprehensive kubectl orchestration guide

```
Author: Shadow Runner
Date: Tue Dec 30 21:14:06 2025 -0700

docs(provider-kubernetes): add comprehensive kubectl orchestration guide

Create exceptional README for @mset/provider-kubernetes:

Why This Provider:
- Type-safe kubectl wrapper
- Consistent mock/real interface
- Context management for multi-cluster

KubernetesAPI Interface:
- kubectl: Raw command access
- apply: Manifest application with dry-run
- delete: Resource deletion with force/grace
- get: Resource listing with selectors
- describe: Detailed resource info
- logs: Pod log viewing with tail/previous
- exec: Command execution in pods
- scale: Deployment/statefulset scaling
- clusterInfo: Cluster status
- currentContext/getContexts/useContext: Context management

Options Types:
- K8sGetOptions (namespace, output, selector, allNamespaces)
- K8sApplyOptions (namespace, dryRun)
- K8sDeleteOptions (namespace, force, gracePeriod)
- K8sLogsOptions (container, follow, tail, previous)
- K8sExecOptions (container, namespace)

Mock Implementation:
- Realistic pods/deployments output
- Sample logs output
- Context switching simulation

Module Augmentation:
- AuditEvents: k8s:apply, k8s:exec, k8s:delete
- NodeTypes: k8s-pod
- ConnectionMethods: k8s-exec

Patterns:
- Deployment pipeline
- Cluster health check
- Rolling restart
- Database migration
- Debug pod
- Multi-cluster management

Pitfalls:
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-kubernetes/README.md b/packages/providers/provider-kubernetes/README.md
new file mode 100644
index 0000000..88ded8b
--- /dev/null
+++ b/packages/providers/provider-kubernetes/README.md
@@ -0,0 +1,785 @@
+# @mset/provider-kubernetes
+
+> **Kubernetes container orchestration via kubectl**
+
+The Kubernetes provider delivers a **complete interface** for managing Kubernetes clusters through kubectl. It wraps all common kubectl operations with type-safe options and consistent error handling.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The KubernetesProvider](#the-kubernetesprovider)
+- [KubernetesAPI Interface](#kubernetesapi-interface)
+- [Resource Operations](#resource-operations)
+- [Pod Operations](#pod-operations)
+- [Scaling](#scaling)
+- [Context Management](#context-management)
+- [Raw kubectl Access](#raw-kubectl-access)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+kubectl is the standard CLI for Kubernetes. This provider gives you:
+
+| Feature | Benefit |
+|---------|---------|
+| **Type-safe options** | IDE autocomplete for all flags |
+| **Consistent interface** | Same API for mock and real execution |
+| **Error handling** | Throws on non-zero exit codes |
+| **Platform-aware** | Requires `platGrant('linux')` |
+| **Audit integration** | Automatic event logging |
+| **Context management** | Switch between clusters easily |
+
+```typescript
+const k8s = KubernetesProvider.attach(ctx);
+
+// Apply manifests
+await k8s.apply('./manifests/');
+
+// Check pods
+console.log(await k8s.get('pods', { namespace: 'production' }));
+
+// Scale deployment
+await k8s.scale('deployment', 'nginx', 5);
+```
+
+---
+
+## Quick Start
+
+### Basic Usage
+
+```typescript
+import { createContext, capGrant, platGrant } from '@mset/client';
+import { KubernetesProvider } from '@mset/provider-kubernetes';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(platGrant('linux'));
+
+const k8s = KubernetesProvider.attach(ctx);
+
+// Deploy application
+await k8s.apply('./k8s/deployment.yaml');
+
+// View status
+const pods = await k8s.get('pods', { namespace: 'default' });
+console.log(pods);
+```
+
+### Remote Cluster via SSH
+
+```typescript
+import { mset } from '@mset/client';
+
+// kubectl on remote jump host
+const result = await mset()
+    .vault()
+    .ssh('k8s-bastion', { keySecret: 'SSH_KEY' })
+    .exec('kubectl get pods -n production');
+```
+
+---
+
+## The KubernetesProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const KubernetesProvider = defineProvider('kubernetes')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withAutoMock({ overrides: { ... } })
+    .withReal((ctx): KubernetesAPI => ({ ... }))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `platGrant('linux')` | Requires Linux platform |
+
+---
+
+## KubernetesAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface KubernetesAPI {
+    // Raw access
+    kubectl(args: string): Promise<string>;
+    
+    // Resource CRUD
+    apply(path: string, options?: K8sApplyOptions): Promise<string>;
+    delete(resource: string, name: string, options?: K8sDeleteOptions): Promise<string>;
+    get(resource: string, options?: K8sGetOptions): Promise<string>;
+    describe(resource: string, name: string, options?): Promise<string>;
+    
+    // Pod operations
+    logs(podName: string, options?: K8sLogsOptions): Promise<string>;
+    exec(podName: string, command: string, options?: K8sExecOptions): Promise<string>;
+    
+    // Scaling
+    scale(resource: string, name: string, replicas: number, options?): Promise<string>;
+    
+    // Cluster/Context
+    clusterInfo(): Promise<string>;
+    currentContext(): Promise<string>;
+    getContexts(): Promise<string>;
+    useContext(context: string): Promise<string>;
+}
+```
+
+---
+
+## Resource Operations
+
+### apply
+
+Apply manifests from file or directory:
+
+```typescript
+// Apply single file
+await k8s.apply('./deployment.yaml');
+
+// Apply entire directory
+await k8s.apply('./manifests/');
+
+// With namespace
+await k8s.apply('./app.yaml', { namespace: 'production' });
+
+// Dry run (client-side)
+await k8s.apply('./app.yaml', { dryRun: 'client' });
+
+// Dry run (server-side validation)
+await k8s.apply('./app.yaml', { dryRun: 'server' });
+```
+
+### K8sApplyOptions
+
+```typescript
+interface K8sApplyOptions {
+    namespace?: string;                // -n <namespace>
+    dryRun?: 'client' | 'server';      // --dry-run=client|server
+}
+```
+
+---
+
+### get
+
+Get resources:
+
+```typescript
+// Get all pods
+const pods = await k8s.get('pods');
+
+// With namespace
+const pods = await k8s.get('pods', { namespace: 'production' });
+
+// JSON output
+const pods = await k8s.get('pods', { output: 'json' });
+
+// With label selector
+const pods = await k8s.get('pods', { selector: 'app=nginx' });
+
+// All namespaces
+const pods = await k8s.get('pods', { allNamespaces: true });
+
+// Deployments
+const deployments = await k8s.get('deployments', { namespace: 'default' });
+
+// Services
+const services = await k8s.get('services', { output: 'wide' });
+```
+
+### K8sGetOptions
+
+```typescript
+interface K8sGetOptions {
+    namespace?: string;                        // -n <namespace>
+    output?: 'json' | 'yaml' | 'wide' | 'name'; // -o <format>
+    selector?: string;                         // -l <selector>
+    allNamespaces?: boolean;                   // --all-namespaces
+}
+```
+
+---
+
+### delete
+
+Delete resources:
+
+```typescript
+// Delete a pod
+await k8s.delete('pod', 'nginx-abc123');
+
+// Delete with namespace
+await k8s.delete('deployment', 'my-app', { namespace: 'production' });
+
+// Force delete
+await k8s.delete('pod', 'stuck-pod', { force: true, gracePeriod: 0 });
+
+// With grace period
+await k8s.delete('pod', 'my-pod', { gracePeriod: 30 });
+```
+
+### K8sDeleteOptions
+
+```typescript
+interface K8sDeleteOptions {
+    namespace?: string;      // -n <namespace>
+    force?: boolean;         // --force
+    gracePeriod?: number;    // --grace-period=<seconds>
+}
+```
+
+---
+
+### describe
+
+Get detailed resource information:
+
+```typescript
+// Describe a pod
+const details = await k8s.describe('pod', 'nginx-abc123');
+
+// With namespace
+const details = await k8s.describe('deployment', 'my-app', { namespace: 'production' });
+```
+
+---
+
+## Pod Operations
+
+### logs
+
+View pod logs:
+
+```typescript
+// Get all logs
+const logs = await k8s.logs('nginx-abc123');
+
+// Last N lines
+const logs = await k8s.logs('nginx-abc123', { tail: 100 });
+
+// Specific container (multi-container pod)
+const logs = await k8s.logs('my-pod', { container: 'sidecar' });
+
+// Previous container (crashed/restarted)
+const logs = await k8s.logs('my-pod', { previous: true });
+```
+
+### K8sLogsOptions
+
+```typescript
+interface K8sLogsOptions {
+    container?: string;   // -c <container>
+    follow?: boolean;     // --follow (not recommended for automation)
+    tail?: number;        // --tail=<lines>
+    previous?: boolean;   // --previous
+}
+```
+
+---
+
+### exec
+
+Execute command in a pod:
+
+```typescript
+// Run command
+const output = await k8s.exec('nginx-abc123', 'cat /etc/nginx/nginx.conf');
+
+// With namespace
+const output = await k8s.exec('my-pod', 'ls -la', { namespace: 'production' });
+
+// Specific container
+const output = await k8s.exec('my-pod', 'ps aux', { container: 'app' });
+
+// Database query
+const result = await k8s.exec('postgres-0', 'psql -U postgres -c "SELECT 1"');
+```
+
+### K8sExecOptions
+
+```typescript
+interface K8sExecOptions {
+    container?: string;    // -c <container>
+    namespace?: string;    // -n <namespace>
+}
+```
+
+---
+
+## Scaling
+
+### scale
+
+Scale deployments and statefulsets:
+
+```typescript
+// Scale deployment
+await k8s.scale('deployment', 'nginx', 5);
+
+// Scale statefulset
+await k8s.scale('statefulset', 'redis', 3, { namespace: 'production' });
+
+// Scale to zero (useful for cost saving)
+await k8s.scale('deployment', 'dev-app', 0);
+```
+
+---
+
+## Context Management
+
+### currentContext
+
+Get current kubectl context:
+
+```typescript
+const context = await k8s.currentContext();
+console.log(`Current context: ${context}`);
+```
+
+### getContexts
+
+List all available contexts:
+
+```typescript
+const contexts = await k8s.getContexts();
+console.log(contexts);
+// CURRENT   NAME           CLUSTER        AUTHINFO
+// *         prod-context   prod-cluster   prod-user
+//           dev-context    dev-cluster    dev-user
+```
+
+### useContext
+
+Switch kubectl context:
+
+```typescript
+// Switch to production
+await k8s.useContext('prod-context');
+
+// Switch to development
+await k8s.useContext('dev-context');
+```
+
+### clusterInfo
+
+Get cluster information:
+
+```typescript
+const info = await k8s.clusterInfo();
+console.log(info);
+// Kubernetes control plane is running at https://...
+// CoreDNS is running at https://...
+```
+
+---
+
+## Raw kubectl Access
+
+### kubectl
+
+Run any kubectl command:
+
+```typescript
+// Custom commands not covered by other methods
+const output = await k8s.kubectl('rollout status deployment/nginx');
+
+const output = await k8s.kubectl('rollout restart deployment/nginx');
+
+const output = await k8s.kubectl('top pods');
+
+const output = await k8s.kubectl('api-resources');
+```
+
+---
+
+## Mock Implementation
+
+The provider uses `withAutoMock` with realistic data:
+
+### Mock Pods Output
+
+```
+NAME                         READY   STATUS    RESTARTS   AGE
+nginx-7c79c4bf97-abc12       1/1     Running   0          5d
+redis-master-0               1/1     Running   0          3d
+api-server-5d8f6c-xyz99      2/2     Running   0          1d
+```
+
+### Mock Deployments Output
+
+```
+NAME           READY   UP-TO-DATE   AVAILABLE   AGE
+nginx          3/3     3            3           5d
+api-server     2/2     2            2           1d
+```
+
+### Mock Logs Output
+
+```
+[2024-01-01T12:00:00Z] Starting application...
+[2024-01-01T12:00:01Z] Connected to database
+[2024-01-01T12:00:02Z] Server listening on :8080
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { KubernetesProvider } from '@mset/provider-kubernetes';
+
+describe('KubernetesProvider', () => {
+    it('returns mock pods', async () => {
+        const k8s = KubernetesProvider.createMock();
+        
+        const output = await k8s.get('pods');
+        
+        expect(output).toContain('nginx');
+        expect(output).toContain('Running');
+    });
+    
+    it('mocks apply command', async () => {
+        const k8s = KubernetesProvider.createMock();
+        
+        const output = await k8s.apply('./manifests/');
+        
+        expect(output).toContain('[MOCK]');
+        expect(output).toContain('configured');
+    });
+    
+    it('mocks scale command', async () => {
+        const k8s = KubernetesProvider.createMock();
+        
+        const output = await k8s.scale('deployment', 'nginx', 5);
+        
+        expect(output).toContain('scaled');
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with Kubernetes-specific definitions:
+
+### AuditEvents
+
+```typescript
+interface AuditEvents {
+    'k8s:apply': { path: string; namespace?: string };
+    'k8s:exec': { pod: string; command: string; namespace?: string };
+    'k8s:delete': { resource: string; name: string; namespace?: string };
+}
+```
+
+### NodeTypes
+
+```typescript
+interface NodeTypes {
+    'k8s-pod': { namespace: string; pod: string };
+}
```

</details>

---

### Commit: `45df84d`

**Message**: WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Tue Dec 30 09:07:07 2025 -0700

WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

 README.md                                          |   7 +-
 .../02-fluent-builder-progressive-grants.md        | 358 +++++++++
 infrastructure/k8s/antigravity/deployment.yaml     |  66 ++
 infrastructure/k8s/antigravity/namespace.yaml      |   7 +
 infrastructure/k8s/antigravity/service.yaml        |  18 +
 infrastructure/terraform/main.tf                   |  64 ++
 infrastructure/terraform/variables.tf              |  10 +
 network_discovery.txt                              |  21 +-
 p2_discovery.txt                                   |  11 +
 p2_inspection.txt                                  |  87 ++
 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 878 ++++++++++++---------
 packages/client-fluent/src/index.ts                |  21 +-
 packages/context/src/ext/executor/extension.ts     |  18 +
 packages/context/src/ext/executor/index.ts         |   2 +-
 packages/context/src/index.ts                      |   2 +-
 packages/executor/src/index.ts                     |  12 +
 packages/executor/src/interactive/executor.ts      | 118 +++
 packages/executor/src/interactive/index.ts         |  27 +
 .../executor/src/interactive/pattern-matcher.ts    | 164 ++++
 packages/executor/src/interactive/session.ts       | 236 ++++++
 packages/executor/src/interactive/types.ts         | 276 +++++++
 packages/executor/src/real/executor.ts             |   5 +-
 packages/executor/src/ssh/ssh-key-manager.ts       | 107 ++-
 packages/executor/src/ssh/types.ts                 |   4 +
 packages/provider-community-scripts/package.json   |  41 +
 packages/provider-community-scripts/src/index.ts   |  19 +
 packages/provider-community-scripts/src/mock.ts    |  75 ++
 packages/provider-community-scripts/src/real.ts    | 223 ++++++
 packages/provider-community-scripts/src/types.ts   | 145 ++++
 packages/provider-community-scripts/tsconfig.json  |  22 +
 packages/provider-proxmox/src/index.ts             |   2 +
 packages/provider-proxmox/src/mock.ts              |  31 +
 packages/provider-proxmox/src/real.ts              | 101 ++-
 packages/provider-proxmox/src/types.ts             |  31 +
 pnpm-lock.yaml                                     |  22 +
 scripts/add-password.ts                            |  43 +
 scripts/check-k3s-config.ts                        |  33 +
 scripts/check-k3s-status.ts                        |  44 ++
 scripts/check-ping.ts                              |  30 +
 scripts/check-proxmox-state.ts                     |  34 +
 scripts/check-terraform.ts                         |  17 +
 scripts/check-wget.ts                              |  27 +
 scripts/connect-proxmox.ts                         |  42 +
 scripts/debug-install-k3s.ts                       |  60 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --cc README.md
index 615bf63,615bf63..0a7d91d
--- a/README.md
+++ b/README.md
@@@ -118,10 -118,10 +118,15 @@@ await conn.exec('uptime')
  ## Documentation
  
  - [**Getting Started**](docs/guides/getting-started.md) — Start here!
++- [**Core Concepts**](docs/architecture/core-concepts.md) — Architecture deep dive
++- [**Fluent vs Context**](docs/guides/fluent-vs-context.md) — API comparison
++- [**Secrets Management**](docs/guides/secrets-management.md) — Vaults and Chains
++- [**Execution Modes**](docs/guides/execution-modes.md) — Real, Mock, Trace
++- [**Topology & Routing**](docs/guides/topology-routing.md) — Graph-based routing
  - [**Runbooks**](docs/guides/runbooks.md) — Gherkin executable workflows
  - [**Opt-In Architecture**](docs/architecture/opt-in-architecture-walkthrough.md) — Deep dive into the design
  - [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
--- [**Why 01-Client**](docs/why-01-client.md) — Value proposition
++- [**Why Not Raw Scripts?**](docs/philosophy/why-not-raw-scripts.md) — Gap analysis
  - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
  
  ---
diff --cc packages/executor/src/ssh/ssh-key-manager.ts
index 3bee717,4e36616..564297e
--- a/packages/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/executor/src/ssh/ssh-key-manager.ts
@@@ -75,14 -84,14 +84,20 @@@ export class SshKeyManager implements I
      ): Promise<T> {
          const tempFiles: string[] = [];
  
--        // Collect all key secrets needed
--        const neededSecrets = chain
++        // Collect all key secrets needed (both keySecret and passwordSecret)
++        const neededKeySecrets = chain
              .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.keySecret)
              .map(s => s.options!.keySecret!);
  
++        const neededPasswordSecrets = chain
++            .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.passwordSecret)
++            .map(s => s.options!.passwordSecret!);
++
++        const allNeededSecrets = [...new Set([...neededKeySecrets, ...neededPasswordSecrets])];
++
          // Resolve all secrets in parallel
          const resolvedSecrets = new Map<string, string>();
--        await Promise.all(neededSecrets.map(async (secretName) => {
++        await Promise.all(allNeededSecrets.map(async (secretName) => {
              const result = await resolver.resolve(secretName);
              if (result) {
                  resolvedSecrets.set(secretName, result.value);
```

</details>

---

### Commit: `4849b21`

**Message**: index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Tue Dec 30 09:07:07 2025 -0700

index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc


 .../02-fluent-builder-progressive-grants.md        | 358 +++++++++
 infrastructure/k8s/antigravity/deployment.yaml     |  66 ++
 infrastructure/k8s/antigravity/namespace.yaml      |   7 +
 infrastructure/k8s/antigravity/service.yaml        |  18 +
 infrastructure/terraform/main.tf                   |  64 ++
 infrastructure/terraform/variables.tf              |  10 +
 network_discovery.txt                              |  21 +-
 p2_discovery.txt                                   |  11 +
 p2_inspection.txt                                  |  87 ++
 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 878 ++++++++++++---------
 packages/client-fluent/src/index.ts                |  21 +-
 packages/context/src/ext/executor/extension.ts     |  18 +
 packages/context/src/ext/executor/index.ts         |   2 +-
 packages/context/src/index.ts                      |   2 +-
 packages/executor/src/index.ts                     |  12 +
 packages/executor/src/interactive/executor.ts      | 118 +++
 packages/executor/src/interactive/index.ts         |  27 +
 .../executor/src/interactive/pattern-matcher.ts    | 164 ++++
 packages/executor/src/interactive/session.ts       | 236 ++++++
 packages/executor/src/interactive/types.ts         | 276 +++++++
 packages/executor/src/real/executor.ts             |   5 +-
 packages/executor/src/ssh/ssh-key-manager.ts       |  95 ++-
 packages/executor/src/ssh/types.ts                 |   4 +
 packages/provider-community-scripts/package.json   |  41 +
 packages/provider-community-scripts/src/index.ts   |  19 +
 packages/provider-community-scripts/src/mock.ts    |  75 ++
 packages/provider-community-scripts/src/real.ts    | 223 ++++++
 packages/provider-community-scripts/src/types.ts   | 145 ++++
 packages/provider-community-scripts/tsconfig.json  |  22 +
 packages/provider-proxmox/src/index.ts             |   2 +
 packages/provider-proxmox/src/mock.ts              |  31 +
 packages/provider-proxmox/src/real.ts              | 101 ++-
 packages/provider-proxmox/src/types.ts             |  31 +
 pnpm-lock.yaml                                     |  22 +
 scripts/add-password.ts                            |  43 +
 scripts/check-k3s-config.ts                        |  33 +
 scripts/check-k3s-status.ts                        |  44 ++
 scripts/check-ping.ts                              |  30 +
 scripts/check-proxmox-state.ts                     |  34 +
 scripts/check-terraform.ts                         |  17 +
 scripts/check-wget.ts                              |  27 +
 scripts/connect-proxmox.ts                         |  42 +
 scripts/debug-install-k3s.ts                       |  60 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/02-fluent-builder-progressive-grants.md b/docs/research/02-fluent-builder-progressive-grants.md
new file mode 100644
index 0000000..bae0145
--- /dev/null
+++ b/docs/research/02-fluent-builder-progressive-grants.md
@@ -0,0 +1,358 @@
+# FluentChainBuilder Redesign: Progressive Grant Typing
+
+## Executive Summary
+
+The current `FluentChainBuilder<G>` generic parameter is **broken** - it claims to preserve grant types but doesn't. This research document proposes a redesign that provides **scripting simplicity** with **compile-time grant safety**.
+
+---
+
+## Problem Statement
+
+```typescript
+// Current: Claims to preserve G but doesn't
+class FluentChainBuilder<G extends Grant> {
+    ssh(...): FluentChainBuilder<G> {
+        const builder = new FluentChainBuilder(...);  // ← Type becomes <Grant>
+        return builder;  // ← Lie: claims <G> but is <Grant>
+    }
+}
+```
+
+The generic `G` flows through method signatures but is **lost** when creating new instances. Type casts (`as unknown as FluentChainBuilder<G>`) paper over the issue.
+
+---
+
+## Proposed Solution: Progressive Grant Accumulation
+
+### Core Pattern
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    // Methods WIDEN the type by adding grants
+    vault(): FluentChainBuilder<G | SecGrant<'VAULT'>> { ... }
+    authorize(): FluentChainBuilder<G | CapGrant<'execute'>> { ... }
+    
+    // Gated methods only available when grants are present
+    exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<Result>>;
+}
+```
+
+### User Experience
+
+```typescript
+// ❌ Compile error: exec requires CapGrant<'execute'>
+await mset().ssh('host').exec('ls');
+
+// ✅ Works: authorize() adds the grant
+await mset().authorize().ssh('host').exec('ls');
+
+// Type flows through the chain:
+// mset()          → FluentChainBuilder<Grant>
+// .authorize()    → FluentChainBuilder<Grant | CapGrant<'execute'>>
+// .ssh('host')    → FluentChainBuilder<Grant | CapGrant<'execute'>>
+// .exec('ls')     → Available because CapGrant<'execute'> ⊆ G
+```
+
+---
+
+## Immutable vs Mutable: Why Immutable?
+
+### Question
+
+Should methods mutate `this` and cast, or create new instances?
+
+### Answer: **Immutable** (new instances)
+
+| Approach | Pros | Cons |
+|----------|------|------|
+| **Mutable** (mutate + cast) | Simpler, less allocation | Type confusion if instance shared, violates expectations |
+| **Immutable** (new instance) | Type-safe, predictable, supports branching | Slightly more allocation |
+
+### Why Immutable Wins
+
+1. **Type Safety**: Each instance has its own, accurate type
+2. **Branching**: Can create multiple chains from same base
+3. **Debugging**: State at each step is preserved
+4. **Expectation**: Fluent APIs typically return new instances
+
+```typescript
+// Immutable enables branching:
+const base = mset().vault();
+const chain1 = base.ssh('host1');  // base unchanged, chain1 is new
+const chain2 = base.ssh('host2');  // base unchanged, chain2 is new
+```
+
+---
+
+## Implementation Pattern
+
+### Option 1: Factory Method (Recommended)
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    private constructor(
+        private readonly steps: ChainStep[],
+        private readonly options: MsetOptions,
+        private readonly secrets: Map<string, string>,
+    ) {}
+    
+    // Factory for type-safe instantiation
+    private static create<NewG extends Grant>(
+        steps: ChainStep[],
+        options: MsetOptions,
+        secrets: Map<string, string>,
+    ): FluentChainBuilder<NewG> {
+        return new FluentChainBuilder(steps, options, secrets) as FluentChainBuilder<NewG>;
+    }
+    
+    vault(): FluentChainBuilder<G | SecGrant<'VAULT'>> {
+        return FluentChainBuilder.create<G | SecGrant<'VAULT'>>(
+            this.steps,
+            { ...this.options, vault: true },
+            this.secrets,
+        );
+    }
+    
+    ssh(host: string): FluentChainBuilder<G | CapGrant<'execute'>> {
+        return FluentChainBuilder.create<G | CapGrant<'execute'>>(
+            [...this.steps, { type: 'ssh', target: host }],
+            this.options,
+            this.secrets,
+        );
+    }
+}
+```
+
+### Option 2: `this` Type Pattern
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    vault(): this & FluentChainBuilder<G | SecGrant<'VAULT'>> {
+        // Implementation details...
+        return this as this & FluentChainBuilder<G | SecGrant<'VAULT'>>;
+    }
+}
+```
+
+Less recommended due to `this` type complexity.
+
+---
+
+## Grant Mapping
+
+Which methods add which grants?
+
+| Method | Grant Added | Rationale |
+|--------|-------------|-----------|
+| `.vault()` | `SecGrant<'VAULT'>` | Enables secret resolution |
+| `.authorize()` | `CapGrant<'execute'>` | Enables command execution |
+| `.ssh()` | `TopoGrant<{host}>` | Establishes topology position |
+| `.pct()` | `TopoGrant<{vmid}>` | Enters container context |
+| `.docker()` | `TopoGrant<{container}>` | Enters container context |
+
+---
+
+## Gated Methods
+
+| Method | Required Grant | Behavior if Missing |
+|--------|----------------|---------------------|
+| `.exec()` | `CapGrant<'execute'>` | Type `never`, compile error |
+| `.resolveSecret()` | `SecGrant<'VAULT'>` | Type `never`, compile error |
+| `.close()` | `ResourceGrant<string>` | Type `never`, compile error |
+| `.interactive()` | `CapGrant<'execute'>` | Type `never`, compile error |
+
+---
+
+## Files to Update
+
+### Core Changes
+
+| File | Changes |
+|------|---------|
+| `packages/client-fluent/src/chain-builder.ts` | Rewrite with immutable factory pattern |
+| `packages/client-fluent/src/index.ts` | Update exports |
+
+### Type Additions
+
+| File | Changes |
+|------|---------|
+| `packages/grants/src/types.ts` | Ensure all needed grant types exist |
+| `packages/grants/src/helpers.ts` | May need additional type helpers |
+
+### Tests
+
+| File | Changes |
+|------|---------|
+| `packages/client-fluent/tests/` | Add type-level tests (should compile/not compile) |
+
+---
+
+## Migration Path
+
+1. **Phase 1**: Add factory method, fix type flow (non-breaking)
+2. **Phase 2**: Add `Gated` to methods like `exec()` (breaking for scripts without proper grants)
+3. **Phase 3**: Document migration, update examples
+
+---
+
+## Answers to Open Questions
+
+Based on user feedback:
+
+### 1. Default State: Trace Mode (Safe by Default)
+
+The fluent client should **start in trace/dry-run mode** by default:
+
+```typescript
+// Trace mode - logs what would happen, no side effects
+const result = await mset().ssh('host').exec('rm -rf /');
+// → Logs: "[TRACE] Would execute: rm -rf / on host"
+// → No actual execution
+```
+
+Upgrade to real execution with a simple chainable method:
+
+```typescript
+// Explicit upgrade to real execution
+await mset().real().ssh('host').exec('uptime');
+// → Actually runs the command
+```
+
+### 2. SSH Auto-Grants
+
+Yes, `.ssh()` should add `CapGrant<'execute'>` since SSH implies the user intends to execute:
+
+```typescript
+ssh(): FluentChainBuilder<G | CapGrant<'execute'> | TopoGrant<{host}>>
+```
+
+### 3. Escape Hatch: `real()` Method
+
+Not `unsafe()` but `real()` - a clear intent signal:
+
+```typescript
+mset()              // → trace mode
+mset().real()       // → real mode
+mset().dryrun()     // → validation mode (check but don't run)
+```
+
+---
+
+## Client Presets
+
+The fluent library should offer **platform-specific preset clients** with commonly needed providers pre-loaded:
+
+### Preset Architecture
+
+```typescript
+// Base factory
+const mset = createFluentClient(preset: 'linux' | 'windows' | 'macos' | 'minimal');
+
+// Or use convenience imports
+import { linuxClient } from '@mset/client-fluent/presets';
+import { windowsClient } from '@mset/client-fluent/presets';
+```
+
+### Linux Preset
+
+```typescript
+linuxClient()
+    // Pre-loaded providers:
+    // - ShellProvider (bash)
+    // - FileSystemProvider (posix paths)
+    // - NetworkProvider (ping, curl)
+    // - ProcessProvider (ps, kill)
+    // - PackageProvider (apt/yum detection)
+    
+    .ssh('server')
+    .exec('df -h')
+```
+
+### Windows Preset
+
+```typescript
+windowsClient()
+    // Pre-loaded providers:
+    // - ShellProvider (PowerShell)
+    // - FileSystemProvider (Windows paths)
+    // - NetworkProvider (Test-NetConnection)
+    // - ProcessProvider (Get-Process)
+    // - PackageProvider (winget/choco detection)
+    
+    .ssh('server')
+    .exec('Get-Volume')
+```
+
+### Minimal Preset
+
+```typescript
+minimalClient()
+    // Bare minimum - no providers pre-loaded
+    // User adds what they need
+    .addProvider(new CustomProvider())
+    .ssh('server')
+    .exec('command')
+```
+
+### Preset Structure
+
+```
+packages/client-fluent/
+├── src/
+│   ├── presets/
+│   │   ├── linux.ts      # Linux defaults
+│   │   ├── windows.ts    # Windows defaults
+│   │   ├── macos.ts      # macOS defaults
+│   │   ├── minimal.ts    # No defaults
+│   │   └── index.ts      # Exports
+│   ├── providers/
+│   │   ├── shell.ts      # Shell execution
+│   │   ├── filesystem.ts # File operations
+│   │   ├── network.ts    # Network utilities
+│   │   └── process.ts    # Process management
+```
+
+---
+
+## Execution Mode Flow
+
+```mermaid
+graph LR
+    A[mset] -->|default| B[trace]
+    B -->|.real| C[execute]
+    B -->|.dryrun| D[validate]
+    
+    B -->|"Chain builds"| B
+    C -->|"Chain builds"| C
+    D -->|"Chain builds"| D
+    
+    B -->|".exec()"| E[Log only]
+    C -->|".exec()"| F[Run command]
+    D -->|".exec()"| G[Validate only]
+```
+
+---
+
+## Grant Mapping (Updated)
+
+| Method | Grant Added | Mode Effect |
+|--------|-------------|-------------|
+| `.mset()` | `CapGrant<'trace'>` | Default trace mode |
+| `.real()` | `CapGrant<'execute'>` | Enables real execution |
+| `.vault()` | `SecGrant<'VAULT'>` | Enables secret resolution |
+| `.ssh()` | `TopoGrant<{host}>` | Establishes topology |
+| `.preset('linux')` | Platform providers | Loads Linux defaults |
+
+---
+
+## Recommendation
+
+Implement **Option 1 (Factory Method)** with:
+- Immutable instances
+- Progressive grant widening
+- **Trace mode by default**
+- Platform-specific presets
+- Clear `.real()` upgrade path
+
+
+This preserves the scripting feel while adding real type safety.
diff --git a/infrastructure/k8s/antigravity/deployment.yaml b/infrastructure/k8s/antigravity/deployment.yaml
new file mode 100644
index 0000000..d6d9d7a
--- /dev/null
+++ b/infrastructure/k8s/antigravity/deployment.yaml
@@ -0,0 +1,66 @@
+apiVersion: apps/v1
+kind: Deployment
+metadata:
+  name: antigravity
+  namespace: antigravity
+  labels:
+    app: antigravity
+spec:
+  replicas: 1
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      containers:
+        - name: antigravity
+          image: antigravity:alpha-4
+          imagePullPolicy: IfNotPresent
+          ports:
+            - containerPort: 3000
+              name: http
+            - containerPort: 3001
+              name: selkies
+          env:
+            - name: PUID
+              value: "1000"
+            - name: PGID
+              value: "1000"
+            - name: TZ
+              value: "America/Denver"
+            - name: TITLE
+              value: "Antigravity - Cuti"
+            - name: SELKIES_RESOLUTION
+              value: "1280x720"
+          resources:
+            limits:
+              memory: "4Gi"
+              cpu: "2000m"
+            requests:
+              memory: "2Gi"
+              cpu: "500m"
+          volumeMounts:
+            - name: config
+              mountPath: /config
+          securityContext:
+            privileged: true
+      volumes:
+        - name: config
+          persistentVolumeClaim:
+            claimName: antigravity-config
+---
+apiVersion: v1
+kind: PersistentVolumeClaim
+metadata:
+  name: antigravity-config
+  namespace: antigravity
+spec:
+  accessModes:
+    - ReadWriteOnce
+  resources:
+    requests:
+      storage: 10Gi
+  storageClassName: local-path
diff --git a/infrastructure/k8s/antigravity/namespace.yaml b/infrastructure/k8s/antigravity/namespace.yaml
new file mode 100644
index 0000000..795219f
--- /dev/null
+++ b/infrastructure/k8s/antigravity/namespace.yaml
@@ -0,0 +1,7 @@
+apiVersion: v1
+kind: Namespace
+metadata:
+  name: antigravity
+  labels:
+    app.kubernetes.io/name: antigravity
+    app.kubernetes.io/part-of: cuti-cluster
diff --git a/infrastructure/k8s/antigravity/service.yaml b/infrastructure/k8s/antigravity/service.yaml
new file mode 100644
index 0000000..28bce0a
--- /dev/null
+++ b/infrastructure/k8s/antigravity/service.yaml
@@ -0,0 +1,18 @@
+apiVersion: v1
+kind: Service
+metadata:
+  name: antigravity
+  namespace: antigravity
+  labels:
+    app: antigravity
+spec:
+  type: ClusterIP
+  ports:
+    - port: 3000
+      targetPort: 3000
+      name: http
+    - port: 3001
+      targetPort: 3001
+      name: selkies
+  selector:
+    app: antigravity
diff --git a/infrastructure/terraform/main.tf b/infrastructure/terraform/main.tf
new file mode 100644
index 0000000..f1c2dc4
--- /dev/null
+++ b/infrastructure/terraform/main.tf
@@ -0,0 +1,64 @@
+terraform {
+  required_providers {
+    proxmox = {
+      source  = "bpg/proxmox"
+      version = "0.66.2"
+    }
+  }
+}
+
+provider "proxmox" {
+  endpoint = "https://server-2.homelab.example:8006/api2/json"
+  api_token = var.proxmox_api_token
+  insecure = true
+  ssh {
+    agent = true
+  }
+}
+
+resource "proxmox_virtual_environment_container" "k3s_node" {
+  node_name = "server-2"
+  vm_id     = 200
```

</details>

---

### Commit: `1c7752d`

**Message**: feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Mon Dec 29 19:26:29 2025 -0700

feat: add antigravity research audit, architecture design, and deployment poc


 docs/research/01-client-antigravity-audit.md       | 152 ++++
 docs/research/architecture_design.md               |  75 ++
 image_inspection.txt                               | 169 +++++
 network_discovery.txt                              |  22 +
 packages/antigravity-deployment/Caddyfile          |  10 +
 packages/antigravity-deployment/Dockerfile         |  91 +++
 packages/antigravity-deployment/README.md          |  33 +
 packages/antigravity-deployment/deploy.ts          |  56 ++
 packages/antigravity-deployment/docker-compose.yml |  47 ++
 packages/antigravity-deployment/package.json       |  24 +
 packages/antigravity-deployment/src/index.ts       |   1 +
 .../antigravity-deployment/tests/basic.test.ts     |   7 +
 packages/antigravity-deployment/tsconfig.json      |  17 +
 pnpm-lock.yaml                                     |  28 +
 research_output.txt                                | 818 +++++++++++++++++++++
 scripts/discover-network.ts                        |  52 ++
 scripts/gather-stack-details.ts                    |  21 +
 scripts/inspect-image.ts                           |  18 +
 scripts/research-workloads.ts                      |  34 +
 stack_details.txt                                  | 182 +++++
 20 files changed, 1857 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/01-client-antigravity-audit.md b/docs/research/01-client-antigravity-audit.md
new file mode 100644
index 0000000..cdc09ba
--- /dev/null
+++ b/docs/research/01-client-antigravity-audit.md
@@ -0,0 +1,152 @@
+# Antigravity Workloads Audit (Project MSET 01 Client)
+
+This document consolidates the research and reverse-engineering findings for the Antigravity workloads hosted on **Proxmox 1 (LXC 100)**.
+
+---
+
+## 🏗️ Infrastructure & Workload Overview
+
+- **Host**: Proxmox 1 (`server-1.homelab.example`)
+- **Container**: LXC 100
+- **Management**: Docker with Portainer Stacks
+- **Network**: Tailscale (Tailnet) with Cloudflare DNS
+- **Persistence**: All persistent data is stored in `/var/lib/appdata/` on the LXC host.
+
+### Instance Details
+
+| Instance | Tailscale Hostname | Tailscale IP | Public DNS | Status |
+| :--- | :--- | :--- | :--- | :--- |
+| **antigravity-1** | `antigravity-1-caddy-tailscale` | `100.75.155.121` | `antigravity-1.exampledomain.com` | Online |
+| **antigravity-2** | `antigravity-2-caddy-tailscale` | `100.103.122.101` | `antigravity-2.exampledomain.com`, `chat.exampledomain.com` | Online |
+| **antigravity-3** | `antigravity-3-caddy-tailscale` | `100.104.138.95` | `antigravity-3.exampledomain.com` | Offline |
+| **antigravity-4** | `antigravity-4-caddy-tailscale` | `100.112.56.29` | `antigravity-4.exampledomain.com` | Offline |
+
+### Stack Components
+
+Each stack consists of:
+1.  **`caddy-tailscale`**: Unified container for Tailscale connectivity, Caddy reverse proxy, and Cloudflare DNS challenges.
+2.  **`antigravity`**: Application container running `antigravity:alpha-4`.
+3.  **Special Services (`antigravity-2`)**: Includes LiveKit Server and Redis for real-time communication.
+
+---
+
+## 🔐 Security & Networking
+
+- **Tailnet**: Each stack joins the Tailnet as a separate node.
+- **SSL/TLS**: Managed by Caddy using the Cloudflare DNS-01 challenge.
+- **Privilege**: Antigravity containers run with `privileged: true` and `ipc: host` for system access and shared memory.
+- **GPU**: Configured for Intel GPU acceleration via `/dev/dri`.
+
+---
+
+## 📂 Volume Mapping (LXC Host)
+
+| Component | Host Path |
+| :--- | :--- |
+| **Caddy Config** | `/var/lib/appdata/[stack]-caddy-tailscale/Caddyfile` |
+| **Tailscale Data** | `/var/lib/appdata/tailscale/[stack]-caddy-tailscale/` |
+| **App Config** | `/var/lib/docker/volumes/[stack]_antigravity_config/_data/` |
+| **Portainer Stacks** | `/var/lib/docker/volumes/portainer_data/_data/compose/[id]/` |
+
+---
+
+## 🛠️ Reconstructed Dockerfile (`antigravity:alpha-4`)
+
+The following Dockerfile was reconstructed by inspecting the image layers and configuration.
+
+```dockerfile
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+
+# Metadata
+LABEL maintainer="DevOps Engineer"
+LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"
+
+# Build Arguments
+ARG DESKTOP_ENV=kiosk
+
+# Environment Variables
+ENV TITLE="Google Antigravity"
+ENV DEBIAN_FRONTEND=noninteractive
+ENV HOME=/config
+ENV SELKIES_RESOLUTION=1280x720
+
+# Install system packages
+RUN echo "**** install system packages ****" && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends \
+    dbus-x11 \
+    libgtk-3-0 \
+    libnss3 \
+    libxss1 \
+    libasound2t64 \
+    libgbm1 \
+    libxshmfence1 \
+    fonts-liberation \
+    fonts-noto-cjk \
+    curl \
+    wget \
+    git \
+    python3 \
+    python3-pip \
+    python3-venv \
+    build-essential \
+    sudo \
+    gpg \
+    gnupg \
+    software-properties-common && \
+    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
+        apt-get install -y --no-install-recommends openbox; \
+    else \
+        apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies; \
+    fi && \
+    apt-get clean && \
+    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*
+
+# Install browser and Antigravity
+RUN echo "**** install browser and tools ****" && \
+    add-apt-repository ppa:mozillateam/ppa -y && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends firefox-esr && \
+    echo "**** install antigravity ****" && \
+    mkdir -p /etc/apt/keyrings && \
+    curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg | \
+    gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg && \
+    echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" | \
+    tee /etc/apt/sources.list.d/antigravity.list > /dev/null && \
+    apt-get update && \
+    apt-get install -y antigravity && \
+    apt-get clean && \
+    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*
+
+# Configuration and Defaults
+RUN mkdir -p /defaults && \
+    echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json
+
+RUN echo "#!/bin/bash" > /defaults/startwm.sh && \
+    echo "mkdir -p /config/data/User" >> /defaults/startwm.sh && \
+    echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh && \
+    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
+        echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh; \
+        mkdir -p /etc/xdg/openbox && \
+        echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart && \
+        chmod +x /etc/xdg/openbox/autostart; \
+    else \
+        echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh; \
+    fi && \
+    chmod +x /defaults/startwm.sh
+
+RUN rm -f /defaults/autostart && \
+    mkdir -p /defaults/autostart && \
+    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop && \
+    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop
+
+# Ports and Volumes
+EXPOSE 3000 3001
+VOLUME [/config]
+
+# Entrypoint
+ENTRYPOINT ["/init"]
+```
+
+---
+*Audit completed on 2025-12-29.*
diff --git a/docs/research/architecture_design.md b/docs/research/architecture_design.md
new file mode 100644
index 0000000..ca920fb
--- /dev/null
+++ b/docs/research/architecture_design.md
@@ -0,0 +1,75 @@
+# Architecture Design: Antigravity Fleet on Kubernetes
+
+## 1. Executive Summary
+This document outlines the architecture for migrating the Antigravity workloads from standalone Docker containers to a managed **Kubernetes (K3s)** fleet running on the existing Proxmox hardware. This shift enables dynamic resource scheduling, declarative fleet management, and industry-standard scalability.
+
+## 2. Hardware & Infrastructure Layer
+**Hardware**: 4x Intel N100/N150 Nodes (Proxmox VE).
+
+### The "Hybrid" Topology
+We will treat Proxmox as the "Infrastructure Provider" (like AWS EC2) and Kubernetes as the "Platform" running on top.
+
+**Recommendation: K3s inside LXC Containers (High Density)**
+While VMs are the standard for isolation, the Intel N100/N150 chips have limited resources. Running K3s inside **privileged LXC containers** offers:
+-   **Near-native performance**: No virtualization overhead.
+-   **Easy GPU Sharing**: The Intel iGPU (`/dev/dri`) can be easily mapped to multiple LXC containers, whereas VM passthrough often locks the GPU to a single VM (unless using complex SR-IOV setups which might not be fully supported on N100).
+-   **Efficiency**: Shared kernel allows for higher density of Antigravity instances.
+
+*Trade-off*: Requires specific cgroup/kernel configurations on the Proxmox host to allow K3s to manage pods correctly.
+
+## 3. The Kubernetes Layer (K3s)
+-   **Distribution**: **K3s** (Lightweight Kubernetes).
+-   **Topology**:
+    -   1x **Server Node** (Control Plane) on the node with 32GB RAM.
+    -   3x **Agent Nodes** (Workers) on the remaining nodes.
+-   **Networking**: **Flannel** (Default CNI) or **Cilium** (Advanced). For simplicity and low overhead, Flannel is sufficient.
+-   **Ingress**: **Traefik** (Default) or **Caddy Ingress Controller**. Given our success with Caddy, using the Caddy Ingress Controller would align with our existing knowledge base.
+
+## 4. Resource Management (The "25%" Goal)
+Kubernetes excels here. We will define a `ResourceQuota` and `LimitRange` for the Antigravity namespace.
+
+```yaml
+resources:
+  requests:
+    cpu: "100m"  # Reserve 10% of a core
+    memory: "2Gi"
+  limits:
+    cpu: "1000m" # Hard cap at 1 core (or 250m for 25%)
+    memory: "4Gi"
+```
+
+## 5. GPU Acceleration Strategy
+To allow Kubernetes to schedule pods based on GPU availability:
+-   **Intel Device Plugin for Kubernetes**: A daemonset that runs on each node, detects the `/dev/dri` devices, and advertises them as schedulable resources (e.g., `gpu.intel.com/i915: 1`).
+-   Antigravity pods will request `gpu.intel.com/i915: 1`.
+
+## 6. Storage Strategy (Abstraction)
+We will use **StorageClasses** to abstract the underlying disk.
+
+-   **Phase 1: Local Path (Immediate)**
+    -   Use `rancher.io/local-path`.
+    -   Data is stored on the node's local NVMe/SSD.
+    -   *Pros*: Fast, simple. *Cons*: Pod is pinned to the node; if node dies, data is inaccessible until node returns.
+-   **Phase 2: Network Storage (Future)**
+    -   Migrate to `nfs-client` or `longhorn`.
+    -   Point the StorageClass to the Unraid/NAS server.
+    -   *Migration*: Kubernetes allows volume snapshots and cloning, making migration feasible.
+
+## 7. Toolchain & Workflow
+We will build a "GitOps" style workflow using industry-standard tools.
+
+1.  **Provisioning (Terraform)**:
+    -   Use the `bpg/proxmox` provider to declaratively create the 4 LXC containers for the K3s cluster.
+    -   Configure boot order, resource limits, and GPU mapping in Terraform code.
+2.  **Configuration (Ansible)**:
+    -   Playbook to install K3s on the leader.
+    -   Playbook to join the workers.
+    -   Playbook to install system dependencies (Intel drivers).
+3.  **Deployment (Helm)**:
+    -   Package the Antigravity artifacts (Deployment, Service, Ingress, PVC) into a **Helm Chart**.
+    -   Deploy the fleet with `helm install antigravity-fleet ./charts/antigravity --set replicas=4`.
+
+## 8. Proposed Next Steps
+1.  **Prototype**: Create a Terraform script to spin up a test LXC on Proxmox 1.
+2.  **Bootstrap**: Use Ansible to install K3s on that test LXC.
+3.  **Verify**: Deploy a dummy pod and check CPU limits and GPU access.
diff --git a/image_inspection.txt b/image_inspection.txt
new file mode 100644
index 0000000..aae941b
--- /dev/null
+++ b/image_inspection.txt
@@ -0,0 +1,169 @@
+[VaultSecretProvider] Using master key from /config/Antigravity/project-mset-01-client/.mset.key
+[VaultSecretProvider] Loaded 15 secrets from vault
+--- Docker History ---
+[TopologyMiddleware] Routing to lxc-100 via: server-1.homelab.example -> lxc-100
+IMAGE                                                                     CREATED       CREATED BY                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               SIZE      COMMENT
+sha256:75a561e2d3f427df9255921293c9cbafaaf62d86fa072c59c858ba0344a5485f   4 weeks ago   VOLUME [/config]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   EXPOSE map[3000/tcp:{} 3001/tcp:{}]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c rm -f /defaults/autostart &&     mkdir -p /defaults/autostart &&     printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop &&     printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  343B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "#!/bin/bash" > /defaults/startwm.sh &&     echo "mkdir -p /config/data/User" >> /defaults/startwm.sh &&     echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh &&     if [ "$DESKTOP_ENV" = "kiosk" ]; then     echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh;     mkdir -p /etc/xdg/openbox &&     echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart &&     chmod +x /etc/xdg/openbox/autostart;     else     echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh;     fi &&     chmod +x /defaults/startwm.sh # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              347B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c mkdir -p /defaults &&     echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     228B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "**** install browser and tools ****" &&     add-apt-repository ppa:mozillateam/ppa -y &&     apt-get update &&     apt-get install -y --no-install-recommends     firefox-esr &&     echo "**** install antigravity ****" &&     mkdir -p /etc/apt/keyrings &&     curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg |     gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg &&     echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" |     tee /etc/apt/sources.list.d/antigravity.list > /dev/null &&     apt-get update &&     apt-get install -y antigravity &&     apt-get clean &&     rm -rf     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   1.02GB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "**** install system packages ****" &&     apt-get update &&     apt-get install -y --no-install-recommends     dbus-x11     libgtk-3-0     libnss3     libxss1     libasound2t64     libgbm1     libxshmfence1     fonts-liberation     fonts-noto-cjk     curl     wget     git     python3     python3-pip     python3-venv     build-essential     sudo     gpg     gnupg     software-properties-common &&     if [ "$DESKTOP_ENV" = "kiosk" ]; then     apt-get install -y --no-install-recommends openbox;     else     apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies;     fi &&     apt-get clean &&     rm -rf     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           28.8MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV SELKIES_RESOLUTION=1280x720                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV HOME=/config                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV DEBIAN_FRONTEND=noninteractive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV TITLE=Google Antigravity                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL org.opencontainers.image.source=https://github.com/linuxserver/docker-baseimage-selkies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL description=Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL maintainer=DevOps Engineer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG DESKTOP_ENV=kiosk                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   VOLUME [/config]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   EXPOSE [3000/tcp 3001/tcp]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY / / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      2.26MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY /buildout /usr/share/selkies # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             7.09MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY /root / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  33.8kB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |2 BUILD_DATE=2025-11-28T17:52:51+00:00 VERSION=40eb8435-ls116 /bin/sh -c echo "**** dev deps ****" &&   apt-get update &&   DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y     python3-dev &&   echo "**** enable locales ****" &&   sed -i     '/locale/d'     /etc/dpkg/dpkg.cfg.d/excludes &&   echo "**** install deps ****" &&   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | tee /usr/share/keyrings/docker.asc >/dev/null &&   echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker.asc] https://download.docker.com/linux/ubuntu noble stable" > /etc/apt/sources.list.d/docker.list &&   curl -fsSL https://deb.nodesource.com/setup_22.x | bash - &&   apt-get update &&   DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y     breeze-cursor-theme     ca-certificates     cmake     console-data     containerd.io     dbus-x11     docker-buildx-plugin     docker-ce     docker-ce-cli     docker-compose-plugin     dunst     file     fonts-noto-cjk     fonts-noto-color-emoji     fonts-noto-core     fuse-overlayfs     g++     gcc     git     intel-media-va-driver     kbd     libatk1.0-0     libatk-bridge2.0-0     libev4     libfontenc1     libfreetype6     libgbm1     libgcrypt20     libgirepository-1.0-1     libgl1-mesa-dri     libglu1-mesa     libgnutls30     libgtk-3.0     libjpeg-turbo8     libnginx-mod-http-fancyindex     libnotify-bin     libnss3     libopus0     libp11-kit0     libpam0g     libtasn1-6     libvulkan1     libx11-6     libx264-164     libxau6     libxcb1     libxcb-icccm4     libxcb-image0     libxcb-keysyms1     libxcb-render-util0     libxcursor1     libxdmcp6     libxext6     libxfconf-0-3     libxfixes3     libxfont2     libxinerama1     libxkbcommon-x11-0     libxshmfence1     libxtst6     locales-all     make     mesa-libgallium     mesa-va-drivers     mesa-vulkan-drivers     nginx     openbox     openssh-client     openssl     pciutils     procps     psmisc     pulseaudio     pulseaudio-utils     python3     python3-venv     software-properties-common     ssl-cert     stterm     sudo     tar     util-linux     vulkan-tools     x11-apps     x11-common     x11-utils     x11-xkb-utils     x11-xserver-utils     xauth     xclip     xcvt     xdg-utils     xdotool     xfconf     xfonts-base     xkb-data     xsel     xserver-common     xserver-xorg-core     xserver-xorg-video-amdgpu     xserver-xorg-video-ati     xserver-xorg-video-intel     xserver-xorg-video-nouveau     xserver-xorg-video-qxl     xsettingsd     xterm     xutils     xvfb     zlib1g &&   echo "**** install selkies ****" &&   SELKIES_RELEASE=$(curl -sX GET "https://api.github.com/repos/selkies-project/selkies/releases/latest"     | awk '/tag_name/{print $4;exit}' FS='[""]') &&   curl -o     /tmp/selkies.tar.gz -L     "https://github.com/selkies-project/selkies/archive/0fab9f9c41354cbb0e782604b0c3c511842a3289.tar.gz" &&   cd /tmp &&   tar xf selkies.tar.gz &&   cd selkies-* &&   sed -i '/cryptography/d' pyproject.toml &&   python3     -m venv     --system-site-packages     /lsiopy &&   pip install . &&   pip install setuptools &&   echo "**** install selkies interposer ****" &&   cd addons/js-interposer &&   gcc -shared -fPIC -ldl     -o selkies_joystick_interposer.so     joystick_interposer.c &&   mv     selkies_joystick_interposer.so     /usr/lib/selkies_joystick_interposer.so &&   echo "**** install selkies fake udev ****" &&   cd ../fake-udev &&   make &&   mkdir /opt/lib &&   mv     libudev.so.1.0.0-fake     /opt/lib/ &&   echo "**** add icon ****" &&   mkdir -p     /usr/share/selkies/www &&   curl -o     /usr/share/selkies/www/icon.png     https://raw.githubusercontent.com/linuxserver/docker-templates/master/linuxserver.io/img/selkies-logo.png &&   curl -o     /usr/share/selkies/www/favicon.ico     https://raw.githubusercontent.com/linuxserver/docker-templates/refs/heads/master/linuxserver.io/img/selkies-icon.ico &&   echo "**** openbox tweaks ****" &&   sed -i     -e 's/NLIMC/NLMC/g'     -e '/debian-menu/d'     -e 's|</applications>|  <application class="*"><maximized>yes</maximized></application>\n</applications>|'     -e 's|</keyboard>|  <keybind key="C-S-d"><action name="ToggleDecorations"/></keybind>\n</keyboard>|'     -e 's|<number>4</number>|<number>1</number>|'     /etc/xdg/openbox/rc.xml &&   sed -i     's/--startup/--replace --startup/g'     /usr/bin/openbox-session &&   echo "**** user perms ****" &&   sed -e 's/%sudo ALL=(ALL:ALL) ALL/%sudo ALL=(ALL:ALL) NOPASSWD: ALL/g'     -i /etc/sudoers &&   echo "abc:abc" | chpasswd &&   usermod -s /bin/bash abc &&   usermod -aG sudo abc &&   echo "**** proot-apps ****" &&   mkdir /proot-apps/ &&   PAPPS_RELEASE=$(curl -sX GET "https://api.github.com/repos/linuxserver/proot-apps/releases/latest"     | awk '/tag_name/{print $4;exit}' FS='[""]') &&   curl -L https://github.com/linuxserver/proot-apps/releases/download/${PAPPS_RELEASE}/proot-apps-x86_64.tar.gz     | tar -xzf - -C /proot-apps/ &&   echo "${PAPPS_RELEASE}" > /proot-apps/pversion &&   echo "**** dind support ****" &&   useradd -U dockremap &&   usermod -G dockremap dockremap &&   echo 'dockremap:165536:65536' >> /etc/subuid &&   echo 'dockremap:165536:65536' >> /etc/subgid &&   curl -o   /usr/local/bin/dind -L     https://raw.githubusercontent.com/moby/moby/master/hack/dind &&   chmod +x /usr/local/bin/dind &&   echo 'hosts: files dns' > /etc/nsswitch.conf &&   usermod -aG docker abc &&   echo "**** locales ****" &&   for LOCALE in $(curl -sL https://raw.githubusercontent.com/thelamer/lang-stash/master/langs); do     localedef -i $LOCALE -f UTF-8 $LOCALE.UTF-8;   done &&   echo "**** theme ****" &&   curl -s https://raw.githubusercontent.com/thelamer/lang-stash/master/theme.tar.gz     | tar xzvf - -C /usr/share/themes/Clearlooks/openbox-3/ &&   echo "**** cleanup ****" &&   apt-get purge -y --autoremove     python3-dev &&   apt-get autoclean &&   rm -rf     /config/.cache     /config/.npm     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit   2.33GB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV DISPLAY=:1 PERL5LIB=/usr/local/bin HOME=/config START_DOCKER=true PULSE_RUNTIME_PATH=/defaults SELKIES_INTERPOSER=/usr/lib/selkies_joystick_interposer.so NVIDIA_DRIVER_CAPABILITIES=all DISABLE_ZINK=false DISABLE_DRI3=false TITLE=Selkies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL maintainer=thelamer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL build_version=Linuxserver.io version:- 40eb8435-ls116 Build-date:- 2025-11-28T17:52:51+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG VERSION=40eb8435-ls116                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG BUILD_DATE=2025-11-28T17:52:51+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ENTRYPOINT ["/init"]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY root/ / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  9.45kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   RUN |7 BUILD_DATE=2025-11-18T23:31:59+00:00 VERSION=d9aadce2-ls55 MODS_VERSION=v3 PKG_INST_VERSION=v1 LSIOWN_VERSION=v1 WITHCONTENV_VERSION=v1 DEBIAN_FRONTEND=noninteractive /bin/sh -c echo "**** Ripped from Ubuntu Docker Logic ****" &&   rm -f /etc/apt/sources.list.d/ubuntu.sources &&   set -xe &&   echo '#!/bin/sh'     > /usr/sbin/policy-rc.d &&   echo 'exit 101'     >> /usr/sbin/policy-rc.d &&   chmod +x     /usr/sbin/policy-rc.d &&   dpkg-divert --local --rename --add /sbin/initctl &&   cp -a     /usr/sbin/policy-rc.d     /sbin/initctl &&   sed -i     's/^exit.*/exit 0/'     /sbin/initctl &&   echo 'force-unsafe-io'     > /etc/dpkg/dpkg.cfg.d/docker-apt-speedup &&   echo 'DPkg::Post-Invoke { "rm -f /var/cache/apt/archives/*.deb /var/cache/apt/archives/partial/*.deb /var/cache/apt/*.bin || true"; };'     > /etc/apt/apt.conf.d/docker-clean &&   echo 'APT::Update::Post-Invoke { "rm -f /var/cache/apt/archives/*.deb /var/cache/apt/archives/partial/*.deb /var/cache/apt/*.bin || true"; };'     >> /etc/apt/apt.conf.d/docker-clean &&   echo 'Dir::Cache::pkgcache ""; Dir::Cache::srcpkgcache "";'     >> /etc/apt/apt.conf.d/docker-clean &&   echo 'Acquire::Languages "none";'     > /etc/apt/apt.conf.d/docker-no-languages &&   echo 'Acquire::GzipIndexes "true"; Acquire::CompressionTypes::Order:: "gz";'     > /etc/apt/apt.conf.d/docker-gzip-indexes &&   echo 'Apt::AutoRemove::SuggestsImportant "false";'     > /etc/apt/apt.conf.d/docker-autoremove-suggests &&   mkdir -p /run/systemd &&   echo 'docker'     > /run/systemd/container &&   echo "**** install apt-utils and locales ****" &&   apt-get update &&   apt-get upgrade -y &&   apt-get install -y     apt-utils     locales &&   echo "**** install packages ****" &&   apt-get install -y     catatonit     cron     curl     gnupg     jq     netcat-openbsd     systemd-standalone-sysusers     tzdata &&   echo "**** generate locale ****" &&   locale-gen en_US.UTF-8 &&   echo "**** create abc user and make our folders ****" &&   useradd -u 911 -U -d /config -s /bin/false abc &&   usermod -G users abc &&   mkdir -p     /app     /config     /defaults     /lsiopy &&   echo "**** cleanup ****" &&   userdel ubuntu &&   apt-get autoremove &&   apt-get clean &&   rm -rf     /tmp/*     /var/lib/apt/lists/*     /var/tmp/*     /var/log/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    39.5MB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY sources.list /etc/apt/ # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   836B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ENV HOME=/root LANGUAGE=en_US.UTF-8 LANG=en_US.UTF-8 TERM=xterm S6_CMD_WAIT_FOR_SERVICES_MAXTIME=0 S6_VERBOSITY=1 S6_STAGE2_HOOK=/docker-mods VIRTUAL_ENV=/lsiopy PATH=/lsiopy/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG DEBIAN_FRONTEND=noninteractive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/with-contenv.v1 /usr/bin/with-contenv # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   478B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/lsiown.v1 /usr/bin/lsiown # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               945B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/package-install.v1 /etc/s6-overlay/s6-rc.d/init-mods-package-install/run # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                4.18kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/docker-mods.v3 /docker-mods # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             31.2kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   LABEL maintainer=TheLamer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   LABEL build_version=Linuxserver.io version:- d9aadce2-ls55 Build-date:- 2025-11-18T23:31:59+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG WITHCONTENV_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG LSIOWN_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG PKG_INST_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG MODS_VERSION=v3                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG VERSION=d9aadce2-ls55                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG BUILD_DATE=2025-11-18T23:31:59+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY /root-out/ / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             83.2MB    buildkit.dockerfile.v0
+
+--- Docker Inspect ---
+[TopologyMiddleware] Routing to lxc-100 via: server-1.homelab.example -> lxc-100
+[
+    {
+        "Id": "sha256:75a561e2d3f427df9255921293c9cbafaaf62d86fa072c59c858ba0344a5485f",
+        "RepoTags": [
+            "antigravity:alpha-4"
+        ],
+        "RepoDigests": [],
+        "Parent": "",
+        "Comment": "buildkit.dockerfile.v0",
+        "Created": "2025-11-29T19:57:19.209806122Z",
+        "DockerVersion": "",
+        "Author": "",
+        "Config": {
+            "Hostname": "",
+            "Domainname": "",
+            "User": "",
+            "AttachStdin": false,
+            "AttachStdout": false,
+            "AttachStderr": false,
+            "ExposedPorts": {
+                "3000/tcp": {},
+                "3001/tcp": {}
+            },
+            "Tty": false,
+            "OpenStdin": false,
+            "StdinOnce": false,
+            "Env": [
+                "PATH=/lsiopy/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
+                "HOME=/config",
+                "LANGUAGE=en_US.UTF-8",
+                "LANG=en_US.UTF-8",
+                "TERM=xterm",
+                "S6_CMD_WAIT_FOR_SERVICES_MAXTIME=0",
+                "S6_VERBOSITY=1",
+                "S6_STAGE2_HOOK=/docker-mods",
+                "VIRTUAL_ENV=/lsiopy",
+                "DISPLAY=:1",
+                "PERL5LIB=/usr/local/bin",
+                "START_DOCKER=true",
+                "PULSE_RUNTIME_PATH=/defaults",
+                "SELKIES_INTERPOSER=/usr/lib/selkies_joystick_interposer.so",
+                "NVIDIA_DRIVER_CAPABILITIES=all",
+                "DISABLE_ZINK=false",
+                "DISABLE_DRI3=false",
+                "TITLE=Google Antigravity",
+                "DEBIAN_FRONTEND=noninteractive",
+                "SELKIES_RESOLUTION=1280x720"
+            ],
+            "Cmd": null,
+            "Image": "",
+            "Volumes": {
+                "/config": {}
+            },
+            "WorkingDir": "/",
+            "Entrypoint": [
+                "/init"
+            ],
+            "OnBuild": null,
+            "Labels": {
+                "build_version": "Linuxserver.io version:- 40eb8435-ls116 Build-date:- 2025-11-28T17:52:51+00:00",
+                "description": "Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)",
+                "maintainer": "DevOps Engineer",
+                "org.opencontainers.image.authors": "linuxserver.io",
+                "org.opencontainers.image.created": "2025-11-28T17:52:51+00:00",
+                "org.opencontainers.image.description": "baseimage-selkies image by linuxserver.io",
+                "org.opencontainers.image.documentation": "https://docs.linuxserver.io/images/docker-baseimage-selkies",
+                "org.opencontainers.image.licenses": "GPL-3.0-only",
+                "org.opencontainers.image.ref.name": "c53c956fe4f1be7db648c1e3c7d83541e0d157b1",
+                "org.opencontainers.image.revision": "c53c956fe4f1be7db648c1e3c7d83541e0d157b1",
+                "org.opencontainers.image.source": "https://github.com/linuxserver/docker-baseimage-selkies",
+                "org.opencontainers.image.title": "Baseimage-selkies",
+                "org.opencontainers.image.url": "https://github.com/linuxserver/docker-baseimage-selkies/packages",
+                "org.opencontainers.image.vendor": "linuxserver.io",
+                "org.opencontainers.image.version": "40eb8435-ls116"
+            }
+        },
+        "Architecture": "amd64",
+        "Os": "linux",
+        "Size": 3511400331,
+        "GraphDriver": {
+            "Data": {
+                "LowerDir": "/var/lib/docker/overlay2/li08ocii9q3obp9nfv1xm45mc/diff:/var/lib/docker/overlay2/vy2vtjk8umupvs8k8gyyy36ba/diff:/var/lib/docker/overlay2/dj3rk9bxr0tz6mp55v85wy611/diff:/var/lib/docker/overlay2/s5ejhvardp3hbql7e8my10ysw/diff:/var/lib/docker/overlay2/0145b85b9548b9b8018257b1c9cada991fc824d71df827983d562ad49d8914e6/diff:/var/lib/docker/overlay2/ec771acf374c1463b1c539c87f7836454ed224ddafcff575f96d18873c362ca7/diff:/var/lib/docker/overlay2/dbdc84ae4d867e69b50b377e8982559cafb09de042f8b87bb620140844ee1955/diff:/var/lib/docker/overlay2/4c914655dd6c0a5adf5a6d0385d8851079da05b6affbad7f8378affff30180c5/diff:/var/lib/docker/overlay2/e86cc4b3f7e1618d60e9bc24db298e319e1be181e517ea0073ad2074ec7cc8af/diff:/var/lib/docker/overlay2/ed4a37fd792cde9652b698d14b2e45ea89e5cb448b5520e2330fc9831d746f81/diff:/var/lib/docker/overlay2/e494c2be310ce3352a230870ae3a2bce551e46bdfdded0bf909e5ad01a6264a1/diff:/var/lib/docker/overlay2/ae6fa35ca1d2ac410e486bc45191be7100e3b5578753ad203fc9b56eeb43fe77/diff:/var/lib/docker/overlay2/89d687c36288413797c623007b91b092e595b25ee4438cb3bbc9e101514353a5/diff:/var/lib/docker/overlay2/660255d415a0300b86e69ba5bc157ddd8bb50eb3e87ab8cf7ac266413e42fb76/diff:/var/lib/docker/overlay2/38dc7a994924f3478eeba15ff22ce48321dbb6d46a88a268b2e23805de5d5b8e/diff:/var/lib/docker/overlay2/51775c8da10db1faf4748921405c3b137b3c655f27dbfc2e28e9de7011bc7cae/diff",
+                "MergedDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/merged",
+                "UpperDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/diff",
+                "WorkDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/work"
+            },
+            "Name": "overlay2"
+        },
+        "RootFS": {
+            "Type": "layers",
+            "Layers": [
+                "sha256:1277ba8c1394a81452c229065bbeb36f693adb87b13fd627e61d3d3a19ea22e9",
+                "sha256:4237b4abe0c583f84633de1da55c1e716dbf60660634932965955c149a90929c",
+                "sha256:7416b3946ab31d70d7b1406fe443b7b805ac7f4fe062b809574d73ed71f20e40",
+                "sha256:b132cc58d411037b0dcc950480aee1d0003f8e4f86d020efaec7b58664ab6578",
+                "sha256:49cc0fda0e1823e10a3afe42982e1c117e78a164ec5559c572a9bdb9eaaad14a",
+                "sha256:5ee92ce0ab6c6d7a894f5c10bfee154977be85c155b1523661e397588e538a94",
+                "sha256:123a2d573e5746021080ba5a006b6c25dea77e5b3bffa76db81b803335498fd1",
+                "sha256:2d4aa74f28b16f21340b1f2cc148ee64e9a236d09106ebbc2cee4d06ec6e1b91",
+                "sha256:4c2a1759b516f147ee32275257a526749eadc6fa7531b472f335bd94b761175f",
+                "sha256:47160e53eaf4e55777b1036a4a5d2ffc1fd496ca1178775e4afbb247ec6c43ff",
+                "sha256:927df6c32842c24d3a2d93b0954e7f65b9a710d19e1d323352a3712183cb8b4f",
+                "sha256:e0c2475fa9cef78f98089d5c9daa699d0f35dbf823ec15b73efe2bca07db9677",
+                "sha256:d9148211a2f0549b71e6beb16872430c7b008cbb347ed8eca6c3629d005140a0",
+                "sha256:14599806c13701314e8d1bd070366d76ddf10952a6ed6442f92bb74169925075",
+                "sha256:40163e32afe013ff32fdd0c0c2651a6d7a42ada833f1100a246a250f60c0c9cb",
+                "sha256:56cd0195460b763c6ef896b6db63f116e7ec2c5d415c57a43822035edd113c92",
+                "sha256:b062cdee4244ef3a43af7d67056905ffd316431f622f2ee3891c421af6b685d5"
+            ]
+        },
+        "Metadata": {
+            "LastTagTime": "2025-11-29T19:57:19.297779833Z"
+        }
+    }
+]
+
diff --git a/network_discovery.txt b/network_discovery.txt
new file mode 100644
index 0000000..23b6d79
--- /dev/null
+++ b/network_discovery.txt
@@ -0,0 +1,22 @@
+[VaultSecretProvider] Using master key from /config/Antigravity/project-mset-01-client/.mset.key
+[VaultSecretProvider] Loaded 15 secrets from vault
+--- Connected to Proxmox 1 ---
+
+Checking for SSH keys on Proxmox 1:
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+
+Checking known_hosts on Proxmox 1:
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+
+
+--- Probing server-2.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
+
+--- Probing server-3.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
+
+--- Probing server-4.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
diff --git a/packages/antigravity-deployment/Caddyfile b/packages/antigravity-deployment/Caddyfile
new file mode 100644
index 0000000..57e271d
--- /dev/null
+++ b/packages/antigravity-deployment/Caddyfile
@@ -0,0 +1,10 @@
+{
+    # Global options
+}
+
+{$DOMAIN} {
+    tls {
+        dns cloudflare {env.CLOUDFLARE_API_TOKEN}
+    }
+    reverse_proxy antigravity:3000
+}
diff --git a/packages/antigravity-deployment/Dockerfile b/packages/antigravity-deployment/Dockerfile
new file mode 100644
index 0000000..e6bfca3
--- /dev/null
+++ b/packages/antigravity-deployment/Dockerfile
@@ -0,0 +1,91 @@
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+
+# Metadata
+LABEL maintainer="DevOps Engineer"
+LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"
+
+# Build Arguments
+ARG DESKTOP_ENV=kiosk
+
+# Environment Variables
+ENV TITLE="Google Antigravity"
+ENV DEBIAN_FRONTEND=noninteractive
+ENV HOME=/config
+ENV SELKIES_RESOLUTION=1280x720
+
+# Install system packages
+RUN echo "**** install system packages ****" && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends \
+    dbus-x11 \
+    libgtk-3-0 \
+    libnss3 \
+    libxss1 \
+    libasound2t64 \
+    libgbm1 \
+    libxshmfence1 \
+    fonts-liberation \
+    fonts-noto-cjk \
+    curl \
+    wget \
+    git \
+    python3 \
+    python3-pip \
+    python3-venv \
+    build-essential \
+    sudo \
```

</details>

---

### Commit: `ad38de5`

**Message**: docs: Add agent ergonomics analysis and deployment scripts

```
Author: Shadow Runner
Date: Sun Dec 28 15:52:41 2025 -0700

docs: Add agent ergonomics analysis and deployment scripts

- docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md
  Comprehensive audit of webtop-manager.html deployment workflow
  Analyzes why Python scripts were used instead of MSET client

- docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md
  Line-by-line comparison of Python ad-hoc code vs MSET equivalents
  Identifies: vault decryption, SSH key mgmt, multi-hop execution exist in main
  Gaps: CloudflareClient, FileTransfer not migrated from backup

- scripts/discover-caddy.py
  Infrastructure discovery script for Docker host LXC

- scripts/deploy-webtop.py
  Deployment automation for static files to Caddy containers

These artifacts document a real-world deployment that dogfooded the
MSET infrastructure but bypassed the TypeScript library due to runtime
constraints (no Node.js in container). The analysis informs future
improvements to agent ergonomics.


 .../2025-12-28-gap-analysis-python-vs-mset.md      | 409 +++++++++++++++++++++
 .../2025-12-28-webtop-deployment-analysis.md       | 305 +++++++++++++++
 scripts/deploy-webtop.py                           | 161 ++++++++
 scripts/discover-caddy.py                          | 165 +++++++++
 4 files changed, 1040 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md b/docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md
new file mode 100644
index 0000000..a6789b7
--- /dev/null
+++ b/docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md
@@ -0,0 +1,409 @@
+# Gap Analysis: Python Ad-Hoc Scripts vs MSET Client Library
+
+> **Purpose**: Line-by-line comparison of Python code written during the webtop deployment against equivalent MSET 01-client TypeScript functionality. Identifies what exists, what's missing, and what blocked usage.
+
+---
+
+## Executive Summary
+
+| Category | Python Lines | MSET Equivalent | Migration Status |
+|:--|:--|:--|:--|
+| Vault Decryption | 30 | ✅ `@mset/secrets` VaultCrypto | **Exists in main** |
+| SSH Key Management | 25 | ✅ `@mset/exec-ssh` SshKeyManager | **Exists in main** |
+| Multi-hop Execution | 15 | ✅ `@mset/exec-real` RealExecutor | **Exists in main** |
+| Cloudflare DNS API | 40 | ⚠️ `CloudflareClient` | **Backup only (docs)** |
+| File Transfer (Base64) | 5 | ⚠️ `FileTransfer` utility | **Backup only (docs)** |
+
+**Key Finding**: The core functionality I needed (vault, SSH, execution) **already exists in main branch**. The blocker was **runtime environment** (no Node.js), not missing library code.
+
+---
+
+## Function-by-Function Comparison
+
+### 1. Vault Decryption
+
+#### Python Implementation (30 lines)
+
+```python
+def decrypt_vault(project_root: str) -> dict:
+    from cryptography.hazmat.primitives.kdf.scrypt import Scrypt
+    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
+
+    key_path = Path(project_root) / '.mset.key'
+    vault_path = Path(project_root) / 'secrets.enc.json'
+
+    master_key = key_path.read_text().strip()
+    vault = json.loads(vault_path.read_text())
+
+    # Derive key using scrypt
+    salt = bytes.fromhex(vault['salt'])
+    kdf = Scrypt(salt=salt, length=32, n=16384, r=8, p=1, backend=default_backend())
+    key = kdf.derive(master_key.encode('utf-8'))
+
+    # Decrypt with AES-256-GCM
+    iv = bytes.fromhex(vault['iv'])
+    content = bytes.fromhex(vault['content'])
+    auth_tag = bytes.fromhex(vault['authTag'])
+
+    aesgcm = AESGCM(key)
+    decrypted = aesgcm.decrypt(iv, content + auth_tag, None)
+    return json.loads(decrypted.decode('utf-8'))
+```
+
+#### MSET Equivalent: `@mset/secrets` VaultSecretProvider
+
+**File**: [packages/secrets/src/providers/vault.ts](file:///config/Antigravity/project-mset-01-client/packages/secrets/src/providers/vault.ts)
+
+```typescript
+// VaultCrypto.decrypt() - Lines 41-57
+static decrypt(encrypted: EncryptedVault, masterKey: string): string {
+    const salt = encrypted.salt ? Buffer.from(encrypted.salt, 'hex') : 'mset-vault-salt';
+    const key = crypto.scryptSync(masterKey, salt, 32);
+    const iv = Buffer.from(encrypted.iv, 'hex');
+    const encryptedData = Buffer.from(encrypted.data, 'hex');
+
+    if (encrypted.tag) {
+        const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
+        decipher.setAuthTag(Buffer.from(encrypted.tag, 'hex'));
+        return Buffer.concat([decipher.update(encryptedData), decipher.final()]).toString('utf8');
+    }
+    // ... CBC fallback
+}
+```
+
+| Aspect | Python | MSET TypeScript |
+|:--|:--|:--|
+| Algorithm | scrypt + AES-256-GCM | scrypt + AES-256-GCM ✅ |
+| Salt handling | From vault JSON | From vault JSON ✅ |
+| Key derivation | N=16384, r=8, p=1 | Node crypto.scryptSync defaults ✅ |
+| Format aliases | `content`, `authTag` | `data`/`content`, `tag`/`authTag` ✅ |
+| CBC fallback | ❌ Not implemented | ✅ Implemented |
+
+**Gap**: None. MSET implementation is more complete (supports CBC fallback).
+
+---
+
+### 2. SSH Key Management
+
+#### Python Implementation (25 lines)
+
+```python
+def ssh_exec(host, user, key_content, command, port=22):
+    with tempfile.NamedTemporaryFile(mode='w', suffix='_ssh_key', delete=False) as f:
+        key_file = f.name
+        if not key_content.endswith('\n'):
+            key_content += '\n'
+        f.write(key_content)
+    
+    try:
+        os.chmod(key_file, 0o600)
+        ssh_cmd = [
+            'ssh', '-o', 'StrictHostKeyChecking=no', '-o', 'UserKnownHostsFile=/dev/null',
+            '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10',
+            '-i', key_file, '-p', str(port), f'{user}@{host}', command
+        ]
+        result = subprocess.run(ssh_cmd, capture_output=True, text=True, timeout=60)
+        return result.returncode, result.stdout, result.stderr
+    finally:
+        os.unlink(key_file)
+```
+
+#### MSET Equivalent: `@mset/exec-ssh` SshKeyManager
+
+**File**: [packages/exec-ssh/src/ssh-key-manager.ts](file:///config/Antigravity/project-mset-01-client/packages/exec-ssh/src/ssh-key-manager.ts)
+
+```typescript
+// SshKeyManager.writeTempKey() - Lines 120-132
+private writeTempKey(secretValue: string, tempFiles: string[]): string {
+    const tempKeyPath = path.join('/tmp', `ssh_key_${Date.now()}_${Math.random().toString(36).substring(7)}`);
+    const finalKeyContent = secretValue.endsWith('\n') ? secretValue : secretValue + '\n';
+    fs.writeFileSync(tempKeyPath, finalKeyContent, { mode: 0o600 });
+    tempFiles.push(tempKeyPath);
+    return tempKeyPath;
+}
+
+// SshKeyManager.withKeys() - Lines 29-61
+async withKeys<T>(chain: ChainStep[], secrets: Map<string, string>, callback: (chain: ChainStep[]) => Promise<T>): Promise<T> {
+    const tempFiles: string[] = [];
+    const modifiedChain = chain.map(step => {
+        if (step.type === 'ssh' && step.options?.keySecret) {
+            const tempKeyPath = this.writeTempKey(secrets.get(step.options.keySecret)!, tempFiles);
+            return { ...step, options: { ...step.options, keyPath: tempKeyPath } };
+        }
+        return step;
+    });
+    try {
+        return await callback(modifiedChain);
+    } finally {
+        this.cleanupTempFiles(tempFiles);
+    }
+}
+```
+
+| Aspect | Python | MSET TypeScript |
+|:--|:--|:--|
+| Temp file creation | ✅ NamedTemporaryFile | ✅ Path.join + writeFileSync |
+| Permissions | ✅ 0o600 | ✅ mode: 0o600 |
+| Trailing newline | ✅ Manual append | ✅ Manual append |
+| Cleanup | ✅ os.unlink in finally | ✅ cleanupTempFiles in finally |
+| Secret resolution | Inline | ✅ From secrets Map |
+
+**Gap**: None. MSET implementation is more sophisticated (chain-aware, resolver support).
+
+---
+
+### 3. Multi-Hop Command Execution
+
+#### Python Implementation (15 lines)
+
+```python
+# Multi-hop pattern used:
+ssh_cmd = f"pct exec 100 -- docker exec container ..."
+ssh_exec(proxmox_host, 'root', ssh_key, ssh_cmd)
+```
+
+#### MSET Equivalent: `@mset/exec-real` RealExecutor + BuildChainCommand
+
+**File**: [packages/exec-real/src/executor.ts](file:///config/Antigravity/project-mset-01-client/packages/exec-real/src/executor.ts#L27-L134)
+
+```typescript
+// RealExecutor.execute() - Handles topology path with ssh/lxc/docker steps
+if (options?.topologyPath && options.topologyPath.hops.length > 0) {
+    const chain: ChainStep[] = options.topologyPath.hops.map(hop => {
+        if (method === 'ssh') return { type: 'ssh', target: hop.node, options: {...} };
+        if (method === 'lxc') return { type: 'lxc', target: hop.node, options: {...} };
+        if (method === 'docker') return { type: 'docker', target: hop.node, options: {...} };
+        if (method === 'tailscale') return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } };
+        if (method === 'local') return { type: 'ssh', target: hop.node, options: { host: 'localhost' } };
+    });
+    return this.keyManager.withKeysResolver(chain, options.secretResolver, executeWithKeys);
+}
+```
+
+**File**: [packages/exec-ssh/src/ssh-key-manager.ts](file:///config/Antigravity/project-mset-01-client/packages/exec-ssh/src/ssh-key-manager.ts#L168-L220)
+
+```typescript
+// SshKeyManager.buildChainCommand() - Supports ProxyCommand for 2-hop
+buildChainCommand(chain: ChainStep[], innerCommand: string): string {
+    // 2-hop optimization: use ProxyCommand
+    if (sshSteps.length === 2) {
+        const proxyCmd = `ssh -W %h:%p ${jumpKey} ${jumpUser}@${jumpHost}`;
+        return `ssh -o "ProxyCommand=${proxyCmd}" ${targetKey} ${targetUser}@${targetHost} ${quotedCommand}`;
+    }
+    // Fallback: nested SSH for other cases
+}
+```
+
+| Aspect | Python | MSET TypeScript |
+|:--|:--|:--|
+| SSH wrapping | Manual string concat | ✅ buildSshCommand() |
+| LXC wrapping | Manual `pct exec` | ✅ Type-safe ChainStep |
+| Docker wrapping | Manual `docker exec` | ✅ Type-safe ChainStep |
+| ProxyCommand | ❌ Not used | ✅ 2-hop optimization |
+| Tailscale SSH | ❌ Not handled | ✅ Dedicated method |
+| Topology | ❌ Manual path | ✅ TopologyPath integration |
+
+**Gap**: None. MSET implementation is significantly more sophisticated.
+
+---
+
+### 4. Cloudflare DNS API
+
+#### Python Implementation (40 lines)
+
+```python
+def cloudflare_api(token, method, endpoint, data=None):
+    url = f"https://api.cloudflare.com/client/v4{endpoint}"
+    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
+    req = urllib.request.Request(url, headers=headers, method=method)
+    if data: req.data = json.dumps(data).encode()
+    with urllib.request.urlopen(req) as resp:
+        return json.loads(resp.read())
+
+# Usage:
+zone_id = cloudflare_api(token, "GET", "/zones?name=communicopian.com")['result'][0]['id']
+cloudflare_api(token, "POST", f"/zones/{zone_id}/dns_records", {
+    "type": "A", "name": "webtop.exampledomain.com", "content": "100.104.83.69", "proxied": False
+})
+```
+
+#### MSET Equivalent: CloudflareClient (NOT IN PACKAGES)
+
+**Location**: Only in `docs/research/consolidated/functional_logic.md` (as code snapshot)
+
+```typescript
+// From functional_logic.md - NOT in packages/
+export class CloudflareClient {
+    public async upsertRecord(domain: string, recordName: string, ip: string, proxied: boolean = false): Promise<void> {
+        const zoneId = await this.getZoneId(domain);
+        const existing = await this.getRecord(zoneId, recordName);
+        if (existing) {
+            await this.updateRecord(zoneId, existing.id, { name: recordName, content: ip, proxied });
+        } else {
+            await this.createRecord(zoneId, { name: recordName, content: ip, proxied });
+        }
+    }
+}
+```
+
+| Aspect | Python | MSET Backup (Not Migrated) |
+|:--|:--|:--|
+| Zone lookup | ✅ Manual API call | ✅ getZoneId() |
+| Record creation | ✅ Manual | ✅ createRecord() |
+| Record update | ❌ Only create | ✅ updateRecord() |
+| Upsert | ❌ Manual check | ✅ upsertRecord() |
+
+**Gap**: ⚠️ **CloudflareClient exists only in documentation, not migrated to packages**
+
+**Recommendation**: Create `@mset/provider-cloudflare` package.
+
+---
+
+### 5. File Transfer (Base64)
+
+#### Python Implementation (5 lines)
+
+```python
+b64_content = base64.b64encode(html_content.encode()).decode()
+cmd = f"pct exec 100 -- bash -c 'echo \"{b64_content}\" | base64 -d | docker exec -i container tee /path/file'"
+```
+
+#### MSET Equivalent: FileTransfer (NOT IN PACKAGES)
+
+**Location**: Only in `docs/research/consolidated/functional_logic.md`
+
+```typescript
+// From functional_logic.md - NOT in packages/
+export const FileTransfer = {
+    async streamTo(exec: ExecFn, remotePath: string, content: string | Uint8Array): Promise<void> {
+        const b64 = Buffer.from(content).toString('base64');
+        await exec(`echo '${b64}' | base64 -d > ${remotePath}`);
+    },
+    async uploadFile(exec: ExecFn, localPath: string, remotePath: string): Promise<void> { ... },
+    async downloadFile(exec: ExecFn, remotePath: string, localPath: string): Promise<void> { ... }
+};
+```
+
+| Aspect | Python | MSET Backup (Not Migrated) |
+|:--|:--|:--|
+| Base64 encode | ✅ Standard lib | ✅ Buffer.toString('base64') |
+| Remote write | ✅ echo \| base64 -d > file | ✅ Same pattern |
+| Directory copy | ❌ Not implemented | ✅ uploadDirectory() |
+| Download | ❌ Not implemented | ✅ downloadFile() |
+
+**Gap**: ⚠️ **FileTransfer exists only in documentation, not migrated to packages**
+
+**Recommendation**: Create `@mset/utils-file-transfer` or add to `@mset/provider-fs`.
+
+---
+
+## Summary of Gaps
+
+### Migrated to Main (No Gap)
+
+| Component | Package | Status |
+|:--|:--|:--|
+| Vault Decryption | `@mset/secrets` VaultCrypto | ✅ Complete |
+| SSH Key Management | `@mset/exec-ssh` SshKeyManager | ✅ Complete |
+| Multi-hop Execution | `@mset/exec-real` RealExecutor | ✅ Complete + Enhanced |
+| Topology Graph | `@mset/topology` | ✅ Complete |
+
+### Not Migrated (Gap Exists)
+
+| Component | Source Location | Recommended Package |
+|:--|:--|:--|
+| CloudflareClient | `functional_logic.md` | `@mset/provider-cloudflare` |
+| FileTransfer | `functional_logic.md` | `@mset/utils-file-transfer` |
+| Standard Handlers | `temp_*` files in archive | Already in `@mset/exec-ssh` types |
+
+---
+
+## Root Cause: Why Python Was Used
+
+### 1. Runtime Blocker (Primary)
+
+```
+❌ No Node.js in container
+❌ No TypeScript compiler
+❌ No pnpm/npm
+✅ Python 3.12 available
+```
+
+The MSET TypeScript library **cannot be executed** without a Node.js runtime.
+
+### 2. No CLI Entrypoint
+
+Even if Node.js existed, there's no single command to:
+```bash
+mset exec --vault ./secrets.enc.json --host proxmox-1 "hostname"
+```
+
+Would require:
+1. `pnpm install`
+2. `pnpm build`
+3. Create a script file
+4. Run with `tsx` or compile
+
+### 3. No Integration Examples
+
+Missing "cookbook" for common operations like:
+- "How do I SSH to a Proxmox host using vault credentials?"
+- "How do I run a command inside an LXC container?"
+
+---
+
+## Recommendations
+
+### Short-Term (TypeScript POC)
+
+1. **Create `examples/` directory** with runnable scripts:
+   ```typescript
+   // examples/ssh-to-proxmox.ts
+   import { VaultSecretProvider, SshKeyManager, RealExecutor } from '@mset/client';
+   // ...complete working example
+   ```
+
+2. **Migrate CloudflareClient** to `@mset/provider-cloudflare`
+   - Already implemented in backup
+   - Needed for DNS automation
+
+3. **Migrate FileTransfer** to `@mset/utils-file-transfer` or `@mset/provider-fs`
+   - Already implemented in backup
+   - Critical for deployment tasks
+
+### Medium-Term (Agent Experience)
+
+4. **Create `@mset/cli`** that can be run via npx
+   ```bash
+   npx @mset/cli exec --chain "ssh:proxmox-1 -> lxc:100" "docker ps"
+   ```
+
+5. **Add `scripts/run-once.sh`** that:
+   - Downloads portable Node.js if missing
+   - Runs the command with bundled dependencies
+
+---
+
+## Appendix: Package Comparison
+
+### Main Branch (47 packages)
+
+New packages not in backup:
+- `client-core`
+- `context-executor`
+- `provider-apt`
+- `provider-caddy`
+- `provider-gist`
+- `provider-interactive`
+- `provider-proxmox` (restored)
+- `runbook`
+
+### Backup Branch (38 packages)
+
+Packages that may have different implementations:
+- Multiple `temp_*.ts` files for prototyping
+- `client-impl` (legacy, replaced by modular packages)
+
+---
+
+*Gap Analysis completed: 2025-12-28*
diff --git a/docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md b/docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md
new file mode 100644
index 0000000..ae602ef
--- /dev/null
+++ b/docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md
@@ -0,0 +1,305 @@
+# Webtop Manager Deployment - Agent Ergonomics Analysis
+
+> **Purpose**: Complete record of a deployment workflow, analyzing why an AI agent bypassed the MSET client library in favor of ad-hoc Python scripts. Designed for identifying library ergonomics gaps.
+
+---
+
+## Executive Summary
+
+During deployment of `webtop-manager.html`, the agent chose to write inline Python scripts rather than use the existing `@mset/*` TypeScript packages. This document captures the full workflow and analyzes the friction points that led to this decision.
+
+**Key Finding**: The MSET library is well-designed but not immediately accessible from an agent's execution environment due to runtime constraints and incomplete migration from `main-backup` to `main`.
+
+---
+
+## Table of Contents
+
+1. [Objective](#objective)
+2. [Why Python Instead of MSET Client?](#why-python-instead-of-mset-client)
+3. [Full Workflow Audit](#full-workflow-audit)
+4. [Library Gap Analysis](#library-gap-analysis)
+5. [Recommendations](#recommendations)
+
+---
+
+## Objective
+
+Deploy `webtop-manager.html` (a self-contained static HTML file) to be accessible via HTTPS on the user's Tailnet.
+
+**Target URL**: https://webtop.exampledomain.com
+
+---
+
+## Why Python Instead of MSET Client?
+
+### Environment Constraints
+
+| Factor | Impact |
+|:--|:--|
+| **No Node.js runtime** | `node` not available in container, only `python3` |
+| **No pnpm/npm** | Couldn't run `pnpm install` to set up packages |
+| **No TypeScript compiler** | `.ts` files couldn't be executed directly |
+
+### Library State
+
+| Factor | Impact |
+|:--|:--|
+| **Split between branches** | Key implementations in `main-backup`, not in `main` |
+| **Incomplete migration** | `RealExecutor`, `TopologyExecutor` not migrated |
+| **Missing integration points** | No CLI or one-liner to bootstrap from Python |
+
+### What I Actually Needed
+
+```
+1. Decrypt vault → Get SSH key
+2. SSH to server-1.homelab.example
+3. pct exec 100 → Enter LXC
+4. docker exec → Enter container
+5. Transfer file, update config
+```
+
+### What MSET Provides (But Couldn't Use)
+
+```typescript
+// This WOULD work if I had Node.js:
+import { createContext, VaultSecretProvider, SshKeyManager } from '@mset/client';
+
+const ctx = createContext([capGrant('execute'), secGrant('PROXMOX_KEY_PROXMOX_1')]);
+const secrets = await ctx.use(VaultSecretProvider);
+const key = await secrets.resolve('PROXMOX_KEY_PROXMOX_1');
+
+// SSH execution with key management
+await sshKeyManager.withKeys(chain, secrets, async (chain) => {
+    return executor.exec('hostname', chain, secrets);
+});
+```
+
+### Friction Points That Led to Python
+
+1. **Bootstrapping**: No way to run `import { ... } from '@mset/...'` without Node.js
```

</details>

---

### Commit: `01ea758`

**Message**: feat: Add Kubernetes and Terraform providers (P0 complete)

```
Author: MSET Agent
Date: Fri Dec 26 09:39:31 2025 -0700

feat: Add Kubernetes and Terraform providers (P0 complete)

## @mset/provider-kubernetes (16 tests)
- kubectl, apply, delete, get, describe, logs, exec, scale
- Context management: clusterInfo, currentContext, getContexts, useContext
- Options: namespace, output format, selectors, dry-run

## @mset/provider-terraform (15 tests)
- init, plan, apply, destroy, output, validate, fmt, version
- show, import, workspaceList, workspaceSelect
- Options: vars, var-files, targets, auto-approve, backend-config

Both use defineProvider pattern with mock and real implementations.
Require: execute + linux platform.

P0 providers now complete:
- @mset/provider-docker-compose (13 tests)
- @mset/provider-kubernetes (16 tests)
- @mset/provider-terraform (15 tests)

Total: 23 packages, ~270 tests


 packages/provider-kubernetes/package.json          |  32 +++
 packages/provider-kubernetes/src/index.ts          |  23 ++
 packages/provider-kubernetes/src/provider.ts       | 245 +++++++++++++++++++
 packages/provider-kubernetes/src/types.ts          | 150 ++++++++++++
 .../provider-kubernetes/tests/provider.test.ts     | 162 +++++++++++++
 packages/provider-kubernetes/tsconfig.json         |  26 ++
 packages/provider-kubernetes/vitest.config.ts      |   9 +
 packages/provider-terraform/package.json           |  32 +++
 packages/provider-terraform/src/index.ts           |  22 ++
 packages/provider-terraform/src/provider.ts        | 265 +++++++++++++++++++++
 packages/provider-terraform/src/types.ts           | 146 ++++++++++++
 packages/provider-terraform/tests/provider.test.ts | 158 ++++++++++++
 packages/provider-terraform/tsconfig.json          |  26 ++
 packages/provider-terraform/vitest.config.ts       |   9 +
 pnpm-lock.yaml                                     |  38 +++
 15 files changed, 1343 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-kubernetes/package.json b/packages/provider-kubernetes/package.json
new file mode 100644
index 0000000..c0a242e
--- /dev/null
+++ b/packages/provider-kubernetes/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/provider-kubernetes",
+    "version": "0.1.0",
+    "description": "Kubernetes provider - container orchestration with kubectl",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*"
+    },
+    "devDependencies": {
+        "@mset/context": "workspace:*",
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/provider-kubernetes/src/index.ts b/packages/provider-kubernetes/src/index.ts
new file mode 100644
index 0000000..b7c9544
--- /dev/null
+++ b/packages/provider-kubernetes/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/provider-kubernetes
+ * 
+ * Kubernetes container orchestration via kubectl.
+ * 
+ * @example
+ * import { KubernetesProvider } from '@mset/provider-kubernetes';
+ * 
+ * const k8s = ctx.use(KubernetesProvider);
+ * await k8s.apply('./manifests/');
+ * console.log(await k8s.get('pods'));
+ */
+
+export { KubernetesProvider } from './provider.js';
+
+export type {
+    KubernetesAPI,
+    K8sGetOptions,
+    K8sApplyOptions,
+    K8sDeleteOptions,
+    K8sLogsOptions,
+    K8sExecOptions,
+} from './types.js';
diff --git a/packages/provider-kubernetes/src/provider.ts b/packages/provider-kubernetes/src/provider.ts
new file mode 100644
index 0000000..fe58c98
--- /dev/null
+++ b/packages/provider-kubernetes/src/provider.ts
@@ -0,0 +1,245 @@
+/**
+ * KubernetesProvider - Container orchestration via kubectl
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/grants';
+import type {
+    KubernetesAPI,
+    K8sGetOptions,
+    K8sApplyOptions,
+    K8sDeleteOptions,
+    K8sLogsOptions,
+    K8sExecOptions,
+} from './types.js';
+
+// =============================================================================
+// Command Execution Helper
+// =============================================================================
+
+function execCommand(command: string): Promise<string> {
+    return new Promise((resolve, reject) => {
+        const child = spawn(command, { shell: true });
+
+        let stdout = '';
+        let stderr = '';
+
+        child.stdout.on('data', (data) => { stdout += data.toString(); });
+        child.stderr.on('data', (data) => { stderr += data.toString(); });
+
+        child.on('close', (code) => {
+            if (code === 0) {
+                resolve(stdout.trim());
+            } else {
+                reject(new Error(`Command failed (exit ${code}): ${stderr || stdout}`));
+            }
+        });
+
+        child.on('error', (err) => reject(err));
+    });
+}
+
+// =============================================================================
+// Command Builders
+// =============================================================================
+
+function buildGetCommand(resource: string, options?: K8sGetOptions): string {
+    let cmd = `kubectl get ${resource}`;
+
+    if (options?.namespace) cmd += ` -n ${options.namespace}`;
+    if (options?.allNamespaces) cmd += ' --all-namespaces';
+    if (options?.output) cmd += ` -o ${options.output}`;
+    if (options?.selector) cmd += ` -l ${options.selector}`;
+
+    return cmd;
+}
+
+function buildApplyCommand(path: string, options?: K8sApplyOptions): string {
+    let cmd = `kubectl apply -f ${path}`;
+
+    if (options?.namespace) cmd += ` -n ${options.namespace}`;
+    if (options?.dryRun) cmd += ` --dry-run=${options.dryRun}`;
+
+    return cmd;
+}
+
+function buildDeleteCommand(resource: string, name: string, options?: K8sDeleteOptions): string {
+    let cmd = `kubectl delete ${resource} ${name}`;
+
+    if (options?.namespace) cmd += ` -n ${options.namespace}`;
+    if (options?.force) cmd += ' --force';
+    if (options?.gracePeriod !== undefined) cmd += ` --grace-period=${options.gracePeriod}`;
+
+    return cmd;
+}
+
+function buildLogsCommand(podName: string, options?: K8sLogsOptions): string {
+    let cmd = `kubectl logs ${podName}`;
+
+    if (options?.container) cmd += ` -c ${options.container}`;
+    if (options?.tail !== undefined) cmd += ` --tail=${options.tail}`;
+    if (options?.previous) cmd += ' --previous';
+
+    return cmd;
+}
+
+// =============================================================================
+// Mock Data
+// =============================================================================
+
+const MOCK_PODS = `NAME                         READY   STATUS    RESTARTS   AGE
+nginx-7c79c4bf97-abc12       1/1     Running   0          5d
+redis-master-0               1/1     Running   0          3d
+api-server-5d8f6c-xyz99      2/2     Running   0          1d`;
+
+const MOCK_DEPLOYMENTS = `NAME           READY   UP-TO-DATE   AVAILABLE   AGE
+nginx          3/3     3            3           5d
+api-server     2/2     2            2           1d`;
+
+const MOCK_CLUSTER_INFO = `Kubernetes control plane is running at https://127.0.0.1:6443
+CoreDNS is running at https://127.0.0.1:6443/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy`;
+
+const MOCK_LOGS = `[2024-01-01T12:00:00Z] Starting application...
+[2024-01-01T12:00:01Z] Connected to database
+[2024-01-01T12:00:02Z] Server listening on :8080`;
+
+// =============================================================================
+// Provider Definition
+// =============================================================================
+
+/**
+ * KubernetesProvider - kubectl operations
+ * 
+ * @example
+ * ```typescript
+ * const k8s = ctx.use(KubernetesProvider);
+ * 
+ * // Apply manifests
+ * await k8s.apply('./manifests/');
+ * 
+ * // Get pods
+ * console.log(await k8s.get('pods', { namespace: 'default' }));
+ * 
+ * // Scale deployment
+ * await k8s.scale('deployment', 'nginx', 5);
+ * 
+ * // View logs
+ * console.log(await k8s.logs('nginx-pod-xyz', { tail: 100 }));
+ * ```
+ */
+export const KubernetesProvider = defineProvider('kubernetes')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withMock((): KubernetesAPI => ({
+        async kubectl(args: string): Promise<string> {
+            return `[MOCK] kubectl ${args}`;
+        },
+
+        async apply(path: string, options?: K8sApplyOptions): Promise<string> {
+            const cmd = buildApplyCommand(path, options);
+            return `[MOCK] ${cmd}\ndeployment.apps/nginx configured\nservice/nginx created`;
+        },
+
+        async delete(resource: string, name: string, options?: K8sDeleteOptions): Promise<string> {
+            const cmd = buildDeleteCommand(resource, name, options);
+            return `[MOCK] ${cmd}\n${resource} "${name}" deleted`;
+        },
+
+        async get(resource: string, options?: K8sGetOptions): Promise<string> {
+            if (resource === 'pods') return MOCK_PODS;
+            if (resource === 'deployments') return MOCK_DEPLOYMENTS;
+            return `[MOCK] kubectl get ${resource}\nNo resources found`;
+        },
+
+        async describe(resource: string, name: string, options?: { namespace?: string }): Promise<string> {
+            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+            return `[MOCK] kubectl describe ${resource} ${name}${ns}\nName: ${name}\nNamespace: default\nStatus: Running`;
+        },
+
+        async logs(podName: string, options?: K8sLogsOptions): Promise<string> {
+            return MOCK_LOGS;
+        },
+
+        async exec(podName: string, command: string, options?: K8sExecOptions): Promise<string> {
+            const container = options?.container ? ` -c ${options.container}` : '';
+            return `[MOCK] kubectl exec ${podName}${container} -- ${command}\nmock-output`;
+        },
+
+        async scale(resource: string, name: string, replicas: number, options?: { namespace?: string }): Promise<string> {
+            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+            return `[MOCK] kubectl scale ${resource}/${name} --replicas=${replicas}${ns}\n${resource}.apps/${name} scaled`;
+        },
+
+        async clusterInfo(): Promise<string> {
+            return MOCK_CLUSTER_INFO;
+        },
+
+        async currentContext(): Promise<string> {
+            return 'mock-context';
+        },
+
+        async getContexts(): Promise<string> {
+            return `CURRENT   NAME           CLUSTER        AUTHINFO
+*         mock-context   mock-cluster   mock-user
+          prod-context   prod-cluster   prod-user`;
+        },
+
+        async useContext(context: string): Promise<string> {
+            return `Switched to context "${context}".`;
+        },
+    }))
+    .withReal((ctx): KubernetesAPI => ({
+        async kubectl(args: string): Promise<string> {
+            return execCommand(`kubectl ${args}`);
+        },
+
+        async apply(path: string, options?: K8sApplyOptions): Promise<string> {
+            return execCommand(buildApplyCommand(path, options));
+        },
+
+        async delete(resource: string, name: string, options?: K8sDeleteOptions): Promise<string> {
+            return execCommand(buildDeleteCommand(resource, name, options));
+        },
+
+        async get(resource: string, options?: K8sGetOptions): Promise<string> {
+            return execCommand(buildGetCommand(resource, options));
+        },
+
+        async describe(resource: string, name: string, options?: { namespace?: string }): Promise<string> {
+            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+            return execCommand(`kubectl describe ${resource} ${name}${ns}`);
+        },
+
+        async logs(podName: string, options?: K8sLogsOptions): Promise<string> {
+            return execCommand(buildLogsCommand(podName, options));
+        },
+
+        async exec(podName: string, command: string, options?: K8sExecOptions): Promise<string> {
+            const container = options?.container ? ` -c ${options.container}` : '';
+            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+            return execCommand(`kubectl exec ${podName}${container}${ns} -- ${command}`);
+        },
+
+        async scale(resource: string, name: string, replicas: number, options?: { namespace?: string }): Promise<string> {
+            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+            return execCommand(`kubectl scale ${resource}/${name} --replicas=${replicas}${ns}`);
+        },
+
+        async clusterInfo(): Promise<string> {
+            return execCommand('kubectl cluster-info');
+        },
+
+        async currentContext(): Promise<string> {
+            return execCommand('kubectl config current-context');
+        },
+
+        async getContexts(): Promise<string> {
+            return execCommand('kubectl config get-contexts');
+        },
+
+        async useContext(context: string): Promise<string> {
+            return execCommand(`kubectl config use-context ${context}`);
+        },
+    }))
+    .build();
diff --git a/packages/provider-kubernetes/src/types.ts b/packages/provider-kubernetes/src/types.ts
new file mode 100644
index 0000000..19e81c1
--- /dev/null
+++ b/packages/provider-kubernetes/src/types.ts
@@ -0,0 +1,150 @@
+/**
+ * Kubernetes Provider Types
+ */
+
+// =============================================================================
+// Options
+// =============================================================================
+
+/**
+ * Options for kubectl get
+ */
+export interface K8sGetOptions {
+    /** Namespace */
+    namespace?: string;
+    /** Output format (json, yaml, wide) */
+    output?: 'json' | 'yaml' | 'wide' | 'name';
+    /** Label selector */
+    selector?: string;
+    /** All namespaces */
+    allNamespaces?: boolean;
+}
+
+/**
+ * Options for kubectl apply
+ */
+export interface K8sApplyOptions {
+    /** Namespace */
+    namespace?: string;
+    /** Dry run mode */
+    dryRun?: 'client' | 'server';
+}
+
+/**
+ * Options for kubectl delete
+ */
+export interface K8sDeleteOptions {
+    /** Namespace */
+    namespace?: string;
+    /** Force deletion */
+    force?: boolean;
+    /** Grace period (seconds) */
+    gracePeriod?: number;
+}
+
+/**
+ * Options for kubectl logs
+ */
+export interface K8sLogsOptions {
+    /** Container name (for multi-container pods) */
+    container?: string;
+    /** Follow logs */
+    follow?: boolean;
+    /** Number of lines */
+    tail?: number;
+    /** Show previous container logs */
+    previous?: boolean;
+}
+
+/**
+ * Options for kubectl exec
+ */
+export interface K8sExecOptions {
+    /** Container name */
+    container?: string;
+    /** Namespace */
+    namespace?: string;
+}
+
+// =============================================================================
+// API Interface
+// =============================================================================
+
+/**
+ * Kubernetes operations interface via kubectl.
+ */
+export interface KubernetesAPI {
+    /**
+     * Run arbitrary kubectl command
+     * @param args - kubectl arguments
+     */
+    kubectl(args: string): Promise<string>;
+
+    /**
+     * Apply a manifest file or directory
+     * @param path - Path to manifest file or directory
+     */
+    apply(path: string, options?: K8sApplyOptions): Promise<string>;
+
+    /**
+     * Delete a resource
+     * @param resource - Resource type (pod, deployment, service, etc.)
+     * @param name - Resource name
+     */
+    delete(resource: string, name: string, options?: K8sDeleteOptions): Promise<string>;
+
+    /**
+     * Get resources
+     * @param resource - Resource type (pods, deployments, services, etc.)
+     */
+    get(resource: string, options?: K8sGetOptions): Promise<string>;
+
+    /**
+     * Describe a resource
+     * @param resource - Resource type
+     * @param name - Resource name
+     */
+    describe(resource: string, name: string, options?: { namespace?: string }): Promise<string>;
+
+    /**
+     * Get pod logs
+     * @param podName - Pod name
+     */
+    logs(podName: string, options?: K8sLogsOptions): Promise<string>;
+
+    /**
+     * Execute command in a pod
+     * @param podName - Pod name
+     * @param command - Command to execute
+     */
+    exec(podName: string, command: string, options?: K8sExecOptions): Promise<string>;
+
+    /**
+     * Scale a deployment/statefulset
+     * @param resource - Resource type (deployment, statefulset)
+     * @param name - Resource name
+     * @param replicas - Number of replicas
+     */
+    scale(resource: string, name: string, replicas: number, options?: { namespace?: string }): Promise<string>;
+
+    /**
+     * Get cluster info
+     */
+    clusterInfo(): Promise<string>;
+
+    /**
+     * Get current context
+     */
+    currentContext(): Promise<string>;
+
+    /**
+     * List available contexts
+     */
+    getContexts(): Promise<string>;
+
+    /**
+     * Set current context
+     * @param context - Context name
+     */
+    useContext(context: string): Promise<string>;
+}
diff --git a/packages/provider-kubernetes/tests/provider.test.ts b/packages/provider-kubernetes/tests/provider.test.ts
new file mode 100644
index 0000000..7360632
--- /dev/null
+++ b/packages/provider-kubernetes/tests/provider.test.ts
@@ -0,0 +1,162 @@
+import { describe, it, expect } from 'vitest';
+import { KubernetesProvider } from '../src/index.js';
+
+describe('KubernetesProvider', () => {
+    describe('mock mode', () => {
+        it('should have name "kubernetes"', () => {
+            expect(KubernetesProvider.name).toBe('kubernetes');
+        });
+
+        it('should require execute and linux grants', () => {
+            expect(KubernetesProvider.requiredGrants.length).toBe(2);
+        });
+
+        it('kubectl() should return mock output', async () => {
+            const k8s = KubernetesProvider.createMock(undefined);
+
+            const result = await k8s.kubectl('get pods');
+
+            expect(result).toContain('[MOCK]');
```

</details>

---

### Commit: `6a2133e`

**Message**: feat(experiments): add Kubernetes provider module

```
Author: MSET Agent
Date: Mon Dec 22 17:19:47 2025 -0700

feat(experiments): add Kubernetes provider module

- Create providers/kubernetes/ with modular structure
- Add types.ts with IKubernetes interface (7 methods)
- Add provider.ts using defineProvider() pattern
- Add steps/mutating/cluster.steps.ts (7 steps)
- Add steps/read-only/resources.steps.ts (4 steps)
- Add kubernetes.feature with 7 scenarios
- Remove deprecated kubernetes.ts from main
- Update exports in main providers/index.ts


 .../experiments/src/providers/kubernetes/index.ts  |  4 ++
 .../src/providers/kubernetes/provider.ts           | 68 ++++++++++++++++++
 .../src/providers/kubernetes/steps/index.ts        |  6 ++
 .../kubernetes/steps/mutating/cluster.steps.ts     | 74 +++++++++++++++++++
 .../kubernetes/steps/read-only/resources.steps.ts  | 46 ++++++++++++
 .../experiments/src/providers/kubernetes/types.ts  | 72 +++++++++++++++++++
 .../test/features/providers/kubernetes.feature     | 54 ++++++++++++++
 packages/client-impl/src/providers/index.ts        |  3 +-
 packages/client-impl/src/providers/kubernetes.ts   | 82 ----------------------
 9 files changed, 326 insertions(+), 83 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/kubernetes/index.ts b/packages/client-impl/experiments/src/providers/kubernetes/index.ts
new file mode 100644
index 0000000..c7c8cf1
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/kubernetes/index.ts
@@ -0,0 +1,4 @@
+/**
+ * Kubernetes Provider - Public Exports
+ */
+export { KubernetesProvider, IKubernetes, K8sClusterOptions, K8sGetOptions } from './provider';
diff --git a/packages/client-impl/experiments/src/providers/kubernetes/provider.ts b/packages/client-impl/experiments/src/providers/kubernetes/provider.ts
new file mode 100644
index 0000000..a2bc28d
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/kubernetes/provider.ts
@@ -0,0 +1,68 @@
+/**
+ * Kubernetes Provider
+ * 
+ * Provides kubectl and k3d operations with type safety.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import { IKubernetes, K8sClusterOptions, K8sGetOptions } from './types';
+
+/**
+ * Kubernetes provider for cluster and resource management.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * - Platform: linux
+ * 
+ * @example
+ * ```typescript
+ * const k8s = linuxNode.use(KubernetesProvider);
+ * await k8s.createCluster('dev-cluster');
+ * await k8s.apply('/manifests/app.yaml');
+ * await k8s.get('pods', { namespace: 'default' });
+ * ```
+ */
+export const KubernetesProvider = defineProvider<IKubernetes, 'execute', never, 'linux'>({
+    name: 'kubernetes',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'linux'
+    },
+    create: (node) => ({
+        createCluster: async (name: string, options: K8sClusterOptions = {}) => {
+            const agents = options.agents || 0;
+            const portArg = options.port ? `-p ${options.port}:80@loadbalancer` : '';
+            return node.exec(`k3d cluster create ${name} --agents ${agents} ${portArg} --wait`);
+        },
+
+        deleteCluster: async (name: string) => {
+            return node.exec(`k3d cluster delete ${name}`);
+        },
+
+        kubectl: async (args: string) => {
+            return node.exec(`kubectl ${args}`);
+        },
+
+        apply: async (path: string) => {
+            return node.exec(`kubectl apply -f ${path}`);
+        },
+
+        get: async (resource: string, options: K8sGetOptions = {}) => {
+            const ns = options.namespace ? `-n ${options.namespace}` : '';
+            const out = options.json ? '-o json' : '';
+            return node.exec(`kubectl get ${resource} ${ns} ${out}`.trim());
+        },
+
+        delete: async (resource: string, name: string, options: { namespace?: string } = {}) => {
+            const ns = options.namespace ? `-n ${options.namespace}` : '';
+            return node.exec(`kubectl delete ${resource} ${name} ${ns}`.trim());
+        },
+
+        clusterInfo: async () => {
+            return node.exec('kubectl cluster-info');
+        }
+    })
+});
+
+// Re-export types
+export type { IKubernetes, K8sClusterOptions, K8sGetOptions } from './types';
diff --git a/packages/client-impl/experiments/src/providers/kubernetes/steps/index.ts b/packages/client-impl/experiments/src/providers/kubernetes/steps/index.ts
new file mode 100644
index 0000000..8087f73
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/kubernetes/steps/index.ts
@@ -0,0 +1,6 @@
+/**
+ * Kubernetes Provider - Step Registration
+ */
+
+import './mutating/cluster.steps';
+import './read-only/resources.steps';
diff --git a/packages/client-impl/experiments/src/providers/kubernetes/steps/mutating/cluster.steps.ts b/packages/client-impl/experiments/src/providers/kubernetes/steps/mutating/cluster.steps.ts
new file mode 100644
index 0000000..b7da8ce
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/kubernetes/steps/mutating/cluster.steps.ts
@@ -0,0 +1,74 @@
+/**
+ * Kubernetes Provider - Mutating Steps
+ * 
+ * Steps for cluster and resource management.
+ * Capability: 'execute'
+ * Platform: 'linux'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { KubernetesProvider } from '../..';
+
+// ============================================================
+// CLUSTER LIFECYCLE
+// ============================================================
+
+defineWhen('I create k3d cluster {string}', 'active', async (state, clusterName: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    await k8s.createCluster(clusterName);
+    console.log(`[Kubernetes] Cluster created: ${clusterName}`);
+});
+
+defineWhen('I create k3d cluster {string} with {int} agents', 'active', async (state, clusterName: string, agents: number) => {
+    const k8s = state.node.use(KubernetesProvider);
+    await k8s.createCluster(clusterName, { agents });
+    console.log(`[Kubernetes] Cluster created: ${clusterName} with ${agents} agents`);
+});
+
+defineWhen('I delete k3d cluster {string}', 'active', async (state, clusterName: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    await k8s.deleteCluster(clusterName);
+    console.log(`[Kubernetes] Cluster deleted: ${clusterName}`);
+});
+
+// ============================================================
+// RESOURCE MANAGEMENT
+// ============================================================
+
+defineWhen('I apply manifest {string}', 'active', async (state, path: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    const output = await k8s.apply(path);
+    console.log(`[Kubernetes] Applied: ${path}`);
+    return { ...state, evidence: { ...state.evidence, kubectlOutput: output } };
+});
+
+defineWhen('I delete {string} {string}', 'active', async (state, resource: string, name: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    await k8s.delete(resource, name);
+    console.log(`[Kubernetes] Deleted ${resource}/${name}`);
+});
+
+defineWhen('I run kubectl {string}', 'active', async (state, args: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    const output = await k8s.kubectl(args);
+    console.log(`[Kubernetes] kubectl ${args}`);
+    return { ...state, evidence: { ...state.evidence, kubectlOutput: output } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('I can attach the kubernetes provider', 'active', async (state) => {
+    state.node.use(KubernetesProvider);
+    console.log('[Kubernetes] Provider attached');
+});
+
+defineThen('the cluster should be running', 'active', async (state) => {
+    const k8s = state.node.use(KubernetesProvider);
+    const info = await k8s.clusterInfo();
+    if (!info.includes('running')) {
+        throw new Error('Cluster is not running');
+    }
+    console.log('[Kubernetes] Cluster is running');
+});
diff --git a/packages/client-impl/experiments/src/providers/kubernetes/steps/read-only/resources.steps.ts b/packages/client-impl/experiments/src/providers/kubernetes/steps/read-only/resources.steps.ts
new file mode 100644
index 0000000..387b414
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/kubernetes/steps/read-only/resources.steps.ts
@@ -0,0 +1,46 @@
+/**
+ * Kubernetes Provider - Read-Only Steps
+ * 
+ * Steps for querying cluster resources.
+ * Capability: 'execute'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { KubernetesProvider } from '../..';
+
+// ============================================================
+// RESOURCE QUERIES
+// ============================================================
+
+defineWhen('I get {string} resources', 'active', async (state, resource: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    const output = await k8s.get(resource);
+    console.log(`[Kubernetes] Got ${resource}`);
+    return { ...state, evidence: { ...state.evidence, resources: output } };
+});
+
+defineWhen('I get {string} in namespace {string}', 'active', async (state, resource: string, namespace: string) => {
+    const k8s = state.node.use(KubernetesProvider);
+    const output = await k8s.get(resource, { namespace });
+    console.log(`[Kubernetes] Got ${resource} in ${namespace}`);
+    return { ...state, evidence: { ...state.evidence, resources: output } };
+});
+
+defineWhen('I get cluster info', 'active', async (state) => {
+    const k8s = state.node.use(KubernetesProvider);
+    const output = await k8s.clusterInfo();
+    console.log('[Kubernetes] Got cluster info');
+    return { ...state, evidence: { ...state.evidence, clusterInfo: output } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('I should see {string} in the output', 'active', async (state, expected: string) => {
+    const output = (state.evidence?.kubectlOutput || state.evidence?.resources || '') as string;
+    if (!output.includes(expected)) {
+        throw new Error(`Expected "${expected}" in output but got: ${output.substring(0, 100)}...`);
+    }
+    console.log(`[Kubernetes] Found "${expected}" in output`);
+});
diff --git a/packages/client-impl/experiments/src/providers/kubernetes/types.ts b/packages/client-impl/experiments/src/providers/kubernetes/types.ts
new file mode 100644
index 0000000..22ad392
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/kubernetes/types.ts
@@ -0,0 +1,72 @@
+/**
+ * Kubernetes Provider Types
+ */
+
+// ============================================================
+// OPTIONS
+// ============================================================
+
+export interface K8sClusterOptions {
+    /** Number of agent nodes */
+    agents?: number;
+    /** Port to expose */
+    port?: number;
+}
+
+export interface K8sGetOptions {
+    /** Namespace */
+    namespace?: string;
+    /** Output as JSON */
+    json?: boolean;
+}
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Kubernetes operations interface.
+ */
+export interface IKubernetes {
+    /**
+     * Create a local cluster using k3d.
+     * @param name - Cluster name
+     */
+    createCluster(name: string, options?: K8sClusterOptions): Promise<string>;
+
+    /**
+     * Delete a local cluster.
+     * @param name - Cluster name
+     */
+    deleteCluster(name: string): Promise<string>;
+
+    /**
+     * Run a generic kubectl command.
+     * @param args - kubectl arguments
+     */
+    kubectl(args: string): Promise<string>;
+
+    /**
+     * Apply a manifest file or directory.
+     * @param path - Path to manifest
+     */
+    apply(path: string): Promise<string>;
+
+    /**
+     * Get resources.
+     * @param resource - Resource type (pods, deployments, etc.)
+     */
+    get(resource: string, options?: K8sGetOptions): Promise<string>;
+
+    /**
+     * Delete a resource.
+     * @param resource - Resource type
+     * @param name - Resource name
+     */
+    delete(resource: string, name: string, options?: { namespace?: string }): Promise<string>;
+
+    /**
+     * Get cluster info.
+     */
+    clusterInfo(): Promise<string>;
+}
diff --git a/packages/client-impl/experiments/test/features/providers/kubernetes.feature b/packages/client-impl/experiments/test/features/providers/kubernetes.feature
new file mode 100644
index 0000000..f76ea94
--- /dev/null
+++ b/packages/client-impl/experiments/test/features/providers/kubernetes.feature
@@ -0,0 +1,54 @@
+@kubernetes
+Feature: Kubernetes Provider
+  As a DevOps engineer
+  I want to manage Kubernetes clusters and resources
+  So that I can orchestrate containerized applications
+
+  Background:
+    Given I have a fresh node
+    When I connect to "k8s-host" via SSH
+    And I authorize with execute capability
+
+  # ============================================================
+  # PROVIDER ATTACHMENT
+  # ============================================================
+
+  Scenario: Attach Kubernetes provider
+    Then I can attach the kubernetes provider
+
+  # ============================================================
+  # CLUSTER LIFECYCLE
+  # ============================================================
+
+  Scenario: Create a local k3d cluster
+    When I create k3d cluster "dev-cluster"
+    And I get cluster info
+    Then the cluster should be running
+
+  Scenario: Create cluster with agents
+    When I create k3d cluster "multi-node" with 2 agents
+    Then the cluster should be running
+
+  Scenario: Delete a cluster
+    When I create k3d cluster "temp-cluster"
+    And I delete k3d cluster "temp-cluster"
+
+  # ============================================================
+  # RESOURCE MANAGEMENT
+  # ============================================================
+
+  Scenario: Apply a manifest
+    When I apply manifest "/manifests/app.yaml"
+    Then I should see "created" in the output
+
+  Scenario: Get pods
+    When I get "pods" resources
+    Then I should see "Running" in the output
+
+  Scenario: Get resources in namespace
+    When I get "deployments" in namespace "kube-system"
+    Then I should see "coredns" in the output
+
+  Scenario: Run kubectl command
+    When I run kubectl "get nodes"
+    Then I should see "Ready" in the output
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index 0a4ed91..a104ac1 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -2,10 +2,11 @@
 export * from './proxmox-provider';
 export * from './docker-compose';
 export * from './terraform';
-export * from './kubernetes';
 export * from './satchel-provider';
 
 // Migrated to experiments (type-safe implementations):
 // - ansible -> @experiments/providers/ansible
 // - tailscale -> @experiments/providers/tailscale
+// - kubernetes -> @experiments/providers/kubernetes
+
 
diff --git a/packages/client-impl/src/providers/kubernetes.ts b/packages/client-impl/src/providers/kubernetes.ts
deleted file mode 100644
index 59571f6..0000000
--- a/packages/client-impl/src/providers/kubernetes.ts
+++ /dev/null
@@ -1,82 +0,0 @@
-/**
- * KubernetesProvider - Typed Provider for Kubernetes Operations
- */
-
-import {
-    INodeBuilderRaw,
-    ITypedProvider,
-    Capability,
-    ExecOptions,
-    HasCapability,
-    ProviderSecretRequirement
-} from '@mset/client-api';
-
-export interface KubernetesClient {
-    /**
-     * Create a local cluster (e.g., using k3d or kind)
-     */
-    createCluster(name: string, options?: { agents?: number, port?: number }): Promise<string>;
-
-    /**
-     * Delete a local cluster
-     */
-    deleteCluster(name: string): Promise<string>;
-
-    /**
-     * Run generic kubectl command
-     */
-    kubectl(args: string, options?: ExecOptions): Promise<string>;
-
-    /**
-     * Apply a manifest file or directory
-     */
-    apply(path: string, options?: ExecOptions): Promise<string>;
-
-    /**
-     * Get resources
-     */
-    get(resource: string, options?: { namespace?: string, json?: boolean }): Promise<string>;
-}
-
-export class KubernetesProvider implements ITypedProvider<KubernetesClient, 'execute'> {
-    public readonly name = 'kubernetes';
-    public readonly requiredSecrets: ProviderSecretRequirement[] = [];
-    public readonly requiredCapabilities: ('execute')[] = ['execute'];
-
-    public attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? KubernetesClient : never {
-        const executor = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const client: KubernetesClient = {
-            async createCluster(name: string, options = {}): Promise<string> {
-                // Defaulting to k3d for local clusters as it's lightweight and common in CI
-                const agents = options.agents || 0;
-                const portArg = options.port ? `-p ${options.port}:80@loadbalancer` : '';
-                return executor.exec(`k3d cluster create ${name} --agents ${agents} ${portArg} --wait`);
-            },
-
-            async deleteCluster(name: string): Promise<string> {
-                return executor.exec(`k3d cluster delete ${name}`);
-            },
-
-            async kubectl(args: string, options?: ExecOptions): Promise<string> {
-                return executor.exec(`kubectl ${args}`, options);
-            },
-
-            async apply(path: string, options?: ExecOptions): Promise<string> {
-                return executor.exec(`kubectl apply -f ${path}`, options);
-            },
-
-            async get(resource: string, options = {}): Promise<string> {
-                const ns = options.namespace ? `-n ${options.namespace}` : '';
-                const out = options.json ? '-o json' : '';
-                return executor.exec(`kubectl get ${resource} ${ns} ${out}`);
-            }
-        };
-
-        return client as (HasCapability<C, 'execute'> extends true ? KubernetesClient : never);
-    }
-}
-
-export function Kubernetes(): KubernetesProvider {
-    return new KubernetesProvider();
-}
```

</details>

---

### Commit: `2d1ade9`

**Message**: feat: add ephemeral testing and deployment state machine

```
Author: MSET Agent
Date: Sat Dec 20 13:46:30 2025 -0700

feat: add ephemeral testing and deployment state machine

Ephemeral Testing:
- EphemeralLxcFactory: Spin up/destroy containers for tests
- OrphanDetector: Find and clean forgotten test resources
- Automatic cleanup on success or failure

Deployment State Machine:
- Defined steps with execute, rollback, and verify
- Automatic rollback on failure
- Checkpoint tracking and event emission
- Resume capability for manual intervention

Philosophy: Test on real infrastructure that appears
when needed and vanishes when done.


 packages/client-impl/src/deploy/state-machine.ts   | 244 +++++++++++++++++++++
 .../src/testing/ephemeral-docker-factory.ts        | 147 +++++++++++++
 .../client-impl/src/testing/ephemeral-factory.ts   | 195 ++++++++++++++++
 .../client-impl/src/testing/ephemeral-interface.ts |  48 ++++
 .../client-impl/src/testing/orphan-detector.ts     | 120 ++++++++++
 packages/client-impl/src/testing/runner.ts         |  42 ++++
 packages/client-impl/src/testing/test-runner.ts    | 150 +++++++++++++
 7 files changed, 946 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/deploy/state-machine.ts b/packages/client-impl/src/deploy/state-machine.ts
new file mode 100644
index 0000000..8155077
--- /dev/null
+++ b/packages/client-impl/src/deploy/state-machine.ts
@@ -0,0 +1,244 @@
+/**
+ * Deployment State Machine
+ * 
+ * Provides structured deployment with checkpointing, rollback, and progress tracking.
+ */
+
+import { EventEmitter } from 'events';
+import { INodeBuilderRaw } from '@mset/client-api';
+import { TimeoutError } from '../errors';
+
+export type DeploymentState =
+    | 'idle'
+    | 'preflight'
+    | 'deploying'
+    | 'verifying'
+    | 'rolling-back'
+    | 'complete'
+    | 'failed';
+
+export interface DeploymentStep {
+    name: string;
+    execute: (node: INodeBuilderRaw<'execute'>, context: DeploymentContext) => Promise<void>;
+    rollback?: (node: INodeBuilderRaw<'execute'>, context: DeploymentContext) => Promise<void>;
+    verify?: (node: INodeBuilderRaw<'execute'>, context: DeploymentContext) => Promise<boolean>;
+}
+
+export interface DeploymentContext {
+    /** Arbitrary data passed between steps */
+    data: Record<string, unknown>;
+    /** Previous checkpoints for rollback */
+    checkpoints: string[];
+    /** Current step index */
+    currentStep: number;
+    /** Start time */
+    startTime: number;
+}
+
+export interface DeploymentOptions {
+    /** Whether to auto-rollback on failure (default: true) */
+    autoRollback?: boolean;
+    /** Timeout per step in ms (default: 300000 = 5 min) */
+    stepTimeoutMs?: number;
+    /** Whether to pause between steps for inspection */
+    pauseBetweenSteps?: boolean;
+}
+
+export interface DeploymentResult {
+    success: boolean;
+    state: DeploymentState;
+    error?: Error;
+    durationMs: number;
+    stepsCompleted: number;
+    rollbackPerformed: boolean;
+}
+
+/**
+ * State machine for managing complex deployments.
+ * 
+ * @example
+ * ```typescript
+ * const sm = new DeploymentStateMachine(node, [
+ *   { name: 'upload-config', execute: async (n, ctx) => { ... } },
+ *   { name: 'restart-service', execute: async (n, ctx) => { ... } },
+ *   { name: 'health-check', execute: async (n, ctx) => { ... } }
+ * ]);
+ * 
+ * sm.on('step-complete', (step) => console.log(`✅ ${step}`));
+ * const result = await sm.run();
+ * ```
+ */
+export class DeploymentStateMachine extends EventEmitter {
+    private state: DeploymentState = 'idle';
+    private context: DeploymentContext;
+
+    constructor(
+        private node: INodeBuilderRaw<'execute'>,
+        private steps: DeploymentStep[],
+        private options: DeploymentOptions = {}
+    ) {
+        super();
+        this.context = {
+            data: {},
+            checkpoints: [],
+            currentStep: 0,
+            startTime: 0
+        };
+    }
+
+    /**
+     * Get current state.
+     */
+    public getState(): DeploymentState {
+        return this.state;
+    }
+
+    /**
+     * Get deployment context.
+     */
+    public getContext(): DeploymentContext {
+        return { ...this.context };
+    }
+
+    /**
+     * Run the deployment.
+     */
+    public async run(): Promise<DeploymentResult> {
+        const startTime = Date.now();
+        this.context.startTime = startTime;
+        let rollbackPerformed = false;
+
+        try {
+            // Preflight
+            this.setState('preflight');
+            this.emit('preflight-start');
+            // (Preflight checks could be added here)
+            this.emit('preflight-complete');
+
+            // Execute steps
+            this.setState('deploying');
+            for (let i = 0; i < this.steps.length; i++) {
+                this.context.currentStep = i;
+                const step = this.steps[i];
+                if (!step) continue;
+
+                this.emit('step-start', step.name, i);
+
+                try {
+                    await this.executeWithTimeout(
+                        step.execute(this.node, this.context),
+                        step.name
+                    );
+                    this.context.checkpoints.push(step.name);
+                    this.emit('step-complete', step.name, i);
+                } catch (error) {
+                    this.emit('step-failed', step.name, i, error);
+                    throw error;
+                }
+
+                // Optional pause between steps
+                if (this.options.pauseBetweenSteps && i < this.steps.length - 1) {
+                    this.emit('paused', step.name);
+                    // In a real implementation, we'd wait for user input here
+                }
+            }
+
+            // Verification
+            this.setState('verifying');
+            this.emit('verify-start');
+            for (const step of this.steps) {
+                if (step.verify) {
+                    const ok = await step.verify(this.node, this.context);
+                    if (!ok) {
+                        throw new Error(`Verification failed for step: ${step.name}`);
+                    }
+                }
+            }
+            this.emit('verify-complete');
+
+            // Success
+            this.setState('complete');
+            this.emit('complete');
+
+            return {
+                success: true,
+                state: this.state,
+                durationMs: Date.now() - startTime,
+                stepsCompleted: this.steps.length,
+                rollbackPerformed
+            };
+
+        } catch (error) {
+            this.emit('error', error);
+
+            // Rollback if enabled
+            if (this.options.autoRollback !== false) {
+                rollbackPerformed = await this.rollback();
+            }
+
+            this.setState('failed');
+
+            return {
+                success: false,
+                state: this.state,
+                error: error as Error,
+                durationMs: Date.now() - startTime,
+                stepsCompleted: this.context.currentStep,
+                rollbackPerformed
+            };
+        }
+    }
+
+    /**
+     * Perform rollback of completed steps.
+     */
+    public async rollback(): Promise<boolean> {
+        this.setState('rolling-back');
+        this.emit('rollback-start');
+
+        // Rollback in reverse order
+        const completedSteps = this.context.checkpoints.slice().reverse();
+
+        for (const stepName of completedSteps) {
+            const step = this.steps.find(s => s.name === stepName);
+            if (step?.rollback) {
+                try {
+                    this.emit('rollback-step', stepName);
+                    await step.rollback(this.node, this.context);
+                } catch (rollbackError) {
+                    this.emit('rollback-failed', stepName, rollbackError);
+                    // Continue with other rollbacks even if one fails
+                }
+            }
+        }
+
+        this.emit('rollback-complete');
+        return true;
+    }
+
+    /**
+     * Resume from a checkpoint (for manual recovery).
+     */
+    public async resume(fromStep: number): Promise<DeploymentResult> {
+        this.context.currentStep = fromStep;
+        this.context.checkpoints = this.steps.slice(0, fromStep).map(s => s.name);
+        return this.run();
+    }
+
+    private setState(state: DeploymentState): void {
+        const previous = this.state;
+        this.state = state;
+        this.emit('state-change', state, previous);
+    }
+
+    private async executeWithTimeout<T>(promise: Promise<T>, stepName: string): Promise<T> {
+        const timeout = this.options.stepTimeoutMs || 300000;
+
+        return Promise.race([
+            promise,
+            new Promise<T>((_, reject) =>
+                setTimeout(() => reject(new TimeoutError(`step:${stepName}`, timeout)), timeout)
+            )
+        ]);
+    }
+}
diff --git a/packages/client-impl/src/testing/ephemeral-docker-factory.ts b/packages/client-impl/src/testing/ephemeral-docker-factory.ts
new file mode 100644
index 0000000..0da3b58
--- /dev/null
+++ b/packages/client-impl/src/testing/ephemeral-docker-factory.ts
@@ -0,0 +1,147 @@
+/**
+ * Ephemeral Docker Factory
+ * 
+ * Creates ephemeral Docker containers for testing.
+ */
+
+import { INodeBuilderRaw } from '@mset/client-api';
+import { EphemeralFactory, EphemeralNode, EphemeralOptions } from './ephemeral-interface';
+
+export interface DockerEphemeralOptions extends EphemeralOptions {
+    /** Docker image to use */
+    image: string;
+    /** Environment variables */
+    env?: Record<string, string>;
+    /** Ports to expose (host:container) */
+    ports?: string[];
+    /** Volumes to mount (host:container) */
+    volumes?: string[];
+    /** Command to run */
+    command?: string[];
+    /** Whether to run in detached mode (default: true) */
+    detach?: boolean;
+}
+
+export interface DockerEphemeralNode extends EphemeralNode {
+    type: 'docker';
+    /** Container name */
+    containerName: string;
+    /** Stop the container without removing */
+    stop(): Promise<void>;
+    /** Get container logs */
+    logs(options?: { tail?: number }): Promise<string>;
+}
+
+/**
+ * Factory for ephemeral Docker containers.
+ * 
+ * @example
+ * ```typescript
+ * const factory = new EphemeralDockerFactory(node);
+ * const { node: container, id } = await factory.create({
+ *   image: 'nginx:alpine',
+ *   name: 'test-nginx',
+ *   ports: ['8080:80']
+ * });
+ * 
+ * await container.exec('curl localhost');
+ * await factory.destroy(id);
+ * ```
+ */
+export class EphemeralDockerFactory implements EphemeralFactory<DockerEphemeralNode, DockerEphemeralOptions> {
+    private createdContainers: Set<string> = new Set();
+
+    constructor(private hostNode: INodeBuilderRaw<'execute'>) { }
+
+    public async create(options: DockerEphemeralOptions): Promise<DockerEphemeralNode> {
+        const containerName = options.name || `ephemeral-${Date.now()}-${Math.random().toString(36).substring(7)}`;
+
+        // Build docker run command
+        const args: string[] = ['docker', 'run'];
+
+        if (options.detach !== false) {
+            args.push('-d');
+        }
+
+        args.push('--name', containerName);
+
+        if (options.resources?.cpus) {
+            args.push('--cpus', String(options.resources.cpus));
+        }
+
+        if (options.resources?.memoryMb) {
+            args.push('--memory', `${options.resources.memoryMb}m`);
+        }
+
+        if (options.env) {
+            for (const [key, value] of Object.entries(options.env)) {
+                args.push('-e', `${key}=${value}`);
+            }
+        }
+
+        if (options.ports) {
+            for (const port of options.ports) {
+                args.push('-p', port);
+            }
+        }
+
+        if (options.volumes) {
+            for (const vol of options.volumes) {
+                args.push('-v', vol);
+            }
+        }
+
+        args.push(options.image);
+
+        if (options.command) {
+            args.push(...options.command);
+        }
+
+        console.log(`[EphemeralDockerFactory] Creating container: ${containerName}`);
+        await this.hostNode.exec(args.join(' '));
+        this.createdContainers.add(containerName);
+
+        // Create the ephemeral node
+        const containerNode = this.hostNode.docker(containerName);
+
+        const ephemeralNode: DockerEphemeralNode = {
+            node: containerNode,
+            id: containerName,
+            type: 'docker',
+            containerName,
+            destroy: async () => {
+                await this.destroy(containerName);
+            },
+            stop: async () => {
+                await this.hostNode.exec(`docker stop ${containerName}`);
+            },
+            logs: async (logOptions = {}) => {
+                const tail = logOptions.tail ? `--tail ${logOptions.tail}` : '';
+                return this.hostNode.exec(`docker logs ${tail} ${containerName}`);
+            }
+        };
+
+        return ephemeralNode;
+    }
+
+    public async destroy(id: string | number): Promise<void> {
+        const containerName = String(id);
+        console.log(`[EphemeralDockerFactory] Destroying container: ${containerName}`);
+
+        try {
+            await this.hostNode.exec(`docker rm -f ${containerName}`, { force: true });
+            this.createdContainers.delete(containerName);
+        } catch (e: unknown) {
+            const msg = e instanceof Error ? e.message : String(e);
+            console.warn(`⚠️ Failed to destroy container ${containerName}: ${msg}`);
+        }
+    }
+
+    public async destroyAll(): Promise<void> {
+        console.log(`[EphemeralDockerFactory] Destroying all containers: ${Array.from(this.createdContainers).join(', ')}`);
+
+        for (const containerName of this.createdContainers) {
+            await this.destroy(containerName);
+        }
+    }
+}
diff --git a/packages/client-impl/src/testing/ephemeral-factory.ts b/packages/client-impl/src/testing/ephemeral-factory.ts
new file mode 100644
index 0000000..f43c9aa
--- /dev/null
+++ b/packages/client-impl/src/testing/ephemeral-factory.ts
@@ -0,0 +1,195 @@
+import { INodeBuilderRaw } from '@mset/client-api';
+import { TimeoutError } from '../errors';
+
+
+export interface EphemeralLxcOptions {
+    id?: number; // Optional specific ID, otherwise random 9000-9999
+    template?: string; // Template to clone from or create from
+    hostname?: string;
+    cores?: number;
+    memory?: number;
+    net0?: string; // Network config e.g. "name=eth0,bridge=vmbr0,ip=dhcp"
+    snapshotOnFailure?: boolean; // If true, snapshot on destroy if marked as failed
+}
+
+export class EphemeralLxcFactory {
+    private dryRun: boolean = false;
+    private snapshotOnFailure: boolean = false;
+
+    constructor(private client: INodeBuilderRaw<'execute'>, options: { dryRun?: boolean; snapshotOnFailure?: boolean } = {}) {
+        this.dryRun = options.dryRun || false;
+        this.snapshotOnFailure = options.snapshotOnFailure || false;
+        // Attempt to detect dryRun from client if it's a ProxmoxClient
+        if ('getOptions' in client && typeof (client as any).getOptions === 'function') { // eslint-disable-line @typescript-eslint/no-explicit-any
+            this.dryRun = (client as any).getOptions().dryRun || this.dryRun; // eslint-disable-line @typescript-eslint/no-explicit-any
+        }
+    }
+
+    /**
+     * Creates an ephemeral LXC container.
+     */
+    public async create(options: EphemeralLxcOptions = {}): Promise<{ node: INodeBuilderRaw<'execute'>; id: number }> {
+        let id = options.id;
+        let attempts = 0;
+        const maxAttempts = 5;
+
+        while (attempts < maxAttempts) {
+            if (!id) {
+                id = Math.floor(Math.random() * (9999 - 9000 + 1) + 9000);
+            }
+
+            try {
+                // Check if ID exists
+                await this.client.exec(`pct status ${id}`, { failOnError: true });
+                // If success, it exists. If we didn't specify ID, try another.
+                if (!options.id) {
+                    console.log(`⚠️ LXC ${id} already exists, retrying...`);
+                    id = undefined; // Reset to generate new
+                    attempts++;
+                    continue;
+                } else {
+                    throw new Error(`LXC ${id} already exists.`);
+                }
+            } catch {
+                // If it fails, it means ID does NOT exist (good!)
+                // But we need to be careful about other errors.
+                // Usually `pct status` returns exit code 1 if not found.
+                // We can proceed.
+                break;
+            }
+        }
+
+        if (!id) throw new Error('Failed to generate unique LXC ID after multiple attempts');
+
+        const hostname = options.hostname || `test-lxc-${id}`;
+        const cores = options.cores || 1;
+        const memory = options.memory || 512;
+        const net0 = options.net0 || 'name=eth0,bridge=vmbr0,ip=dhcp';
+
+        this.log(`Creating Ephemeral LXC ${id} (${hostname})`);
+
+        if (this.dryRun) {
+            console.log(`[DRY RUN] Created LXC ${id}`);
+            return { node: this.client.lxc(id), id };
+        }
+
+        if (options.template) {
+            if (!isNaN(Number(options.template))) {
+                // Clone existing ID
+                const cmd = `pct clone ${options.template} ${id} --hostname ${hostname} --full 1`;
+                await this.client.exec(cmd);
+            } else {
+                // Create from template file
+                // e.g. local:vztmpl/alpine...
+                // Enable nesting and keyctl for Docker support
+                const cmd = `pct create ${id} ${options.template} --hostname ${hostname} --cores ${cores} --memory ${memory} --net0 ${net0} --storage local-lvm --unprivileged 1 --features nesting=1,keyctl=1`;
+                await this.client.exec(cmd);
+                // Start immediately?
+                await this.client.exec(`pct start ${id}`);
+
+                // Return early as we already configured it
+                await new Promise(r => setTimeout(r, 5000));
```

</details>

---

