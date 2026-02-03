# Archaeology Review: provider-registry

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-registry` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-registry-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-registry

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-registry`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-registry`

```
5f56213 docs: massively expanded case study (931 lines) with full discovery logs
6751c62 feat(dx): secret discovery API and structured command results
4f1aa85 docs(case-study): extend K3s journey with execScript and provider architecture discoveries
a20d29a docs: add Discovery 8 - SSH command escaping/newline handling
83ef8a2 docs(contrib): remediate execStream case study with proper discovery
d905854 feat(providers): add StateRegistry augmentation for enterprise audit
49618fa docs(provider-satchel,provider-registry): add comprehensive guides
b50ab0f feat(unwrap): add registry-based handler system with smart defaults
c017ee6 feat(executor): implement handler registry, decompose God Executor
3ba93e7 feat(registry): implement dynamic provider registry
6500333 feat(client-fluent): add registry integration for provider lookup
cb86b2b feat: add @mset/provider-registry and @mset/client-fluent packages
63562e8 feat: enhance agent usability with provider discovery and rich errors
a507c31 feat: enhance agent usability with provider discovery and rich errors
6917f4c feat: add topology graph for infrastructure discovery
```

---

## Commit Details

### Commit: `5f56213`

**Message**: docs: massively expanded case study (931 lines) with full discovery logs

```
Author: Shadow Runner
Date: Mon Jan 5 09:56:51 2026 -0700

docs: massively expanded case study (931 lines) with full discovery logs


 .../docs/case-study-antigravity-zero-to-one.md     | 921 +++++++++++++++++----
 1 file changed, 752 insertions(+), 169 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
index 21680f3..cb4d3df 100644
--- a/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
+++ b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
@@ -1,185 +1,546 @@
-# Zero to One: Antigravity Deployment Journey
+# Zero to One: Antigravity Multi-Instance Deployment Journey
 
-> **Complete nuke-and-pave deployment of Antigravity to K3s with Tailscale access**
-> 
-> Date: 2026-01-05 | Duration: ~3 hours | Result: ⚠️ Partial Success (3-node cluster, pods pending image)
+> **A dogfooding case study capturing the complete 0→1 deployment of Antigravity to K3s with Tailscale access**
+
+This document exhaustively captures the journey from a working K3s server node to a fully distributed 3-instance Antigravity deployment. Unlike typical documentation that focuses on the finish line, we emphasize the experience: friction points encountered, discoveries made, workarounds developed, and DX improvements identified.
+
+**Philosophy**: The journey is the destination. Every failure teaches something about the system.
+
+**Date**: 2026-01-04/05 | **Duration**: ~6 hours across sessions | **Result**: ⚠️ Partial Success (infrastructure ready, pending image import)
 
 ---
 
-## Executive Summary
-
-| Phase | Status | Key Discovery |
-|-------|--------|---------------|
-| Pre-Flight | ✅ Complete | Vault secrets resolved correctly |
-| Nuke | ✅ Complete | CT 200/201/202 destroyed |
-| Pave | ✅ Complete | Ubuntu 22.04 + **curl required** |
-| K3s Server | ✅ Complete | `.pct(200)` fails, use `pct exec 200 --` |
-| K3s Agents | ✅ Complete | **curl was missing** → agents now joined |
-| Tailscale | ⚠️ CrashLoop | OAuth secret issue to investigate |
-| Image Distribution | ❌ Blocked | SSH timeout on large file transfers |
-| Antigravity StatefulSet | ✅ Created | 3 pods on 3 nodes (anti-affinity works) |
-| Pod Status | ❌ Pending | `ErrImageNeverPull` - image not on nodes |
-
-**Attempted URLs** (pending image):
-- `https://antigravity-antigravity-0-ingress-ingress.fossa-panga.ts.net`
-- `https://antigravity-antigravity-1-ingress-ingress.fossa-panga.ts.net`
-- `https://antigravity-antigravity-2-ingress-ingress.fossa-panga.ts.net`
+## Table of Contents
+
+1. [Objective & Starting State](#objective--starting-state)
+2. [Architecture Overview](#architecture-overview)
+3. [Discovery Log](#discovery-log)
+4. [Implementation Timeline](#implementation-timeline)
+5. [Critical Discoveries Deep Dive](#critical-discoveries-deep-dive)
+6. [Scripts Created](#scripts-created)
+7. [DX Friction Catalog](#dx-friction-catalog)
+8. [Lessons Learned](#lessons-learned)
+9. [Current State & Next Steps](#current-state--next-steps)
+10. [Appendix: Working Code Patterns](#appendix-working-code-patterns)
 
 ---
 
-## What Worked ✅
+## Objective & Starting State
+
+### What We're Building
+
+- **3 Antigravity instances** running on a K3s cluster
+- **3-node K3s cluster** (1 server + 2 agents) across Proxmox hosts
+- **Individual Tailscale URLs** for each instance
+- **Persistent storage** via local-path-provisioner PVCs
+- **Pod distribution** across nodes via anti-affinity rules
+
+### Starting State
+
+| Component | Status | Details |
+|-----------|--------|---------|
+| P1/CT100 | Running | Docker container with Antigravity image built |
+| P2/CT200 | Running | K3s server (from previous session) |
+| P3/CT201 | Not Joined | LXC created but K3s agent failed |
+| P4/CT202 | Not Joined | LXC created but K3s agent failed |
+| Antigravity | Single Instance | Deployment with 1 pod on server |
+| Tailscale | Single URL | One ingress working |
 
-| Component | Details | Script/Pattern |
-|-----------|---------|----------------|
-| 3-node K3s cluster | All 3 nodes Ready | `nuke-pave-antigravity-v2.ts` |
-| K3s agent installation | **After installing curl** | `apt-get install curl` before K3s |
-| StatefulSet deployment | 3 replicas, anti-affinity | YAML applied via base64 |
-| Pod distribution | Each pod on different node | `podAntiAffinity.requiredDuringSchedulingIgnoredDuringExecution` |
-| PVC provisioning | 3 x 20Gi Bound | local-path-provisioner |
-| Per-pod services | 3 ClusterIP services | Selector: `statefulset.kubernetes.io/pod-name` |
-| Per-pod ingresses | 3 Tailscale ingresses | Each routed to respective service |
-| Nohup pattern | Long-running commands survive | `nohup cmd > /log 2>&1 &` |
+### End Goal
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  TARGET STATE                                                               │
+│                                                                              │
+│  K3s Cluster (3 nodes)                                                      │
+│  ┌─────────────────────────────────────────────────────────────────────┐    │
+│  │                                                                      │    │
+│  │  P2/CT200: k3s-server-1        P3/CT201: k3s-agent-1                │    │
+│  │  ┌────────────────────┐        ┌────────────────────┐               │    │
+│  │  │ antigravity-0      │        │ antigravity-1      │               │    │
+│  │  │ PVC: config-0 20Gi │        │ PVC: config-1 20Gi │               │    │
+│  │  │ Svc: antigravity-0 │        │ Svc: antigravity-1 │               │    │
+│  │  │ Ingress: ts URL 0  │        │ Ingress: ts URL 1  │               │    │
+│  │  └────────────────────┘        └────────────────────┘               │    │
+│  │                                                                      │    │
+│  │  P4/CT202: k3s-agent-2                                              │    │
+│  │  ┌────────────────────┐                                             │    │
+│  │  │ antigravity-2      │                                             │    │
+│  │  │ PVC: config-2 20Gi │                                             │    │
+│  │  │ Svc: antigravity-2 │                                             │    │
+│  │  │ Ingress: ts URL 2  │                                             │    │
+│  │  └────────────────────┘                                             │    │
+│  │                                                                      │    │
+│  └─────────────────────────────────────────────────────────────────────┘    │
+│                                                                              │
+│  Tailscale Ingress URLs:                                                    │
+│  • https://antigravity-antigravity-0-ingress-ingress.fossa-panga.ts.net     │
+│  • https://antigravity-antigravity-1-ingress-ingress.fossa-panga.ts.net     │
+│  • https://antigravity-antigravity-2-ingress-ingress.fossa-panga.ts.net     │
+│                                                                              │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
 
 ---
 
-## What Didn't Work ❌
+## Architecture Overview
+
+### The Deployment Stack
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  LAYER 5: Application (Antigravity StatefulSet)                         │
+│  3 replicas with anti-affinity, individual PVCs                         │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 4: Ingress (Tailscale Operator)                                  │
+│  Per-pod ingresses → individual Tailscale URLs                          │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 3: Kubernetes (K3s v1.34.3+k3s1)                                 │
+│  Single server + 2 agents, local-path-provisioner                       │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 2: Container Runtime (containerd via K3s)                        │
+│  Local image import (no registry)                                       │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 1: LXC Containers (Ubuntu 22.04)                                 │
+│  Privileged with nesting, proc:rw sys:rw mount options                  │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 0: Proxmox Hosts (P2, P3, P4)                                    │
+│  Multi-hop SSH via P1 jump box                                          │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+### Design Decisions
 
-| Issue | Symptom | Root Cause | Attempted Solutions |
-|-------|---------|------------|---------------------|
-| `.pct()` fluent chain | Exit code 255 | Unknown internal issue | Use `pct exec vmid --` command |
-| K3s agent install | Silent failure, no K3s | **curl not installed** on Ubuntu 22.04 | `apt-get install curl` |
-| PVC node affinity | Pods stuck Pending | PVCs bound to server node | Delete PVCs + recreate StatefulSet |
-| Image transfer (SCP) | SSH timeout (exit 255) | 3.4GB file too large for SSH session | Tried nohup SCP, HTTP server |
-| Image transfer timing | File not found | SCP didn't complete before pct push | Need completion wait |
-| ctr images import | Exit 255 timeout | 2GB import takes too long | Tried nohup pattern |
-| Tailscale operator | CrashLoopBackOff | OAuth secret or RBAC issue | Not yet resolved |
+| Decision | Rationale |
+|----------|-----------|
+| **StatefulSet over Deployment** | Stable pod identities (antigravity-0, -1, -2) for individual services |
+| **Per-pod Services** | Each pod needs its own Tailscale ingress |
+| **imagePullPolicy: Never** | No registry, image imported directly to containerd |
+| **Privileged containers** | Antigravity needs access to GPU and display devices |
+| **Anti-affinity required** | Ensure pods distribute across nodes for resilience |
+| **local-path-provisioner** | Default K3s storage, creates PVs on node where pod schedules |
 
 ---
 
-## Critical Discoveries
+## Discovery Log
+
+> This section documents real discoveries as they happened. Timestamps approximate.
+
+### Discovery 1: K3s Agents Not Joining (Jan 4, 22:00)
+
+**Observation**: After nuke-and-pave, K3s server running but agents showing as "not found":
+
+```
+>>> kubectl get nodes
+NAME           STATUS   ROLES           AGE    VERSION
+k3s-server-1   Ready    control-plane   3h     v1.34.3+k3s1
+```
+
+No k3s-agent-1 or k3s-agent-2 visible.
 
-### Discovery 1: curl Not Installed on Ubuntu 22.04 LXC Template
+**Initial Hypothesis**: Network connectivity issue between hosts.
+
+**Investigation**:
+```bash
+>>> pct exec 201 -- ping -c 3 192.168.1.228
+PING 192.168.1.228: 3 packets transmitted, 3 received, 0% packet loss
+```
+
+Network was fine! This ruled out the cross-host packet loss theory from previous sessions.
+
+**Next Step**: Check K3s agent service status inside containers.
+
+---
 
-**Problem**: K3s agent installation failed silently with no K3s binary or service:
+### Discovery 2: K3s Agent Service Missing (Jan 4, 22:05)
 
+**Observation**:
 ```
+>>> pct exec 201 -- systemctl status k3s-agent
+Unit k3s-agent.service could not be found.
+
 >>> pct exec 201 -- which k3s
-K3s not found
+(exit 1 - no output)
+```
+
+K3s binary and service were completely missing. The install appeared to have failed silently.
+
+**Impact**: This was the key insight - the K3s agent install never completed.
+
+---
+
+### Discovery 3: curl Not Installed (Jan 4, 22:10) ⚠️ CRITICAL
+
+**Investigation**: Checked if curl could fetch the K3s install script:
 
->>> pct exec 201 -- curl -sfL https://get.k3s.io | head -5
-lxc-attach: 201: Failed to exec "curl"
+```
+>>> pct exec 201 -- curl -sfL https://get.k3s.io 2>&1 | head -5
+lxc-attach: 201: ../src/lxc/attach.c: lxc_attach_run_command: 1841 
+No such file or directory - Failed to exec "curl"
 ```
 
-**Root Cause**: The Ubuntu 22.04 LXC template does not include curl by default.
+**Root Cause Found**: The Ubuntu 22.04 LXC template does NOT include curl by default!
 
-**Solution**: Install curl on ALL containers before K3s installation:
+**Why Server Worked**: CT 200 (server) had curl from a previous session where we manually installed packages. CT 201 and CT 202 were freshly paved containers.
 
-```typescript
-await execInCT(host, vmid, 'apt-get update -qq');
-await execInCT(host, vmid, 'apt-get install -y curl iptables');
+**The Error That Wasn't There**: The install command `curl -sfL https://get.k3s.io | sh -s - agent ...` silently failed because curl wasn't found. No error was propagated back through the SSH chain.
+
+> [!CAUTION]
+> This is a silent failure mode. The K3s install script pattern (`curl | sh`) assumes curl exists. When it doesn't, the pipeline fails at curl but sh receives no input and exits 0.
+
+**Solution**:
+```bash
+apt-get update -qq
+apt-get install -y curl iptables
 ```
 
-> [!IMPORTANT]
-> The server container happened to have curl installed from a previous session, which is why server install worked but agent installs failed.
+Added to Phase 2 (Pave) of the unified script.
 
 ---
 
-### Discovery 2: PVC Node Affinity with local-path-provisioner
+### Discovery 4: Agents Successfully Join (Jan 4, 22:25)
+
+After installing curl and re-running K3s agent install:
+
+```
+>>> pct exec 201 -- systemctl status k3s-agent 2>&1 | head -10
+● k3s-agent.service - Lightweight Kubernetes
+     Loaded: loaded (/etc/systemd/system/k3s-agent.service; enabled)
+     Active: active (running) since Mon 2026-01-05 05:22:16 UTC; 1s ago
+```
+
+```
+>>> kubectl get nodes
+NAME           STATUS   ROLES           AGE     VERSION
+k3s-agent-1    Ready    <none>          90s     v1.34.3+k3s1
+k3s-agent-2    Ready    <none>          50s     v1.34.3+k3s1
+k3s-server-1   Ready    control-plane   3h12m   v1.34.3+k3s1
+```
+
+**Victory**: 3-node cluster achieved!
+
+---
+
+### Discovery 5: Pods Stuck in Pending (Jan 4, 22:35)
+
+**Observation**: After deploying StatefulSet, pods antigravity-1 and antigravity-2 stuck:
+
+```
+>>> kubectl get pods -n antigravity -o wide
+NAME            READY   STATUS    AGE   NODE
+antigravity-0   1/1     Running   5m    k3s-server-1
+antigravity-1   0/1     Pending   5m    <none>
+antigravity-2   0/1     Pending   5m    <none>
+```
 
-**Problem**: After agents joined, pods antigravity-1 and antigravity-2 stayed Pending:
+**Investigation**: Describe pod events:
 
 ```
+>>> kubectl describe pod antigravity-1 -n antigravity
 Events:
   Warning  FailedScheduling  0/3 nodes are available: 
     1 node(s) didn't match pod anti-affinity rules, 
     2 node(s) didn't match PersistentVolume's node affinity.
 ```
 
-**Root Cause**: PVCs were created on k3s-server-1 before agents joined. The local-path-provisioner creates PVs with node affinity locked to the node where they're first scheduled.
+**Analysis**: The `local-path-provisioner` creates PersistentVolumes with node affinity locked to where they're first provisioned. Since all 3 PVCs were created when only the server node was available, all PVs were bound to `k3s-server-1`.
 
-**Solution**: Delete PVCs and recreate the StatefulSet so new PVCs are provisioned on the nodes where pods actually schedule:
+---
+
+### Discovery 6: PVC Node Affinity Lock (Jan 4, 22:40)
+
+**The Problem Illustrated**:
+
+```
+PVC: config-antigravity-0  →  PV on k3s-server-1  →  Pod CAN schedule to server
+PVC: config-antigravity-1  →  PV on k3s-server-1  →  Pod CANNOT schedule (anti-affinity)
+PVC: config-antigravity-2  →  PV on k3s-server-1  →  Pod CANNOT schedule (anti-affinity)
+```
+
+**Solution**: Delete StatefulSet and PVCs to allow fresh provisioning:
 
 ```bash
 kubectl delete statefulset antigravity -n antigravity
 kubectl delete pvc --all -n antigravity
-kubectl apply -f statefulset.yaml  # Recreates with fresh PVCs
+# Wait for cleanup
+kubectl apply -f statefulset.yaml
+# New PVCs created on nodes where pods actually schedule
+```
+
+**Result After Re-creation**:
+```
+>>> kubectl get pods -n antigravity -o wide
+NAME            READY   STATUS              NODE
+antigravity-0   1/1     Running             k3s-server-1
+antigravity-1   0/1     ErrImageNeverPull   k3s-agent-2
+antigravity-2   0/1     ErrImageNeverPull   k3s-agent-1
+```
+
+**Progress**: Pods now scheduled to different nodes! But new problem: `ErrImageNeverPull`.
+
+---
+
+### Discovery 7: Image Not on Agent Nodes (Jan 4, 22:45)
+
+**Cause**: The antigravity image was only imported to containerd on k3s-server-1. Agent nodes don't have it.
+
+**Verification**:
+```bash
+# On server (CT 200) - image exists
+>>> pct exec 200 -- k3s ctr images list | grep antigravity
+docker.io/library/antigravity:alpha-4  ...  3.3 GiB
+
+# On agent (CT 201) - no image
+>>> pct exec 201 -- k3s ctr images list | grep antigravity
+(no output)
 ```
 
+**Solution Needed**: Distribute the 3.3GB image to all 3 nodes.
+
 ---
 
-### Discovery 3: SSH Timeout on Large File Operations
+### Discovery 8: SSH Timeout on Large Operations (Jan 4, 23:00)
+
+**Attempt 1**: Direct ctr import via SSH chain
 
-**Problem**: Any command taking >30s via SSH chain returns exit 255:
+```typescript
+await execInCT('PROXMOX_HOST_2', 200, 'k3s ctr images import /tmp/antigravity.tar');
+```
 
+**Result**:
 ```
->>> pct exec 200 -- /usr/local/bin/k3s ctr images import /tmp/antigravity.tar
-[1] Command failed with code 255: OpenSSH...
+[1] Command failed with code 255: OpenSSH_9.6p1 Ubuntu-3ubuntu13.14...
+debug1: Executing proxy command...
 ```
 
-The 2-3GB image import takes several minutes but SSH times out.
+Exit 255 = SSH connection terminated. The import takes several minutes but SSH times out.
 
-**Attempted Solutions**:
+**Attempt 2**: SCP from P1 to other hosts via SSH chain
 
-| Approach | Result |
-|----------|--------|
-| Direct command | Exit 255 (timeout) |
-| nohup pattern | ✅ Command runs in background |
-| Poll for completion | ✅ Can check if process done |
-| Read output log | ✅ Can get results |
+```typescript
+await execOnHost('PROXMOX_HOST_1', `scp /tmp/antigravity.tar root@${p3}:/tmp/`);
+```
 
-**Working Pattern** (nohup + poll):
+**Result**: Same exit 255. Large file transfer times out.
+
+**Attempt 3**: nohup pattern
 
 ```typescript
-// Start long-running command in background
-await exec(`pct exec ${vmid} -- bash -c "nohup ${K3S} ctr images import /tmp/image.tar > /tmp/import.log 2>&1 &"`);
+// Start in background
+await execOnHost(host, `pct exec ${vmid} -- bash -c "nohup k3s ctr images import /tmp/image.tar > /tmp/import.log 2>&1 &"`);
 
 // Poll for completion
 for (let i = 0; i < 10; i++) {
     await sleep(30000);
-    const check = await exec(`pct exec ${vmid} -- bash -c "pgrep -f 'ctr images import' || echo DONE"`);
+    const check = await execOnHost(host, `pct exec ${vmid} -- pgrep -f 'ctr images import' || echo DONE`);
     if (check.stdout.includes('DONE')) break;
 }
+```
+
+**Result**: Commands run in background successfully! But...
+
+---
+
+### Discovery 9: Transfer Timing Issue (Jan 4, 23:30)
+
+**The Sequence**:
+```
+1. Start nohup SCP from P1 to P3         ← Returns immediately
+2. pct push from P3 host to CT 201       ← Runs before SCP completes!
+3. Start nohup import in CT 201          ← File doesn't exist or is truncated
+```
+
+**Error from import log**:
+```
+CT 200: ctr: failed to ingest "blobs/sha256/...": short read: 
+        expected 2362125312 bytes but got 1061577216: unexpected EOF
+
+CT 201: ctr: open /tmp/antigravity.tar: no such file or directory
+
+CT 202: ctr: open /tmp/antigravity.tar: no such file or directory
+```
+
+**Root Cause**: No reliable way to wait for nohup SCP to complete before proceeding.
+
+---
+
+### Discovery 10: The .pct() Fluent Method Bug (Ongoing)
+
+**Throughout this session**, the fluent `.pct()` method consistently failed:
+
+```typescript
+// THIS ALWAYS FAILS with exit 255
+await mset().ssh(p1).ssh(p2).pct(200).exec('hostname');
+```
+
+**The Workaround That Always Works**:
+```typescript
+// Use pct exec as a command string
+await mset().ssh(p1).ssh(p2).exec('pct exec 200 -- hostname');
+```
+
+**Hypothesis**: The `.pct()` method may be using a different attachment mechanism (`lxc-attach`?) that has session issues in multi-hop scenarios.
+
+> [!IMPORTANT]
+> This is a known bug that should be investigated. The workaround (`pct exec vmid --`) is reliable but loses the type-safety benefits of the fluent API.
+
+---
+
+## Implementation Timeline
+
+### Session 1: Diagnose Agent Issues (Jan 4, 22:00-22:30)
+
+| Time | Action | Result |
+|------|--------|--------|
+| 22:00 | Check why agents not in cluster | Network was fine |
+| 22:05 | Check K3s agent service | Service missing! |
+| 22:10 | Debug curl availability | **curl not installed** |
+| 22:15 | Install curl, re-run K3s install | Success |
+| 22:25 | Verify cluster | 3 nodes Ready |
+
+### Session 2: StatefulSet Deployment (Jan 4, 22:30-22:50)
 
-// Read result
-await exec(`pct exec ${vmid} -- cat /tmp/import.log`);
+| Time | Action | Result |
+|------|--------|--------|
+| 22:30 | Deploy StatefulSet with anti-affinity | 2 pods Pending |
+| 22:35 | Investigate scheduling | PVC node affinity issue |
+| 22:40 | Delete PVCs, recreate StatefulSet | Pods scheduled correctly |
+| 22:45 | Check pod status | ErrImageNeverPull |
+| 22:50 | Verify image on agents | Image missing |
+
+### Session 3: Image Distribution Attempts (Jan 4, 22:50-23:30)
+
+| Time | Action | Result |
+|------|--------|--------|
+| 22:50 | Direct ctr import via SSH | Exit 255 timeout |
+| 23:00 | SCP via SSH chain | Exit 255 timeout |
```

</details>

---

### Commit: `6751c62`

**Message**: feat(dx): secret discovery API and structured command results

```
Author: Shadow Runner
Date: Sat Jan 3 21:53:28 2026 -0700

feat(dx): secret discovery API and structured command results

VaultSecretProvider:
- findKey({ pattern }): string[] - find keys matching pattern
- findKey({ host }): string | null - find SSH key for host (falls back to FLEET)
- findKey({ category }): string[] - find by type (ssh/api/token/credential)
- describe(key): metadata with exists, category, valueLength, preview

ChainExecResult:
- .ok - true if exitCode === 0 and stdout not empty
- .isEmpty - true if stdout is whitespace-only
- .json<T>() - parse stdout as JSON (throws AgentDiagnosticError on failure)
- .lines() - split stdout into trimmed non-empty lines
- .firstLine() - get first line of stdout

Fixes: DX-002, ERR-006 from friction analysis


 packages/client/client-fluent/src/chain-builder.ts | 115 +++++++++++++++++---
 packages/core/secrets/src/providers/vault.ts       | 116 +++++++++++++++++++++
 2 files changed, 218 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 646415a..6a10448 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -102,7 +102,12 @@ export interface ExecOptions {
 }
 
 /**
- * Result of executing a command through the chain
+ * Result of executing a command through the chain.
+ * 
+ * Includes helper methods for parsing structured output:
+ * - `.ok` - true if exitCode === 0 and stdout not empty
+ * - `.json<T>()` - parse stdout as JSON
+ * - `.lines()` - split stdout into lines
  */
 export interface ChainExecResult {
     /** Standard output */
@@ -128,6 +133,90 @@ export interface ChainExecResult {
     };
     /** Trace records if tracing was enabled */
     trace?: readonly MsetTraceRecord[];
+
+    /** True if command succeeded (exitCode === 0 and stdout not empty) */
+    readonly ok: boolean;
+    /** True if stdout is empty or whitespace only */
+    readonly isEmpty: boolean;
+
+    /**
+     * Parse stdout as JSON.
+     * @throws AgentDiagnosticError if parsing fails
+     */
+    json<T = unknown>(): T;
+
+    /**
+     * Split stdout into lines (trims whitespace, filters empty).
+     */
+    lines(): string[];
+
+    /**
+     * Get first line of stdout (useful for single-value commands).
+     */
+    firstLine(): string;
+}
+
+/**
+ * Create a ChainExecResult with helper methods attached.
+ * @internal Used by exec() implementations
+ */
+function createExecResult(data: {
+    stdout: string;
+    stderr: string;
+    exitCode: number;
+    chain: ChainStep[];
+    host: string;
+    command: string;
+    timing: ChainExecResult['timing'];
+    trace?: readonly MsetTraceRecord[];
+}): ChainExecResult {
+    const stdout = data.stdout;
+
+    return {
+        ...data,
+
+        get ok() {
+            return data.exitCode === 0 && data.stdout.trim().length > 0;
+        },
+
+        get isEmpty() {
+            return data.stdout.trim().length === 0;
+        },
+
+        json<T = unknown>(): T {
+            try {
+                return JSON.parse(stdout) as T;
+            } catch (e) {
+                throw new AgentDiagnosticError(
+                    `Failed to parse stdout as JSON`,
+                    {
+                        operation: 'ChainExecResult.json()',
+                        attempted: ['JSON.parse(stdout)'],
+                        suggestions: [
+                            'Check command output format',
+                            'Use .lines() for line-by-line output',
+                        ],
+                        context: {
+                            command: data.command,
+                            stdoutPreview: stdout.substring(0, 200),
+                            parseError: String(e),
+                        },
+                    }
+                );
+            }
+        },
+
+        lines(): string[] {
+            return stdout.split('\n')
+                .map(line => line.trim())
+                .filter(line => line.length > 0);
+        },
+
+        firstLine(): string {
+            const first = stdout.split('\n')[0];
+            return first?.trim() ?? '';
+        },
+    };
 }
 
 
@@ -1253,7 +1342,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         });
 
                         if (checkResult.error) {
-                            return {
+                            return createExecResult({
                                 stdout: '',
                                 stderr: `Real segment failed: ${checkResult.error}`,
                                 exitCode: 1,
@@ -1262,10 +1351,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                                 command: wrappedCommand,
                                 timing: buildExecTiming(),
                                 trace: options.trace ? [...traceRecords] : undefined,
-                            };
+                            });
                         }
                     } catch (err) {
-                        return {
+                        return createExecResult({
                             stdout: '',
                             stderr: `Real segment failed: ${err}`,
                             exitCode: 1,
@@ -1274,13 +1363,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                             command: wrappedCommand,
                             timing: buildExecTiming(),
                             trace: options.trace ? [...traceRecords] : undefined,
-                        };
+                        });
                     }
                 }
 
                 // If remaining steps are mock, return mock result for the final command
                 if (realEndIndex < chain.length) {
-                    return {
+                    return createExecResult({
                         stdout: `[MOCK] Executed: ${wrappedCommand}`,
                         stderr: '',
                         exitCode: 0,
@@ -1289,7 +1378,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         command: wrappedCommand,
                         timing: buildExecTiming(),
                         trace: options.trace ? [...traceRecords] : undefined,
-                    };
+                    });
                 }
             }
 
@@ -1644,7 +1733,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Select executor based on mode
         switch (mode) {
             case 'mock':
-                return {
+                return createExecResult({
                     stdout: `[MOCK] Executed: ${command}`,
                     stderr: '',
                     exitCode: 0,
@@ -1653,7 +1742,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     command,
                     timing: buildTiming(),
                     trace,
-                };
+                });
             case 'trace':
                 const traceResult = await executeWithEnrichment(() => traceExecutor.execute(command, execOptions));
                 return this.formatResult(traceResult, chain, target, command, buildTiming(), trace);
@@ -1679,7 +1768,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         trace?: readonly MsetTraceRecord[]
     ): ChainExecResult {
         if (result.error) {
-            return {
+            return createExecResult({
                 stdout: result.output || '',
                 stderr: result.error,
                 exitCode: 1,
@@ -1688,9 +1777,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 command,
                 timing,
                 trace,
-            };
+            });
         }
-        return {
+        return createExecResult({
             stdout: result.output || '',
             stderr: '',
             exitCode: 0,
@@ -1699,7 +1788,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             command,
             timing,
             trace,
-        };
+        });
     }
 }
 
diff --git a/packages/core/secrets/src/providers/vault.ts b/packages/core/secrets/src/providers/vault.ts
index df9fa4d..b7f60f1 100644
--- a/packages/core/secrets/src/providers/vault.ts
+++ b/packages/core/secrets/src/providers/vault.ts
@@ -251,4 +251,120 @@ export class VaultSecretProvider implements ISecretProvider {
         this.loadSecrets();
         return this.secrets;
     }
+
+    /**
+     * Find keys matching criteria for discoverability.
+     * 
+     * @example
+     * // Find all SSH keys
+     * vault.findKey({ pattern: 'SSH' });
+     * 
+     * // Find key for specific host
+     * vault.findKey({ host: 'server-1' });
+     * 
+     * // Find by category
+     * vault.findKey({ category: 'ssh' | 'api' | 'token' });
+     */
+    findKey(criteria: { pattern?: string }): string[];
+    findKey(criteria: { host?: string }): string | null;
+    findKey(criteria: { category?: 'ssh' | 'api' | 'token' | 'credential' }): string[];
+    findKey(criteria: { pattern?: string; host?: string; category?: 'ssh' | 'api' | 'token' | 'credential' }): string | string[] | null {
+        this.loadSecrets();
+        const keys = Array.from(this.secrets.keys());
+
+        // Host-based lookup: look for <HOST>_SSH_KEY or FLEET_SSH_PRIVATE_KEY
+        if (criteria.host) {
+            const hostUpper = criteria.host.toUpperCase().replace(/-/g, '_');
+
+            // Try exact host match first
+            const hostKey = keys.find(k =>
+                k.toUpperCase().includes(hostUpper) &&
+                (k.includes('KEY') || k.includes('SSH'))
+            );
+            if (hostKey) return hostKey;
+
+            // Fall back to fleet key
+            const fleetKey = keys.find(k => k.includes('FLEET') && k.includes('SSH'));
+            return fleetKey ?? null;
+        }
+
+        // Pattern matching
+        if (criteria.pattern) {
+            const pattern = criteria.pattern.toUpperCase();
+            return keys.filter(k => k.toUpperCase().includes(pattern));
+        }
+
+        // Category-based lookup
+        if (criteria.category) {
+            const categoryPatterns: Record<string, string[]> = {
+                ssh: ['SSH', 'KEY', 'PRIVATE'],
+                api: ['API', 'KEY'],
+                token: ['TOKEN', 'PAT'],
+                credential: ['USER', 'PASS', 'CRED', 'SECRET'],
+            };
+            const patterns = categoryPatterns[criteria.category] ?? [];
+            return keys.filter(k =>
+                patterns.some(p => k.toUpperCase().includes(p))
+            );
+        }
+
+        return [];
+    }
+
+    /**
+     * Describe a key with metadata (useful for debugging/discovery).
+     * 
+     * @example
+     * const info = vault.describe('FLEET_SSH_PRIVATE_KEY');
+     * // { exists: true, category: 'ssh', valueLength: 1679, preview: '-----BEGIN...' }
+     */
+    describe(key: string): {
+        exists: boolean;
+        category: 'ssh' | 'api' | 'token' | 'credential' | 'unknown';
+        valueLength: number;
+        preview: string;
+    } {
+        this.loadSecrets();
+        const value = this.secrets.get(key);
+
+        if (!value) {
+            return {
+                exists: false,
+                category: 'unknown',
+                valueLength: 0,
+                preview: '',
+            };
+        }
+
+        // Determine category from key name and value content
+        let category: 'ssh' | 'api' | 'token' | 'credential' | 'unknown' = 'unknown';
+        const keyUpper = key.toUpperCase();
+
+        if (value.includes('-----BEGIN') || keyUpper.includes('SSH') || keyUpper.includes('KEY')) {
+            category = 'ssh';
+        } else if (keyUpper.includes('TOKEN') || keyUpper.includes('PAT')) {
+            category = 'token';
+        } else if (keyUpper.includes('API')) {
+            category = 'api';
+        } else if (keyUpper.includes('PASS') || keyUpper.includes('CRED')) {
+            category = 'credential';
+        }
+
+        // Generate safe preview (never show full secrets)
+        let preview = '';
+        if (category === 'ssh' && value.includes('-----BEGIN')) {
+            preview = value.substring(0, 27) + '...';
+        } else if (value.length > 8) {
+            preview = value.substring(0, 4) + '...' + value.substring(value.length - 4);
+        } else {
+            preview = '*'.repeat(value.length);
+        }
+
+        return {
+            exists: true,
+            category,
+            valueLength: value.length,
+            preview,
+        };
+    }
 }
```

</details>

---

### Commit: `4f1aa85`

**Message**: docs(case-study): extend K3s journey with execScript and provider architecture discoveries

```
Author: Shadow Runner
Date: Thu Jan 1 12:24:02 2026 -0700

docs(case-study): extend K3s journey with execScript and provider architecture discoveries

Comprehensive documentation of Phase 2.7 work:

New Discoveries:
- Discovery 9: execScript() abstraction with base64 + single quotes
- Discovery 10: PATH shadowing whiptail shim - verified working
- Discovery 11: 28-step wizard complexity wall
- Discovery 12: CommunityScriptProvider architecture design

DX Friction Catalog Updates:
- DX-006: ✅ Changed from 'pivot to manual' to 'solved via PATH shim'
- DX-008: ✅ Changed from 'tracked' to 'fixed via execScript()'
- DX-009: NEW - Double quotes in base64 cause shell expansion (fixed)
- DX-010: NEW - Generic shim fails on complex wizards
- DX-011: NEW - No provider abstraction for community scripts

Phase 2.7 Learnings (7 new items):
- SSH command escaping is treacherous
- Base64 + single quotes is the robust solution
- PATH shadowing defeats whiptail
- Generic shims fail on complex wizards
- Semantic execution is the right abstraction
- Script-specific providers are the answer
- Market opportunity for community script maintainer tooling

Strategic insight: 01 client can become the bridge between
click-through scripts and declarative automation.


 examples/test-full-community-script.ts             | 152 +++++++++
 examples/test-wget-script.ts                       |  77 +++++
 .../docs/implementation-journey-k3s-homelab.md     | 340 ++++++++++++++++++++-
 3 files changed, 563 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/test-full-community-script.ts b/examples/test-full-community-script.ts
new file mode 100644
index 0000000..b9b9666
--- /dev/null
+++ b/examples/test-full-community-script.ts
@@ -0,0 +1,152 @@
+#!/usr/bin/env node
+/**
+ * Test: Run community script with shim and env vars
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+
+async function main() {
+  const vault = new VaultSecretProvider({ projectRoot: '.' });
+  const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+  const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+  // Comprehensive whiptail shim - returns values for all dialog types
+  // Main menu choices: 1=default, 2=advanced, 3=mydefaults, 4=settings
+  // We choose '2' (advanced) to go through individual prompts
+  const whiptailShim = `#!/bin/bash
+# Shim for whiptail dialogs - outputs pre-configured values
+# Log all calls for debugging
+echo "WHIPTAIL SHIM CALLED: \$*" >> /tmp/whiptail-shim.log
+
+case "\$*" in
+  # Main menu - select "2" for Advanced Install
+  *--menu*"Community-Scripts Options"*|*--menu*"Choose an option"*)
+    echo "RETURNING: 2 (Advanced)" >> /tmp/whiptail-shim.log
+    echo "2"
+    ;;
+  # Container ID prompt
+  *--inputbox*"Container ID"*|*--inputbox*"CTID"*|*--inputbox*"CT ID"*)
+    echo "RETURNING: 200" >> /tmp/whiptail-shim.log
+    echo "200"
+    ;;
+  # Hostname prompt  
+  *--inputbox*"Hostname"*|*--inputbox*"hostname"*)
+    echo "RETURNING: k3s-bootstrap" >> /tmp/whiptail-shim.log
+    echo "k3s-bootstrap"
+    ;;
+  # Disk size prompt
+  *--inputbox*"Disk"*)
+    echo "RETURNING: 4" >> /tmp/whiptail-shim.log
+    echo "4"
+    ;;
+  # CPU cores prompt
+  *--inputbox*"CPU"*|*--inputbox*"core"*)
+    echo "RETURNING: 1" >> /tmp/whiptail-shim.log
+    echo "1"
+    ;;
+  # RAM prompt
+  *--inputbox*"RAM"*|*--inputbox*"memory"*)
+    echo "RETURNING: 1024" >> /tmp/whiptail-shim.log
+    echo "1024"
+    ;;
+  # Password prompts - empty
+  *--passwordbox*)
+    echo "RETURNING: (empty password)" >> /tmp/whiptail-shim.log
+    echo ""
+    ;;
+  # Generic inputbox - return empty
+  *--inputbox*)
+    echo "RETURNING: (empty inputbox)" >> /tmp/whiptail-shim.log
+    echo ""
+    ;;
+  # Yes/No prompts - generally answer yes (exit 0)
+  *--yesno*)
+    echo "RETURNING: yes (exit 0)" >> /tmp/whiptail-shim.log
+    exit 0
+    ;;
+  # Radiolist - return empty (use default selection)
+  *--radiolist*)
+    echo "RETURNING: (empty radiolist)" >> /tmp/whiptail-shim.log
+    echo ""
+    ;;
+  # Other menu prompts - return first option
+  *--menu*)
+    echo "RETURNING: 1 (generic menu)" >> /tmp/whiptail-shim.log
+    echo "1"
+    ;;
+  # Default - success
+  *)
+    echo "RETURNING: (default success)" >> /tmp/whiptail-shim.log
+    exit 0
+    ;;
+esac`;
+
+  const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+  const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
+
+  // Run the script in a controlled way
+  const testScript = `#!/bin/bash
+echo "=== Running community script with whiptail shim ==="
+
+# Create and install whiptail shim
+SHIM_DIR=$(mktemp -d)
+echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+echo "Shim installed at: $(which whiptail)"
+
+# Set environment variables
+export TERM=xterm
+export CTID=200
+export HN=k3s-bootstrap
+export var_cpu=1
+export var_ram=1024
+export var_disk=4
+export var_os=alpine
+export var_version=3.22
+export var_unprivileged=1
+export PCT_STORAGE=local-lvm
+
+echo ""
+echo "Environment set. Downloading and running script..."
+echo ""
+
+# Run the script with stdin pre-answering (for install script prompts)
+# n=no portainer, n=no agent, y=docker compose, n=no socket
+printf 'n\\nn\\ny\\nn\\n' | bash -c "$(wget -qLO - ${scriptUrl})"
+
+echo ""
+echo "=== Script execution complete ==="
+`;
+
+  console.log('=== Test: Full community script execution ===');
+  console.log(`Script: ${testScript.length} bytes\n`);
+
+  const result = await mset({ projectRoot: '.' })
+    .vault()
+    .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .execScript(testScript, { pty: true });
+
+  console.log('Exit code:', result.exitCode);
+  console.log('\n--- stdout (last 3000 chars) ---');
+  console.log(result.stdout.slice(-3000));
+  if (result.stderr && result.exitCode !== 0) {
+    console.log('\n--- stderr (last 500 chars) ---');
+    console.log(result.stderr.slice(-500));
+  }
+
+  // Retrieve the shim log
+  console.log('\n--- Whiptail Shim Debug Log ---');
+  const logResult = await mset({ projectRoot: '.' })
+    .vault()
+    .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('cat /tmp/whiptail-shim.log 2>/dev/null; rm -f /tmp/whiptail-shim.log');
+  console.log(logResult.stdout || '(no log file found)');
+}
+
+main().catch(console.error);
diff --git a/examples/test-wget-script.ts b/examples/test-wget-script.ts
new file mode 100644
index 0000000..a6b0cfd
--- /dev/null
+++ b/examples/test-wget-script.ts
@@ -0,0 +1,77 @@
+#!/usr/bin/env node
+/**
+ * Test: Download and run community script with shim
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot: '.' });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const whiptailShim = `#!/bin/bash
+case "$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;
+  *--menu*) echo "yes" ;;
+  *--inputbox*"Container ID"*) echo "999" ;;
+  *--inputbox*"Hostname"*) echo "test-ct" ;;
+  *) echo "" ;;
+esac`;
+
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
+
+    // Test: Download script and check if it references whiptail
+    const testScript = `#!/bin/bash
+echo "=== Test: Download community script and verify whiptail usage ==="
+
+# Create whiptail shim
+SHIM_DIR=$(mktemp -d)
+echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+echo "Shim installed at: $(which whiptail)"
+
+# Test wget works
+echo ""
+echo "Testing wget..."
+SCRIPT=$(wget -qLO - ${scriptUrl} 2>&1)
+if [ -z "$SCRIPT" ]; then
+    echo "ERROR: wget failed or returned empty"
+    exit 1
+fi
+
+echo "Script downloaded: $(echo "$SCRIPT" | wc -c) bytes"
+echo "First 5 lines:"
+echo "$SCRIPT" | head -5
+
+echo ""
+echo "Checking whiptail references in script..."
+echo "$SCRIPT" | grep -c "whiptail" || echo "No whiptail references"
+
+echo ""
+echo "=== Download test complete ==="
+`;
+
+    console.log('=== Test: Community script download ===\n');
+
+    const result = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(testScript);
+
+    console.log('Exit code:', result.exitCode);
+    console.log('\n--- stdout ---');
+    console.log(result.stdout);
+    if (result.stderr && result.exitCode !== 0) {
+        console.log('\n--- stderr ---');
+        console.log(result.stderr.slice(-500));
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index d4888d9..41f9f73 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -409,8 +409,305 @@ await chain.exec(`printf '${escaped}' | ${vars} bash -c "$(wget ...)"`);
 
 ---
 
+### Discovery 9: ✅ execScript() Abstraction — Solution Implemented (2026-01-01)
+
+> [!TIP]
+> **The SSH escaping problem from Discovery 8 has been solved.**
+
+**The Solution**: Base64-encode the entire script and pipe through decoder on remote:
+
+```typescript
+// New API in FluentChainBuilder
+execScript(script: string, options?: ExecScriptOptions): ExecThenable {
+    const b64 = Buffer.from(script, 'utf-8').toString('base64');
+    // CRITICAL: Single quotes prevent shell expansion of any characters
+    const command = `echo '${b64}' | base64 -d | bash -s`;
+    return this.exec(command, options);
+}
+```
+
+**Why This Works**:
+1. Base64 contains only `[A-Za-z0-9+/=]` — no special shell characters
+2. Single quotes prevent ANY shell interpretation
+3. `bash -s` reads script from stdin — no argument escaping issues
+4. Works across all SSH hop layers (tested on 2-hop: jump → target)
+
+**Critical Fix Found During Implementation**:
+
+Initial implementation used **double quotes** around base64:
+```bash
+echo "${b64}" | base64 -d | bash -s  # ❌ BROKEN
+```
+
+This failed because shell tried to interpret `$` characters WITHIN the base64 content. Changed to single quotes:
+```bash
+echo '${b64}' | base64 -d | bash -s  # ✅ WORKS
+```
+
+**Verification Tests**:
+
+| Test | Result |
+|------|--------|
+| Simple 92-byte script on proxmox-1 | ✅ Exit 0 |
+| Simple 92-byte script on proxmox-4 (2-hop) | ✅ Exit 0, hostname = proxmox-4 |
+| 920-byte script with case statements, base64 | ✅ Exit 0 |
+| Nested base64 (outer + inner encoding) | ✅ Exit 0, inner decoded correctly |
+
+**Commit**: `1189e9d` — feat(executor): add execScript() for safe multi-line script execution over SSH
+
+---
+
+### Discovery 10: ✅ PATH Shadowing Whiptail Shim — Verified Working (2026-01-01)
+
+> [!TIP]
+> **The whiptail bypass approach from Discovery 7 is actually viable — just not with generic responses.**
+
+**Breakthrough Insight**: We CAN bypass whiptail, but through PATH injection, not automation.
+
+**The Mechanism**:
+```bash
+# 1. Create temp directory with our fake whiptail
+SHIM_DIR=$(mktemp -d)
+
+# 2. Write a script that returns our pre-configured answers
+echo '#!/bin/bash
+case "$*" in
+  *--menu*) echo "2" ;;      # Select option 2
+  *--inputbox*CTID*) echo "200" ;;
+  *) exit 0 ;;
+esac' > "$SHIM_DIR/whiptail"
+
+# 3. Make executable and prepend to PATH
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+
+# 4. Now any whiptail call invokes OUR shim, not system whiptail
+which whiptail  # Returns: /tmp/tmp.xxxxx/whiptail
+```
+
+**Verification Tests**:
+
+```
+=== Testing whiptail shim bypass ===
+Shim directory: /tmp/tmp.lyS560leE5
+PATH first entry: /tmp/tmp.lyS560leE5
+
+Shim file size: 113
+#!/bin/bash
+case "$*" in
+
+which whiptail: /tmp/tmp.lyS560leE5/whiptail
+
+Test 1: Advanced Settings (should exit 1)
+PASS: got 1
+
+Test 2: Menu (should echo yes)
+Menu result: yes
+
+=== All tests completed! ===
+Exit 0
+```
+
+**What This Proves**:
+1. We CAN intercept whiptail at the execution layer
+2. The shim correctly parses whiptail arguments (via case pattern matching)
+3. The approach works across 2-hop SSH via `execScript()`
+4. No Python, no expect, no PTY automation needed
+
+**Commit**: `ac7bc98` — Verified whiptail shim bypass
+
+---
+
+### Discovery 11: 💥 28-Step Wizard Complexity Wall (2026-01-01)
+
+> [!WARNING]  
+> **Generic shim responses fail against complex script flows.**
+
+**The Problem**:
+
+When deploying the Alpine-Docker community script with our shim:
+
+```
+    ___    __      _                  ____             __                                            
+   /   |  / /___  (_)___  ___        / __ \____  _____/ /_____  _____
+            /_/                                                          
+2                               
+  ✖️   No App Defaults available for Alpine-Docker 
+```
+
+The shim correctly returns "2" (Advanced Install), but the script shows "No App Defaults" error.
+
+**Debug Investigation**:
+
+Added logging to shim to capture all whiptail calls:
+```bash
+echo "WHIPTAIL SHIM CALLED: $*" >> /tmp/whiptail-shim.log
+```
+
+**Debug Log Output**:
+```
+WHIPTAIL SHIM CALLED: --backtitle Proxmox VE Helper Scripts --title Community-Scripts Options 
+  --menu "\nChoose an option:\n" 20 60 9 1 "Default Install" 2 "Advanced Install" 
+  3 "User Defaults" 4 "Settings" --default-item 1
+RETURNING: 2 (Advanced)
+
+WHIPTAIL SHIM CALLED: [SAME MENU AGAIN]
+RETURNING: 2 (Advanced)
+```
+
+**Key Discovery**: The menu is being called **TWICE** before the error appears.
+
+**Root Cause Analysis**:
+
+The `start()` function at line 2632 of `build.func` has a complex flow:
+
+```
+start() → while true; do
+           ↓
+    Show main menu (whiptail --menu)
+           ↓
+    case "$CHOICE" in
+      2|advanced) 
+        base_settings()  ← May contain whiptail calls
+        advanced_settings()  ← 28-STEP WIZARD
+        break
+      ;;
+    esac
+  done
+```
+
+The `advanced_settings()` function is a **28-step state machine**:
+- Uses `STEP` variable for navigation
+- Each step is a whiptail dialog
+- Supports BACK navigation (cancel goes back)
+- Has complex validation at each step
+
+**Why Our Generic Shim Fails**:
+
+| Step | Expected Response | Our Response | Problem |
+|------|------------------|--------------|---------|
+| Main Menu | "2" (Advanced) | "2" | ✅ Correct |
+| CTID inputbox | Number | Empty | ❌ Validation fails |
+| Go back to main | — | Menu repeats | ❌ Wrong state |
+
+The 28-step wizard has prompts like:
+- Container ID (CTID) — must be valid integer
+- Hostname — must be valid hostname
+- Disk Size — must be valid size
+- CPU Cores — must be integer
+- RAM — must be integer in MB
+- Bridge — must exist on system
+- IP/Gateway — complex validation
+- VLAN, MTU, MAC address...
+- SSH keys, privileged mode, features...
+
+**Each prompt requires specific pattern matching in the shim.**
+
+**Conclusion**: Generic shim approach requires **exhaustive prompt mapping** for each script variant.
+
+---
+
+### Discovery 12: 🏗️ Strategic Pivot — The CommunityScriptProvider Architecture (2026-01-01)
+
+> [!IMPORTANT]
+> **Architecture insight: The correct solution is semantic execution, not UI automation.**
+
+**The Architectural Truth** (validated through exhaustive testing):
+
+Trying to "out-automation" interactive shell scripts is the **wrong abstraction layer**.
+
+Our research validated what an external architect identified:
+
+> "There is no Go-based or cross-platform tool that can reliably defeat whiptail across arbitrary environments. The correct abstraction is **semantic execution** — understand the intent and execute directly."
+
+**The Winning Architecture for 01 Client**:
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  Developer Intent (Declarative)                                         │
+│  "I want a Docker LXC with 4GB disk, 1 CPU, 1GB RAM on proxmox-4"      │
+├─────────────────────────────────────────────────────────────────────────┤
+│  CommunityScriptProvider                                                │
+│  - Knows script URL for alpine-docker                                   │
+│  - Knows ALL 28 wizard prompts → response patterns                      │
+│  - Generates perfect whiptail shim for this script                      │
+│  - Executes via execScript() with PATH injection                        │
+├─────────────────────────────────────────────────────────────────────────┤
+│  execScript() Abstraction                                               │
+│  - Base64 encoding for safe SSH transmission                            │
+│  - Single-quote protection against shell expansion                      │
+│  - Works across any number of SSH hops                                  │
+├─────────────────────────────────────────────────────────────────────────┤
+│  Raw SSH Infrastructure                                                 │
+│  - Proxmox hosts, multi-hop chains, vault secrets                       │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+**Why This Is The Right Way**:
+
+| Approach | Problem |
+|----------|---------|
+| Fighting whiptail with expect | Brittle, OS-dependent, fails on timing |
+| Python pexpect | Requires Python installed, still timing-dependent |
+| Generic shim | Works but requires exhaustive prompt mapping |
+| **Per-script provider + shim** | **Deterministic, tested, maintainable** |
+
+**The Three-Tier Implementation Strategy**:
+
+**Tier 1: Script-Specific Providers** (Immediate Value)
+```typescript
+// packages/providers/provider-alpine-docker/
+await chain.communityScript('alpine-docker', {
+  ctid: 200,
+  hostname: 'k3s-bootstrap',
```

</details>

---

### Commit: `a20d29a`

**Message**: docs: add Discovery 8 - SSH command escaping/newline handling

```
Author: Shadow Runner
Date: Thu Jan 1 00:44:24 2026 -0700

docs: add Discovery 8 - SSH command escaping/newline handling

Documents DX friction discovered during whiptail shim bypass:

Discovery 8: SSH Command Escaping Wall
- Multi-line commands in template literals break at SSH layer
- Here-docs get mangled across SSH hops
- Base64 encoding works but is fragile
- Semicolon one-liners work but are brittle

DX-008: Added to friction catalog
- SSH command escaping/newlines unhandled
- Tracked for abstraction layer implementation

Recommendation: Client should abstract away command escaping
- Add 'script' option for multi-line command handling
- Auto-encode complex commands to avoid shell escaping
- Document SSH execution model

Also updated DX-007 as fixed (PTY option added).

Part of K3s 0→1 implementation journey.


 examples/k3s-step3-bootstrap.ts                    | 20 +++----
 .../docs/implementation-journey-k3s-homelab.md     | 69 +++++++++++++++++++++-
 2 files changed, 75 insertions(+), 14 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 411d15a..71b92f9 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -146,16 +146,11 @@ case "\\$*" in
   *) exit 0 ;;
 esac`;
 
-    // Shim setup: create temp dir, write shim, prepend to PATH
-    const shimSetup = `
-SHIM_DIR=$(mktemp -d)
-cat > "$SHIM_DIR/whiptail" << 'SHIM_EOF'
-${whiptailShim}
-SHIM_EOF
-chmod +x "$SHIM_DIR/whiptail"
-export PATH="$SHIM_DIR:$PATH"
-trap "rm -rf $SHIM_DIR" EXIT
-`;
+    // Create shim script as a base64-encoded string to avoid escaping issues
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+
+    // Shim setup as a single-line command using semicolons (avoids SSH newline issues)
+    const shimSetup = `SHIM_DIR=$(mktemp -d); echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"; chmod +x "$SHIM_DIR/whiptail"; export PATH="$SHIM_DIR:$PATH"; `;
 
     // Environment variables for community script
     const envVars = [
@@ -182,9 +177,8 @@ trap "rm -rf $SHIM_DIR" EXIT
 
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
-    // Full command with shim injection + stdin piping
-    const command = `${shimSetup}
-printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    // Full command with shim injection + stdin piping (all on one line)
+    const command = `${shimSetup} printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
     console.log('Command preview:');
     console.log('   [whiptail shim injection]');
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 48b41db..d4888d9 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -343,6 +343,72 @@ ct/docker.sh → build.func → start() → advanced_settings()
 
 ---
 
+### Discovery 8: SSH Command Escaping Wall
+
+**Problem**: Multi-line shell commands executed over SSH behave unpredictably.
+
+When building complex commands for remote execution (like the whiptail shim bypass), newlines in JavaScript template literals cause the SSH command to break:
+
+```typescript
+// ❌ BROKEN: Newlines in template become literal at SSH layer
+const command = `
+SHIM_DIR=$(mktemp -d)
+echo 'data' > $SHIM_DIR/file
+${envVars} bash script.sh
+`;
+
+// ❌ ALSO BROKEN: Here-doc delimiters get mangled
+const command = `cat > file << 'EOF'
+${content}
+EOF`;
+```
+
+**Symptoms**:
+- "here-document at line 1 delimited by end-of-file (wanted `EOF')"
+- Base64 content appearing in stderr instead of being piped
+- Commands executing partially then terminating
+- Signal 15 (SIGTERM) without meaningful error
+
+**Root Cause**:
+SSH command execution goes through multiple layers of shell interpretation:
+1. Local shell (bash)
+2. SSH command construction
+3. Remote shell on jump host
+4. Remote shell on target host
+
+Each layer interprets newlines and special characters differently.
+
+**Workarounds Found**:
+| Approach | Result |
+|----------|--------|
+| Template literal newlines | ❌ Breaks command structure |
+| Here-docs | ❌ Delimiter gets mangled |
+| Base64 encoding + decode | ⚠️ Partial success |
+| Semicolon-separated one-liner | ⚠️ Works but brittle |
+
+**DX Recommendation**:
+The 01 client **must** abstract SSH command escaping from developers:
+
+```typescript
+// What developers SHOULD write:
+await chain.exec({
+    script: multiLineScript,
+    encoding: 'base64-auto',  // Client handles encoding
+    stdin: responses,
+});
+
+// What developers MUST NOT write:
+await chain.exec(`printf '${escaped}' | ${vars} bash -c "$(wget ...)"`);
+```
+
+**Future Work**:
+- Add `script` option to exec that handles encoding automatically
+- Support here-doc-style input with proper escaping
+- Add `shell: 'bash' | 'sh'` option for target shell selection
+- Document SSH execution model in client usage guide
+
+---
+
 ## Implementation Phases
 
 ### Phase 1: Case Study Foundation ✅
@@ -405,7 +471,8 @@ ct/docker.sh → build.func → start() → advanced_settings()
 | DX-004 | defineProvider can't require multiple grant types | 🔴 **Arch Gap** | ⚠️ Workaround — needs fix |
 | DX-005 | Zero providers demonstrate multi-grant requirements | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
 | DX-006 | Community scripts require TTY/whiptail for prompts | 🔴 **Blocker** | ⚠️ Pivot to manual approach |
-| DX-007 | No SSH PTY allocation in executor chain | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
+| DX-007 | No SSH PTY allocation in executor chain | 🔴 **Arch Gap** | ✅ Fixed — Added `pty` option |
+| DX-008 | SSH command escaping/newlines unhandled | 🔴 **Arch Gap** | 📋 Tracked for abstraction layer |
 
 ---
 
```

</details>

---

### Commit: `83ef8a2`

**Message**: docs(contrib): remediate execStream case study with proper discovery

```
Author: Shadow Runner
Date: Wed Dec 31 15:07:54 2025 -0700

docs(contrib): remediate execStream case study with proper discovery

Document the mistake of skipping discovery/design phases:
- Add retroactive discovery analysis
- Add Three Options evaluation
- Add audience impact matrix
- Add Progressive Enhancement test
- Create remediation plan
- Preserve mistake as learning example

This case study now demonstrates what happens when we rush
to implementation and how to recover properly.


 .../docs/implementation-journey-execstream.md      | 335 +++++++++++++++++++++
 1 file changed, 335 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-execstream.md b/packages/contrib/contrib/docs/implementation-journey-execstream.md
new file mode 100644
index 0000000..9b57940
--- /dev/null
+++ b/packages/contrib/contrib/docs/implementation-journey-execstream.md
@@ -0,0 +1,335 @@
+# Implementation Journey: execStream (Streaming Command Execution)
+
+> **A case study including a remediation of a premature implementation**
+
+This document demonstrates what happens when we skip the discovery and design phase, and how to recover. It's designed as a learning experience for engineers who want to understand not just the technical implementation, but the importance of systematic design thinking.
+
+---
+
+## Table of Contents
+
+1. [The Problem](#1-the-problem)
+2. [What Went Wrong](#2-what-went-wrong)
+3. [Proper Discovery Phase (Retroactive)](#3-proper-discovery-phase-retroactive)
+4. [The Three Options](#4-the-three-options)
+5. [Audience Considerations](#5-audience-considerations)
+6. [What We Already Built](#6-what-we-already-built)
+7. [Remediation Plan](#7-remediation-plan)
+8. [Key Learnings](#8-key-learnings)
+
+---
+
+## 1. The Problem
+
+### The Gap
+
+All MSET command execution was **blocking and buffered**:
+
+```typescript
+// Current: Wait for entire command to finish
+const result = await executor.execute('apt upgrade -y');
+console.log(result.output); // Output only available after completion
+```
+
+For long-running commands (builds, upgrades, AI interactions), users want real-time feedback.
+
+### Original Priority
+
+From archaeology (`b2971ada`, `master-gap-inventory.md`):
+- **Priority**: P2
+- **Effort estimate**: 1-2 days
+- **Primary use case**: AI agent streaming
+
+---
+
+## 2. What Went Wrong
+
+### The Error
+
+When handed the execStream implementation task, I:
+
+1. ✅ Created an implementation plan
+2. ✅ Got user approval (LGTM)
+3. ❌ **Immediately started coding**
+4. ❌ **Skipped discovery** - Didn't check for existing streaming patterns
+5. ❌ **Skipped architecture analysis** - Didn't evaluate core vs extension
+6. ❌ **Skipped audience impact** - Didn't consider consumer groups
+7. ❌ **Skipped integration depth analysis** - Just added types everywhere
+
+### What Was Missing From My Plan
+
+Looking at the StateGrant implementation journey, I should have included:
+
+| Section | StateGrant Had | execStream Had |
+|---------|---------------|----------------|
+| Check for existing implementations | ✅ | ❌ |
+| Core vs Extension decision | ✅ | ❌ |
+| Three Options evaluation | ✅ | ❌ |
+| Audience impact matrix | ✅ | ❌ |
+| Progressive Enhancement test | ✅ | ❌ |
+| The Python Developer Test | ✅ | ❌ |
+| Pivot moment documentation | ✅ | ❌ |
+
+### Root Cause
+
+I treated "LGTM" as permission to code, rather than as approval of a plan that should still be validated against the established discovery framework.
+
+---
+
+## 3. Proper Discovery Phase (Retroactive)
+
+### Step 1: Check for Existing Streaming Patterns
+
+```bash
+grep -r "stream" packages/core/executor/src/
+grep -r "AsyncGenerator" packages/
+grep -r "execStream" packages/
+```
+
+**Discoveries:**
+
+1. `@mset/provider-proxmox` already has `pctExecStream()` — **but it's a placeholder**
+   ```typescript
+   // Note: True streaming would require a different approach (spawn with pipes)
+   // For now, we execute and yield the result
+   ```
+
+2. Node.js `spawn` with pipes is the established pattern for real streaming
+
+3. No existing `IStreamingExecutor` interface
+
+### Step 2: Architecture Pattern Discovery
+
+**Question**: Where does streaming belong?
+
+| Location | Pros | Cons |
+|----------|------|------|
+| **IExecutor (modify)** | Consistent API | Changes frozen core interface |
+| **IStreamingExecutor (new interface)** | Clean separation | Parallel hierarchy |
+| **Provider-level only** | No core changes | Inconsistent API |
+| **Fluent API option** | Clean for scripters | Hidden capability |
+
+**Key question I should have asked:**
+
+> Is `IExecutor` part of the "frozen core" or can it be extended?
+
+### Step 3: Consumer Group Analysis
+
+| Consumer | How they execute commands | Streaming need |
+|----------|--------------------------|----------------|
+| **Scripter (Level 1)** | `mset().exec('cmd')` | Callback-style for simplicity |
+| **Provider Author (Level 2)** | `executor.execute(cmd)` | AsyncGenerator for control |
+| **Enterprise (Level 5)** | Topology routing | Audit + streaming combined |
+
+---
+
+## 4. The Three Options
+
+### Option A: Add to IExecutor (Core Modification)
+
+```typescript
+interface IExecutor {
+    execute(cmd: string): Promise<ExecutorResult>;
+    executeStream(cmd: string): AsyncGenerator<StreamChunk>; // NEW
+}
+```
+
+**Pros**: Single interface, consistent  
+**Cons**: All executor implementations must update, changes "frozen" interface
+
+**Verdict**: ❌ Violates minimal core principle
+
+### Option B: New IStreamingExecutor (Chosen in Haste)
+
+```typescript
+interface IStreamingExecutor extends IExecutor {
+    executeStream(cmd: string): AsyncGenerator<StreamChunk>;
+}
+```
+
+**Pros**: Clean separation, opt-in  
+**Cons**: Parallel hierarchy, discoverability issue
+
+**Verdict**: ⚠️ Acceptable but needs integration strategy
+
+### Option C: Fluent API Only (Alternative)
+
+```typescript
+// Streaming via callback in options
+await mset().exec('cmd', { 
+    onStdout: (data) => console.log(data) 
+});
+```
+
+**Pros**: Zero new interfaces, works with existing patterns  
+**Cons**: Not as flexible as generator pattern
+
+**Verdict**: ⚠️ Good for scripters, insufficient for providers
+
+### Better Answer: Hybrid (Option B + C)
+
+1. `IStreamingExecutor` for advanced use cases
+2. Callback options in fluent API for scripters
+3. **But integrated via existing extension patterns, not bare types**
+
+---
+
+## 5. Audience Considerations
+
+### The Progressive Enhancement Test
+
+```
+Level 1 (Scripting): mset().exec('cmd')
+Level 5 (Enterprise): realStreamingExecutor.executeStream('cmd')
+```
+
+**Question**: Does adding execStream add ceremony at Level 1?
+
+**Answer with my implementation**: NO - scripters still use `exec()`, streaming is opt-in.
+
+✅ **This part was correct.**
+
+### The Python Developer Test
+
+Python version:
+```python
+import subprocess
+process = subprocess.Popen(cmd, stdout=subprocess.PIPE)
+for line in process.stdout:
+    print(line)
+```
+
+MSET equivalent I created:
+```typescript
+for await (const chunk of realStreamingExecutor.executeStream(cmd)) {
+    process.stdout.write(chunk.data ?? '');
+}
+```
+
+**Assessment**: Similar complexity, acceptable.
+
+### Impact Matrix (Should Have Created)
+
+| Change | Scripter Impact | Provider Impact | Enterprise Impact |
+|--------|-----------------|-----------------|-------------------|
+| New types in executor | Zero | See if needed | Import available |
+| provider-shell.execStream() | Zero | Optional use | ✅ Feature available |
+| Callback options | ✅ Simple API | Optional use | Alternative to generator |
+
+---
+
+## 6. What We Already Built
+
+### Phase 1: Core Types (Committed)
+
+```
+packages/core/executor/src/types.ts
+├── StreamChunk interface
+├── IStreamingExecutor interface
+└── StreamingExecutorOptions (with callbacks)
+
+packages/core/executor/src/real/streaming.ts
+└── RealStreamingExecutor implementation
+```
+
+**Tests**: 10 passing
+
+### Phase 2: Provider Integration (Partial)
+
+```
+packages/providers/provider-shell/
+├── types.ts - ShellStreamChunk, callbacks
+└── provider.ts - execStream() implementation
+```
+
+### What's Missing
+
+1. **Integration with Observer** — Streaming should emit audit events
+2. **Fluent API** — `mset().execStream()` not implemented
+3. **Documentation** — No user guide created
+4. **SSH provider** — Not updated
+5. **Proxmox fix** — Placeholder not replaced
+
+---
+
+## 7. Remediation Plan
+
+### Immediate Actions
+
+1. ✅ **Document the mistake** — This document
+2. ⏳ **Validate existing implementation** — Does it work correctly?
+3. ⏳ **Add missing integration** — Connect to audit system via Observer
+
+### Architecture Remediation
+
+The implementation is technically correct but **lacks integration depth**:
+
+| Gap | Remediation |
+|-----|-------------|
+| No audit integration | Add `onStreamChunk` to `Observer` (or log via existing hooks) |
+| Parallel hierarchy | Document when to use `IStreamingExecutor` vs `IExecutor` |
+| Fluent API missing | Add `execStream()` to FluentChainBuilder with callback option |
+
+### Decision: Keep or Revert?
+
+**Recommendation**: **Keep with enhancements**
+
+The implementation is sound:
+- Types are correct
+- AsyncGenerator pattern is idiomatic
+- Tests pass
+- No breaking changes
+
+But add:
+1. Documentation explaining the design
+2. Fluent API integration
+3. Clear guidance on when to use streaming
+
+---
+
+## 8. Key Learnings
+
+### Learning 1: "LGTM" Is Not Permission to Skip Discovery
+
+Even with plan approval, the plan itself should have included:
+- Existing pattern check
+- Core vs extension analysis
+- Consumer group impact
+- The Three Options evaluation
+
+### Learning 2: The StateGrant Template Exists for a Reason
+
+The [StateGrant implementation journey](./implementation-journey-stategrant-auditing.md) documents a proven process. Future implementations should follow its structure.
+
+### Learning 3: Document Mistakes as Learning Opportunities
+
+This document now serves as an example of:
+- What a rushed implementation looks like
+- How to assess the damage
+- How to remediate properly
+
+### Learning 4: The Checklist
+
+Before implementing any cross-cutting feature:
+
+- [ ] Check for existing implementations
+- [ ] Identify the frozen core vs extension boundary
+- [ ] Evaluate at least 3 options
+- [ ] Create audience impact matrix
+- [ ] Apply the Progressive Enhancement test
+- [ ] Apply the Python Developer test
+- [ ] Document the pivot moment (if any)
+
+---
+
+## Commits
+
+| Hash | Description | Phase |
+|------|-------------|-------|
+| `3cf4639` | feat(executor): add streaming execution support | Phase 1 |
+| `889a73c` | feat(provider-shell): add execStream | Phase 2 (partial) |
+
+---
+
+*Updated 2025-12-31 with remediation context.*
+*This document intentionally preserves the mistake as a learning example.*
```

</details>

---

### Commit: `d905854`

**Message**: feat(providers): add StateRegistry augmentation for enterprise audit

```
Author: Shadow Runner
Date: Wed Dec 31 14:08:39 2025 -0700

feat(providers): add StateRegistry augmentation for enterprise audit

Phase 4 of StateGrant Auditing implementation:
- Add StateRegistry keys to 6 providers (tailscale, ssh, proxmox, kubernetes, docker-compose, terraform)
- Add missing AuditEvents to terraform provider
- Add @mset/types dependency to tailscale and terraform packages
- Establish canonical pattern for provider module augmentation
- Update implementation journey documentation with Phase 4 learnings
- Fix build issues: tsconfig.json extends path, StateRegistry conditional types, extension-registry audit handle type

All 43 build tasks and 84 test tasks pass.


 .../implementation-journey-stategrant-auditing.md  | 117 +++++++
 packages/core/pipeline/src/extension.ts            |  40 +--
 packages/core/pipeline/src/state-registry.ts       |  34 +-
 packages/core/pipeline/tsconfig.json               |   2 +-
 packages/core/types/src/index.ts                   |  22 ++
 .../providers/provider-docker-compose/src/index.ts |  37 ++
 .../providers/provider-kubernetes/src/index.ts     |  47 +++
 packages/providers/provider-proxmox/src/index.ts   |  43 +++
 packages/providers/provider-ssh/src/index.ts       |  33 ++
 packages/providers/provider-tailscale/package.json |   3 +-
 packages/providers/provider-tailscale/src/index.ts |  33 ++
 packages/providers/provider-terraform/package.json |   3 +-
 packages/providers/provider-terraform/src/index.ts |  54 +++
 .../tooling/extension-registry/src/registry.ts     |   2 +-
 pnpm-lock.yaml                                     | 375 +++++++++++++++++++++
 15 files changed, 788 insertions(+), 57 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index 9c4990b..daa6e5e 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -739,4 +739,121 @@ f92c912  feat(client): wire @mset/pipeline into core and client facades - Phase
 
 ---
 
+## Phase 4: StateRegistry Augmentation for Providers (2025-12-31)
+
+Phase 4 extended the initial implementation by adding explicit `StateRegistry` declarations to key providers, establishing the canonical pattern for new contributors.
+
+### The Problem
+
+With the `AuditedPipeline` infrastructure in place, we had a gap: the `StateRegistry` interface in `@mset/types` was empty. While auto-capture via `Observer` worked for baseline audit, providers that produce state consumed by other providers (IPs, session info, container IDs) had no way to declare these dependencies at the type level.
+
+### Provider Analysis
+
+We analyzed all 18 providers and classified them:
+
+| Provider | Produces Consumable State | Rationale |
+|----------|--------------------------|-----------|
+| **tailscale** | ✅ Yes | Network provider - IPs, hostnames used by SSH/other |
+| **ssh** | ✅ Yes | Session info, host connection used downstream |
+| **proxmox** | ✅ Yes | Container IDs, API tokens, VM info |
+| **kubernetes** | ✅ Yes | Pod IPs, service endpoints |
+| **docker-compose** | ✅ Yes | Container info, network info |
+| **terraform** | ✅ Yes | Output values, resource IDs |
+| shell, fs, caddy, apt, etc. | ❌ No | Utility only, outputs not consumed |
+
+### The Pattern Established
+
+Each provider now follows this structure for module augmentation:
+
+```typescript
+declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
+    interface AuditEvents {
+        'provider:event': { data: string };
+    }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('provider:key', value, 'ProviderName');
+
+    interface StateRegistry {
+        /** Description of the state key */
+        'provider:key': string;
+    }
+}
+```
+
+### Key Discoveries
+
+#### Discovery 1: The `@mset/types` Dependency Requirement
+
+Providers using `declare module '@mset/types'` must have `@mset/types` as a dependency. Some providers (like Tailscale, Terraform) were missing this, causing build failures:
+
+```
+error TS2664: Invalid module name in augmentation, module '@mset/types' cannot be found.
+```
+
+**Fix**: Add `"@mset/types": "workspace:*"` to `dependencies` in `package.json`.
+
+**Learning**: When adding module augmentation to a provider, always check if the target module is a declared dependency.
+
+#### Discovery 2: Separation of Concerns in Augmentation
+
+We established a clear separation between:
+- **AuditEvents**: "What happened" — runtime observation events
+- **StateRegistry**: "What state was produced" — compile-time type declarations
+
+This distinction helps contributors understand when to use each interface.
+
+#### Discovery 3: Complex Type Support
+
+StateRegistry keys can have complex types, not just primitives:
+
+```typescript
+interface StateRegistry {
+    'k8s:service': {
+        name: string;
+        namespace: string;
+        clusterIP: string;
+        ports: Array<{ port: number; targetPort: number; protocol: string }>;
+    };
+}
+```
+
+This enables rich type safety for state dependencies.
+
+### Files Changed
+
+**P0 Providers (Critical Path):**
+- `packages/providers/provider-tailscale/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-tailscale/package.json` — Added @mset/types dependency
+- `packages/providers/provider-ssh/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-proxmox/src/index.ts` — Added StateRegistry
+
+**P1 Providers (Orchestration):**
+- `packages/providers/provider-kubernetes/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-docker-compose/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-terraform/src/index.ts` — Added StateRegistry + AuditEvents
+- `packages/providers/provider-terraform/package.json` — Added @mset/types dependency
+
+### Verification
+
+```bash
+pnpm build  # 43 tasks successful
+pnpm test   # 84 tasks successful
+```
+
+---
+
 *This implementation journey was completed 2025-12-31.*
+*Phase 4 (StateRegistry augmentation) added 2025-12-31.*
+
diff --git a/packages/core/pipeline/src/extension.ts b/packages/core/pipeline/src/extension.ts
index 7cf72cb..35996be 100644
--- a/packages/core/pipeline/src/extension.ts
+++ b/packages/core/pipeline/src/extension.ts
@@ -21,15 +21,18 @@
  */
 
 import type { Grant } from '@mset/grants';
-import type { IContext, IContextExtension, Observer, SpawnOptions } from '@mset/context';
+import type { Observer } from '@mset/context';
 import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
-import type { StateKey, StateValue } from './state-registry.js';
+import type { StateKey } from './state-registry.js';
 import type { AuditTrace } from './state-events.js';
 
 /**
  * PipelineExtension provides automatic event capture and explicit state API.
+ * 
+ * Note: This extension implements only Observer (observation pattern).
+ * We don't intercept operations - we just observe them for audit purposes.
  */
-export class PipelineExtension implements IContextExtension, Observer {
+export class PipelineExtension implements Observer {
     readonly name = 'pipeline';
 
     private pipeline: AuditedPipeline<any>;
@@ -41,37 +44,6 @@ export class PipelineExtension implements IContextExtension, Observer {
             : createPipeline();
     }
 
-    // =========================================================================
-    // IContextExtension Implementation
-    // =========================================================================
-
-    /**
-     * Called when spawn() is invoked with options.
-     * Create child extension with inherited pipeline.
-     */
-    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
-        // Don't intercept spawn - just allow it
-        return Promise.resolve(null);
-    }
-
-    /**
-     * Called when getSecret() is invoked.
-     * Capture secret resolution as evidence.
-     */
-    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null> {
-        // Don't intercept - just pass through
-        // The Observer hook will capture this
-        return Promise.resolve(null);
-    }
-
-    /**
-     * Called before a provider is attached.
-     * Capture provider attachment.
-     */
-    beforeUse?(providerName: string, ctx: IContext<Grant>): void {
-        // Captured via onUse visitor hook
-    }
-
     // =========================================================================
     // Observer Implementation (Auto-Capture)
     // =========================================================================
diff --git a/packages/core/pipeline/src/state-registry.ts b/packages/core/pipeline/src/state-registry.ts
index b531ed8..e211cfc 100644
--- a/packages/core/pipeline/src/state-registry.ts
+++ b/packages/core/pipeline/src/state-registry.ts
@@ -14,27 +14,23 @@
  * }
  */
 
-// Augment @mset/types with StateRegistry
-declare module '@mset/types' {
-    /**
-     * Registry of state keys and their value types.
-     * 
-     * Providers extend this interface to declare what state they produce.
-     * This enables compile-time checking of state dependencies.
-     */
-    export interface StateRegistry {
-        // Base registry is empty - filled by module augmentation
-        // Example entries that providers might add:
-        // 'tailscale:device-ip': string;
-        // 'ssh:session': SshSession;
-        // 'deployment:result': DeploymentOutput;
-    }
-}
+import type { StateRegistry } from '@mset/types';
 
-// Re-export for use in this package
-export type StateKey = keyof import('@mset/types').StateRegistry;
+/**
+ * Union type of all registered state keys.
+ * Falls back to `string` when no providers have augmented the registry,
+ * allowing the pipeline to work in a fully dynamic mode.
+ */
+export type StateKey = keyof StateRegistry extends never
+    ? string
+    : keyof StateRegistry;
 
 /**
  * Get the value type for a specific state key.
+ * Returns `unknown` for dynamic (string) keys when registry is empty.
  */
-export type StateValue<K extends StateKey> = import('@mset/types').StateRegistry[K];
+export type StateValue<K extends StateKey> = keyof StateRegistry extends never
+    ? unknown
+    : K extends keyof StateRegistry
+    ? StateRegistry[K]
+    : unknown;
diff --git a/packages/core/pipeline/tsconfig.json b/packages/core/pipeline/tsconfig.json
index b078b38..4817e26 100644
--- a/packages/core/pipeline/tsconfig.json
+++ b/packages/core/pipeline/tsconfig.json
@@ -1,5 +1,5 @@
 {
-    "extends": "../../../tsconfig.base.json",
+    "extends": "../../../tsconfig.json",
     "compilerOptions": {
         "outDir": "./dist",
         "rootDir": "./src"
diff --git a/packages/core/types/src/index.ts b/packages/core/types/src/index.ts
index 18bc44d..2ed0ab0 100644
--- a/packages/core/types/src/index.ts
+++ b/packages/core/types/src/index.ts
@@ -206,6 +206,28 @@ export interface ExecutionModes {
  */
 export type ExecutionMode = keyof ExecutionModes;
 
+// =============================================================================
+// State Registry - Audited state keys for pipeline tracking
+// =============================================================================
+
+/**
+ * Registry of state keys and their value types for AuditedPipeline.
+ * Providers augment this interface to declare what state they produce.
+ * This enables compile-time checking of state dependencies.
+ *
+ * @example
+ * // In a provider package:
+ * declare module '@mset/types' {
+ *     interface StateRegistry {
+ *         'tailscale:device-ip': string;
+ *         'ssh:session': SshSession;
+ *     }
+ * }
+ */
+export interface StateRegistry {
+    // Base registry is empty - filled by module augmentation
+}
+
 /**
  * Default execution mode when none is specified.
  */
diff --git a/packages/providers/provider-docker-compose/src/index.ts b/packages/providers/provider-docker-compose/src/index.ts
index 6f613c2..a71b1cb 100644
--- a/packages/providers/provider-docker-compose/src/index.ts
+++ b/packages/providers/provider-docker-compose/src/index.ts
@@ -13,6 +13,9 @@
  */
 
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** Docker Compose stack started */
         'docker-compose:up': { workDir: string; services?: string[] };
@@ -21,6 +24,40 @@ declare module '@mset/types' {
         /** Docker Compose command executed */
         'docker-compose:exec': { workDir: string; service: string; command: string };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('docker-compose:stack', stackInfo, 'DockerComposeProvider');
+
+    interface StateRegistry {
+        /** Stack working directory */
+        'docker-compose:workdir': string;
+        /** Stack status after up() */
+        'docker-compose:stack': {
+            workDir: string;
+            services: string[];
+            running: boolean;
+        };
+        /** Container info after ps() or exec() */
+        'docker-compose:container': {
+            name: string;
+            service: string;
+            status: string;
+            ports: string[];
+        };
+        /** Logs from a service */
+        'docker-compose:logs': {
+            service: string;
+            lines: number;
+        };
+    }
 }
 
 export { DockerComposeProvider } from './provider.js';
diff --git a/packages/providers/provider-kubernetes/src/index.ts b/packages/providers/provider-kubernetes/src/index.ts
index 8b0f4b0..bb353e7 100644
--- a/packages/providers/provider-kubernetes/src/index.ts
+++ b/packages/providers/provider-kubernetes/src/index.ts
@@ -12,6 +12,9 @@
  */
 
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** Kubernetes manifest applied */
         'k8s:apply': { path: string; namespace?: string };
@@ -21,15 +24,59 @@ declare module '@mset/types' {
         'k8s:delete': { resource: string; name: string; namespace?: string };
     }
 
+    // =========================================================================
+    // NodeTypes - What infrastructure nodes exist
+    // =========================================================================
     interface NodeTypes {
         /** A Kubernetes pod */
         'k8s-pod': { namespace: string; pod: string };
     }
 
+    // =========================================================================
+    // ConnectionMethods - How to connect to nodes
+    // =========================================================================
     interface ConnectionMethods {
         /** Kubernetes exec connection */
         'k8s-exec': { namespace: string; pod: string; container?: string };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('k8s:namespace', namespace, 'KubernetesProvider');
+
+    interface StateRegistry {
+        /** Current kubectl context */
+        'k8s:context': string;
+        /** Current namespace */
+        'k8s:namespace': string;
+        /** Pod info after get() or exec() */
+        'k8s:pod': {
+            name: string;
+            namespace: string;
+            phase: string;
+            ip?: string;
+        };
+        /** Service info after get() or describe() */
+        'k8s:service': {
+            name: string;
+            namespace: string;
+            clusterIP: string;
+            ports: Array<{ port: number; targetPort: number; protocol: string }>;
+        };
+        /** Last apply result */
+        'k8s:apply-result': {
+            path: string;
+            resourcesCreated: number;
+            resourcesConfigured: number;
+        };
+    }
 }
 
 export { KubernetesProvider } from './provider.js';
diff --git a/packages/providers/provider-proxmox/src/index.ts b/packages/providers/provider-proxmox/src/index.ts
index f7b2de2..47ad47a 100644
--- a/packages/providers/provider-proxmox/src/index.ts
+++ b/packages/providers/provider-proxmox/src/index.ts
@@ -8,6 +8,9 @@
 
 // Module augmentation: extend @mset/types with Proxmox-specific events
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** LXC container entered via pct exec */
         'lxc:enter': { vmid: number; container: string };
@@ -17,10 +20,50 @@ declare module '@mset/types' {
         'proxmox:authenticated': { host: string; tokenId: string };
     }
 
+    // =========================================================================
+    // NodeTypes - What infrastructure nodes exist
+    // =========================================================================
     interface NodeTypes {
         /** Proxmox VE host */
         'proxmox-host': { hostname: string };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('proxmox:host', host, 'ProxmoxProvider');
+
+    interface StateRegistry {
+        /** Connected Proxmox API host */
+        'proxmox:host': string;
+        /** Authenticated token ID */
+        'proxmox:token-id': string;
+        /** LXC container info after enter() or pctExec() */
+        'proxmox:lxc': {
+            vmid: number;
+            name: string;
+            status: string;
+        };
+        /** Node info after listNodes() or getNode() */
+        'proxmox:node': {
+            name: string;
+            status: string;
+            cpuUsage: number;
+            memoryUsage: number;
+        };
+        /** API connection status */
+        'proxmox:api-status': {
+            host: string;
+            authenticated: boolean;
+            version: string;
+        };
+    }
 }
 
 // Re-export core types from @mset/contrib for convenience
diff --git a/packages/providers/provider-ssh/src/index.ts b/packages/providers/provider-ssh/src/index.ts
index 3e129d2..5eb7ddc 100644
--- a/packages/providers/provider-ssh/src/index.ts
+++ b/packages/providers/provider-ssh/src/index.ts
@@ -8,12 +8,45 @@
 
 // Module augmentation: extend @mset/types with SSH-specific events
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** SSH connection established by provider */
         'ssh:provider-connected': { host: string; user: string };
         /** SSH command executed by provider */
         'ssh:provider-exec': { host: string; command: string; exitCode: number };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
```

</details>

---

### Commit: `49618fa`

**Message**: docs(provider-satchel,provider-registry): add comprehensive guides

```
Author: Shadow Runner
Date: Tue Dec 30 23:51:10 2025 -0700

docs(provider-satchel,provider-registry): add comprehensive guides

Create exceptional READMEs for two packages:

## @mset/provider-satchel

Why This Provider:
- Git-safe encrypted secret containers
- AES-256-GCM with scrypt key derivation
- Single passphrase unlocks all secrets

SatchelAPI Interface:
- create: Create new satchel from secrets
- unlock: Decrypt from Buffer/base64
- load: Load and decrypt from file

ISatchel Interface:
- get(key): Retrieve secret
- has(key): Check existence
- keys(): List secret keys
- export(): Get encrypted Buffer
- save(path): Write to file

Encryption:
- AES-256-GCM cipher
- scrypt key derivation (32 bytes)
- IV (16 bytes) + AuthTag (16 bytes) + data

Patterns:
- Agent bootstrap
- Environment-based unlock
- Create and distribute
- Migration

## @mset/provider-registry

Why This Package:
- Centralized provider discovery
- Type-safe access with autocomplete
- Immutable, mergeable design

ProviderRegistry Class:
- add(name, provider, description?): Add provider
- get(name): Get provider (typed)
- has(name): Check existence
- list(): Get provider names
- listMeta(): Get all metadata
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-registry/README.md b/packages/providers/provider-registry/README.md
new file mode 100644
index 0000000..a13a8a9
--- /dev/null
+++ b/packages/providers/provider-registry/README.md
@@ -0,0 +1,364 @@
+# @mset/provider-registry
+
+> **Type-safe provider discovery and registry**
+
+The Provider Registry delivers an **immutable, type-safe registry** for provider discovery, IDE autocomplete, and tree-shaking optimization. It enables organizing providers into named registries for better discoverability.
+
+## Table of Contents
+
+- [Why This Package?](#why-this-package)
+- [Quick Start](#quick-start)
+- [Creating Registries](#creating-registries)
+- [Adding Providers](#adding-providers)
+- [Retrieving Providers](#retrieving-providers)
+- [Listing & Discovery](#listing--discovery)
+- [Merging Registries](#merging-registries)
+- [Type Safety](#type-safety)
+- [Patterns](#patterns)
+- [API Reference](#api-reference)
+
+---
+
+## Why This Package?
+
+Managing many providers can become unwieldy. The registry provides:
+
+| Feature | Benefit |
+|---------|---------|
+| **Centralized discovery** | Find all providers in one place |
+| **Type-safe access** | IDE autocomplete for provider names |
+| **Immutable design** | Thread-safe, predictable |
+| **Mergeable** | Combine registries |
+| **Tree-shaking** | Only import what you use |
+
+```typescript
+const registry = createRegistry('core')
+    .add('ssh', SshProvider, 'SSH connections')
+    .add('fs', FsProvider, 'File operations');
+
+// Type-safe access
+const ssh = registry.get('ssh');
+```
+
+---
+
+## Quick Start
+
+### Basic Registry
+
+```typescript
+import { createRegistry } from '@mset/provider-registry';
+import { SshProvider } from '@mset/provider-ssh';
+import { FsProvider } from '@mset/provider-fs';
+
+const registry = createRegistry('infrastructure')
+    .add('ssh', SshProvider, 'SSH connections')
+    .add('fs', FsProvider, 'File system operations');
+
+// Use providers
+const ssh = registry.get('ssh');
+const fs = registry.get('fs');
+```
+
+---
+
+## Creating Registries
+
+### createRegistry
+
+Create a new empty registry:
+
+```typescript
+import { createRegistry } from '@mset/provider-registry';
+
+const registry = createRegistry('my-app');
+console.log(registry.name);  // 'my-app'
+console.log(registry.size);  // 0
+```
+
+### Using the Class Directly
+
+```typescript
+import { ProviderRegistry } from '@mset/provider-registry';
+
+const registry = new ProviderRegistry('custom');
+```
+
+---
+
+## Adding Providers
+
+### add
+
+Add a provider (returns new immutable registry):
+
+```typescript
+const registry = createRegistry('core')
+    .add('ssh', SshProvider)
+    .add('fs', FsProvider, 'File operations')
+    .add('k8s', KubernetesProvider, 'Kubernetes orchestration');
+```
+
+### Signature
+
+```typescript
+add<N extends string, API, Req extends Grant>(
+    name: N,
+    provider: IProvider<API, Req>,
+    description?: string
+): ProviderRegistry<...>
+```
+
+### Immutability
+
+Each `add()` returns a **new registry**:
+
+```typescript
+const r1 = createRegistry('core');
+const r2 = r1.add('ssh', SshProvider);
+const r3 = r2.add('fs', FsProvider);
+
+console.log(r1.size);  // 0
+console.log(r2.size);  // 1
+console.log(r3.size);  // 2
+```
+
+---
+
+## Retrieving Providers
+
+### get
+
+Get a provider by name:
+
+```typescript
+const ssh = registry.get('ssh');
+// ssh is fully typed as IProvider<SshAPI, SshRequiredGrants>
+```
+
+### has
+
+Check if provider exists:
+
+```typescript
+if (registry.has('ssh')) {
+    const ssh = registry.get('ssh');
+}
+```
+
+---
+
+## Listing & Discovery
+
+### list
+
+Get all provider names:
+
+```typescript
+const names = registry.list();
+console.log(names);  // ['ssh', 'fs', 'k8s']
+```
+
+### listMeta
+
+Get metadata for all providers:
+
+```typescript
+const metadata = registry.listMeta();
+for (const meta of metadata) {
+    console.log(`${meta.name}: ${meta.description ?? 'No description'}`);
+}
+// ssh: SSH connections
+// fs: File operations
+// k8s: Kubernetes orchestration
+```
+
+### size
+
+Get provider count:
+
+```typescript
+console.log(`Registry has ${registry.size} providers`);
+```
+
+---
+
+## Merging Registries
+
+### merge
+
+Combine two registries:
+
+```typescript
+const coreRegistry = createRegistry('core')
+    .add('ssh', SshProvider)
+    .add('fs', FsProvider);
+
+const infraRegistry = createRegistry('infra')
+    .add('k8s', KubernetesProvider)
+    .add('terraform', TerraformProvider);
+
+const combined = coreRegistry.merge(infraRegistry);
+console.log(combined.list());
+// ['ssh', 'fs', 'k8s', 'terraform']
+```
+
+**Note**: The resulting registry retains the name of the first registry.
+
+---
+
+## Type Safety
+
+### Full TypeScript Support
+
+```typescript
+const registry = createRegistry('typed')
+    .add('ssh', SshProvider)
+    .add('fs', FsProvider);
+
+// ✅ Type-safe: autocomplete shows 'ssh' | 'fs'
+const ssh = registry.get('ssh');
+
+// ❌ TypeScript error: 'unknown' not in registry
+const unknown = registry.get('unknown');
+```
+
+### ProviderMeta Interface
+
+```typescript
+interface ProviderMeta<API = unknown, Req extends Grant = Grant> {
+    readonly name: string;
+    readonly description?: string;
+    readonly provider: IProvider<API, Req>;
+}
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Module-Based Registries
+
+```typescript
+// core/registry.ts
+export const coreRegistry = createRegistry('core')
+    .add('ssh', SshProvider, 'SSH connections')
+    .add('fs', FsProvider, 'File operations');
+
+// enterprise/registry.ts
+export const enterpriseRegistry = createRegistry('enterprise')
+    .add('vault', VaultProvider, 'HashiCorp Vault')
+    .add('ldap', LdapProvider, 'LDAP authentication');
+
+// main.ts
+import { coreRegistry } from './core/registry';
+import { enterpriseRegistry } from './enterprise/registry';
+
+const fullRegistry = coreRegistry.merge(enterpriseRegistry);
+```
+
+### Pattern 2: Environment-Specific Registries
+
+```typescript
+const baseRegistry = createRegistry('base')
+    .add('fs', FsProvider)
+    .add('shell', ShellProvider);
+
+const devRegistry = baseRegistry
+    .add('mock-api', MockApiProvider);
+
+const prodRegistry = baseRegistry
+    .add('real-api', RealApiProvider);
+
+const registry = process.env.NODE_ENV === 'production'
+    ? prodRegistry
+    : devRegistry;
+```
+
+### Pattern 3: Dynamic Discovery
+
+```typescript
+function discoverProviders(registry: ProviderRegistry): void {
+    console.log(`Registry: ${registry.name}`);
+    console.log(`Providers: ${registry.size}`);
+    console.log('');
+    
+    for (const meta of registry.listMeta()) {
+        console.log(`  ${meta.name}`);
+        if (meta.description) {
+            console.log(`    ${meta.description}`);
+        }
+    }
+}
+```
+
+### Pattern 4: Provider Factory
+
+```typescript
+function withProviders<T extends Record<string, ProviderMeta>>(
+    ctx: Context,
+    registry: ProviderRegistry<T>,
+    callback: (providers: {
+        [K in keyof T]: T[K] extends ProviderMeta<infer API> ? API : never
+    }) => Promise<void>
+): Promise<void> {
+    const providers: any = {};
+    for (const name of registry.list()) {
+        const provider = registry.get(name as any);
+        providers[name] = provider.attach(ctx);
+    }
+    return callback(providers);
+}
+```
+
+### Pattern 5: Conditional Registration
+
+```typescript
+let registry = createRegistry('conditional')
+    .add('fs', FsProvider)
+    .add('shell', ShellProvider);
+
+if (process.env.ENABLE_SSH === 'true') {
+    registry = registry.add('ssh', SshProvider);
+}
+
+if (process.env.ENABLE_K8S === 'true') {
+    registry = registry.add('k8s', KubernetesProvider);
+}
+```
+
+---
+
+## API Reference
+
+### Exports
+
+| Export | Type | Description |
+|--------|------|-------------|
+| `ProviderRegistry` | Class | Main registry class |
+| `createRegistry` | Function | Factory to create registry |
+| `ProviderMeta` | Type | Provider metadata interface |
+
+### ProviderRegistry Methods
+
+| Method | Parameters | Returns | Description |
+|--------|------------|---------|-------------|
+| `add` | `name, provider, description?` | New registry | Add provider |
+| `get` | `name` | Provider | Get provider |
+| `has` | `name` | boolean | Check if exists |
+| `list` | - | string[] | List names |
+| `listMeta` | - | ProviderMeta[] | List metadata |
+| `merge` | `other` | New registry | Merge registries |
+
+### ProviderRegistry Properties
+
+| Property | Type | Description |
+|----------|------|-------------|
+| `name` | string | Registry name |
+| `size` | number | Provider count |
+
+---
+
+## License
+
+MIT
diff --git a/packages/providers/provider-satchel/README.md b/packages/providers/provider-satchel/README.md
new file mode 100644
index 0000000..b1a0d9c
--- /dev/null
+++ b/packages/providers/provider-satchel/README.md
@@ -0,0 +1,539 @@
+# @mset/provider-satchel
+
+> **Encrypted secret containers for secure secret management**
+
+The Satchel provider delivers **encrypted secret containers** using AES-256-GCM encryption with scrypt key derivation. Satchels can be safely committed to repositories - secrets are encrypted at rest.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The SatchelProvider](#the-satchelprovider)
+- [SatchelAPI Interface](#satchelapi-interface)
+- [Creating Satchels](#creating-satchels)
+- [Loading Satchels](#loading-satchels)
+- [Using Secrets](#using-secrets)
+- [Encryption Details](#encryption-details)
+- [Mock Implementation](#mock-implementation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Secrets management is critical, but storing secrets securely is challenging:
+
+| Challenge | Satchel Solution |
+|-----------|------------------|
+| **Git-safe secrets** | Encrypted at rest |
+| **Single passphrase** | scrypt key derivation |
+| **Multiple secrets** | Container holds many |
+| **Strong encryption** | AES-256-GCM |
+| **Portable** | Binary file format |
+
+```typescript
+const satchelApi = SatchelProvider.attach(ctx);
+
+// Create encrypted container
+const satchel = satchelApi.create({
+    passphrase: 'secure-passphrase',
+    secrets: {
+        SSH_KEY: '...',
+        API_TOKEN: '...',
+    },
+});
+
+// Save to repository
+await satchel.save('./secrets.enc');
+```
+
+---
+
+## Quick Start
+
+### Create and Save
+
+```typescript
+import { createContext, capGrant } from '@mset/client';
+import { SatchelProvider } from '@mset/provider-satchel';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'));
+
+const satchelApi = SatchelProvider.attach(ctx);
+
+// Create a new satchel
+const satchel = satchelApi.create({
+    passphrase: 'my-secure-passphrase',
+    secrets: {
+        SSH_KEY: 'ssh-rsa AAAA...',
+        API_TOKEN: 'tok_abc123',
+        DB_PASSWORD: 'supersecret',
+    },
+});
+
+// Save encrypted to file
+await satchel.save('./agent-satchel.enc');
+```
+
+### Load and Use
+
+```typescript
+// Load and decrypt
+const satchel = await satchelApi.load({
+    path: './agent-satchel.enc',
+    passphrase: 'my-secure-passphrase',
+});
+
+// Access secrets
+const sshKey = satchel.get('SSH_KEY');
+const token = satchel.get('API_TOKEN');
+```
+
+---
+
+## The SatchelProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const SatchelProvider = defineProvider('satchel')
+    .requires(capGrant('execute'))
+    .withMock((): SatchelAPI => createMockAPI())
+    .withReal((): SatchelAPI => createRealAPI())
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission for file operations |
+
+---
+
+## SatchelAPI Interface
+
+The provider exposes three core methods:
+
+```typescript
+interface SatchelAPI {
+    /** Create a new satchel with secrets */
+    create(options: SatchelCreateOptions): ISatchel;
+    
```

</details>

---

### Commit: `b50ab0f`

**Message**: feat(unwrap): add registry-based handler system with smart defaults

```
Author: Shadow Runner
Date: Tue Dec 30 17:35:52 2025 -0700

feat(unwrap): add registry-based handler system with smart defaults

- Add UnwrapHandler interface for extensible code generation
- Create handler registry with registerUnwrapHandler() API
- Implement smart default handler using formatArg() for auto-generation
- Register built-in handlers for vault, ssh, lxc, docker, exec
- Export UnwrapContext, UnwrapHandler, listUnwrapHandlers, clearUnwrapHandlers

This addresses the Open/Closed Principle violation: new providers can
register custom unwrap handlers without modifying client-fluent.

The smart default auto-generates from trace metadata:
  .methodName(arg1, arg2, ...)

Providers can opt-in for prettier/idiomatic output.

Build: 42 packages


 packages/client/client-fluent/src/index.ts  |   9 +-
 packages/client/client-fluent/src/unwrap.ts | 330 +++++++++++++++++++++-------
 2 files changed, 261 insertions(+), 78 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 19e8e00..97cd0c1 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -17,8 +17,13 @@
  * console.log(unwrap(result));
  */
 
-export { unwrap } from './unwrap.js';
-export type { UnwrapOptions } from './unwrap.js';
+export {
+    unwrap,
+    registerUnwrapHandler,
+    clearUnwrapHandlers,
+    listUnwrapHandlers
+} from './unwrap.js';
+export type { UnwrapOptions, UnwrapHandler, UnwrapContext } from './unwrap.js';
 
 // Chain builder - scripting-like DX
 export { mset } from './chain-builder.js';
diff --git a/packages/client/client-fluent/src/unwrap.ts b/packages/client/client-fluent/src/unwrap.ts
index f81506c..b9342ff 100644
--- a/packages/client/client-fluent/src/unwrap.ts
+++ b/packages/client/client-fluent/src/unwrap.ts
@@ -1,22 +1,236 @@
 /**
- * @mset/client-fluent - Unwrap Code Generator
+ * @mset/client-fluent - Unwrap: Generate explicit code from trace
  * 
- * Converts fluent API traces into explicit composition code.
- * This is the "Pit of Success" feature - users learn the underlying API
- * by seeing what their fluent code translates to.
+ * This module provides the unwrap() function which converts trace records
+ * into explicit TypeScript code, enabling a "teach by showing" experience.
+ * 
+ * Features:
+ * - Registry-based handler system for extensibility
+ * - Smart default handler that auto-generates from trace metadata
+ * - Provider opt-in override for prettier/idiomatic output
  */
 
 import type { MsetTraceRecord, ChainContext, ChainExecResult } from './chain-builder.js';
 
+// =============================================================================
+// Handler Interface and Registry
+// =============================================================================
+
+/**
+ * Handler for generating code from a trace record.
+ * 
+ * Providers can register custom handlers for prettier output.
+ * The default handler uses trace metadata directly.
+ */
+export interface UnwrapHandler {
+    /**
+     * Check if this handler can process the record.
+     * Return true to handle, false to pass to next handler.
+     */
+    canHandle(record: MsetTraceRecord): boolean;
+
+    /**
+     * Generate code for the record.
+     * Return the chain method call (e.g., ".ssh('host')").
+     * Return null to skip this record (e.g., for internal operations).
+     */
+    generate(record: MsetTraceRecord, context: UnwrapContext): string | null;
+}
+
 /**
- * Options for the unwrap() function.
+ * Context passed to handlers for additional information.
+ */
+export interface UnwrapContext {
+    /** All trace records for reference */
+    allRecords: readonly MsetTraceRecord[];
+    /** Current index in the trace */
+    currentIndex: number;
+    /** Lines accumulated so far (for adding comments, etc.) */
+    lines: string[];
+    /** Whether comments are enabled */
+    comments: boolean;
+}
+
+// Registry of custom handlers (keyed by provider name)
+const handlerRegistry = new Map<string, UnwrapHandler>();
+
+/**
+ * Register a custom unwrap handler for a provider.
+ * 
+ * @param providerName - The provider name to handle (matches record.providerName)
+ * @param handler - The handler implementation
+ * 
+ * @example
+ * registerUnwrapHandler('kubernetes', {
+ *     canHandle: (r) => r.providerName === 'kubernetes',
+ *     generate: (r) => `.k8s('${r.args[0]}')`,
+ * });
  */
+export function registerUnwrapHandler(providerName: string, handler: UnwrapHandler): void {
+    handlerRegistry.set(providerName, handler);
+}
+
+/**
+ * Clear all registered handlers (for testing).
+ */
+export function clearUnwrapHandlers(): void {
+    handlerRegistry.clear();
+}
+
+/**
+ * Get all registered handler names (for introspection).
+ */
+export function listUnwrapHandlers(): string[] {
+    return Array.from(handlerRegistry.keys());
+}
+
+// =============================================================================
+// Built-in Handlers (provide better output than default)
+// =============================================================================
+
+const vaultHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'vault',
+    generate: (r, ctx) => {
+        if (r.method === 'load') {
+            const vaultPath = r.args[0] as string | undefined;
+            if (vaultPath && vaultPath !== 'secrets.enc.json') {
+                return `.vault('${escapeString(vaultPath)}')`;
+            }
+            return `.vault()`;
+        }
+        if (r.method === 'getSecret') {
+            const key = r.args[0] as string;
+            if (ctx.comments) {
+                ctx.lines.push('');
+                ctx.lines.push(`// Get secret: ${key}`);
+            }
+            // getSecret is async, so we output separately
+            ctx.lines.push(`const ${key.toLowerCase().replace(/_/g, '')} = await chain.getSecret('${key}');`);
+            return null; // Don't add to chain
+        }
+        return null;
+    },
+};
+
+const sshHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'ssh',
+    generate: (r) => {
+        if (r.method === 'connect') {
+            const host = r.args[0] as string;
+            const sshOptions = r.args[1] as { keySecret?: string; user?: string } | undefined;
+            if (sshOptions?.keySecret || sshOptions?.user) {
+                const optParts: string[] = [];
+                if (sshOptions.keySecret) {
+                    optParts.push(`keySecret: '${sshOptions.keySecret}'`);
+                }
+                if (sshOptions.user && sshOptions.user !== 'root') {
+                    optParts.push(`user: '${sshOptions.user}'`);
+                }
+                return `.ssh('${escapeString(host)}', { ${optParts.join(', ')} })`;
+            }
+            return `.ssh('${escapeString(host)}')`;
+        }
+        return null;
+    },
+};
+
+const lxcHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'lxc',
+    generate: (r) => {
+        if (r.method === 'pct') {
+            const vmid = r.args[0] as number;
+            return `.pct(${vmid})`;
+        }
+        return null;
+    },
+};
+
+const dockerHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'docker',
+    generate: (r) => {
+        if (r.method === 'enter') {
+            const container = r.args[0] as string;
+            const dockerOptions = r.args[1] as { runtime?: string } | undefined;
+            if (dockerOptions?.runtime && dockerOptions.runtime !== 'docker') {
+                return `.docker('${escapeString(container)}', { runtime: '${dockerOptions.runtime}' })`;
+            }
+            return `.docker('${escapeString(container)}')`;
+        }
+        return null;
+    },
+};
+
+const execHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'exec',
+    generate: (r) => {
+        if (r.method === 'run') {
+            const command = r.args[0] as string;
+            return `.exec('${escapeString(command)}')`;
+        }
+        return null;
+    },
+};
+
+// =============================================================================
+// Default Handler (uses trace metadata directly)
+// =============================================================================
+
+/**
+ * Default handler: auto-generates code from trace metadata.
+ * Used when no custom handler is registered.
+ */
+const defaultHandler: UnwrapHandler = {
+    canHandle: () => true,
+    generate: (r) => {
+        // Format: .methodName(arg1, arg2, ...)
+        const formattedArgs = r.args.map(formatArg).join(', ');
+        return `.${r.method}(${formattedArgs})`;
+    },
+};
+
+/**
+ * Format an argument for code generation.
+ */
+function formatArg(arg: unknown): string {
+    if (arg === undefined) return 'undefined';
+    if (arg === null) return 'null';
+    if (typeof arg === 'string') return `'${escapeString(arg)}'`;
+    if (typeof arg === 'number' || typeof arg === 'boolean') return String(arg);
+    if (Array.isArray(arg)) return `[${arg.map(formatArg).join(', ')}]`;
+    if (typeof arg === 'object') {
+        const pairs = Object.entries(arg as Record<string, unknown>)
+            .map(([k, v]) => `${k}: ${formatArg(v)}`);
+        return `{ ${pairs.join(', ')} }`;
+    }
+    return String(arg);
+}
+
+// =============================================================================
+// Built-in Handlers Registration
+// =============================================================================
+
+// Register built-in handlers (can be overridden by providers)
+const builtinHandlers: Array<[string, UnwrapHandler]> = [
+    ['vault', vaultHandler],
+    ['ssh', sshHandler],
+    ['lxc', lxcHandler],
+    ['docker', dockerHandler],
+    ['exec', execHandler],
+];
+
+// Initialize with built-in handlers
+builtinHandlers.forEach(([name, handler]) => handlerRegistry.set(name, handler));
+
+// =============================================================================
+// Unwrap Options
+// =============================================================================
+
 export interface UnwrapOptions {
-    /** Include comments explaining each step */
+    /** Include code comments (default: true) */
     comments?: boolean;
-    /** Variable name for the initial context */
+    /** Variable name for the result (default: 'result') */
     contextName?: string;
-    /** Whether to include imports */
+    /** Include import statements (default: true) */
     includeImports?: boolean;
 }
 
@@ -27,11 +241,17 @@ type UnwrapInput =
     | { trace?: readonly MsetTraceRecord[] }  // ChainContext or ChainExecResult
     | readonly MsetTraceRecord[];              // Direct trace array
 
+// =============================================================================
+// Main unwrap() Function
+// =============================================================================
+
 /**
  * Generate explicit composition code from trace records.
  * 
- * This function takes a ChainContext, ChainExecResult, or raw trace array
- * and generates the equivalent explicit composition code.
+ * Uses a registry-based handler system:
+ * - Built-in handlers for vault, ssh, lxc, docker, exec
+ * - Default handler auto-generates from trace metadata
+ * - Providers can register custom handlers via registerUnwrapHandler()
  * 
  * @param input - Result with trace enabled, or a trace array
  * @param options - Configuration for code generation
@@ -48,7 +268,7 @@ type UnwrapInput =
  * // import { mset } from '@mset/client-fluent';
  * // 
  * // const result = await mset()
- * //     .vault('secrets.enc.json')
+ * //     .vault()
  * //     .ssh('gateway', { keySecret: 'SSH_KEY' })
  * //     .exec('uptime');
  */
@@ -92,73 +312,27 @@ export function unwrap(input: UnwrapInput, options: UnwrapOptions = {}): string
     const chainParts: string[] = [];
     chainParts.push(`mset()`);
 
-    for (const record of trace) {
-        const { providerName, method, args } = record;
-
-        switch (providerName) {
-            case 'vault':
-                if (method === 'load') {
-                    const vaultPath = args[0] as string | undefined;
-                    if (vaultPath && vaultPath !== 'secrets.enc.json') {
-                        chainParts.push(`    .vault('${escapeString(vaultPath)}')`);
-                    } else {
-                        chainParts.push(`    .vault()`);
-                    }
-                } else if (method === 'getSecret') {
-                    const key = args[0] as string;
-                    if (comments) {
-                        lines.push('');
-                        lines.push(`// Get secret: ${key}`);
-                    }
-                    // getSecret is async, so we need separate line
-                    lines.push(`const ${key.toLowerCase().replace(/_/g, '')} = await chain.getSecret('${key}');`);
-                }
-                break;
-
-            case 'ssh':
-                if (method === 'connect') {
-                    const host = args[0] as string;
-                    const sshOptions = args[1] as { keySecret?: string; user?: string } | undefined;
-                    if (sshOptions?.keySecret || sshOptions?.user) {
-                        const optParts: string[] = [];
-                        if (sshOptions.keySecret) {
-                            optParts.push(`keySecret: '${sshOptions.keySecret}'`);
-                        }
-                        if (sshOptions.user && sshOptions.user !== 'root') {
-                            optParts.push(`user: '${sshOptions.user}'`);
-                        }
-                        chainParts.push(`    .ssh('${escapeString(host)}', { ${optParts.join(', ')} })`);
-                    } else {
-                        chainParts.push(`    .ssh('${escapeString(host)}')`);
-                    }
-                }
-                break;
+    // Create context for handlers
+    const ctx: UnwrapContext = {
+        allRecords: trace,
+        currentIndex: 0,
+        lines,
+        comments,
+    };
 
-            case 'lxc':
-                if (method === 'pct') {
-                    const vmid = args[0] as number;
-                    chainParts.push(`    .pct(${vmid})`);
-                }
-                break;
-
-            case 'docker':
-                if (method === 'enter') {
-                    const container = args[0] as string;
-                    const dockerOptions = args[1] as { runtime?: string } | undefined;
-                    if (dockerOptions?.runtime && dockerOptions.runtime !== 'docker') {
-                        chainParts.push(`    .docker('${escapeString(container)}', { runtime: '${dockerOptions.runtime}' })`);
-                    } else {
-                        chainParts.push(`    .docker('${escapeString(container)}')`);
-                    }
-                }
-                break;
+    // Process each record through the registry
+    for (let i = 0; i < trace.length; i++) {
+        const record = trace[i];
+        ctx.currentIndex = i;
 
-            case 'exec':
-                if (method === 'run') {
-                    const command = args[0] as string;
-                    chainParts.push(`    .exec('${escapeString(command)}')`);
-                }
-                break;
+        // Look up handler: custom > builtin > default
+        const handler = handlerRegistry.get(record.providerName) ?? defaultHandler;
+
+        if (handler.canHandle(record)) {
+            const result = handler.generate(record, ctx);
+            if (result !== null) {
+                chainParts.push(`    ${result}`);
+            }
         }
     }
 
@@ -169,6 +343,10 @@ export function unwrap(input: UnwrapInput, options: UnwrapOptions = {}): string
     return lines.join('\n');
 }
 
+// =============================================================================
+// Helpers
+// =============================================================================
+
 /**
  * Escape a string for use in code.
  */
```

</details>

---

### Commit: `c017ee6`

**Message**: feat(executor): implement handler registry, decompose God Executor

```
Author: Shadow Runner
Date: Tue Dec 30 10:01:25 2025 -0700

feat(executor): implement handler registry, decompose God Executor

- Add IExecutionHandler interface for pluggable execution handlers
- Add ExecutionHandlerRegistry for runtime handler registration
- Extract SSH, LXC, Docker, Tailscale, Local handlers
- Auto-register built-in handlers via handlers/index.ts
- Delete hardcoded connection method logic from RealExecutor
- Export handler types and registry from main index


 packages/executor/src/handler-registry.ts          | 54 +++++++++++++++++++
 packages/executor/src/handler.ts                   | 36 +++++++++++++
 packages/executor/src/handlers/docker-handler.ts   | 35 ++++++++++++
 packages/executor/src/handlers/index.ts            | 26 +++++++++
 packages/executor/src/handlers/local-handler.ts    | 24 +++++++++
 packages/executor/src/handlers/lxc-handler.ts      | 35 ++++++++++++
 packages/executor/src/handlers/ssh-handler.ts      | 37 +++++++++++++
 .../executor/src/handlers/tailscale-handler.ts     | 30 +++++++++++
 packages/executor/src/index.ts                     |  5 ++
 packages/executor/src/real/executor.ts             | 63 ++++++++++------------
 10 files changed, 310 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/executor/src/handler-registry.ts b/packages/executor/src/handler-registry.ts
new file mode 100644
index 0000000..89206cb
--- /dev/null
+++ b/packages/executor/src/handler-registry.ts
@@ -0,0 +1,54 @@
+/**
+ * Execution Handler Registry
+ *
+ * A registry for execution handlers. The RealExecutor delegates hop conversion
+ * to registered handlers instead of using hardcoded if/else blocks.
+ */
+
+import type { IExecutionHandler } from './handler.js';
+
+/**
+ * Registry for execution handlers.
+ * Providers register their handlers here; the executor delegates to them.
+ */
+export class ExecutionHandlerRegistry {
+    private handlers = new Map<string, IExecutionHandler>();
+
+    /**
+     * Register a handler for a specific connection method.
+     * @param handler - The handler to register
+     */
+    register(handler: IExecutionHandler): void {
+        this.handlers.set(handler.method, handler);
+    }
+
+    /**
+     * Get a handler for a specific connection method.
+     * @param method - The connection method
+     * @returns The handler if registered, undefined otherwise
+     */
+    get(method: string): IExecutionHandler | undefined {
+        return this.handlers.get(method);
+    }
+
+    /**
+     * Check if a handler is registered for a method.
+     * @param method - The connection method
+     */
+    has(method: string): boolean {
+        return this.handlers.has(method);
+    }
+
+    /**
+     * Get all registered method names.
+     */
+    supportedMethods(): string[] {
+        return Array.from(this.handlers.keys());
+    }
+}
+
+/**
+ * Global handler registry singleton.
+ * Handlers self-register via side-effect imports.
+ */
+export const handlerRegistry = new ExecutionHandlerRegistry();
diff --git a/packages/executor/src/handler.ts b/packages/executor/src/handler.ts
new file mode 100644
index 0000000..2eeb4de
--- /dev/null
+++ b/packages/executor/src/handler.ts
@@ -0,0 +1,36 @@
+/**
+ * Execution Handler Interface
+ *
+ * An execution handler converts topology hops into executable ChainSteps.
+ * Providers implement this interface and register with the ExecutionHandlerRegistry.
+ */
+
+import type { ChainStep } from './ssh/index.js';
+
+/**
+ * Represents a hop in the topology path that needs to be converted.
+ */
+export interface TopologyHop {
+    /** Target node identifier */
+    node: string;
+    /** Connection method (e.g., 'ssh', 'lxc', 'docker') */
+    method: string;
+    /** Method-specific parameters */
+    params?: Record<string, unknown>;
+}
+
+/**
+ * Interface for execution handlers.
+ * Each handler is responsible for converting hops of a specific method type.
+ */
+export interface IExecutionHandler {
+    /** The connection method this handler supports */
+    readonly method: string;
+
+    /**
+     * Convert a topology hop into an executable ChainStep.
+     * @param hop - The hop to convert
+     * @returns The ChainStep if this handler can process the hop, undefined otherwise
+     */
+    convertHop(hop: TopologyHop): ChainStep | undefined;
+}
diff --git a/packages/executor/src/handlers/docker-handler.ts b/packages/executor/src/handlers/docker-handler.ts
new file mode 100644
index 0000000..c853344
--- /dev/null
+++ b/packages/executor/src/handlers/docker-handler.ts
@@ -0,0 +1,35 @@
+/**
+ * Docker Execution Handler
+ *
+ * Handles conversion of Docker topology hops into executable ChainSteps.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for Docker connection method.
+ */
+export class DockerExecutionHandler implements IExecutionHandler {
+    readonly method = 'docker';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'docker') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('container' in params)) {
+            return undefined;
+        }
+
+        const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
+        const dockerOptions: { container: string; runtime?: 'docker' | 'podman' } = {
+            container: dockerParams.container,
+        };
+
+        if (dockerParams.runtime !== undefined) dockerOptions.runtime = dockerParams.runtime;
+
+        return { type: 'docker', target: hop.node, options: dockerOptions } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/index.ts b/packages/executor/src/handlers/index.ts
new file mode 100644
index 0000000..f6c6ffb
--- /dev/null
+++ b/packages/executor/src/handlers/index.ts
@@ -0,0 +1,26 @@
+/**
+ * Handlers barrel export
+ *
+ * All execution handlers are exported from here.
+ * Importing this module also registers all built-in handlers.
+ */
+
+export { SshExecutionHandler } from './ssh-handler.js';
+export { LxcExecutionHandler } from './lxc-handler.js';
+export { DockerExecutionHandler } from './docker-handler.js';
+export { TailscaleExecutionHandler } from './tailscale-handler.js';
+export { LocalExecutionHandler } from './local-handler.js';
+
+// Auto-register all built-in handlers
+import { handlerRegistry } from '../handler-registry.js';
+import { SshExecutionHandler } from './ssh-handler.js';
+import { LxcExecutionHandler } from './lxc-handler.js';
+import { DockerExecutionHandler } from './docker-handler.js';
+import { TailscaleExecutionHandler } from './tailscale-handler.js';
+import { LocalExecutionHandler } from './local-handler.js';
+
+handlerRegistry.register(new SshExecutionHandler());
+handlerRegistry.register(new LxcExecutionHandler());
+handlerRegistry.register(new DockerExecutionHandler());
+handlerRegistry.register(new TailscaleExecutionHandler());
+handlerRegistry.register(new LocalExecutionHandler());
diff --git a/packages/executor/src/handlers/local-handler.ts b/packages/executor/src/handlers/local-handler.ts
new file mode 100644
index 0000000..fa3463f
--- /dev/null
+++ b/packages/executor/src/handlers/local-handler.ts
@@ -0,0 +1,24 @@
+/**
+ * Local Execution Handler
+ *
+ * Handles conversion of local topology hops into executable ChainSteps.
+ * Local connections are converted to SSH connections to localhost.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for local connection method.
+ */
+export class LocalExecutionHandler implements IExecutionHandler {
+    readonly method = 'local';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'local') {
+            return undefined;
+        }
+
+        return { type: 'ssh', target: hop.node, options: { host: 'localhost' } } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/lxc-handler.ts b/packages/executor/src/handlers/lxc-handler.ts
new file mode 100644
index 0000000..e80fa5c
--- /dev/null
+++ b/packages/executor/src/handlers/lxc-handler.ts
@@ -0,0 +1,35 @@
+/**
+ * LXC Execution Handler
+ *
+ * Handles conversion of LXC topology hops into executable ChainSteps.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for LXC connection method.
+ */
+export class LxcExecutionHandler implements IExecutionHandler {
+    readonly method = 'lxc';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'lxc') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('container' in params)) {
+            return undefined;
+        }
+
+        const lxcParams = params as { container: string; runtime?: 'lxc' | 'proxmox' };
+        const lxcOptions: { container: string; runtime?: 'lxc' | 'proxmox' } = {
+            container: lxcParams.container,
+        };
+
+        if (lxcParams.runtime !== undefined) lxcOptions.runtime = lxcParams.runtime;
+
+        return { type: 'lxc', target: hop.node, options: lxcOptions } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/ssh-handler.ts b/packages/executor/src/handlers/ssh-handler.ts
new file mode 100644
index 0000000..1e17abf
--- /dev/null
+++ b/packages/executor/src/handlers/ssh-handler.ts
@@ -0,0 +1,37 @@
+/**
+ * SSH Execution Handler
+ *
+ * Handles conversion of SSH topology hops into executable ChainSteps.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for SSH connection method.
+ */
+export class SshExecutionHandler implements IExecutionHandler {
+    readonly method = 'ssh';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'ssh') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('host' in params)) {
+            return undefined;
+        }
+
+        const sshParams = params as { host: string; user?: string; port?: number; keySecret?: string };
+        const sshOptions: { host: string; user?: string; port?: number; keySecret?: string } = {
+            host: sshParams.host,
+        };
+
+        if (sshParams.user !== undefined) sshOptions.user = sshParams.user;
+        if (sshParams.port !== undefined) sshOptions.port = sshParams.port;
+        if (sshParams.keySecret !== undefined) sshOptions.keySecret = sshParams.keySecret;
+
+        return { type: 'ssh', target: hop.node, options: sshOptions } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/tailscale-handler.ts b/packages/executor/src/handlers/tailscale-handler.ts
new file mode 100644
index 0000000..2e9c057
--- /dev/null
+++ b/packages/executor/src/handlers/tailscale-handler.ts
@@ -0,0 +1,30 @@
+/**
+ * Tailscale Execution Handler
+ *
+ * Handles conversion of Tailscale topology hops into executable ChainSteps.
+ * Tailscale connections are converted to SSH connections using the Tailscale hostname.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for Tailscale connection method.
+ */
+export class TailscaleExecutionHandler implements IExecutionHandler {
+    readonly method = 'tailscale';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'tailscale') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('hostname' in params)) {
+            return undefined;
+        }
+
+        const tsParams = params as { hostname: string };
+        return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/index.ts b/packages/executor/src/index.ts
index 560878c..0745b8a 100644
--- a/packages/executor/src/index.ts
+++ b/packages/executor/src/index.ts
@@ -21,6 +21,11 @@ export { registerExecutor, selectExecutor, getRegisteredExecutors } from './regi
 export { composeMiddleware, pipeMiddleware } from './compose.js';
 export type { ExecutorMiddleware } from './compose.js';
 
+// Handler registry (for extensible execution)
+export type { IExecutionHandler, TopologyHop } from './handler.js';
+export { ExecutionHandlerRegistry, handlerRegistry } from './handler-registry.js';
+export { SshExecutionHandler, LxcExecutionHandler, DockerExecutionHandler, TailscaleExecutionHandler, LocalExecutionHandler } from './handlers/index.js';
+
 // ============================================================================
 // Convenience re-exports (everything you commonly need in one import)
 // ============================================================================
diff --git a/packages/executor/src/real/executor.ts b/packages/executor/src/real/executor.ts
index 5ea5795..27bb266 100644
--- a/packages/executor/src/real/executor.ts
+++ b/packages/executor/src/real/executor.ts
@@ -33,42 +33,35 @@ export class RealExecutor implements IExecutor {
 
             // Handle remote execution via topology path
             if (options?.topologyPath && options.topologyPath.hops.length > 0) {
-                const chain: ChainStep[] = options.topologyPath.hops.map(hop => {
-                    const method = hop.method;
-                    const params = hop.params;
-
-                    // Type-safe conversion from EdgeParams to ChainStep
-                    if (method === 'ssh' && params && 'host' in params) {
-                        const sshParams = params as { host: string; user?: string; port?: number; keySecret?: string };
-                        const sshOptions: { host: string; user?: string; port?: number; keySecret?: string } = {
-                            host: sshParams.host,
-                        };
-                        if (sshParams.user !== undefined) sshOptions.user = sshParams.user;
-                        if (sshParams.port !== undefined) sshOptions.port = sshParams.port;
-                        if (sshParams.keySecret !== undefined) sshOptions.keySecret = sshParams.keySecret;
-                        return { type: 'ssh', target: hop.node, options: sshOptions } as ChainStep;
-                    } else if (method === 'lxc' && params && 'container' in params) {
-                        const lxcParams = params as { container: string; runtime?: 'lxc' | 'proxmox' };
-                        const lxcOptions: { container: string; runtime?: 'lxc' | 'proxmox' } = {
-                            container: lxcParams.container,
-                        };
-                        if (lxcParams.runtime !== undefined) lxcOptions.runtime = lxcParams.runtime;
-                        return { type: 'lxc', target: hop.node, options: lxcOptions } as ChainStep;
-                    } else if (method === 'docker' && params && 'container' in params) {
-                        const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
-                        const dockerOptions: { container: string; runtime?: 'docker' | 'podman' } = {
-                            container: dockerParams.container,
-                        };
-                        if (dockerParams.runtime !== undefined) dockerOptions.runtime = dockerParams.runtime;
-                        return { type: 'docker', target: hop.node, options: dockerOptions } as ChainStep;
-                    } else if (method === 'tailscale' && params && 'hostname' in params) {
-                        const tsParams = params as { hostname: string };
-                        return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } } as ChainStep;
-                    } else if (method === 'local') {
-                        return { type: 'ssh', target: hop.node, options: { host: 'localhost' } } as ChainStep;
+                const chain: ChainStep[] = [];
+                for (const hop of options.topologyPath.hops) {
+                    // Dynamically import handler registry and handlers
+                    const { handlerRegistry } = await import('../handler-registry.js');
+                    await import('../handlers/index.js');
+
+                    const handler = handlerRegistry.get(hop.method);
+                    if (!handler) {
+                        throw new Error(
+                            `No handler registered for connection method: ${hop.method}. ` +
+                            `Registered methods: ${handlerRegistry.supportedMethods().join(', ')}`
+                        );
                     }
-                    throw new Error(`Unsupported connection method: ${method}. Supported: ssh, lxc, docker, tailscale, local`);
-                });
+
+                    const step = handler.convertHop({
+                        node: hop.node,
+                        method: hop.method,
+                        params: hop.params as unknown as Record<string, unknown>,
+                    });
+
+                    if (!step) {
+                        throw new Error(
+                            `Handler for '${hop.method}' could not convert hop params. ` +
+                            `Check that required parameters are provided.`
+                        );
+                    }
+
+                    chain.push(step);
+                }
 
                 // Inject keys and build nested command
                 // Prefer secretResolver if available, fall back to secrets Map
```

</details>

---

### Commit: `3ba93e7`

**Message**: feat(registry): implement dynamic provider registry

```
Author: vanderstack
Date: Sat Dec 27 16:48:16 2025 -0700

feat(registry): implement dynamic provider registry


 packages/provider-registry/package.json           |  38 ++++++
 packages/provider-registry/src/index.ts           |   6 +
 packages/provider-registry/src/registry.ts        | 146 ++++++++++++++++++++++
 packages/provider-registry/tests/registry.test.ts | 127 +++++++++++++++++++
 packages/provider-registry/tsconfig.json          |  28 +++++
 5 files changed, 345 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-registry/package.json b/packages/provider-registry/package.json
new file mode 100644
index 0000000..af8693c
--- /dev/null
+++ b/packages/provider-registry/package.json
@@ -0,0 +1,38 @@
+{
+    "name": "@mset/provider-registry",
+    "version": "0.1.0",
+    "description": "Opt-in provider registry for IDE discoverability and tree-shaking",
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
+        "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "registry",
+        "providers",
+        "discovery",
+        "tree-shaking"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/provider-registry/src/index.ts b/packages/provider-registry/src/index.ts
new file mode 100644
index 0000000..0e7f6f9
--- /dev/null
+++ b/packages/provider-registry/src/index.ts
@@ -0,0 +1,6 @@
+/**
+ * @mset/provider-registry - Public API
+ */
+
+export { ProviderRegistry, createRegistry } from './registry.js';
+export type { ProviderMeta } from './registry.js';
diff --git a/packages/provider-registry/src/registry.ts b/packages/provider-registry/src/registry.ts
new file mode 100644
index 0000000..fd3784f
--- /dev/null
+++ b/packages/provider-registry/src/registry.ts
@@ -0,0 +1,146 @@
+/**
+ * @mset/provider-registry - Provider Registry Implementation
+ * 
+ * An opt-in registry for provider discovery, IDE autocomplete,
+ * and improved tree-shaking in fluent APIs.
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IProvider } from '@mset/context';
+
+/**
+ * Metadata about a registered provider
+ */
+export interface ProviderMeta<API = unknown, Req extends Grant = Grant> {
+    /** Unique name for the provider (e.g., 'ssh', 'shell', 'docker') */
+    readonly name: string;
+
+    /** Description for IDE hints and documentation */
+    readonly description?: string;
+
+    /** The provider instance or factory */
+    readonly provider: IProvider<API, Req>;
+}
+
+/**
+ * A registry of providers for discovery and type-safe access.
+ * 
+ * @example
+ * const registry = createRegistry('core')
+ *     .add('ssh', SshProvider, 'SSH connections')
+ *     .add('shell', ShellProvider, 'Shell commands');
+ * 
+ * // Type-safe access
+ * const sshProvider = registry.get('ssh');
+ */
+export class ProviderRegistry<
+    TProviders extends Record<string, ProviderMeta> = Record<string, never>
+> {
+    private readonly _name: string;
+    private readonly _providers: Map<string, ProviderMeta>;
+
+    constructor(name: string, providers?: Map<string, ProviderMeta>) {
+        this._name = name;
+        this._providers = providers ?? new Map();
+    }
+
+    /**
+     * Get the registry name
+     */
+    get name(): string {
+        return this._name;
+    }
+
+    /**
+     * Add a provider to the registry.
+     * Returns a new registry with the provider added (immutable).
+     * 
+     * @param name - Unique identifier for the provider
+     * @param provider - The provider instance
+     * @param description - Optional description for documentation
+     */
+    add<N extends string, API, Req extends Grant>(
+        name: N,
+        provider: IProvider<API, Req>,
+        description?: string
+    ): ProviderRegistry<TProviders & Record<N, ProviderMeta<API, Req>>> {
+        const newProviders = new Map(this._providers);
+        newProviders.set(name, { name, provider, description });
+        return new ProviderRegistry(this._name, newProviders) as ProviderRegistry<
+            TProviders & Record<N, ProviderMeta<API, Req>>
+        >;
+    }
+
+    /**
+     * Get a provider by name.
+     * Returns undefined if not found.
+     */
+    get<N extends keyof TProviders & string>(
+        name: N
+    ): TProviders[N] extends ProviderMeta<infer API, infer Req>
+        ? IProvider<API, Req>
+        : never {
+        const meta = this._providers.get(name);
+        return meta?.provider as TProviders[N] extends ProviderMeta<infer API, infer Req>
+            ? IProvider<API, Req>
+            : never;
+    }
+
+    /**
+     * Check if a provider is registered
+     */
+    has(name: string): boolean {
+        return this._providers.has(name);
+    }
+
+    /**
+     * Get all provider names in this registry
+     */
+    list(): string[] {
+        return Array.from(this._providers.keys());
+    }
+
+    /**
+     * Get metadata for all providers
+     */
+    listMeta(): ProviderMeta[] {
+        return Array.from(this._providers.values());
+    }
+
+    /**
+     * Get the number of providers in this registry
+     */
+    get size(): number {
+        return this._providers.size;
+    }
+
+    /**
+     * Merge another registry into this one.
+     * Returns a new registry with all providers from both.
+     */
+    merge<TOther extends Record<string, ProviderMeta>>(
+        other: ProviderRegistry<TOther>
+    ): ProviderRegistry<TProviders & TOther> {
+        const newProviders = new Map(this._providers);
+        for (const meta of other.listMeta()) {
+            newProviders.set(meta.name, meta);
+        }
+        return new ProviderRegistry(this._name, newProviders) as ProviderRegistry<
+            TProviders & TOther
+        >;
+    }
+}
+
+/**
+ * Create a new provider registry.
+ * 
+ * @param name - Name for this registry (e.g., 'core', 'enterprise', 'custom')
+ * 
+ * @example
+ * const registry = createRegistry('core')
+ *     .add('ssh', SshProvider)
+ *     .add('shell', ShellProvider);
+ */
+export function createRegistry(name: string): ProviderRegistry<Record<string, never>> {
+    return new ProviderRegistry(name);
+}
diff --git a/packages/provider-registry/tests/registry.test.ts b/packages/provider-registry/tests/registry.test.ts
new file mode 100644
index 0000000..68819bd
--- /dev/null
+++ b/packages/provider-registry/tests/registry.test.ts
@@ -0,0 +1,127 @@
+import { describe, it, expect } from 'vitest';
+import { createRegistry, ProviderRegistry } from '../src/index.js';
+import type { IProvider } from '@mset/context';
+import type { Grant } from '@mset/grants';
+
+// Mock provider for testing
+interface MockAPI {
+    mockName: string;
+}
+
+const mockProvider = (name: string): IProvider<MockAPI, Grant> => ({
+    _requiresMarker: {} as Grant,
+    attach: () => ({ mockName: name }) as never,
+});
+
+describe('ProviderRegistry', () => {
+    describe('createRegistry', () => {
+        it('should create an empty registry with a name', () => {
+            const registry = createRegistry('test');
+            expect(registry.name).toBe('test');
+            expect(registry.size).toBe(0);
+        });
+    });
+
+    describe('add', () => {
+        it('should add a provider to the registry', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'), 'SSH connections');
+
+            expect(registry.has('ssh')).toBe(true);
+            expect(registry.size).toBe(1);
+        });
+
+        it('should be immutable (return new registry)', () => {
+            const registry1 = createRegistry('core');
+            const registry2 = registry1.add('ssh', mockProvider('ssh'));
+
+            expect(registry1.size).toBe(0);
+            expect(registry2.size).toBe(1);
+        });
+
+        it('should chain multiple adds', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'))
+                .add('shell', mockProvider('shell'))
+                .add('docker', mockProvider('docker'));
+
+            expect(registry.size).toBe(3);
+            expect(registry.list()).toEqual(['ssh', 'shell', 'docker']);
+        });
+    });
+
+    describe('get', () => {
+        it('should return the provider by name', () => {
+            const sshProvider = mockProvider('ssh');
+            const registry = createRegistry('core').add('ssh', sshProvider);
+
+            const retrieved = registry.get('ssh');
+            expect(retrieved).toBe(sshProvider);
+        });
+
+        it('should return undefined for non-existent provider', () => {
+            const registry = createRegistry('core');
+            // get with unknown key will return undefined at runtime
+            const result = (registry as unknown as { get(k: string): unknown }).get('nonexistent');
+            expect(result).toBeUndefined();
+        });
+    });
+
+    describe('list', () => {
+        it('should return all provider names', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'))
+                .add('shell', mockProvider('shell'));
+
+            expect(registry.list()).toEqual(['ssh', 'shell']);
+        });
+    });
+
+    describe('listMeta', () => {
+        it('should return metadata for all providers', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'), 'SSH connections')
+                .add('shell', mockProvider('shell'), 'Shell commands');
+
+            const metas = registry.listMeta();
+            expect(metas).toHaveLength(2);
+            expect(metas[0].name).toBe('ssh');
+            expect(metas[0].description).toBe('SSH connections');
+            expect(metas[1].name).toBe('shell');
+            expect(metas[1].description).toBe('Shell commands');
+        });
+    });
+
+    describe('merge', () => {
+        it('should merge two registries', () => {
+            const coreRegistry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'))
+                .add('shell', mockProvider('shell'));
+
+            const enterpriseRegistry = createRegistry('enterprise')
+                .add('vault', mockProvider('vault'));
+
+            const merged = coreRegistry.merge(enterpriseRegistry);
+
+            expect(merged.size).toBe(3);
+            expect(merged.has('ssh')).toBe(true);
+            expect(merged.has('shell')).toBe(true);
+            expect(merged.has('vault')).toBe(true);
+        });
+
+        it('should override providers with same name', () => {
+            const registry1 = createRegistry('r1')
+                .add('ssh', mockProvider('ssh-v1'));
+
+            const registry2 = createRegistry('r2')
+                .add('ssh', mockProvider('ssh-v2'));
+
+            const merged = registry1.merge(registry2);
+            const provider = merged.get('ssh');
+
+            // The second registry's provider should win
+            const api = (provider as IProvider<MockAPI, Grant>).attach({} as never);
+            expect(api.mockName).toBe('ssh-v2');
+        });
+    });
+});
diff --git a/packages/provider-registry/tsconfig.json b/packages/provider-registry/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/provider-registry/tsconfig.json
@@ -0,0 +1,28 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "lib": [
+            "ES2022"
+        ],
+        "strict": true,
+        "declaration": true,
+        "declarationMap": true,
+        "sourceMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src",
+        "skipLibCheck": true,
+        "esModuleInterop": true,
+        "incremental": true,
+        "tsBuildInfoFile": "./.tsbuildinfo"
+    },
+    "include": [
+        "src/**/*"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
```

</details>

---

### Commit: `6500333`

**Message**: feat(client-fluent): add registry integration for provider lookup

```
Author: vanderstack
Date: Sat Dec 27 15:53:03 2025 -0700

feat(client-fluent): add registry integration for provider lookup

- Update FluentContext to support optional ProviderRegistry
- Implement lookup logic in ssh(), exec(), shell() methods
- Add unit tests for registry-based provider injection
- Maintains backward compatibility with default providers


 packages/client-fluent/src/fluent-context.ts | 15 ++++++++++++---
 packages/client-fluent/tests/fluent.test.ts  | 18 ++++++++++++++++++
 2 files changed, 30 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
index b70dc4e..6d8e39d 100644
--- a/packages/client-fluent/src/fluent-context.ts
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -12,6 +12,7 @@ import { SshProvider } from '@mset/provider-ssh';
 import type { SshConnection } from '@mset/provider-ssh';
 import { ShellProvider } from '@mset/provider-shell';
 import type { ShellAPI } from '@mset/provider-shell';
+import type { ProviderRegistry } from '@mset/provider-registry';
 
 /**
  * Trace record for unwrap() code generation.
@@ -31,6 +32,9 @@ export interface FluentTraceRecord {
 export interface FluentContextOptions {
     /** Enable trace recording for unwrap() */
     trace?: boolean;
+    /** Optional registry for provider lookup */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    registry?: ProviderRegistry<any>;
 }
 
 /**
@@ -93,8 +97,9 @@ export class FluentContext {
      */
     async ssh(host: string): Promise<FluentSshConnection> {
         this._recordTrace('ssh', 'connect', [host]);
+        const provider = this._options.registry?.get('ssh') ?? SshProvider;
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
-        const sshApi = this._ctx.use(SshProvider) as any;
+        const sshApi = this._ctx.use(provider) as any;
         const conn = await sshApi.connect(host);
         return new FluentSshConnection(conn, this._options, this._trace);
     }
@@ -104,7 +109,9 @@ export class FluentContext {
      */
     async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
         this._recordTrace('shell', 'exec', [command]);
-        const shell = this._ctx.use(ShellProvider) as ShellAPI;
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        const shell = this._ctx.use(provider) as ShellAPI;
         const result = await shell.exec(command);
         return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
     }
@@ -114,7 +121,9 @@ export class FluentContext {
      */
     shell(): ShellAPI {
         this._recordTrace('shell', 'use', []);
-        return this._ctx.use(ShellProvider) as ShellAPI;
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        return this._ctx.use(provider) as ShellAPI;
     }
 
     private _recordTrace(providerName: string, method: string, args: unknown[]): void {
diff --git a/packages/client-fluent/tests/fluent.test.ts b/packages/client-fluent/tests/fluent.test.ts
index 83c93a1..b665c07 100644
--- a/packages/client-fluent/tests/fluent.test.ts
+++ b/packages/client-fluent/tests/fluent.test.ts
@@ -1,5 +1,7 @@
 import { describe, it, expect } from 'vitest';
 import { createFluentContext, unwrap } from '../src/index.js';
+import { createRegistry } from '@mset/provider-registry';
+import { SshProvider } from '@mset/provider-ssh';
 
 describe('createFluentContext', () => {
     it('should create a fluent context', () => {
@@ -13,6 +15,12 @@ describe('createFluentContext', () => {
         expect(ctx).toBeDefined();
         expect(ctx.trace).toEqual([]);
     });
+
+    it('should accept a registry', () => {
+        const registry = createRegistry('test');
+        const ctx = createFluentContext({ registry });
+        expect(ctx).toBeDefined();
+    });
 });
 
 describe('FluentContext', () => {
@@ -31,6 +39,16 @@ describe('FluentContext', () => {
 
         expect(ctx.trace).toEqual([]);
     });
+
+    it('should use provider from registry if available', async () => {
+        const registry = createRegistry('test').add('ssh', SshProvider);
+        const ctx = createFluentContext({ registry });
+        // Can't easily spy on internal use() call, but we verify it runs without error
+        // implies it found a valid provider (either from registry or fallback)
+        await ctx.authorize();
+        const conn = await ctx.ssh('mock-host');
+        expect(conn).toBeDefined();
+    });
 });
 
 describe('unwrap', () => {
```

</details>

---

### Commit: `cb86b2b`

**Message**: feat: add @mset/provider-registry and @mset/client-fluent packages

```
Author: vanderstack
Date: Sat Dec 27 15:35:36 2025 -0700

feat: add @mset/provider-registry and @mset/client-fluent packages

- @mset/provider-registry: Opt-in registry for IDE discoverability and tree-shaking
  - createRegistry() factory for building typed registries
  - Immutable add/merge operations
  - 10 passing unit tests

- @mset/client-fluent: DX-focused fluent API facade
  - FluentContext with chainable ssh(), exec(), shell() methods
  - FluentSshConnection for remote operations
  - unwrap() code generator to convert fluent chains to explicit code
  - Trace recording for unwrap support
  - 8 passing unit tests


 packages/client-fluent/package.json               |  43 +++++
 packages/client-fluent/src/fluent-context.ts      | 225 ++++++++++++++++++++++
 packages/client-fluent/src/index.ts               |  32 +++
 packages/client-fluent/src/unwrap.ts              | 212 ++++++++++++++++++++
 packages/client-fluent/tests/fluent.test.ts       |  72 +++++++
 packages/client-fluent/tsconfig.json              |  28 +++
 packages/provider-registry/package.json           |  38 ++++
 packages/provider-registry/src/index.ts           |   6 +
 packages/provider-registry/src/registry.ts        | 146 ++++++++++++++
 packages/provider-registry/tests/registry.test.ts | 127 ++++++++++++
 packages/provider-registry/tsconfig.json          |  28 +++
 11 files changed, 957 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
new file mode 100644
index 0000000..51fc549
--- /dev/null
+++ b/packages/client-fluent/package.json
@@ -0,0 +1,43 @@
+{
+    "name": "@mset/client-fluent",
+    "version": "0.1.0",
+    "description": "DX-focused fluent API facade for infrastructure workflows",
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
+        "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "fluent",
+        "api",
+        "infrastructure",
+        "dx",
+        "workflow"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/client": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/provider-registry": "workspace:*",
+        "@mset/provider-ssh": "workspace:*",
+        "@mset/provider-shell": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
new file mode 100644
index 0000000..b70dc4e
--- /dev/null
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -0,0 +1,225 @@
+/**
+ * @mset/client-fluent - Fluent Context Implementation
+ * 
+ * A DX-focused wrapper around IContext that provides chainable methods
+ * for common infrastructure operations.
+ */
+
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { createContext, capGrant } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+import type { SshConnection } from '@mset/provider-ssh';
+import { ShellProvider } from '@mset/provider-shell';
+import type { ShellAPI } from '@mset/provider-shell';
+
+/**
+ * Trace record for unwrap() code generation.
+ * Records operations performed on the fluent context.
+ */
+export interface FluentTraceRecord {
+    readonly operation: string;
+    readonly providerName: string;
+    readonly method: string;
+    readonly args: unknown[];
+    readonly timestamp: number;
+}
+
+/**
+ * Options for creating a fluent context.
+ */
+export interface FluentContextOptions {
+    /** Enable trace recording for unwrap() */
+    trace?: boolean;
+}
+
+/**
+ * FluentContext - A chainable wrapper around IContext.
+ * 
+ * Provides a DX-focused API for common infrastructure operations.
+ * Use this for quick prototyping and troubleshooting.
+ * 
+ * @example
+ * const ctx = createFluentContext();
+ * const result = await ctx.ssh('gateway').exec('uptime');
+ */
+export class FluentContext {
+    private readonly _ctx: IContext<Grant>;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    constructor(ctx: IContext<Grant>, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._ctx = ctx;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying IContext.
+     * Use this when you need to access the full context API.
+     */
+    get context(): IContext<Grant> {
+        return this._ctx;
+    }
+
+    /**
+     * Get the trace records for unwrap().
+     */
+    get trace(): readonly FluentTraceRecord[] {
+        return this._trace;
+    }
+
+    /**
+     * Assert a grant on the context.
+     * Returns a new FluentContext with the grant asserted.
+     */
+    async assertGrant(grant: Grant): Promise<FluentContext> {
+        this._recordTrace('context', 'assertGrant', [grant]);
+        const newCtx = await this._ctx.assertGrant(grant);
+        return new FluentContext(newCtx, this._options, this._trace);
+    }
+
+    /**
+     * Authorize for real execution.
+     * Convenience method for asserting the 'execute' capability.
+     */
+    async authorize(): Promise<FluentContext> {
+        return this.assertGrant(capGrant('execute'));
+    }
+
+    /**
+     * Connect to a remote host via SSH.
+     * Returns a FluentSshConnection for further operations.
+     */
+    async ssh(host: string): Promise<FluentSshConnection> {
+        this._recordTrace('ssh', 'connect', [host]);
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        const sshApi = this._ctx.use(SshProvider) as any;
+        const conn = await sshApi.connect(host);
+        return new FluentSshConnection(conn, this._options, this._trace);
+    }
+
+    /**
+     * Execute a shell command on the current context.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        this._recordTrace('shell', 'exec', [command]);
+        const shell = this._ctx.use(ShellProvider) as ShellAPI;
+        const result = await shell.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
+    }
+
+    /**
+     * Get the shell provider API for more complex operations.
+     */
+    shell(): ShellAPI {
+        this._recordTrace('shell', 'use', []);
+        return this._ctx.use(ShellProvider) as ShellAPI;
+    }
+
+    private _recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this._options.trace) {
+            this._trace.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
+    }
+}
+
+/**
+ * FluentSshConnection - A wrapper around an SSH connection.
+ * 
+ * Provides chainable methods for remote operations.
+ */
+export class FluentSshConnection {
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    private readonly _conn: any;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    constructor(conn: any, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._conn = conn;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying connection.
+     */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    get connection(): any {
+        return this._conn;
+    }
+
+    /**
+     * Get the host name.
+     */
+    get host(): string {
+        return this._conn.host;
+    }
+
+    /**
+     * Get a FluentContext for the remote host.
+     * Use this to chain further operations on the remote.
+     */
+    get remote(): FluentContext {
+        return new FluentContext(this._conn.context, this._options, this._trace);
+    }
+
+    /**
+     * Execute a command on the remote host.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number; host: string }> {
+        this._recordTrace('ssh', 'exec', [command]);
+        const result = await this._conn.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode, host: result.host };
+    }
+
+    /**
+     * Close the SSH connection.
+     */
+    async close(): Promise<void> {
+        this._recordTrace('ssh', 'close', []);
+        await this._conn.close();
+    }
+
+    private _recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this._options.trace) {
+            this._trace.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
+    }
+}
+
+/**
+ * Create a new FluentContext.
+ * 
+ * @param options - Configuration options
+ * @returns A new FluentContext ready for use
+ * 
+ * @example
+ * // Basic usage
+ * const ctx = createFluentContext();
+ * await ctx.authorize();
+ * await ctx.exec('echo hello');
+ * 
+ * @example
+ * // With tracing for unwrap()
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.ssh('gateway').exec('uptime');
+ * console.log(unwrap(ctx)); // Generates explicit code
+ */
+export function createFluentContext(options: FluentContextOptions = {}): FluentContext {
+    const ctx = createContext();
+    return new FluentContext(ctx as IContext<Grant>, options);
+}
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
new file mode 100644
index 0000000..4b2ece9
--- /dev/null
+++ b/packages/client-fluent/src/index.ts
@@ -0,0 +1,32 @@
+/**
+ * @mset/client-fluent - Public API
+ * 
+ * DX-focused fluent API for infrastructure workflows.
+ * Use this for quick prototyping and troubleshooting.
+ * 
+ * @example
+ * import { createFluentContext, unwrap } from '@mset/client-fluent';
+ * 
+ * // Quick prototyping
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.authorize();
+ * const conn = await ctx.ssh('gateway');
+ * await conn.exec('uptime');
+ * 
+ * // Generate explicit code for production
+ * console.log(unwrap(ctx));
+ */
+
+export {
+    FluentContext,
+    FluentSshConnection,
+    createFluentContext,
+} from './fluent-context.js';
+
+export type {
+    FluentContextOptions,
+    FluentTraceRecord,
+} from './fluent-context.js';
+
+export { unwrap } from './unwrap.js';
+export type { UnwrapOptions } from './unwrap.js';
diff --git a/packages/client-fluent/src/unwrap.ts b/packages/client-fluent/src/unwrap.ts
new file mode 100644
index 0000000..48640a0
--- /dev/null
+++ b/packages/client-fluent/src/unwrap.ts
@@ -0,0 +1,212 @@
+/**
+ * @mset/client-fluent - Unwrap Code Generator
+ * 
+ * Converts fluent API traces into explicit composition code.
+ * This is the "Pit of Success" feature - users learn the underlying API
+ * by seeing what their fluent code translates to.
+ */
+
+import type { FluentContext, FluentTraceRecord } from './fluent-context.js';
+
+/**
+ * Options for the unwrap() function.
+ */
+export interface UnwrapOptions {
+    /** Include comments explaining each step */
+    comments?: boolean;
+    /** Variable name for the initial context */
+    contextName?: string;
+    /** Whether to include imports */
+    includeImports?: boolean;
+}
+
+/**
+ * Generate explicit composition code from a FluentContext's trace.
+ * 
+ * This function takes a FluentContext that was created with `{ trace: true }`
+ * and generates the equivalent explicit composition code that would produce
+ * the same operations.
+ * 
+ * @param ctx - A FluentContext with tracing enabled
+ * @param options - Configuration for code generation
+ * @returns TypeScript code as a string
+ * 
+ * @example
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.authorize();
+ * const conn = await ctx.ssh('gateway');
+ * await conn.exec('uptime');
+ * 
+ * const code = unwrap(ctx);
+ * // Output:
+ * // import { createContext, capGrant } from '@mset/client';
+ * // import { SshProvider } from '@mset/provider-ssh';
+ * // 
+ * // const ctx = createContext();
+ * // const ctx1 = await ctx.assertGrant(capGrant('execute'));
+ * // const ssh = ctx1.use(SshProvider);
+ * // const conn = await ssh.connect('gateway');
+ * // await conn.exec('uptime');
+ */
+export function unwrap(ctx: FluentContext, options: UnwrapOptions = {}): string {
+    const {
+        comments = true,
+        contextName = 'ctx',
+        includeImports = true,
+    } = options;
+
+    const trace = ctx.trace;
+    if (trace.length === 0) {
+        return comments
+            ? '// No operations recorded. Make sure to create FluentContext with { trace: true }'
+            : '';
+    }
+
+    const lines: string[] = [];
+    const imports: Set<string> = new Set();
+    const providerImports: Map<string, string> = new Map();
+
+    // Collect required imports
+    for (const record of trace) {
+        if (record.providerName === 'context') {
+            imports.add('createContext');
+            if (record.method === 'assertGrant') {
+                imports.add('capGrant');
+            }
+        } else if (record.providerName === 'ssh') {
+            providerImports.set('@mset/provider-ssh', 'SshProvider');
+        } else if (record.providerName === 'shell') {
+            providerImports.set('@mset/provider-shell', 'ShellProvider');
+        }
+    }
+
+    // Generate imports
+    if (includeImports) {
+        if (imports.size > 0) {
+            lines.push(`import { ${Array.from(imports).join(', ')} } from '@mset/client';`);
+        }
+        for (const [pkg, provider] of providerImports) {
+            lines.push(`import { ${provider} } from '${pkg}';`);
+        }
+        if (imports.size > 0 || providerImports.size > 0) {
+            lines.push('');
+        }
+    }
+
+    // Track variable names
+    let ctxCounter = 0;
+    let currentContext = contextName;
+    const varNames: Map<string, string> = new Map();
+
+    // Generate context creation
+    if (comments) {
+        lines.push('// Create the initial context');
+    }
+    lines.push(`const ${contextName} = createContext();`);
+
+    // Generate operations
+    for (const record of trace) {
+        if (record.providerName === 'context') {
+            if (record.method === 'assertGrant') {
+                ctxCounter++;
+                const newCtx = `${contextName}${ctxCounter}`;
+                const grantArg = formatArg(record.args[0]);
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Assert grant for execution capability');
+                }
+                lines.push(`const ${newCtx} = await ${currentContext}.assertGrant(${grantArg});`);
+                currentContext = newCtx;
+            }
+        } else if (record.providerName === 'ssh') {
+            if (record.method === 'connect') {
+                const host = record.args[0] as string;
+                if (!varNames.has('ssh')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach SSH provider');
+                    }
+                    lines.push(`const ssh = ${currentContext}.use(SshProvider);`);
+                    varNames.set('ssh', 'ssh');
+                }
+                if (comments) {
+                    lines.push('');
+                    lines.push(`// Connect to remote host: ${host}`);
+                }
+                lines.push(`const conn = await ssh.connect('${host}');`);
+                varNames.set('conn', 'conn');
+            } else if (record.method === 'exec') {
+                const cmd = record.args[0] as string;
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Execute command on remote');
+                }
+                lines.push(`await conn.exec('${escapeString(cmd)}');`);
+            } else if (record.method === 'close') {
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Close the SSH connection');
+                }
+                lines.push('await conn.close();');
+            }
+        } else if (record.providerName === 'shell') {
+            if (record.method === 'use') {
+                if (!varNames.has('shell')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach Shell provider');
+                    }
+                    lines.push(`const shell = ${currentContext}.use(ShellProvider);`);
+                    varNames.set('shell', 'shell');
+                }
+            } else if (record.method === 'exec') {
+                const cmd = record.args[0] as string;
+                if (!varNames.has('shell')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach Shell provider');
+                    }
+                    lines.push(`const shell = ${currentContext}.use(ShellProvider);`);
+                    varNames.set('shell', 'shell');
+                }
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Execute shell command');
+                }
```

</details>

---

### Commit: `63562e8`

**Message**: feat: enhance agent usability with provider discovery and rich errors

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:25:29 2025 +0000

feat: enhance agent usability with provider discovery and rich errors

- Added `ProviderMeta` and registry functions to `@mset/extension-registry` for programmatic provider discovery.
- Refactored `@mset/client` to register standard providers via metadata in `src/providers.ts` and extensions in `src/extensions.ts`. This allows agents to discover capabilities (via `listProviders`) without forcing installation of unused packages.
- Updated `@mset/context` to throw `AgentDiagnosticError` on grant assertion failures, providing actionable suggestions to agents.
- Added `AGENTS.md` as a comprehensive user manual for agents, explaining the "Trace by Default" philosophy and discovery mechanisms.
- Added tests for registry and diagnostic errors.


 AGENTS.md                         | 20 +++++++++
 packages/client/src/extensions.ts | 27 ++++++++++++
 packages/client/src/index.ts      | 89 +++------------------------------------
 packages/client/src/providers.ts  | 65 ++++++++++++++++++++++++++++
 4 files changed, 118 insertions(+), 83 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/AGENTS.md b/AGENTS.md
index dbc3b22..3567444 100644
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -2,6 +2,26 @@
 
 Welcome, Agent. This document is your primary guide to interacting with the Project-MSET 01 infrastructure client. It is designed to help you discover capabilities, understand the philosophy, and resolve errors autonomously.
 
+## Mental Model: Grants and Context
+
+Think of `Context` as your "User Session".
+Think of `Grant` as a "Permission".
+
+By default, a fresh Context has **no permissions**. It cannot execute real commands. It can only "Trace" (log what it *would* do).
+
+To do real work, you must:
+1.  **Prove** you have a permission (e.g., check an environment variable).
+2.  **Assert** that permission to the Context (`assertGrant`).
+3.  **Use** the upgraded Context.
+
+```
+Context (Trace Only)
+  ↓
+  + Grant('execute')
+  ↓
+RealContext (Can Execute)
+```
+
 ## Core Philosophy
 
 1.  **Trace by Default**: All operations start in "Trace Mode". No side effects occur until you explicitly authorize them.
diff --git a/packages/client/src/extensions.ts b/packages/client/src/extensions.ts
new file mode 100644
index 0000000..38d5409
--- /dev/null
+++ b/packages/client/src/extensions.ts
@@ -0,0 +1,27 @@
+import { registerExtension } from '@mset/extension-registry';
+
+/**
+ * Auto-register built-in extensions for discovery.
+ */
+export function registerBuiltInExtensions() {
+    registerExtension({
+        name: 'topology',
+        description: 'Resolves spawn requests via topology graph lookup',
+        package: '@mset/context-topology',
+        handles: ['spawn'],
+    });
+
+    registerExtension({
+        name: 'secrets',
+        description: 'Resolves secrets via configured providers',
+        package: '@mset/context-secrets',
+        handles: ['secret'],
+    });
+
+    registerExtension({
+        name: 'prod-guard',
+        description: 'Blocks dangerous operations in production environments',
+        package: '@mset/prod-guard',
+        handles: ['beforeUse'],
+    });
+}
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index a57e69e..c454339 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -15,89 +15,12 @@
 // When you import from @mset/client, everything is ready to go
 // ============================================================================
 
-import { registerExtension, registerProvider } from '@mset/extension-registry';
-
-// Auto-register built-in extensions for discovery
-registerExtension({
-    name: 'topology',
-    description: 'Resolves spawn requests via topology graph lookup',
-    package: '@mset/context-topology',
-    handles: ['spawn'],
-});
-
-registerExtension({
-    name: 'secrets',
-    description: 'Resolves secrets via configured providers',
-    package: '@mset/context-secrets',
-    handles: ['secret'],
-});
-
-registerExtension({
-    name: 'prod-guard',
-    description: 'Blocks dangerous operations in production environments',
-    package: '@mset/prod-guard',
-    handles: ['beforeUse'],
-});
-
-// Auto-register standard providers for discovery
-// Note: We don't import the provider packages here to keep the core light.
-// This is just metadata so agents know what to install.
-
-registerProvider({
-    name: 'ansible',
-    description: 'Execute Ansible playbooks via ansible-playbook CLI',
-    package: '@mset/provider-ansible',
-    usageExample: `import { AnsibleProvider } from '@mset/provider-ansible';\nconst ansible = ctx.use(AnsibleProvider);`,
-});
-
-registerProvider({
-    name: 'docker-compose',
-    description: 'Manage containers via docker-compose CLI',
-    package: '@mset/provider-docker-compose',
-    usageExample: `import { DockerComposeProvider } from '@mset/provider-docker-compose';\nconst compose = ctx.use(DockerComposeProvider);`,
-});
-
-registerProvider({
-    name: 'kubernetes',
-    description: 'Manage Kubernetes resources via kubectl',
-    package: '@mset/provider-kubernetes',
-    usageExample: `import { KubernetesProvider } from '@mset/provider-kubernetes';\nconst k8s = ctx.use(KubernetesProvider);`,
-});
-
-registerProvider({
-    name: 'terraform',
-    description: 'Manage infrastructure via Terraform CLI',
-    package: '@mset/provider-terraform',
-    usageExample: `import { TerraformProvider } from '@mset/provider-terraform';\nconst tf = ctx.use(TerraformProvider);`,
-});
-
-registerProvider({
-    name: 'ssh',
-    description: 'Execute remote commands via SSH',
-    package: '@mset/provider-ssh',
-    usageExample: `import { SshProvider } from '@mset/provider-ssh';\nconst ssh = ctx.use(SshProvider);`,
-});
-
-registerProvider({
-    name: 'shell',
-    description: 'Execute local shell commands',
-    package: '@mset/provider-shell',
-    usageExample: `import { ShellProvider } from '@mset/provider-shell';\nconst shell = ctx.use(ShellProvider);`,
-});
-
-registerProvider({
-    name: 'tailscale',
-    description: 'Manage Tailscale network connections',
-    package: '@mset/provider-tailscale',
-    usageExample: `import { TailscaleProvider } from '@mset/provider-tailscale';\nconst ts = ctx.use(TailscaleProvider);`,
-});
-
-registerProvider({
-    name: 'fs',
-    description: 'FileSystem operations',
-    package: '@mset/provider-fs',
-    usageExample: `import { FsProvider } from '@mset/provider-fs';\nconst fs = ctx.use(FsProvider);`,
-});
+import { registerBuiltInExtensions } from './extensions.js';
+import { registerStandardProviders } from './providers.js';
+
+// Execute side effects
+registerBuiltInExtensions();
+registerStandardProviders();
 
 // ============================================================================
 // Layer 0: Primitives
diff --git a/packages/client/src/providers.ts b/packages/client/src/providers.ts
new file mode 100644
index 0000000..85b2ae3
--- /dev/null
+++ b/packages/client/src/providers.ts
@@ -0,0 +1,65 @@
+import { registerProvider } from '@mset/extension-registry';
+
+/**
+ * Auto-register standard providers for discovery.
+ *
+ * Note: We don't import the provider packages here to keep the core light.
+ * This is just metadata so agents know what to install.
+ */
+export function registerStandardProviders() {
+    registerProvider({
+        name: 'ansible',
+        description: 'Execute Ansible playbooks via ansible-playbook CLI',
+        package: '@mset/provider-ansible',
+        usageExample: `import { AnsibleProvider } from '@mset/provider-ansible';\nconst ansible = ctx.use(AnsibleProvider);`,
+    });
+
+    registerProvider({
+        name: 'docker-compose',
+        description: 'Manage containers via docker-compose CLI',
+        package: '@mset/provider-docker-compose',
+        usageExample: `import { DockerComposeProvider } from '@mset/provider-docker-compose';\nconst compose = ctx.use(DockerComposeProvider);`,
+    });
+
+    registerProvider({
+        name: 'kubernetes',
+        description: 'Manage Kubernetes resources via kubectl',
+        package: '@mset/provider-kubernetes',
+        usageExample: `import { KubernetesProvider } from '@mset/provider-kubernetes';\nconst k8s = ctx.use(KubernetesProvider);`,
+    });
+
+    registerProvider({
+        name: 'terraform',
+        description: 'Manage infrastructure via Terraform CLI',
+        package: '@mset/provider-terraform',
+        usageExample: `import { TerraformProvider } from '@mset/provider-terraform';\nconst tf = ctx.use(TerraformProvider);`,
+    });
+
+    registerProvider({
+        name: 'ssh',
+        description: 'Execute remote commands via SSH',
+        package: '@mset/provider-ssh',
+        usageExample: `import { SshProvider } from '@mset/provider-ssh';\nconst ssh = ctx.use(SshProvider);`,
+    });
+
+    registerProvider({
+        name: 'shell',
+        description: 'Execute local shell commands',
+        package: '@mset/provider-shell',
+        usageExample: `import { ShellProvider } from '@mset/provider-shell';\nconst shell = ctx.use(ShellProvider);`,
+    });
+
+    registerProvider({
+        name: 'tailscale',
+        description: 'Manage Tailscale network connections',
+        package: '@mset/provider-tailscale',
+        usageExample: `import { TailscaleProvider } from '@mset/provider-tailscale';\nconst ts = ctx.use(TailscaleProvider);`,
+    });
+
+    registerProvider({
+        name: 'fs',
+        description: 'FileSystem operations',
+        package: '@mset/provider-fs',
+        usageExample: `import { FsProvider } from '@mset/provider-fs';\nconst fs = ctx.use(FsProvider);`,
+    });
+}
```

</details>

---

### Commit: `a507c31`

**Message**: feat: enhance agent usability with provider discovery and rich errors

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:15:48 2025 +0000

feat: enhance agent usability with provider discovery and rich errors

- Added `ProviderMeta`, `registerProvider`, `listProviders`, and `describeProvider` to `@mset/extension-registry` for programmatic provider discovery.
- Updated `@mset/client` to register metadata for standard providers (Ansible, Docker, Kubernetes, etc.) so agents can discover them without installation.
- Improved error handling in `@mset/context` to throw rich `AgentDiagnosticError` on grant assertion failures, providing actionable suggestions.
- Added `AGENTS.md` as a comprehensive user manual for agents, covering philosophy, discovery, and safety.
- Added tests for provider registry and diagnostic errors.


 AGENTS.md                                          | 101 +++++++++++++++++++++
 packages/client/src/index.ts                       |  67 +++++++++++++-
 packages/context/src/impl.ts                       |  14 ++-
 packages/context/tests/diagnostics.test.ts         |  19 ++++
 packages/extension-registry/src/index.ts           |   5 +-
 packages/extension-registry/src/registry.ts        |  45 +++++++++
 packages/extension-registry/tests/registry.test.ts |  39 ++++++++
 7 files changed, 286 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/AGENTS.md b/AGENTS.md
new file mode 100644
index 0000000..dbc3b22
--- /dev/null
+++ b/AGENTS.md
@@ -0,0 +1,101 @@
+# Agent User Manual
+
+Welcome, Agent. This document is your primary guide to interacting with the Project-MSET 01 infrastructure client. It is designed to help you discover capabilities, understand the philosophy, and resolve errors autonomously.
+
+## Core Philosophy
+
+1.  **Trace by Default**: All operations start in "Trace Mode". No side effects occur until you explicitly authorize them.
+2.  **Opt-In Architecture**: You start with a minimal Context. You must add grants (Capabilities, Secrets) to do anything useful.
+3.  **Discovery**: You can programmatically discover what tools (Extensions and Providers) are available.
+
+## Quick Start
+
+```typescript
+import { createContext, capGrant, listExtensions, listProviders } from '@mset/client';
+import { ShellProvider } from '@mset/provider-shell'; // Example provider
+
+// 1. Create a Context (Safe, Trace Mode)
+const ctx = createContext();
+
+// 2. Discover what you can do
+const extensions = listExtensions();
+const providers = listProviders();
+
+// 3. Authorize Execution (if needed)
+// NOTE: By default, you are in Trace Mode. To run real commands, you need 'execute' capability.
+const realCtx = await ctx.assertGrant(capGrant('execute'));
+
+// 4. Use a Provider
+// Providers attach to the context and give you an API.
+// If you use 'ctx' (Trace Mode), the provider returns a mock/trace object.
+// If you use 'realCtx' (Execute Mode), the provider returns the real object.
+const shell = realCtx.use(ShellProvider);
+await shell.exec('echo "Hello World"');
+```
+
+## Discovery
+
+### Extensions
+Extensions provide core behaviors like Topology awareness or Secret resolution.
+Use `listExtensions()` to see what is loaded.
+
+```typescript
+import { listExtensions } from '@mset/client';
+
+const exts = listExtensions();
+console.log(exts);
+// Output: [{ name: 'topology', ... }, { name: 'secrets', ... }]
+```
+
+### Providers
+Providers are adapters for specific tools (Docker, AWS, Ansible, etc.).
+Use `listProviders()` to find the right package to install or import.
+
+```typescript
+import { listProviders } from '@mset/client';
+
+const providers = listProviders();
+// Output: [{ name: 'docker-compose', package: '@mset/provider-docker-compose', ... }]
+```
+
+**Common Providers:**
+-   `@mset/provider-shell`: Local shell execution
+-   `@mset/provider-ssh`: Remote SSH execution
+-   `@mset/provider-docker-compose`: Docker container management
+-   `@mset/provider-terraform`: Terraform plan/apply
+-   `@mset/provider-kubernetes`: Kubectl operations
+
+## Error Handling
+
+If you encounter an `AgentDiagnosticError`, read the `diagnostics` property carefully. It contains structured information to help you fix the problem.
+
+```typescript
+try {
+    await ctx.spawn('unknown-node');
+} catch (error) {
+    if (error.name === 'AgentDiagnosticError') {
+        console.log(error.diagnostics.suggestions);
+        // ["Ensure a TopologyExtension is registered...", "Use listExtensions()..."]
+    }
+}
+```
+
+### Common Errors
+
+**1. "Grant assertion failed"**
+-   **Cause**: You tried to `assertGrant` (e.g., for a secret) but the validator failed.
+-   **Fix**: Check if the environment variable or condition exists.
+
+**2. "Provider returned trace object" (Silent)**
+-   **Cause**: You called `ctx.use(Provider)` on a context *without* the `execute` capability.
+-   **Fix**: Call `await ctx.assertGrant(capGrant('execute'))` to get a Real context, then use the provider on *that* context.
+
+**3. "No extension handled spawn"**
+-   **Cause**: You called `ctx.spawn('node-id')` but no extension (like Topology) knew about that node.
+-   **Fix**: Ensure `context-topology` is registered and the graph contains the node.
+
+## Best Practices
+
+1.  **Check Capabilities**: Before running a command, check `ctx.capabilities` to see if you are in Trace or Execute mode.
+2.  **Use Trace Mode First**: Run your plan in Trace mode (`ctx`) first. If the output looks correct, then upgrade to Real mode (`realCtx`).
+3.  **Read Diagnostics**: The system tries to help you. Read the error messages!
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index 18ca502..a57e69e 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -15,7 +15,7 @@
 // When you import from @mset/client, everything is ready to go
 // ============================================================================
 
-import { registerExtension } from '@mset/extension-registry';
+import { registerExtension, registerProvider } from '@mset/extension-registry';
 
 // Auto-register built-in extensions for discovery
 registerExtension({
@@ -39,6 +39,66 @@ registerExtension({
     handles: ['beforeUse'],
 });
 
+// Auto-register standard providers for discovery
+// Note: We don't import the provider packages here to keep the core light.
+// This is just metadata so agents know what to install.
+
+registerProvider({
+    name: 'ansible',
+    description: 'Execute Ansible playbooks via ansible-playbook CLI',
+    package: '@mset/provider-ansible',
+    usageExample: `import { AnsibleProvider } from '@mset/provider-ansible';\nconst ansible = ctx.use(AnsibleProvider);`,
+});
+
+registerProvider({
+    name: 'docker-compose',
+    description: 'Manage containers via docker-compose CLI',
+    package: '@mset/provider-docker-compose',
+    usageExample: `import { DockerComposeProvider } from '@mset/provider-docker-compose';\nconst compose = ctx.use(DockerComposeProvider);`,
+});
+
+registerProvider({
+    name: 'kubernetes',
+    description: 'Manage Kubernetes resources via kubectl',
+    package: '@mset/provider-kubernetes',
+    usageExample: `import { KubernetesProvider } from '@mset/provider-kubernetes';\nconst k8s = ctx.use(KubernetesProvider);`,
+});
+
+registerProvider({
+    name: 'terraform',
+    description: 'Manage infrastructure via Terraform CLI',
+    package: '@mset/provider-terraform',
+    usageExample: `import { TerraformProvider } from '@mset/provider-terraform';\nconst tf = ctx.use(TerraformProvider);`,
+});
+
+registerProvider({
+    name: 'ssh',
+    description: 'Execute remote commands via SSH',
+    package: '@mset/provider-ssh',
+    usageExample: `import { SshProvider } from '@mset/provider-ssh';\nconst ssh = ctx.use(SshProvider);`,
+});
+
+registerProvider({
+    name: 'shell',
+    description: 'Execute local shell commands',
+    package: '@mset/provider-shell',
+    usageExample: `import { ShellProvider } from '@mset/provider-shell';\nconst shell = ctx.use(ShellProvider);`,
+});
+
+registerProvider({
+    name: 'tailscale',
+    description: 'Manage Tailscale network connections',
+    package: '@mset/provider-tailscale',
+    usageExample: `import { TailscaleProvider } from '@mset/provider-tailscale';\nconst ts = ctx.use(TailscaleProvider);`,
+});
+
+registerProvider({
+    name: 'fs',
+    description: 'FileSystem operations',
+    package: '@mset/provider-fs',
+    usageExample: `import { FsProvider } from '@mset/provider-fs';\nconst fs = ctx.use(FsProvider);`,
+});
+
 // ============================================================================
 // Layer 0: Primitives
 // ============================================================================
@@ -114,6 +174,9 @@ export {
     listExtensions,
     describeExtension,
     hasExtension,
+    registerProvider,
+    listProviders,
+    describeProvider,
     clearRegistry,
 } from '@mset/extension-registry';
-export type { ExtensionMeta } from '@mset/extension-registry';
+export type { ExtensionMeta, ProviderMeta } from '@mset/extension-registry';
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 781dc72..949cf61 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -132,7 +132,19 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         if (validator) {
             const isValid = await validator();
             if (!isValid) {
-                throw new Error(`Grant assertion failed for: ${JSON.stringify(grant)}`);
+                throw new AgentDiagnosticError(`Grant assertion failed`, {
+                    operation: 'assertGrant',
+                    attempted: [JSON.stringify(grant)],
+                    suggestions: [
+                        'Verify that the required conditions for this grant are met',
+                        'Check environment variables if this is a secret or capability grant',
+                        'Ensure you are in the correct execution context',
+                    ],
+                    context: {
+                        grant,
+                        contextId: this.id,
+                    },
+                });
             }
         }
 
diff --git a/packages/context/tests/diagnostics.test.ts b/packages/context/tests/diagnostics.test.ts
new file mode 100644
index 0000000..995c549
--- /dev/null
+++ b/packages/context/tests/diagnostics.test.ts
@@ -0,0 +1,19 @@
+
+import { describe, it, expect } from "vitest";
+import { ContextImpl } from "../src/impl.js";
+import { AgentDiagnosticError } from "@mset/agent-errors";
+
+describe("Agent Diagnostic Errors", () => {
+    it("should throw AgentDiagnosticError on assertGrant failure", async () => {
+        const ctx = new ContextImpl([]);
+
+        try {
+            await ctx.assertGrant({} as any, async () => false);
+            expect.fail("Should have thrown");
+        } catch (error: any) {
+            expect(error).toBeInstanceOf(AgentDiagnosticError);
+            expect(error.diagnostics.operation).toBe("assertGrant");
+            expect(error.diagnostics.suggestions.length).toBeGreaterThan(0);
+        }
+    });
+});
diff --git a/packages/extension-registry/src/index.ts b/packages/extension-registry/src/index.ts
index d1c8251..88a5587 100644
--- a/packages/extension-registry/src/index.ts
+++ b/packages/extension-registry/src/index.ts
@@ -11,7 +11,10 @@ export {
     listExtensions,
     describeExtension,
     hasExtension,
+    registerProvider,
+    listProviders,
+    describeProvider,
     clearRegistry,
 } from './registry.js';
 
-export type { ExtensionMeta } from './registry.js';
+export type { ExtensionMeta, ProviderMeta } from './registry.js';
diff --git a/packages/extension-registry/src/registry.ts b/packages/extension-registry/src/registry.ts
index 6abee57..e591951 100644
--- a/packages/extension-registry/src/registry.ts
+++ b/packages/extension-registry/src/registry.ts
@@ -19,7 +19,22 @@ export interface ExtensionMeta {
     handles: ('spawn' | 'secret' | 'beforeUse')[];
 }
 
+/**
+ * Metadata about a provider for programmatic discovery
+ */
+export interface ProviderMeta {
+    /** Unique provider name (e.g., 'docker', 'aws') */
+    name: string;
+    /** Human-readable description */
+    description: string;
+    /** NPM package that provides this provider */
+    package: string;
+    /** Example usage or capabilities */
+    usageExample?: string;
+}
+
 const extensionRegistry = new Map<string, ExtensionMeta>();
+const providerRegistry = new Map<string, ProviderMeta>();
 
 /**
  * Register an extension for programmatic discovery.
@@ -67,9 +82,39 @@ export function hasExtension(name: string): boolean {
     return extensionRegistry.has(name);
 }
 
+/**
+ * Register a provider for programmatic discovery.
+ *
+ * @example
+ * registerProvider({
+ *     name: 'docker',
+ *     description: 'Docker Compose orchestration',
+ *     package: '@mset/provider-docker-compose',
+ * });
+ */
+export function registerProvider(meta: ProviderMeta): void {
+    providerRegistry.set(meta.name, meta);
+}
+
+/**
+ * List all registered providers.
+ * Useful for agents to discover what providers are available to install/use.
+ */
+export function listProviders(): ProviderMeta[] {
+    return Array.from(providerRegistry.values());
+}
+
+/**
+ * Get metadata for a specific provider by name.
+ */
+export function describeProvider(name: string): ProviderMeta | undefined {
+    return providerRegistry.get(name);
+}
+
 /**
  * Clear the registry (useful for testing)
  */
 export function clearRegistry(): void {
     extensionRegistry.clear();
+    providerRegistry.clear();
 }
diff --git a/packages/extension-registry/tests/registry.test.ts b/packages/extension-registry/tests/registry.test.ts
index 6d6cdbe..2cbca7e 100644
--- a/packages/extension-registry/tests/registry.test.ts
+++ b/packages/extension-registry/tests/registry.test.ts
@@ -8,6 +8,9 @@ import {
     listExtensions,
     describeExtension,
     hasExtension,
+    registerProvider,
+    listProviders,
+    describeProvider,
     clearRegistry,
 } from '../src/index.js';
 
@@ -94,6 +97,42 @@ describe('Extension Registry', () => {
         });
     });
 
+    describe('Provider Registry', () => {
+        it('should register and list providers', () => {
+            registerProvider({
+                name: 'my-provider',
+                description: 'A test provider',
+                package: '@test/provider',
+            });
+
+            const providers = listProviders();
+            expect(providers.length).toBe(1);
+            expect(providers[0].name).toBe('my-provider');
+        });
+
+        it('should describe provider', () => {
+            registerProvider({
+                name: 'my-provider',
+                description: 'A test provider',
+                package: '@test/provider',
+            });
+
+            const meta = describeProvider('my-provider');
+            expect(meta).toBeDefined();
+            expect(meta?.name).toBe('my-provider');
+        });
+
+        it('should clear providers on clearRegistry', () => {
+            registerProvider({
+                name: 'p1',
+                description: 'd',
+                package: 'p',
+            });
+            clearRegistry();
+            expect(listProviders().length).toBe(0);
+        });
+    });
+
     describe('clearRegistry()', () => {
         it('should remove all extensions', () => {
             registerExtension({
```

</details>

---

### Commit: `6917f4c`

**Message**: feat: add topology graph for infrastructure discovery

```
Author: MSET Agent
Date: Sat Dec 20 13:46:10 2025 -0700

feat: add topology graph for infrastructure discovery

Living Graph Engine:
- TopologyGraph: Tracks nodes and edges in infrastructure
- TopologyLoader: Seeds graph from YAML configuration
- TopologyNavigator: Finds paths between any two nodes

Capabilities:
- Auto-discovery of network topology
- Path finding through jump boxes and tunnels
- Event emission for topology changes

Philosophy: The graph knows how to reach any node,
operators don't need to remember the path.


 packages/client-impl/src/topology/events.ts     | 273 +++++++++++++++++
 packages/client-impl/src/topology/graph.ts      | 149 ++++++++++
 packages/client-impl/src/topology/index.ts      | 188 ++++++++++++
 packages/client-impl/src/topology/loader.ts     | 179 +++++++++++
 packages/client-impl/src/topology/navigator.ts  |  61 ++++
 packages/client-impl/src/topology/types.ts      |  45 +++
 packages/client-impl/src/topology/validation.ts | 379 ++++++++++++++++++++++++
 7 files changed, 1274 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/topology/events.ts b/packages/client-impl/src/topology/events.ts
new file mode 100644
index 0000000..401cc76
--- /dev/null
+++ b/packages/client-impl/src/topology/events.ts
@@ -0,0 +1,273 @@
+/**
+ * Graph Events - Automatic topology updates from command mutations
+ * 
+ * Detects infrastructure-changing commands (docker run, tailscale up, etc.)
+ * and automatically updates the topology graph.
+ * 
+ * @example
+ * ```typescript
+ * // Enable graph events on a node
+ * const observer = new GraphEventObserver(graph);
+ * observer.observe(node);
+ * 
+ * // When node.exec('docker run redis') is called,
+ * // a new 'redis' docker node is added to the graph
+ * ```
+ */
+
+import { TopologyNode, TopologyEdge, NodeType, ConnectionMethod, ResourceId } from '@mset/client-api';
+import { TopologyGraph } from './graph';
+
+/**
+ * Types of graph events that can be emitted.
+ */
+export type GraphEventType =
+    | 'node:created'
+    | 'node:removed'
+    | 'edge:created'
+    | 'edge:removed'
+    | 'topology:changed';
+
+/**
+ * A graph event with payload.
+ */
+export interface GraphEvent {
+    type: GraphEventType;
+    timestamp: Date;
+    source: ResourceId;
+    payload: {
+        node?: TopologyNode;
+        edge?: TopologyEdge;
+        command?: string;
+    };
+}
+
+/**
+ * Listener for graph events.
+ */
+export type GraphEventListener = (event: GraphEvent) => void;
+
+/**
+ * Command pattern that triggers a graph mutation.
+ */
+export interface CommandPattern {
+    /** Regex to match the command */
+    pattern: RegExp;
+
+    /** Extract the new node/edge info from the command */
+    extract: (match: RegExpMatchArray, parentId: ResourceId) => {
+        node?: Omit<TopologyNode, 'id'> & { id?: ResourceId };
+        edge?: Omit<TopologyEdge, 'from' | 'to'> & { from?: ResourceId; to?: ResourceId };
+    };
+}
+
+/**
+ * Built-in patterns for common infrastructure commands.
+ */
+export const BUILTIN_PATTERNS: CommandPattern[] = [
+    // docker run --name <name> ...
+    {
+        pattern: /docker\s+run\s+.*--name[=\s]+([^\s]+)/,
+        extract: (match, parentId) => ({
+            node: {
+                id: match[1]!,
+                type: 'docker' as NodeType,
+                parent: parentId,
+                name: match[1]
+            },
+            edge: {
+                method: 'docker' as ConnectionMethod,
+                cost: 1,
+                params: { name: match[1] }
+            }
+        })
+    },
+    // docker compose up (creates multiple containers)
+    {
+        pattern: /docker\s+compose\s+up/,
+        extract: () => ({
+            // Compose is harder - would need to parse docker-compose.yml
+            // For now, just emit a topology:changed event
+        })
+    },
+    // tailscale up
+    {
+        pattern: /tailscale\s+up.*--hostname[=\s]+([^\s]+)/,
+        extract: (match, parentId) => ({
+            node: {
+                id: `tailscale:${match[1]}`,
+                type: 'tailscale' as NodeType,
+                parent: parentId,
+                name: match[1],
+                metadata: { hostname: match[1] }
+            }
+        })
+    },
+    // pct start <id> (LXC start)
+    {
+        pattern: /pct\s+start\s+(\d+)/,
+        extract: (match, parentId) => ({
+            node: {
+                id: `lxc:${match[1]}`,
+                type: 'lxc' as NodeType,
+                parent: parentId,
+                name: `LXC ${match[1]}`
+            },
+            edge: {
+                method: 'lxc' as ConnectionMethod,
+                cost: 1,
+                params: { id: parseInt(match[1]!) }
+            }
+        })
+    }
+];
+
+/**
+ * Observable wrapper that detects mutations and updates the graph.
+ */
+export class GraphEventEmitter {
+    private listeners: Map<GraphEventType | '*', GraphEventListener[]> = new Map();
+    private patterns: CommandPattern[] = [...BUILTIN_PATTERNS];
+
+    constructor(private graph: TopologyGraph) { }
+
+    /**
+     * Add a custom pattern for command detection.
+     */
+    addPattern(pattern: CommandPattern): void {
+        this.patterns.push(pattern);
+    }
+
+    /**
+     * Subscribe to graph events.
+     */
+    on(type: GraphEventType | '*', listener: GraphEventListener): () => void {
+        const listeners = this.listeners.get(type) || [];
+        listeners.push(listener);
+        this.listeners.set(type, listeners);
+
+        // Return unsubscribe function
+        return () => {
+            const current = this.listeners.get(type) || [];
+            this.listeners.set(type, current.filter(l => l !== listener));
+        };
+    }
+
+    /**
+     * Emit a graph event to all listeners.
+     */
+    private emit(event: GraphEvent): void {
+        // Notify specific listeners
+        const specific = this.listeners.get(event.type) || [];
+        for (const listener of specific) {
+            listener(event);
+        }
+
+        // Notify wildcard listeners
+        const wildcard = this.listeners.get('*') || [];
+        for (const listener of wildcard) {
+            listener(event);
+        }
+    }
+
+    /**
+     * Process a command and detect mutations.
+     * Called after command execution to update the graph.
+     */
+    processCommand(command: string, sourceNode: ResourceId): void {
+        for (const pattern of this.patterns) {
+            const match = command.match(pattern.pattern);
+            if (match) {
+                const { node, edge } = pattern.extract(match, sourceNode);
+
+                if (node && node.id) {
+                    // Add node to graph
+                    this.graph.addNode({
+                        id: node.id,
+                        type: node.type,
+                        parent: node.parent,
+                        name: node.name,
+                        metadata: node.metadata
+                    });
+
+                    this.emit({
+                        type: 'node:created',
+                        timestamp: new Date(),
+                        source: sourceNode,
+                        payload: {
+                            node: this.graph.getNode(node.id),
+                            command
+                        }
+                    });
+
+                    // Add edge if specified
+                    if (edge && node.parent) {
+                        this.graph.addEdge({
+                            from: node.parent,
+                            to: node.id,
+                            method: edge.method,
+                            cost: edge.cost ?? 1,
+                            params: edge.params
+                        });
+
+                        this.emit({
+                            type: 'edge:created',
+                            timestamp: new Date(),
+                            source: sourceNode,
+                            payload: { command }
+                        });
+                    }
+
+                    // Also emit general change event
+                    this.emit({
+                        type: 'topology:changed',
+                        timestamp: new Date(),
+                        source: sourceNode,
+                        payload: { command }
+                    });
+                }
+
+                break; // Only match first pattern
+            }
+        }
+    }
+
+    /**
+     * Detect node removal from commands like docker rm, pct destroy.
+     */
+    processRemovalCommand(command: string, sourceNode: ResourceId): void {
+        // docker rm <name>
+        const dockerRm = command.match(/docker\s+rm\s+(-f\s+)?([^\s]+)/);
+        if (dockerRm) {
+            const name = dockerRm[2]!;
+            this.graph.removeNode(name);
+            this.emit({
+                type: 'node:removed',
+                timestamp: new Date(),
+                source: sourceNode,
+                payload: { command }
+            });
+            return;
+        }
+
+        // pct destroy <id>
+        const pctDestroy = command.match(/pct\s+destroy\s+(\d+)/);
+        if (pctDestroy) {
+            const id = `lxc:${pctDestroy[1]}`;
+            this.graph.removeNode(id);
+            this.emit({
+                type: 'node:removed',
+                timestamp: new Date(),
+                source: sourceNode,
+                payload: { command }
+            });
+        }
+    }
+}
+
+/**
+ * Create a graph event emitter for a topology graph.
+ */
+export function createGraphEventEmitter(graph: TopologyGraph): GraphEventEmitter {
+    return new GraphEventEmitter(graph);
+}
diff --git a/packages/client-impl/src/topology/graph.ts b/packages/client-impl/src/topology/graph.ts
new file mode 100644
index 0000000..c4dde77
--- /dev/null
+++ b/packages/client-impl/src/topology/graph.ts
@@ -0,0 +1,149 @@
+import { TopologyConfig, ConnectionMethod } from '@mset/client-api';
+import { GraphNode, GraphEdge, GraphPath, NodeId } from './types';
+
+export class TopologyGraph {
+    private nodes: Map<NodeId, GraphNode> = new Map();
+    private edges: Map<NodeId, GraphEdge[]> = new Map();
+
+    private pathCache: Map<string, GraphPath> = new Map();
+
+    public addNode(node: GraphNode): void {
+        this.nodes.set(node.id, node);
+        this.invalidateCache();
+    }
+
+    public getNode(nodeId: NodeId): GraphNode | undefined {
+        return this.nodes.get(nodeId);
+    }
+
+    public addEdge(edge: GraphEdge): void {
+        let edges = this.edges.get(edge.from);
+        if (!edges) {
+            edges = [];
+            this.edges.set(edge.from, edges);
+        }
+        edges.push(edge);
+        this.invalidateCache();
+    }
+
+    /**
+     * Find a path from startNode to endNode using BFS.
+     * In a real implementation, this might use Dijkstra for weighted paths.
+     */
+    public findPath(startNodeId: NodeId, endNodeId: NodeId): GraphPath | null {
+        const cacheKey = `${startNodeId}->${endNodeId}`;
+        if (this.pathCache.has(cacheKey)) {
+            return this.pathCache.get(cacheKey) ?? null;
+        }
+
+        if (!this.nodes.has(startNodeId) || !this.nodes.has(endNodeId)) {
+            return null;
+        }
+
+        const queue: { id: NodeId; path: GraphPath }[] = [{ id: startNodeId, path: [] }];
+        const visited = new Set<NodeId>();
+
+        while (queue.length > 0) {
+            const next = queue.shift();
+            if (!next) break;
+            const { id, path } = next;
+
+            if (id === endNodeId) {
+                this.pathCache.set(cacheKey, path);
+                return path;
+            }
+
+            if (visited.has(id)) {
+                continue;
+            }
+            visited.add(id);
+
+            const neighbors = this.edges.get(id) || [];
+            for (const edge of neighbors) {
+                if (!visited.has(edge.to)) {
+                    queue.push({
+                        id: edge.to,
+                        path: [...path, edge]
+                    });
+                }
+            }
+        }
+
+        return null;
+    }
+
+    public invalidateCache(): void {
+        this.pathCache.clear();
+        // console.log('[TopologyGraph] Cache invalidated');
+    }
+
+    public removeNode(nodeId: NodeId): void {
+        this.nodes.delete(nodeId);
+        this.edges.delete(nodeId);
+        // Also remove edges pointing to this node? Expensive in this structure.
+        // For now, let's just remove the forward edges.
+        this.invalidateCache();
+    }
+
+    public clear(): void {
+        this.nodes.clear();
+        this.edges.clear();
+        this.invalidateCache();
+    }
+
+    public loadFromConfig(config: TopologyConfig): void {
+        console.log(`[TopologyGraph] Loading ${config.nodes.length} nodes and ${config.edges.length} edges`);
+
+        for (const node of config.nodes) {
+            this.addNode({
+                id: node.id,
+                type: node.type,
+                name: node.name,
+                parent: node.parent,
+                metadata: node.metadata
+            });
+        }
+
+        for (const edge of config.edges) {
+            this.addEdge({
+                from: edge.from,
+                to: edge.to,
+                method: edge.method as ConnectionMethod,
+                params: edge.params,
+                cost: edge.cost
+            });
+        }
+    }
+    public addLink(from: NodeId, to: NodeId, edgeParams: { type: string; host?: string;[key: string]: unknown }): void {
+        // Auto-create nodes if they don't exist
+        if (!this.nodes.has(from)) {
+            this.addNode({ id: from, type: 'host' });
+        }
+        if (!this.nodes.has(to)) {
+            this.addNode({ id: to, type: edgeParams.type === 'docker' ? 'docker' : 'host' });
+        }
+
+        this.addEdge({
+            from,
+            to,
+            method: edgeParams.type as ConnectionMethod,
+            params: edgeParams,
+            cost: 1
+        });
+    }
+
+    public getNodesByType(type: string): GraphNode[] {
+        return Array.from(this.nodes.values()).filter(n => n.type === type);
+    }
+}
+
+// Singleton instance
+const instance = new TopologyGraph();
+export function getTopologyGraph(): TopologyGraph {
+    return instance;
+}
+
+export function resetTopologyGraph(): void {
+    // Clear the existing instance's state
+    instance.clear();
+}
diff --git a/packages/client-impl/src/topology/index.ts b/packages/client-impl/src/topology/index.ts
new file mode 100644
index 0000000..5ef99a2
--- /dev/null
+++ b/packages/client-impl/src/topology/index.ts
@@ -0,0 +1,188 @@
+export type Capability = 'docker' | 'compose' | 'lxc' | 'systemd';
+
+export interface TopologyNode {
+    /**
+     * Is this node directly reachable from the current context?
+     * If false, we must use a jump host or fail.
+     */
+    directlyReachable?: boolean;
+
+    /**
+     * Does reaching this node require a specific interface/capability?
+     */
+    requires?: 'tailscale' | 'vpn' | 'local-dns';
+
+    /**
+     * Must we jump through another node to reach this one?
+     * The value is the hostname of the jump host.
+     */
+    jumpHost?: string;
+
+    /**
+     * What capabilities does this node have?
+     * Used to validate workload compatibility.
+     */
+    capabilities?: Capability[];
+}
+
+export interface TopologyContext {
+    hasTailscale: boolean;
+    canResolveLocalDns: boolean;
+}
+
+export interface TopologyConfig {
+    nodes: Record<string, TopologyNode>;
+    localContext: TopologyContext;
+}
+
+export class TopologyError extends Error {
+    constructor(message: string) {
+        super(message);
+        this.name = 'TopologyError';
+    }
+}
+
+export class TopologyValidator {
+    private config: TopologyConfig;
+
+    constructor(config: TopologyConfig) {
+        this.config = config;
+    }
+
+    /**
+     * Get the topology configuration for a specific node.
+     */
+    public getNode(hostname: string): TopologyNode | undefined {
+        // Normalize hostname (remove .localdomain.com if present for lookup, or handle aliases)
+        // For now, simple exact match or short name match
+        if (this.config.nodes[hostname]) return this.config.nodes[hostname];
+
+        const shortName = hostname.split('.')[0];
```

</details>

---

