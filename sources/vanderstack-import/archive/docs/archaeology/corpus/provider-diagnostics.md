# Archaeology Review: provider-diagnostics

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-diagnostics` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-diagnostics-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-diagnostics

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-diagnostics`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-diagnostics`

```
5f56213 docs: massively expanded case study (931 lines) with full discovery logs
7ca67b4 feat: add provider-diagnostics and provider-system for chain composition
32e6203 docs: add logs, diagnosticSnapshot, and diagnostics documentation
91107f9 feat(client-fluent): add diagnosticSnapshot() for system state capture
b1a21a1 feat(client-fluent): add logs() method for remote log retrieval
815947b docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider
da3171a docs(session): add context jumpstart snapshot for StateGrant Auditing
278316b docs: session snapshot for foundation strengthening + SecretResolver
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

### Commit: `7ca67b4`

**Message**: feat: add provider-diagnostics and provider-system for chain composition

```
Author: Shadow Runner
Date: Sat Jan 3 10:18:48 2026 -0700

feat: add provider-diagnostics and provider-system for chain composition

Phase 2 of provider composition refactor:

New package: @mset/provider-diagnostics
- DiagnosticsProvider with logs() and snapshot() methods
- Implements ChainProviderFactory interface
- Uses ChainExecutor for remote execution

New package: @mset/provider-system
- SystemProvider with hasCommands(), rebootAndWait(), service()
- Service helper with status(), restart(), stop(), start(), logs()

Updated case study with clean break design decision:
- Remove old methods entirely (not deprecate)
- Pit of success for new developers

These providers replace the god object methods in FluentChainBuilder.
Phase 4 will remove the old methods for a clean break.


 .../docs/case-study-fluent-provider-composition.md |  55 +++++-
 .../providers/provider-diagnostics/package.json    |  33 ++++
 .../providers/provider-diagnostics/src/index.ts    |  23 +++
 .../providers/provider-diagnostics/src/provider.ts | 197 +++++++++++++++++++++
 .../providers/provider-diagnostics/src/types.ts    |  88 +++++++++
 .../providers/provider-diagnostics/tsconfig.json   |  15 ++
 packages/providers/provider-system/package.json    |  33 ++++
 packages/providers/provider-system/src/index.ts    |  24 +++
 packages/providers/provider-system/src/provider.ts | 183 +++++++++++++++++++
 packages/providers/provider-system/src/types.ts    |  83 +++++++++
 packages/providers/provider-system/tsconfig.json   |  15 ++
 11 files changed, 745 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
index 167787c..1f46ea0 100644
--- a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
+++ b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
@@ -182,6 +182,52 @@ export type UseThree<Chain, P1, P2, P3>
 
 ---
 
+## Design Decision: Clean Break Migration
+
+> **Decision Date**: 2026-01-03  
+> **Decision**: Remove old methods entirely, not deprecate
+
+### Rationale
+
+1. **Pit of Success** - New developers should find only one way to do things, and that way should be correct
+2. **No Misleading Artifacts** - `@deprecated` annotations leave breadcrumbs that confuse newcomers
+3. **Clean Codebase** - Removing ~400 lines of duplicate code is better than maintaining two implementations
+4. **Clear Documentation** - New developers should encounter the `.use()` pattern from day one
+
+### What This Means
+
+```typescript
+// ❌ Old pattern (will be REMOVED, not deprecated)
+await mset().ssh('host').logs({ lines: 50 });
+
+// ✅ New pattern (only way)
+await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+```
+
+### Migration Impact
+
+| Aspect | Deprecation Approach | Clean Break Approach |
+|--------|---------------------|----------------------|
+| Old scripts | Continue working | Must update |
+| New developers | See confusing `@deprecated` | See only correct pattern |
+| Codebase | +400 lines of dead code | -400 lines |
+| Maintenance | Two code paths | One code path |
+
+**We chose Clean Break** because the fluent API is internal tooling used by AI agents - not a public npm library with external consumers. Breaking changes are acceptable.
+
+---
+
+## Verification Results
+
+| Check | Status |
+|-------|--------|
+| Build passes | ✅ |
+| DTS generation | ✅ |
+| 79 existing tests | ✅ Pass |
+| Type inference | ✅ Working |
+
+---
+
 ## Remaining Work (Phase 2-4)
 
 ### Phase 2: Create Providers
@@ -192,10 +238,11 @@ export type UseThree<Chain, P1, P2, P3>
 - [ ] Add `attachToChain()` to `defineProvider()`
 - [ ] Enable remote execution through chain topology
 
-### Phase 4: Migration
-- [ ] Mark old methods `@deprecated`
-- [ ] Update documentation
-- [ ] Create migration guide
+### Phase 4: Clean Break Migration
+- [ ] **REMOVE** old methods from FluentChainBuilder (not deprecate)
+- [ ] Update all tests to use `.use()` pattern
+- [ ] Update documentation to show only new pattern
+- [ ] No migration guide needed - internal tooling
 
 ---
 
diff --git a/packages/providers/provider-diagnostics/package.json b/packages/providers/provider-diagnostics/package.json
new file mode 100644
index 0000000..7523551
--- /dev/null
+++ b/packages/providers/provider-diagnostics/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/provider-diagnostics",
+    "version": "0.1.0",
+    "description": "Diagnostics provider - logs and system snapshot capture",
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
+        "@mset/contrib": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/providers/provider-diagnostics/src/index.ts b/packages/providers/provider-diagnostics/src/index.ts
new file mode 100644
index 0000000..7133efd
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/provider-diagnostics - Public API
+ * 
+ * Diagnostics provider for fluent chain composition.
+ * Provides logs() and snapshot() methods for system diagnostics.
+ * 
+ * @example
+ * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
+ * 
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+
+export { DiagnosticsProvider } from './provider.js';
+export type {
+    LogsOptions,
+    LogsResult,
+    SnapshotOptions,
+    SnapshotResult,
+    SnapshotCategory,
+    DiagnosticsAPI,
+} from './types.js';
diff --git a/packages/providers/provider-diagnostics/src/provider.ts b/packages/providers/provider-diagnostics/src/provider.ts
new file mode 100644
index 0000000..2442cd7
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/provider.ts
@@ -0,0 +1,197 @@
+/**
+ * @mset/provider-diagnostics - Provider Implementation
+ * 
+ * Provides logs() and snapshot() operations for fluent chain composition.
+ * 
+ * @example
+ * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
+ * 
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+
+import type { ChainExecutor, ChainProviderFactory } from '@mset/client-fluent';
+import type {
+    LogsOptions,
+    LogsResult,
+    SnapshotOptions,
+    SnapshotResult,
+    SnapshotCategory,
+    DiagnosticsAPI
+} from './types.js';
+
+/**
+ * Convert shorthand time format to journalctl's --since format
+ */
+function convertSinceToJournalctl(since: string): string {
+    // Check for shorthand format: 5m, 1h, 2d
+    const match = since.match(/^(\d+)([mhd])$/);
+    if (match) {
+        const value = parseInt(match[1], 10);
+        const unit = match[2];
+        switch (unit) {
+            case 'm':
+                return `${value} minutes ago`;
+            case 'h':
+                return `${value} hours ago`;
+            case 'd':
+                return `${value} days ago`;
+        }
+    }
+    // Assume ISO format or journalctl-compatible format
+    return since;
+}
+
+/**
+ * Create the DiagnosticsProvider attached to a chain executor.
+ */
+function createDiagnosticsAPI(chain: ChainExecutor): DiagnosticsAPI {
+    return {
+        /**
+         * Retrieve logs from the remote system.
+         */
+        async logs(options: LogsOptions = {}): Promise<LogsResult> {
+            const source = options.source || 'journalctl';
+            const lines = options.lines ?? 100;
+            const target = chain.getHost();
+
+            let command: string;
+
+            if (source === 'dmesg') {
+                // dmesg for kernel logs
+                const parts = ['dmesg', '--color=never'];
+                if (options.since) {
+                    parts.push('-T');
+                }
+                command = `${parts.join(' ')} | tail -n ${lines}`;
+            } else {
+                // journalctl for systemd logs
+                const parts = ['journalctl', '--no-pager', '-n', String(lines)];
+
+                // Add service filters
+                if (options.services && options.services.length > 0) {
+                    for (const service of options.services) {
+                        parts.push('-u', service);
+                    }
+                }
+
+                // Add time filter
+                if (options.since) {
+                    const sinceArg = convertSinceToJournalctl(options.since);
+                    parts.push('--since', sinceArg);
+                }
+
+                // Add priority filter
+                if (options.priority) {
+                    parts.push('-p', options.priority);
+                }
+
+                // Verbose output
+                if (options.verbose) {
+                    parts.push('--output=verbose');
+                }
+
+                command = parts.join(' ');
+            }
+
+            const result = await chain.exec(command);
+            const content = result.stdout;
+            const linesArray = content.split('\n').filter(line => line.trim() !== '');
+
+            return {
+                content,
+                lines: linesArray,
+                lineCount: linesArray.length,
+                source,
+                host: target,
+            };
+        },
+
+        /**
+         * Capture a diagnostic snapshot of system state.
+         */
+        async snapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
+            const target = chain.getHost();
+            const categories: SnapshotCategory[] = options.include ||
+                ['dmesg', 'journalctl', 'df', 'free', 'ps'];
+            const logLines = options.logLines ?? 50;
+
+            const data: Partial<Record<SnapshotCategory, string>> = {};
+            const summaryParts: string[] = [];
+
+            // Commands for each category
+            const categoryCommands: Record<SnapshotCategory, string> = {
+                dmesg: `dmesg --color=never | tail -n ${logLines}`,
+                journalctl: options.services && options.services.length > 0
+                    ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
+                    : `journalctl --no-pager -n ${logLines}`,
+                df: 'df -h',
+                free: 'free -h',
+                ps: 'ps aux --sort=-%mem | head -n 20',
+                network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
+                uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
+                env: 'env | sort',
+            };
+
+            // Capture each category
+            for (const category of categories) {
+                try {
+                    const result = await chain.exec(categoryCommands[category]);
+                    if (result.exitCode === 0) {
+                        data[category] = result.stdout;
+                        summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
+                    } else {
+                        data[category] = `[failed: exit ${result.exitCode}]`;
+                        summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
+                    }
+                } catch (err) {
+                    data[category] = `[error: ${err}]`;
+                    summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
+                }
+            }
+
+            return {
+                host: target,
+                timestamp: new Date(),
+                data,
+                summary: summaryParts.join('\n\n'),
+            };
+        },
+    };
+}
+
+/**
+ * API shape for type checking (methods available on provider)
+ */
+const apiShape: DiagnosticsAPI = {
+    logs: async () => ({ content: '', lines: [], lineCount: 0, source: 'journalctl', host: '' }),
+    snapshot: async () => ({ host: '', timestamp: new Date(), data: {}, summary: '' }),
+};
+
+/**
+ * DiagnosticsProvider factory for fluent chain composition.
+ * 
+ * Provides logs() and snapshot() methods when used with chain.use().
+ * 
+ * @example
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+export const DiagnosticsProvider: ChainProviderFactory<DiagnosticsAPI> = {
+    name: 'DiagnosticsProvider',
+
+    getAPIShape(): DiagnosticsAPI {
+        return apiShape;
+    },
+
+    attach(ctx) {
+        // For standalone usage without chain - limited functionality
+        throw new Error('DiagnosticsProvider requires chain context. Use with chain.use(DiagnosticsProvider)');
+    },
+
+    attachToChain(chain: ChainExecutor): DiagnosticsAPI {
+        return createDiagnosticsAPI(chain);
+    },
+};
diff --git a/packages/providers/provider-diagnostics/src/types.ts b/packages/providers/provider-diagnostics/src/types.ts
new file mode 100644
index 0000000..63e2794
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/types.ts
@@ -0,0 +1,88 @@
+/**
+ * @mset/provider-diagnostics - Types
+ * 
+ * Types for logs and diagnostic snapshot operations.
+ */
+
+/**
+ * Options for logs() - remote log retrieval
+ */
+export interface LogsOptions {
+    /** Services to filter (for journalctl) */
+    services?: string[];
+    /** Time filter: '5m', '1h', '2d', or ISO timestamp */
+    since?: string;
+    /** Number of lines to retrieve (default: 100) */
+    lines?: number;
+    /** Log source: 'journalctl' or 'dmesg' */
+    source?: 'journalctl' | 'dmesg';
+    /** Priority filter for journalctl */
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    /** Verbose output mode */
+    verbose?: boolean;
+}
+
+/**
+ * Result from logs() - retrieved log content
+ */
+export interface LogsResult {
+    /** Raw log content */
+    content: string;
+    /** Lines as array */
+    lines: string[];
+    /** Number of lines */
+    lineCount: number;
+    /** Source used */
+    source: 'journalctl' | 'dmesg';
+    /** Target host */
+    host: string;
+}
+
+/**
+ * Categories of data to include in diagnostic snapshot
+ */
+export type SnapshotCategory =
+    | 'dmesg'
+    | 'journalctl'
+    | 'df'
+    | 'free'
+    | 'ps'
+    | 'network'
+    | 'uptime'
+    | 'env';
+
+/**
+ * Options for diagnosticSnapshot() - system state capture
+ */
+export interface SnapshotOptions {
+    /** Categories to include (default: dmesg, journalctl, df, free, ps) */
+    include?: SnapshotCategory[];
+    /** Services for journalctl filter */
+    services?: string[];
+    /** Number of log lines per category (default: 50) */
+    logLines?: number;
+}
+
+/**
+ * Result from diagnosticSnapshot() - captured system state
+ */
+export interface SnapshotResult {
+    /** Target host */
+    host: string;
+    /** When snapshot was taken */
+    timestamp: Date;
+    /** Captured data by category */
+    data: Partial<Record<SnapshotCategory, string>>;
+    /** Combined summary text */
+    summary: string;
+}
+
+/**
+ * API interface for DiagnosticsProvider
+ */
+export interface DiagnosticsAPI {
+    /** Retrieve logs from the remote system */
+    logs(options?: LogsOptions): Promise<LogsResult>;
+    /** Capture a diagnostic snapshot of system state */
+    snapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
+}
diff --git a/packages/providers/provider-diagnostics/tsconfig.json b/packages/providers/provider-diagnostics/tsconfig.json
new file mode 100644
index 0000000..9bc44b8
--- /dev/null
+++ b/packages/providers/provider-diagnostics/tsconfig.json
@@ -0,0 +1,15 @@
+{
+    "extends": "../../../tsconfig.json",
+    "compilerOptions": {
+        "rootDir": "src",
+        "outDir": "dist"
+    },
+    "include": [
+        "src/**/*.ts"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/packages/providers/provider-system/package.json b/packages/providers/provider-system/package.json
new file mode 100644
index 0000000..057123f
--- /dev/null
+++ b/packages/providers/provider-system/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/provider-system",
+    "version": "0.1.0",
+    "description": "System provider - command checks, reboot, service management",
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
+        "@mset/contrib": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
```

</details>

---

### Commit: `32e6203`

**Message**: docs: add logs, diagnosticSnapshot, and diagnostics documentation

```
Author: Shadow Runner
Date: Sat Jan 3 00:04:27 2026 -0700

docs: add logs, diagnosticSnapshot, and diagnostics documentation

Updates client-fluent README with new Diagnostics and Debugging section:
- logs() - Remote log retrieval (journalctl/dmesg)
- diagnosticSnapshot() - Capture system state (8 categories)
- getHistory() - Access trace records
- Timing and Command in Results

Updates FEATURE_INVENTORY.md:
- Added 4 new client-fluent features
- Updated types table with new types

Documentation now covers all implemented features:
  writeFile, readFile, waitFor, session,
  logs, diagnosticSnapshot, getHistory, timing


 docs/FEATURE_INVENTORY.md               |   4 +
 packages/client/client-fluent/README.md | 178 +++++++++++++++++++++++++++++++-
 2 files changed, 181 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index c208b33..b52bbbf 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -238,6 +238,10 @@ User-facing packages for different use cases.
 - `.readFile()` - Remote file reading (base64)
 - `.waitFor()` - Condition polling with timeout
 - `.session()` - Persistent cwd/env across commands
+- `.logs()` - Remote log retrieval (journalctl/dmesg)
+- `.diagnosticSnapshot()` - Capture system state (8 categories)
+- `.getHistory()` - Access trace records for debugging
+- Timing info in results (startedAt, endedAt, durationMs)
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index 63a79b0..3f4c1f5 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -18,8 +18,15 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
   - [execStream (streaming)](#execstream-real-time-output)
 - [File Operations](#file-operations)
   - [writeFile](#writefile)
+  - [readFile](#readfile)
 - [Waiting and Polling](#waiting-and-polling)
   - [waitFor](#waitfor)
+- [Diagnostics and Debugging](#diagnostics-and-debugging)
+  - [logs()](#logs)
+  - [diagnosticSnapshot()](#diagnosticsnapshot)
+  - [getHistory()](#gethistory)
+  - [Timing and Command in Results](#timing-and-command-in-results)
+- [Session Persistence](#session-persistence)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -580,6 +587,167 @@ await mset().ssh('host').waitFor('systemctl is-active myservice', {
 
 ---
 
+## Diagnostics and Debugging
+
+### logs()
+
+Retrieve logs from the remote system:
+
+```typescript
+.logs(options?: LogsOptions): Promise<LogsResult>
+```
+
+#### LogsOptions
+
+```typescript
+interface LogsOptions {
+    services?: string[];      // Specific services (journalctl -u)
+    since?: string;           // Time: '5m', '1h', '2d', or ISO timestamp
+    lines?: number;           // Max lines (default: 100)
+    source?: 'journalctl' | 'dmesg';  // Log source
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    verbose?: boolean;        // Include extra fields
+}
+```
+
+#### LogsResult
+
+```typescript
+interface LogsResult {
+    content: string;          // Full log content
+    lines: string[];          // Log lines as array
+    lineCount: number;        // Number of lines
+    source: 'journalctl' | 'dmesg';
+    host: string;
+}
+```
+
+#### Examples
+
+```typescript
+// Get K3s and containerd logs from last 5 minutes
+const logs = await mset().ssh('host').logs({
+    services: ['k3s', 'containerd'],
+    since: '5m',
+    lines: 100,
+});
+
+// Get kernel messages
+const dmesg = await mset().ssh('host').logs({ source: 'dmesg' });
+
+// Get only errors
+const errors = await mset().ssh('host').logs({ priority: 'err' });
+```
+
+---
+
+### diagnosticSnapshot()
+
+Capture system state for debugging failed operations:
+
+```typescript
+.diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>
+```
+
+#### SnapshotCategory
+
+8 categories available:
+
+| Category | Command |
+|----------|---------|
+| `'dmesg'` | Kernel messages |
+| `'journalctl'` | Systemd journal |
+| `'df'` | Disk usage |
+| `'free'` | Memory usage |
+| `'ps'` | Process list (by memory) |
+| `'network'` | ip addr, ss -tuln |
+| `'uptime'` | System uptime and load |
+| `'env'` | Environment variables |
+
+#### SnapshotOptions
+
+```typescript
+interface SnapshotOptions {
+    include?: SnapshotCategory[];  // Categories (default: 5)
+    services?: string[];           // For journalctl filter
+    logLines?: number;             // Log lines (default: 50)
+}
+```
+
+#### SnapshotResult
+
+```typescript
+interface SnapshotResult {
+    host: string;                  // Where snapshot was taken
+    timestamp: Date;               // When captured
+    data: Record<SnapshotCategory, string>;  // Raw data by category
+    summary: string;               // Human-readable combined output
+}
+```
+
+#### Examples
+
+```typescript
+// Capture state on failure
+try {
+    await deployK3s();
+} catch (e) {
+    const snapshot = await chain.diagnosticSnapshot({
+        include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
+        services: ['k3s', 'containerd'],
+    });
+    console.log(snapshot.summary);
+    throw e;
+}
+
+// Quick disk/memory check
+const snapshot = await chain.diagnosticSnapshot({
+    include: ['df', 'free'],
+});
+```
+
+---
+
+### getHistory()
+
+Access trace records for debugging:
+
+```typescript
+.getHistory(): readonly MsetTraceRecord[]
+```
+
+```typescript
+const chain = mset({ trace: true }).ssh('host');
+await chain.exec('command1');
+await chain.exec('command2');
+
+const history = chain.getHistory();
+// Returns: [{ operation: 'exec.run', args: ['command1'], timestamp: ... }, ...]
+```
+
+---
+
+### Timing and Command in Results
+
+`ChainExecResult` includes timing and command information:
+
+```typescript
+const result = await mset().ssh('host').exec('npm install');
+
+// Timing information
+console.log(result.timing.startedAt);   // Date when execution started
+console.log(result.timing.endedAt);     // Date when execution completed
+console.log(result.timing.durationMs);  // Duration in milliseconds
+
+// The actual command executed (includes session wrapping)
+console.log(result.command);            // "npm install" or "cd '/app' && npm install"
+
+// Host where command ran
+console.log(result.host);               // "host"
+```
+
+---
+
 ## Session Persistence
 
 ### session
@@ -1017,11 +1185,19 @@ await mset()
 | `MsetOptions` | Options for mset() |
 | `MsetTraceRecord` | Trace record entry |
 | `ChainContext` | Result of awaiting builder |
-| `ChainExecResult` | Result of awaiting exec |
+| `ChainExecResult` | Result of awaiting exec (includes timing, command) |
 | `SshOptions` | SSH connection options |
 | `LxcOptions` | LXC container options |
 | `DockerOptions` | Docker container options |
 | `WriteFileOptions` | Options for writeFile() |
+| `ReadFileOptions` | Options for readFile() |
+| `ReadFileResult` | Result of readFile() |
+| `SessionOptions` | Options for session() |
+| `LogsOptions` | Options for logs() |
+| `LogsResult` | Result of logs() |
+| `SnapshotCategory` | Category for diagnosticSnapshot |
+| `SnapshotOptions` | Options for diagnosticSnapshot() |
+| `SnapshotResult` | Result of diagnosticSnapshot() |
 | `WaitForOptions` | Options for waitFor() |
 | `WaitForResult` | Result of waitFor() |
 | `WaitForPredicate` | Predicate function type |
```

</details>

---

### Commit: `91107f9`

**Message**: feat(client-fluent): add diagnosticSnapshot() for system state capture

```
Author: Shadow Runner
Date: Fri Jan 2 23:59:16 2026 -0700

feat(client-fluent): add diagnosticSnapshot() for system state capture

Adds diagnosticSnapshot() method for capturing system state when
debugging failed operations. Useful in catch blocks to preserve
diagnostic information.

API:
  try {
      await deployK3s();
  } catch (e) {
      const snapshot = await chain.diagnosticSnapshot({
          include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
          services: ['k3s', 'containerd'],
      });
      console.log(snapshot.summary);
      throw e;
  }

SnapshotCategory (8 supported):
  - 'dmesg'      - Kernel messages
  - 'journalctl' - Systemd journal
  - 'df'         - Disk usage
  - 'free'       - Memory usage
  - 'ps'         - Process list (sorted by memory)
  - 'network'    - ip addr + ss -tuln
  - 'uptime'     - System uptime and load
  - 'env'        - Environment variables

SnapshotOptions:
  - include?: SnapshotCategory[] - What to capture (default: 5)
  - services?: string[] - Specific services for journalctl
  - logLines?: number - Lines of logs (default: 50)

SnapshotResult:
  - host: string - Where snapshot was taken
  - timestamp: Date - When captured
  - data: Record<category, string> - Raw data by category
  - summary: string - Human-readable combined output

Use cases:
  - Debugging K3s failures with cgroup issues
  - Capturing disk/memory state at failure time
  - Preserving network configuration when SSH fails

Added 5 tests for diagnosticSnapshot functionality.


```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 4ec4f44..ec706fa 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -341,6 +341,29 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * const logs = await mset().ssh('host').logs({ since: '1h' });
      */
     logs(options?: LogsOptions): Promise<LogsResult>;
+
+    /**
+     * Capture a diagnostic snapshot of system state.
+     * 
+     * Collects system information for debugging failed operations.
+     * Useful in catch blocks to capture state when something goes wrong.
+     * 
+     * @param options - Snapshot options
+     * @returns Promise resolving to captured system state
+     * 
+     * @example
+     * try {
+     *     await deployK3s();
+     * } catch (e) {
+     *     const snapshot = await chain.diagnosticSnapshot({
+     *         include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
+     *         services: ['k3s', 'containerd'],
+     *     });
+     *     console.log('Debug info:', snapshot.summary);
+     *     throw e;
+     * }
+     */
+    diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
 }
 
 /**
@@ -377,6 +400,45 @@ export interface LogsResult {
     host: string;
 }
 
+/**
+ * Categories of data to include in diagnostic snapshot
+ */
+export type SnapshotCategory =
+    | 'dmesg'          // Kernel messages
+    | 'journalctl'     // Systemd journal
+    | 'df'             // Disk usage
+    | 'free'           // Memory usage
+    | 'ps'             // Process list
+    | 'network'        // Network stats (ip addr, ss -tuln)
+    | 'uptime'         // System uptime and load
+    | 'env';           // Environment variables
+
+/**
+ * Options for diagnosticSnapshot() - system state capture
+ */
+export interface SnapshotOptions {
+    /** Categories to include (default: ['dmesg', 'journalctl', 'df', 'free', 'ps']) */
+    include?: SnapshotCategory[];
+    /** Specific services for journalctl (overrides default all services) */
+    services?: string[];
+    /** Lines of logs to capture (default: 50) */
+    logLines?: number;
+}
+
+/**
+ * Result from diagnosticSnapshot() - captured system state
+ */
+export interface SnapshotResult {
+    /** Host where snapshot was taken */
+    host: string;
+    /** Timestamp when snapshot was taken */
+    timestamp: Date;
+    /** Captured data by category */
+    data: Partial<Record<SnapshotCategory, string>>;
+    /** Combined human-readable summary */
+    summary: string;
+}
+
 
 /**
  * Options for execScript() - multi-line script execution
@@ -1346,6 +1408,62 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return `"${since}"`;
     }
 
+    /**
+     * Capture a diagnostic snapshot of system state.
+     */
+    async diagnosticSnapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
+        this.recordTrace('diagnosticSnapshot', 'capture', [options]);
+
+        const target = this.steps.length > 0
+            ? this.steps[this.steps.length - 1].target
+            : 'local';
+
+        const categories: SnapshotCategory[] = options.include ||
+            ['dmesg', 'journalctl', 'df', 'free', 'ps'];
+        const logLines = options.logLines ?? 50;
+
+        const data: Partial<Record<SnapshotCategory, string>> = {};
+        const summaryParts: string[] = [];
+
+        // Commands for each category
+        const categoryCommands: Record<SnapshotCategory, string> = {
+            dmesg: `dmesg --color=never | tail -n ${logLines}`,
+            journalctl: options.services && options.services.length > 0
+                ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
+                : `journalctl --no-pager -n ${logLines}`,
+            df: 'df -h',
+            free: 'free -h',
+            ps: 'ps aux --sort=-%mem | head -n 20',
+            network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
+            uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
+            env: 'env | sort',
+        };
+
+        // Capture each category
+        for (const category of categories) {
+            try {
+                const result = await this.exec(categoryCommands[category]);
+                if (result.exitCode === 0) {
+                    data[category] = result.stdout;
+                    summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
+                } else {
+                    data[category] = `[failed: exit ${result.exitCode}]`;
+                    summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
+                }
+            } catch (err) {
+                data[category] = `[error: ${err}]`;
+                summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
+            }
+        }
+
+        return {
+            host: target,
+            timestamp: new Date(),
+            data,
+            summary: summaryParts.join('\n\n'),
+        };
+    }
+
     /**
 
      * Wait for a condition to be met at the current chain position.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 2feb9e8..7729ac7 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -41,6 +41,9 @@ export type {
     SessionOptions,
     LogsOptions,
     LogsResult,
+    SnapshotCategory,
+    SnapshotOptions,
+    SnapshotResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index a4464e4..11b7ff1 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -601,4 +601,48 @@ describe('mset() chain builder', () => {
             expect(result.source).toBe('journalctl');
         });
     });
+
+    describe('diagnosticSnapshot', () => {
+        it('should have diagnosticSnapshot method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.diagnosticSnapshot).toBe('function');
+        });
+
+        it('should have diagnosticSnapshot method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.diagnosticSnapshot).toBe('function');
+        });
+
+        it('should return SnapshotResult structure in mock mode', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot();
+
+            expect(result).toBeDefined();
+            expect(result.host).toBe('host');
+            expect(result.timestamp).toBeInstanceOf(Date);
+            expect(result.data).toBeDefined();
+            expect(typeof result.summary).toBe('string');
+        });
+
+        it('should support custom include categories', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot({ include: ['df', 'free'] });
+
+            expect(result.data).toBeDefined();
+            expect(result.summary).toContain('DF');
+            expect(result.summary).toContain('FREE');
+        });
+
+        it('should capture default categories when none specified', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot();
+
+            // Default categories include dmesg, journalctl, df, free, ps
+            expect(result.summary).toContain('DMESG');
+            expect(result.summary).toContain('JOURNALCTL');
+        });
+    });
 });
```

</details>

---

### Commit: `b1a21a1`

**Message**: feat(client-fluent): add logs() method for remote log retrieval

```
Author: Shadow Runner
Date: Fri Jan 2 23:50:43 2026 -0700

feat(client-fluent): add logs() method for remote log retrieval

Adds a new logs() method for fetching system logs from remote hosts.
Supports both journalctl (systemd) and dmesg (kernel) log sources.

API:
  const logs = await mset().ssh('host').logs({
      services: ['k3s', 'containerd'],  // Filter by services
      since: '5m',                       // Time filter
      lines: 100,                        // Max lines
      source: 'journalctl',              // or 'dmesg'
      priority: 'err',                   // Priority filter
      verbose: true,                     // Extra fields
  });

LogsOptions:
  - services?: string[] - Specific units (-u flag)
  - since?: string - Time spec: '5m', '1h', '2d', or ISO timestamp
  - lines?: number - Max lines to retrieve (default: 100)
  - source?: 'journalctl' | 'dmesg' - Log source
  - priority?: 'emerg'|'alert'|'crit'|'err'|'warning'|'notice'|'info'|'debug'
  - verbose?: boolean - Include extra fields

LogsResult:
  - content: string - Full log content
  - lines: string[] - Array of log lines
  - lineCount: number - Number of lines
  - source: 'journalctl' | 'dmesg'
  - host: string - Source host

Use cases:
  - Debugging K3s issues: .logs({ services: ['k3s'] })
  - Kernel debugging: .logs({ source: 'dmesg' })
  - Recent errors: .logs({ since: '5m', priority: 'err' })

Added 6 tests for logs() functionality.


 packages/client/client-fluent/src/chain-builder.ts | 156 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |   2 +
 .../client-fluent/tests/chain-builder.test.ts      |  48 +++++++
 3 files changed, 206 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 18e2f57..4ec4f44 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -314,6 +314,67 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * // Returns: [{ operation: 'exec.run', args: ['command1'], timestamp: ... }, ...]
      */
     getHistory(): readonly MsetTraceRecord[];
+
+    /**
+     * Retrieve logs from the remote system.
+     * 
+     * Fetches logs from journalctl, dmesg, or specific log files.
+     * Useful for debugging and diagnostics.
+     * 
+     * @param options - Log retrieval options
+     * @returns Promise resolving to log content and metadata
+     * 
+     * @example
+     * // Get recent logs from specific services
+     * const logs = await mset().ssh('host').logs({
+     *     services: ['k3s', 'containerd'],
+     *     since: '5m',
+     *     lines: 100,
+     * });
+     * 
+     * @example
+     * // Get kernel messages
+     * const dmesg = await mset().ssh('host').logs({ source: 'dmesg' });
+     * 
+     * @example
+     * // Get all journal entries from last hour
+     * const logs = await mset().ssh('host').logs({ since: '1h' });
+     */
+    logs(options?: LogsOptions): Promise<LogsResult>;
+}
+
+/**
+ * Options for logs() - remote log retrieval
+ */
+export interface LogsOptions {
+    /** Specific services/units to get logs from (journalctl -u) */
+    services?: string[];
+    /** Time specification: '5m', '1h', '2d', or ISO timestamp */
+    since?: string;
+    /** Number of lines to retrieve (default: 100) */
+    lines?: number;
+    /** Log source: 'journalctl' (default) or 'dmesg' */
+    source?: 'journalctl' | 'dmesg';
+    /** Priority level filter: 'emerg'|'alert'|'crit'|'err'|'warning'|'notice'|'info'|'debug' */
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    /** Include extra fields in output (journalctl --output=verbose) */
+    verbose?: boolean;
+}
+
+/**
+ * Result from logs() - retrieved log content
+ */
+export interface LogsResult {
+    /** The log content as a string */
+    content: string;
+    /** Log entries as an array of lines */
+    lines: string[];
+    /** Number of lines retrieved */
+    lineCount: number;
+    /** The source that was queried */
+    source: 'journalctl' | 'dmesg';
+    /** Host where logs were retrieved from */
+    host: string;
 }
 
 
@@ -1190,6 +1251,101 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
+    /**
+     * Retrieve logs from the remote system.
+     * 
+     * Fetches logs from journalctl or dmesg.
+     */
+    async logs(options: LogsOptions = {}): Promise<LogsResult> {
+        this.recordTrace('logs', 'read', [options]);
+
+        const source = options.source || 'journalctl';
+        const lines = options.lines ?? 100;
+        const target = this.steps.length > 0
+            ? this.steps[this.steps.length - 1].target
+            : 'local';
+
+        let command: string;
+
+        if (source === 'dmesg') {
+            // dmesg for kernel logs
+            const parts = ['dmesg', '--color=never'];
+            if (options.since) {
+                // dmesg -T for human-readable timestamps, then filter
+                parts.push('-T');
+            }
+            command = `${parts.join(' ')} | tail -n ${lines}`;
+        } else {
+            // journalctl for systemd logs
+            const parts = ['journalctl', '--no-pager', '-n', String(lines)];
+
+            // Add service filters
+            if (options.services && options.services.length > 0) {
+                for (const service of options.services) {
+                    parts.push('-u', service);
+                }
+            }
+
+            // Add time filter
+            if (options.since) {
+                // Convert shorthand to journalctl format
+                // Supports: '5m', '1h', '2d' or ISO timestamp
+                const sinceArg = this.convertSinceToJournalctl(options.since);
+                parts.push('--since', sinceArg);
+            }
+
+            // Add priority filter
+            if (options.priority) {
+                parts.push('-p', options.priority);
+            }
+
+            // Verbose output
+            if (options.verbose) {
+                parts.push('--output=verbose');
+            }
+
+            command = parts.join(' ');
+        }
+
+        const result = await this.exec(command);
+
+        const content = result.stdout;
+        const linesArray = content.split('\n').filter(line => line.trim() !== '');
+
+        return {
+            content,
+            lines: linesArray,
+            lineCount: linesArray.length,
+            source,
+            host: target,
+        };
+    }
+
+    /**
+     * Convert shorthand time to journalctl --since format
+     */
+    private convertSinceToJournalctl(since: string): string {
+        // If already looks like a date, return as-is
+        if (since.includes('-') || since.includes(':')) {
+            return `"${since}"`;
+        }
+
+        // Parse shorthand: 5m, 1h, 2d
+        const match = since.match(/^(\d+)([mhd])$/);
+        if (match) {
+            const value = match[1];
+            const unit = match[2];
+            switch (unit) {
+                case 'm': return `"${value} minutes ago"`;
+                case 'h': return `"${value} hours ago"`;
+                case 'd': return `"${value} days ago"`;
+            }
+        }
+
+        // Fallback: return as-is
+        return `"${since}"`;
+    }
+
     /**
 
      * Wait for a condition to be met at the current chain position.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index d38095f..2feb9e8 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -39,6 +39,8 @@ export type {
     ReadFileOptions,
     ReadFileResult,
     SessionOptions,
+    LogsOptions,
+    LogsResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 2eeffe8..a4464e4 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -553,4 +553,52 @@ describe('mset() chain builder', () => {
             expect(result.host).toBe('myhost');
         });
     });
+
+    describe('logs', () => {
+        it('should have logs method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.logs).toBe('function');
+        });
+
+        it('should have logs method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.logs).toBe('function');
+        });
+
+        it('should return LogsResult structure in mock mode', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .logs();
+
+            expect(result).toBeDefined();
+            expect(result.content).toBeDefined();
+            expect(Array.isArray(result.lines)).toBe(true);
+            expect(typeof result.lineCount).toBe('number');
+            expect(result.source).toBe('journalctl');
+            expect(result.host).toBe('host');
+        });
+
+        it('should support dmesg source', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .logs({ source: 'dmesg' });
+
+            expect(result.source).toBe('dmesg');
+        });
+
+        it('should support services filter', async () => {
+            const chain = mset({ mock: true }).ssh('host');
+            const result = await chain.logs({ services: ['k3s', 'containerd'] });
+
+            // Check the result structure is correct
+            expect(result.source).toBe('journalctl');
+        });
+
+        it('should support since time filter', async () => {
+            const chain = mset({ mock: true }).ssh('host');
+            const result = await chain.logs({ since: '5m' });
+
+            expect(result.source).toBe('journalctl');
+        });
+    });
 });
```

</details>

---

### Commit: `815947b`

**Message**: docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider

```
Author: Shadow Runner
Date: Thu Jan 1 12:31:51 2026 -0700

docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider

Context jumpstart artifact containing:
- Section 1: Epistemic state (build green, next steps)
- Section 2: Lies vs Reality audit (4 discrepancies documented)
- Section 3: Canonical truth (load-bearing files with full code)
- Section 4: Graveyard of failed attempts (6 anti-patterns)
- Section 5: Git nuance (Chesterton's fences, coding style)
- Section 6: Environment state (exact versions, working commands)
- Section 7: Strategic decision point (3-tier provider strategy)
- Appendix A: Key file locations
- Appendix B: 28-step wizard overview


 ...cScript-CommunityScriptProvider-Architecture.md | 663 +++++++++++++++++++++
 1 file changed, 663 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-snapshot/2026-01-01-12-28-SNAPSHOT-execScript-CommunityScriptProvider-Architecture.md b/docs/session-snapshot/2026-01-01-12-28-SNAPSHOT-execScript-CommunityScriptProvider-Architecture.md
new file mode 100644
index 0000000..1827257
--- /dev/null
+++ b/docs/session-snapshot/2026-01-01-12-28-SNAPSHOT-execScript-CommunityScriptProvider-Architecture.md
@@ -0,0 +1,663 @@
+# Session Snapshot: execScript & CommunityScriptProvider Architecture
+
+**Session End**: 2026-01-01T12:28:17 MST  
+**Last Commit**: `4f1aa85` - docs(case-study): extend K3s journey with execScript and provider architecture discoveries  
+**Repository**: project-mset-01-client  
+**Status**: GREEN (all builds passing, tests passing)
+
+---
+
+## SECTION 1: The Epistemic State (Snapshot)
+
+### Current Status
+
+**Build Status**: ✅ GREEN
+- All 45 packages build successfully
+- Pre-commit hooks pass
+- Git state is clean after push to origin main
+
+**Test Status**: ✅ GREEN
+- All Vitest tests pass
+- `execScript()` verified working on single-hop and 2-hop SSH
+
+**Git State**:
+```
+Commit: 4f1aa85
+Branch: main
+Remote: https://github.com/vanderstack/project-mset-01-client.git
+Clean working tree
+```
+
+### Open Files in Mental Model
+
+1. **`examples/k3s-step3-bootstrap.ts`** - The main deployment script attempting to deploy Alpine Docker LXC
+2. **`examples/test-full-community-script.ts`** - The test harness for whiptail shim bypass (line 235 cursor position)
+3. **`packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md`** - The case study document (just extended with 4 new discoveries)
+4. **`packages/client/client-fluent/src/chain-builder.ts`** - Contains the working `execScript()` implementation at lines 784-807
+5. **`packages/core/executor/src/ssh/interfaces.ts`** - Contains `ScriptOptions` interface
+
+### The Next Line (PRECISE)
+
+The very next action would be one of two paths:
+
+**Path A: Continue debugging Alpine-Docker script (tactical)**
+```bash
+# 1. Curl the build.func and examine the advanced_settings() function
+curl -sL https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/misc/build.func | sed -n '1131,1250p'
+
+# 2. Map all 28 wizard steps to create exhaustive whiptail shim
+# The shim needs entries for EACH step in this sequence:
+#   Step 1: CT_TYPE selection
+#   Step 2: CTID input  
+#   Step 3: Hostname
+#   Step 4: Disk size
+#   ... through Step 28
+```
+
+**Path B: Design CommunityScriptProvider (strategic)**
+```typescript
+// File: packages/providers/provider-community-scripts/src/alpine-docker.ts
+
+export interface AlpineDockerOptions {
+  ctid: number;
+  hostname: string;
+  cores?: number;
+  memory?: number;
+  disk?: string;
+  privileged?: boolean;
+  storage?: string;
+  installPortainer?: boolean;
+  installDockerCompose?: boolean;
+}
+
+export function deployAlpineDocker(options: AlpineDockerOptions): Promise<void> {
+  // 1. Generate whiptail shim with ALL 28 prompt responses
+  // 2. Use execScript() to install shim + run community script
+}
+```
+
+The user chose Path B (strategic provider approach) in their last message, but no code was written yet.
+
+---
+
+## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)
+
+### Discrepancy 1: Community Script "Environment Variables Skip Dialogs"
+
+**Expected Behavior (from community script docs/forums)**:
+> "Set environment variables like `var_cpu`, `var_ram`, `CTID`, `HN` and the script will use those values."
+
+**Observed Behavior (runtime)**:
+The environment variables only set **defaults** for the whiptail dialogs. The dialogs STILL SHOW and wait for user input. The env vars just pre-populate the input fields.
+
+**Why**: The community scripts are designed for interactive use. They have no true "headless" mode. The `DEBIAN_FRONTEND=noninteractive` trick only works for `debconf` prompts, not whiptail.
+
+### Discrepancy 2: SSH Command Execution with Newlines
+
+**Expected Behavior (intuition)**:
+```typescript
+// This should work - it's valid bash
+await chain.exec(`
+  echo "line 1"
+  echo "line 2"
+`);
+```
+
+**Observed Behavior (runtime)**:
+Multi-line commands fail unpredictably because:
+1. SSH wraps command in quotes
+2. Multi-hop SSH adds another layer of quoting
+3. Newlines get interpreted/mangled at each layer
+4. Here-docs get their delimiters corrupted
+
+**Why**: SSH command execution goes through multiple shell interpretation layers. By the time the command reaches the target, newlines have been substituted, special chars expanded, and quotes unbalanced.
+
+**The Fix**: `execScript()` uses base64 encoding to completely sidestep all escaping issues:
+```typescript
+const b64 = Buffer.from(script, 'utf-8').toString('base64');
+const command = `echo '${b64}' | base64 -d | bash -s`;
+```
+
+### Discrepancy 3: Double Quotes vs Single Quotes in Base64 Command
+
+**Expected Behavior (first implementation)**:
+```bash
+echo "${b64}" | base64 -d | bash -s  # Should work
+```
+
+**Observed Behavior (runtime)**:
+Shell expansion occurs WITHIN the base64 string. If the base64 contains `$` or other special chars, they get interpreted.
+
+**Why**: Base64 encoding uses `+` and other chars, but the SURROUNDING shell command still processes `$` if double-quoted.
+
+**The Fix**: 
+```bash
+echo '${b64}' | base64 -d | bash -s  # Single quotes prevent ANY expansion
+```
+
+This was a critical bug that took time to discover. Commit `ac7bc98` fixes it.
+
+### Discrepancy 4: Whiptail Menu Returns "2" But Script Goes Wrong Path
+
+**Expected Behavior**:
+Returning "2" from whiptail `--menu` should trigger the `2 | advanced | ADVANCED)` case branch.
+
+**Observed Behavior**:
+The debug log shows:
+```
+WHIPTAIL SHIM CALLED: --menu "Community-Scripts Options" ...
+RETURNING: 2 (Advanced)
+WHIPTAIL SHIM CALLED: --menu "Community-Scripts Options" ...  # SAME MENU AGAIN!
+RETURNING: 2 (Advanced)
+[ERROR] No App Defaults available for Alpine-Docker
+```
+
+**Why**: The `advanced_settings()` function is a **28-step state machine wizard**. When it encounters an inputbox with an invalid or empty response, it triggers validation failure and restarts the flow. Our generic shim returns empty strings for prompts it doesn't specifically match, causing validation to fail and the state machine to reset.
+
+**The Fix**: Need exhaustive prompt mapping for all 28 steps, not just the main menu.
+
+---
+
+## SECTION 3: The Canonical Truth (Codebase Atlas)
+
+### Load-Bearing File 1: execScript() Implementation
+
+**File**: `packages/client/client-fluent/src/chain-builder.ts`  
+**Lines**: 784-807
+
+```typescript
+/**
+ * Execute a multi-line script safely across SSH hops.
+ * 
+ * Uses base64 encoding to transmit the script, avoiding all quote/newline
+ * escaping issues that occur with raw command strings.
+ * 
+ * @param script - The script content (multi-line safe)
+ * @param options - Optional execution options including shell choice
+ * @returns ExecThenable for chaining
+ */
+execScript(script: string, options?: ExecScriptOptions): ExecThenable {
+    this.recordTrace('execScript', 'run', [script.substring(0, 100) + (script.length > 100 ? '...' : '')]);
+
+    // Use keyManager to build base64-encoded command
+    const shell = options?.shell ?? 'bash';
+    const b64 = Buffer.from(script, 'utf-8').toString('base64');
+
+    // IMPORTANT: Use single quotes around base64 to prevent any shell expansion.
+    // Double quotes would cause shell to interpret $ and other special chars.
+    const command = `echo '${b64}' | base64 -d | ${shell} -s`;
+
+    // Delegate to exec with the safe command
+    return this.exec(command, options);
+}
+```
+
+**CRITICAL**: The single quotes on line 803 are essential. Double quotes BREAK this.
+
+### Load-Bearing File 2: ChainThenable Interface
+
+**File**: `packages/client/client-fluent/src/chain-builder.ts`  
+**Lines**: 168-210 (approximate)
+
+```typescript
+export interface ChainThenable extends PromiseLike<ChainResult> {
+    // ... other methods ...
+
+    /**
+     * Execute a multi-line script safely across SSH hops.
+     * Uses base64 encoding to avoid quote/newline escaping issues.
+     * 
+     * @example
+     * ```typescript
+     * const script = `#!/bin/bash
+     * echo "Multi-line works!"
+     * hostname
+     * `;
+     * await mset().vault().ssh('host').execScript(script);
+     * ```
+     */
+    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
+    
+    // ... other methods ...
+}
+```
+
+### Load-Bearing File 3: ScriptOptions Interface
+
+**File**: `packages/core/executor/src/ssh/interfaces.ts`  
+**Lines**: 68-77
+
+```typescript
+/**
+ * Options for script execution through SSH.
+ */
+export interface ScriptOptions {
+    /** Shell to use for execution (default: 'bash') */
+    shell?: 'bash' | 'sh';
+    /** Arguments to pass to the shell */
+    shellArgs?: string[];
+}
+```
+
+### Load-Bearing File 4: The Whiptail Shim Pattern
+
+**File**: `examples/test-full-community-script.ts`  
+**Lines**: 17-83 (Full whiptail shim with debug logging)
+
+```bash
+#!/bin/bash
+# Shim for whiptail dialogs - outputs pre-configured values
+# Log all calls for debugging
+echo "WHIPTAIL SHIM CALLED: $*" >> /tmp/whiptail-shim.log
+
+case "$*" in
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
+esac
+```
+
+**KEY INSIGHT**: The `*--inputbox*` catch-all returns empty string, which causes validation to fail. Each prompt needs specific matching.
+
+### Load-Bearing File 5: The Deployment Script Pattern
+
+**File**: `examples/test-full-community-script.ts`  
+**Lines**: 89-123 (The deployment wrapper script)
+
+```bash
+#!/bin/bash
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
+```
+
+---
+
+## SECTION 4: The Graveyard of Failed Attempts (Anti-Patterns)
+
+### ❌ FAILED ATTEMPT 1: Here-docs over SSH
+
+**What was tried**:
+```typescript
+const command = `cat > /tmp/script.sh << 'EOF'
+${scriptContent}
+EOF
+bash /tmp/script.sh`;
+```
+
+**Why it failed**: The `EOF` delimiter gets mangled across SSH hops. The here-doc never terminates correctly, resulting in errors like:
+```
+-bash: warning: here-document at line 1 delimited by end-of-file (wanted `EOF')
+```
+
+**DO NOT ATTEMPT**: Here-docs across multi-hop SSH. Use base64 encoding instead.
+
+### ❌ FAILED ATTEMPT 2: Double Quotes Around Base64
+
+**What was tried**:
+```typescript
+const command = `echo "${b64}" | base64 -d | bash -s`;
+```
+
+**Why it failed**: Shell interprets `$` and other special characters inside double quotes. Even though base64 is usually safe, the SHELL COMMAND ITSELF processes the string before the echo happens.
+
+**The Fix**: Use single quotes: `echo '${b64}'`
+
+### ❌ FAILED ATTEMPT 3: printf with Template Literal Variable Expansion
+
+**What was tried**:
+```typescript
+const b64 = Buffer.from(shim).toString('base64');
+const command = `printf '%s' "${b64}" | base64 -d > file`;
+```
+
+**Why it failed**: The `${b64}` in the template literal is a JavaScript variable, but it gets embedded into a shell command where `${}` has meaning. Quoting becomes impossible.
+
+**The Fix**: Use single quotes and embed the base64 directly: `echo '${b64}'`
+
+### ❌ FAILED ATTEMPT 4: Generic Whiptail Shim with Catch-All
+
+**What was tried**:
+```bash
+case "$*" in
+  *--inputbox*) echo "" ;;  # Catch-all for unknown inputs
+  *) exit 0 ;;
+esac
+```
+
+**Why it failed**: The `advanced_settings()` function is a 28-step state machine. When a prompt gets an empty or invalid response, validation fails and the state machine resets to the beginning. This causes the main menu to show again, creating an infinite loop.
+
+**DO NOT ATTEMPT**: Generic catch-all responses for community script whiptail prompts. Each prompt must be specifically matched with a valid value.
+
+### ❌ FAILED ATTEMPT 5: Expecting Environment Variables to Skip Dialogs
+
+**What was tried**:
+```bash
+export CTID=200
+export HN=k3s-bootstrap
+export var_cpu=1
+# ... etc
+bash -c "$(wget script.sh)"
+```
+
+**Why it failed**: Environment variables only set DEFAULT values in the whiptail dialogs. They do NOT skip the dialogs. The user still has to press Enter or make selections.
+
+**DO NOT ATTEMPT**: Using environment variables alone to skip whiptail dialogs.
+
+### ❌ FAILED ATTEMPT 6: PTY Allocation with Expect-Style Pre-Answering
+
+**What was tried**:
+```typescript
+await chain.ssh('host', { pty: true }).exec(command);
+// with stdin piping
+```
+
+**Why it failed**: PTY allocation works (the dialogs render correctly in a terminal), but whiptail still waits for keyboard input. You cannot pre-answer whiptail prompts via stdin because whiptail reads from the terminal, not stdin.
+
+**DO NOT ATTEMPT**: Pre-answering whiptail prompts via stdin. It works for `read` prompts, not whiptail.
+
+---
+
+## SECTION 5: Git & Historical Nuance
+
+### Chesterton's Fences
+
+#### 1. The Single-Quote Fix in execScript()
+
+```typescript
+// Line 803 of chain-builder.ts
+const command = `echo '${b64}' | base64 -d | ${shell} -s`;
+//                    ^     ^--- THESE SINGLE QUOTES ARE CRITICAL
+```
+
+This looks like a style choice but it is NOT. Double quotes cause shell expansion inside the base64 content, which can corrupt the script. This fix is in commit `ac7bc98`.
+
+#### 2. The SSH -v Flag in Examples
+
+Some test scripts use `ssh -v` for debugging. This is intentional during development to trace multi-hop SSH issues. Can be removed for production but helps diagnose escaping problems.
+
+#### 3. The `/tmp/whiptail-shim.log` Debug Log
+
+The shim writes all whiptail calls to this log file. This is intentional for debugging the 28-step wizard. The log MUST be retrieved after script execution to understand which prompts were triggered:
+
+```typescript
+const logResult = await chain.exec('cat /tmp/whiptail-shim.log 2>/dev/null; rm -f /tmp/whiptail-shim.log');
+console.log(logResult.stdout);
+```
+
+### Coding Style
+
+**Primary Patterns in 01 Client**:
+
+1. **TypeScript with strict mode** - All files use `strict: true`
+2. **Fluent API pattern** - Methods return `this` or chainable thenables
+3. **ExecThenable pattern** - Promise-like objects that also allow method chaining
+4. **Options objects, not positional params** - `exec(command, { pty: true })` not `exec(command, true)`
+5. **Base64 for binary/script transmission** - Never raw strings with escaping
+6. **Buffer.from() for encoding** - Node.js standard, not atob/btoa
+
+---
+
+## SECTION 6: Environment State
+
+### Exact Tool Versions
+
+```
+Node.js: v22.21.0
+pnpm: 10.26.2
```

</details>

---

### Commit: `da3171a`

**Message**: docs(session): add context jumpstart snapshot for StateGrant Auditing

```
Author: Shadow Runner
Date: Wed Dec 31 13:22:28 2025 -0700

docs(session): add context jumpstart snapshot for StateGrant Auditing

Deep state persistence artifact for session handoff containing:

SECTION 1: Epistemic State
- Build/test status (unknown - pnpm not available)
- Open files in mental model
- Next actions if session were to continue

SECTION 2: Lies vs Reality Audit
- pnpm availability discrepancy
- Observer vs IContextExtension distinction
- StateRegistry module augmentation location
- setupDefaults() registration pattern

SECTION 3: Canonical Truth (Codebase Atlas)
- FULL source code of all 7 load-bearing files
- Facade wiring sections

SECTION 4: Graveyard of Failed Attempts
- Direct IContext modification (rejected)
- Mandatory provider participation (rejected)
- StateRegistry in wrong package (adjusted)

SECTION 5: Git & Historical Nuance
- Chesterton's Fences (as any casts, null returns)
- Coding style patterns

SECTION 6: Environment State
- Tool versions
- Commands that work vs unverified

~40k characters for complete context restoration


 ...-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md | 1166 ++++++++++++++++++++
 1 file changed, 1166 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md b/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
new file mode 100644
index 0000000..e946e36
--- /dev/null
+++ b/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
@@ -0,0 +1,1166 @@
+# Session Snapshot: StateGrant Auditing Implementation
+
+**Date**: 2025-12-31T13:18:23-07:00
+**Topic**: StateGrant Auditing (AuditedPipeline) Full Implementation
+**Repository**: project-mset-01-client
+**Branch**: main
+**HEAD**: b6563b2
+
+---
+
+## SECTION 1: The Epistemic State (Snapshot)
+
+### Current Status
+
+| Metric | Value |
+|--------|-------|
+| **Build Status** | UNKNOWN (pnpm not available in session environment) |
+| **Test Status** | UNKNOWN (not executed - need `pnpm install && pnpm test`) |
+| **Git Status** | Clean - nothing to commit, working tree clean |
+| **Latest Commit** | b6563b2 - moved implementation journey to @mset/contrib package |
+
+### What Was Accomplished This Session
+
+1. **Completed full StateGrant Auditing (AuditedPipeline) implementation**
+   - Created new `@mset/pipeline` package (10 files, ~800 lines)
+   - Wired into `@mset/core` and `@mset/client` facades
+   - Added auto-wire in `setupDefaults()`
+
+2. **Created comprehensive enterprise documentation**
+   - `docs/enterprise/pipeline/README.md` (500+ lines)
+   - `docs/enterprise/pipeline/compliance-mapping.md` (300+ lines)
+   - `docs/enterprise/pipeline/example-audited-deployment.md`
+   - `docs/enterprise/pipeline/provider-integration.md`
+
+3. **Updated 5 package READMEs for consistency**
+   - `@mset/core`, `@mset/audit`, `@mset/context`, `@mset/contrib`, `@mset/client`
+
+4. **Created exhaustive implementation journey case study**
+   - `packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md` (742 lines)
+
+### Open Files in Mental Model
+
+```
+packages/core/pipeline/src/audited-pipeline.ts    <- Core implementation
+packages/core/pipeline/src/extension.ts           <- Auto-capture hooks
+packages/core/pipeline/src/state-registry.ts      <- Module augmentation
+packages/core/pipeline/src/state-events.ts        <- Event types
+packages/core/pipeline/src/index.ts               <- Public API
+packages/core/pipeline/tests/audited-pipeline.test.ts
+packages/core/core/src/index.ts                   <- Pipeline exports added
+packages/client/client/src/index.ts               <- setupDefaults + Layer 2
+docs/enterprise/pipeline/*.md                     <- All enterprise docs
+packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+```
+
+### The Next Actions (If Session Were to Continue)
+
+1. **Verify build passes**:
+   ```bash
+   pnpm install
+   pnpm build
+   pnpm test
+   ```
+
+2. **Consider Phase 4 enhancements**:
+   - Add actual StateRegistry augmentation to key providers (tailscale, ssh)
+   - Add integration tests that verify auto-capture from Observer
+   - Consider adding `execStream` (P2 gap from archaeology)
+
+3. **Documentation polish**:
+   - The old file at `docs/research/stategrant-auditing-integration.md` may need deletion (superseded by enhancement-evaluation-guide.md)
+   - Consider linking from main README.md
+
+---
+
+## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)
+
+### Discrepancy 1: pnpm Availability
+
+**Expected**: `pnpm` available in session environment
+**Observed**: `pnpm: command not found`
+
+```diff
+- pnpm install && pnpm build
++ # Cannot verify build in this environment
++ # Successor must run these commands locally
+```
+
+**Why**: The session environment doesn't have pnpm installed. All implementation was done without live build verification.
+
+**Risk**: Imports may have typos or path issues that only surface at build time.
+
+### Discrepancy 2: Observer vs IContextExtension
+
+**Expected from archaeology docs**: `IContextExtension` would be primary hook point
+**Observed in code**: `Observer` is the correct pattern for observation
+
+```diff
+- IContextExtension is used for intercepting and modifying behavior
++ Observer is used for observation-only (audit, logging)
++ PipelineExtension implements BOTH interfaces
+```
+
+**Why**: The archaeology didn't distinguish between these patterns. During implementation, we discovered:
+- `IContextExtension`: Intercepts and can MODIFY behavior (secrets, spawn routing)
+- `Observer`: Observes events WITHOUT modifying (audit, metrics)
+
+**Location**: `packages/core/context/src/types.ts` defines both
+
+### Discrepancy 3: @mset/types StateRegistry Location
+
+**Expected**: StateRegistry would be in `@mset/pipeline`
+**Observed**: Must be module augmentation of `@mset/types`
+
+```diff
+- interface StateRegistry {} // in @mset/pipeline
++ declare module '@mset/types' {
++     export interface StateRegistry {
++         // Providers add their keys here
++     }
++ }
+```
+
+**Why**: For module augmentation to work across packages, the base interface must be in a common dependency (`@mset/types`). Providers then augment this shared interface.
+
+### Discrepancy 4: setupDefaults() Extension Registration
+
+**Expected**: Would need to instantiate and attach extensions
+**Observed**: Uses lazy registration via `registerExtension()` metadata
+
+```typescript
+// NOT what we expected:
+// setupDefaults() {
+//     ctx.extend(new PipelineExtension());
+// }
+
+// What it actually does:
+registerExtension({
+    name: 'pipeline',
+    description: 'Compile-time state dependency tracking for enterprise audit',
+    package: '@mset/pipeline',
+    handles: ['audit'],
+});
+```
+
+**Why**: The extension registry is metadata-based for discoverability. Actual instantiation happens when contexts are created with these extensions.
+
+### Discrepancy 5: Enhancement Evaluation Guide Location
+
+**Original location**: `docs/research/stategrant-auditing-integration.md`
+**Moved to**: `docs/contributing/enhancement-evaluation-guide.md`
+
+**But**: The old file still exists (may be empty or have old content). This wasn't cleaned up.
+
+```bash
+ls docs/research/stategrant-auditing-integration.md
+# Still exists - should be deleted or converted to redirect
+```
+
+---
+
+## SECTION 3: The Canonical Truth (Codebase Atlas)
+
+### Load-Bearing Files for StateGrant Auditing
+
+These are the files that MUST exist and be correct for the feature to work:
+
+---
+
+#### FILE 1: `packages/core/pipeline/src/audited-pipeline.ts` (FULL)
+
+```typescript
+/**
+ * AuditedPipeline - Compile-time state dependency tracking
+ * 
+ * This is the core class that provides phantom type tracking for state.
+ * The `Available` type parameter tracks which keys have been set,
+ * enabling compile-time verification of state dependencies.
+ * 
+ * @example
+ * ```typescript
+ * const pipeline = new AuditedPipeline()
+ *     .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+ * 
+ * // Type-safe: can only get keys that have been set
+ * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+ * 
+ * // Type error: 'ssh:session' not in Available
+ * const session = pipeline.get('ssh:session', 'Consumer'); // ❌ Compile error
+ * ```
+ */
+
+import type { StateKey, StateValue } from './state-registry.js';
+import type { StateEvent, ValueSetEvent, ValueReadEvent, AuditTrace } from './state-events.js';
+
+/**
+ * AuditedPipeline tracks state with phantom types AND event sourcing.
+ * 
+ * - `set()` returns new pipeline with key added to Available
+ * - `get()` requires key to be in Available (compile-time check)
+ * - All operations are logged for audit trail
+ * 
+ * @template Available Union of state keys that have been set
+ */
+export class AuditedPipeline<Available extends StateKey = never> {
+    private readonly events: StateEvent[] = [];
+    private readonly values: Map<string, unknown> = new Map();
+    private readonly setters: Map<string, string> = new Map();
+
+    /**
+     * Create a new pipeline, optionally inheriting state from parent.
+     */
+    constructor(parent?: AuditedPipeline<any>) {
+        if (parent) {
+            this.events = [...parent.events];
+            this.values = new Map(parent.values);
+            this.setters = new Map(parent.setters);
+        }
+    }
+
+    /**
+     * Set a state value. Expands the Available type parameter.
+     * 
+     * @param key The state key (must be in StateRegistry)
+     * @param value The value to set (type-checked against StateRegistry)
+     * @param source The name of the component setting this value
+     * @returns New pipeline with key added to Available
+     * 
+     * @example
+     * const p2 = pipeline.set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+     */
+    set<K extends StateKey>(
+        key: K,
+        value: StateValue<K>,
+        source: string
+    ): AuditedPipeline<Available | K> {
+        const event: ValueSetEvent = {
+            type: 'VALUE_SET',
+            key: key as string,
+            value,
+            source,
+            timestamp: new Date(),
+        };
+
+        this.events.push(event);
+        this.values.set(key as string, value);
+        this.setters.set(key as string, source);
+
+        // Return self with expanded type (immutability is at type level)
+        return this as unknown as AuditedPipeline<Available | K>;
+    }
+
+    /**
+     * Get a state value. Only callable if key is in Available.
+     * 
+     * @param key The state key (must have been set previously)
+     * @param consumer The name of the component reading this value
+     * @returns The value (type-safe based on StateRegistry)
+     * 
+     * @example
+     * // Only works if 'tailscale:device-ip' was set earlier
+     * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+     */
+    get<K extends Available & StateKey>(
+        key: K,
+        consumer: string
+    ): StateValue<K> {
+        const event: ValueReadEvent = {
+            type: 'VALUE_READ',
+            key: key as string,
+            consumer,
+            timestamp: new Date(),
+        };
+
+        this.events.push(event);
+
+        return this.values.get(key as string) as StateValue<K>;
+    }
+
+    /**
+     * Check if a key has been set (runtime check).
+     * Use this for optional dependencies.
+     */
+    has(key: StateKey): boolean {
+        return this.values.has(key as string);
+    }
+
+    /**
+     * Get all events (for audit/debugging).
+     */
+    getEvents(): readonly StateEvent[] {
+        return this.events;
+    }
+
+    /**
+     * Build the dependency graph from read/write patterns.
+     * 
+     * @returns Map of consumer -> producers
+     */
+    private buildDependencyGraph(): Record<string, readonly string[]> {
+        const graph: Record<string, string[]> = {};
+
+        for (const event of this.events) {
+            if (event.type === 'VALUE_READ') {
+                const producer = this.setters.get(event.key);
+                if (producer) {
+                    graph[event.consumer] = graph[event.consumer] || [];
+                    if (!graph[event.consumer].includes(producer)) {
+                        graph[event.consumer].push(producer);
+                    }
+                }
+            }
+        }
+
+        return graph;
+    }
+
+    /**
+     * Export the full audit trace for compliance.
+     * 
+     * @returns AuditTrace with events, dependencies, and summary
+     */
+    exportTrace(): AuditTrace {
+        const dependencies = this.buildDependencyGraph();
+
+        const producers = new Set<string>();
+        const consumers = new Set<string>();
+        const uniqueKeys = new Set<string>();
+
+        for (const event of this.events) {
+            if (event.type === 'VALUE_SET') {
+                producers.add(event.source);
+                uniqueKeys.add(event.key);
+            } else if (event.type === 'VALUE_READ') {
+                consumers.add(event.consumer);
+                uniqueKeys.add(event.key);
+            }
+        }
+
+        return {
+            events: [...this.events],
+            dependencies,
+            summary: {
+                totalEvents: this.events.length,
+                uniqueKeys: uniqueKeys.size,
+                producers: [...producers],
+                consumers: [...consumers],
+            },
+        };
+    }
+
+    /**
+     * Export to JSON (for serialization).
+     */
+    toJSON(): object {
+        const trace = this.exportTrace();
+        return {
+            ...trace,
+            events: trace.events.map(e => ({
+                ...e,
+                timestamp: e.timestamp.toISOString(),
+            })),
+        };
+    }
+}
+
+/**
+ * Create a new empty pipeline.
+ */
+export function createPipeline(): AuditedPipeline<never> {
+    return new AuditedPipeline();
+}
+```
+
+---
+
+#### FILE 2: `packages/core/pipeline/src/extension.ts` (FULL)
+
+```typescript
+/**
+ * PipelineExtension - Auto-wiring for audit pipeline
+ * 
+ * This extension implements the Auto-Wired Hybrid pattern:
+ * - Automatically captures events via existing Observer hooks
+ * - Provides opt-in explicit state API for custom state
+ * - Zero burden on provider authors for baseline audit
+ * 
+ * @example
+ * // Auto-wired in @mset/client factory
+ * const ctx = createContext()
+ *     .extend(new PipelineExtension());
+ * 
+ * // Providers work unchanged - events captured automatically
+ * const ssh = SshProvider.attach(ctx);  // Captured!
+ * await ctx.getSecret('SSH_KEY');       // Captured!
+ * 
+ * // Opt-in for custom state
+ * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+ * pipeline?.set('custom:state', value, 'MyProvider');
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IContext, IContextExtension, Observer, SpawnOptions } from '@mset/context';
+import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
+import type { StateKey, StateValue } from './state-registry.js';
+import type { AuditTrace } from './state-events.js';
+
+/**
+ * PipelineExtension provides automatic event capture and explicit state API.
+ */
+export class PipelineExtension implements IContextExtension, Observer {
+    readonly name = 'pipeline';
+
+    private pipeline: AuditedPipeline<any>;
+    private contextId = '';
+
+    constructor(parentPipeline?: AuditedPipeline<any>) {
+        this.pipeline = parentPipeline
+            ? new AuditedPipeline(parentPipeline)
+            : createPipeline();
+    }
+
+    // =========================================================================
+    // IContextExtension Implementation
+    // =========================================================================
+
+    /**
+     * Called when spawn() is invoked with options.
+     * Create child extension with inherited pipeline.
+     */
+    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
+        // Don't intercept spawn - just allow it
+        return Promise.resolve(null);
+    }
+
+    /**
+     * Called when getSecret() is invoked.
+     * Capture secret resolution as evidence.
+     */
+    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null> {
+        // Don't intercept - just pass through
+        // The Observer hook will capture this
+        return Promise.resolve(null);
+    }
+
+    /**
+     * Called before a provider is attached.
+     * Capture provider attachment.
+     */
+    beforeUse?(providerName: string, ctx: IContext<Grant>): void {
+        // Captured via onUse visitor hook
+    }
+
+    // =========================================================================
+    // Observer Implementation (Auto-Capture)
+    // =========================================================================
+
+    /**
+     * Capture grant assertions.
+     */
+    onAssertGrant(contextId: string, grant: Grant): void {
+        this.contextId = contextId;
+        // Record as a transformation: grant -> authorized
+        this.pipeline.set(
+            `_internal:grant:${JSON.stringify(grant)}` as any,
+            true as any,
+            'assertGrant'
+        );
+    }
+
+    /**
+     * Capture spawns for lineage tracking.
+     */
+    onSpawn(parentId: string, childId: string): void {
+        this.pipeline.set(
+            `_internal:spawn:${childId}` as any,
+            { parentId, childId } as any,
+            'spawn'
+        );
+    }
+
+    /**
+     * Capture provider usage.
+     */
+    onUse(contextId: string, providerName: string): void {
+        this.contextId = contextId;
+        this.pipeline.set(
+            `_internal:provider:${providerName}` as any,
+            { contextId, timestamp: new Date() } as any,
+            providerName
+        );
+    }
+
+    /**
```

</details>

---

### Commit: `278316b`

**Message**: docs: session snapshot for foundation strengthening + SecretResolver

```
Author: MSET Agent
Date: Sat Dec 27 17:10:13 2025 -0700

docs: session snapshot for foundation strengthening + SecretResolver


 ...SHOT-Foundation-Strengthening-SecretResolver.md | 889 +++++++++++++++++++++
 1 file changed, 889 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-snapshot/2025-12-27-17-05-SNAPSHOT-Foundation-Strengthening-SecretResolver.md b/docs/session-snapshot/2025-12-27-17-05-SNAPSHOT-Foundation-Strengthening-SecretResolver.md
new file mode 100644
index 0000000..9079503
--- /dev/null
+++ b/docs/session-snapshot/2025-12-27-17-05-SNAPSHOT-Foundation-Strengthening-SecretResolver.md
@@ -0,0 +1,889 @@
+# Context Jumpstart Artifact: Foundation Strengthening + SecretResolver
+
+**Session Date:** 2025-12-27
+**Time Range:** ~15:30 - 17:05 MST
+**Agent Focus:** Foundation strengthening, type safety, package extraction, SecretResolver implementation
+
+---
+
+## SECTION 1: The Epistemic State (Snapshot)
+
+### Current Status: ✅ GREEN
+
+All work is **complete and pushed to origin/main**. The commit `82eeace` contains all foundation strengthening and SecretResolver work. All tests pass. The build is green.
+
+```
+82eeace (HEAD -> main, origin/main) feat: foundation strengthening + SecretResolver
+f1e43da docs: finalized fluent api documentation across repository
+70b3c46 docs: update tutorials and playground for fluent api
+```
+
+### Open Files in Mental Model
+
+1. `/config/Antigravity/project-mset-01-client/packages/exec-ssh/src/ssh-key-manager.ts` - The SshKeyManager implementation with `withKeys` and `withKeysResolver` methods
+2. `/config/Antigravity/project-mset-01-client/packages/secrets/src/resolver.ts` - The new SecretResolver interface
+3. `/config/Antigravity/project-mset-01-client/packages/secrets/src/create-resolver.ts` - Factory functions for creating resolvers
+4. `/config/Antigravity/project-mset-01-client/packages/executor/src/types.ts` - ExecutorOptions with new secretResolver field
+5. `/config/Antigravity/project-mset-01-client/packages/exec-real/src/executor.ts` - RealExecutor using secretResolver when available
+
+### The Next Line
+
+There is no immediate next line - the work was completed and pushed. However, the **logical next steps** for a future session would be:
+
+1. **Clean up temp_* files** in project root - These are archaeological artifacts from capability analysis that should be deleted:
+   - `temp_ansible_provider.ts`
+   - `temp_k8s_provider.ts`
+   - `temp_policy_service.ts`
+   - `temp_policy_test.ts`
+   - `temp_production_guard.ts`
+   - `temp_proxmox_provider.ts`
+   - `temp_real_executor.ts`
+   - `temp_ssh_key_manager.ts`
+   - `temp_ssh_pool.ts`
+   - `temp_terraform_provider.ts`
+   - `temp_topology_executor.ts`
+   - `temp_vault_manager.ts`
+
+2. **Consider implementing remaining features from historical capabilities:**
+   - SSH connection pooling (from `temp_ssh_pool.ts`)
+   - Full provider implementations (Proxmox, Terraform, Ansible, K8s)
+   - Production guard middleware (already partially implemented in `@mset/exec-real/src/middleware/prod-commands.ts`)
+
+---
+
+## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)
+
+### Discrepancy 1: Husky Pre-Commit Hook Requires All Packages to Have Tests
+
+**Expected Behavior (Documentation):** No explicit documentation about test requirements for new packages.
+
+**Observed Behavior (Runtime):** The husky pre-commit hook runs `pnpm test` which fails if ANY package lacks test files. New packages like `@mset/exec-ssh`, `@mset/middleware-topology`, and `@mset/policy` needed placeholder tests added.
+
+**Why:** The monorepo has strict testing enforcement via husky. This is good but undocumented.
+
+**Solution Applied:** Added minimal test files to all new packages:
+- `packages/exec-ssh/tests/ssh-key-manager.test.ts`
+- `packages/middleware-topology/tests/middleware.test.ts`
+- `packages/policy/tests/policy.test.ts`
+
+### Discrepancy 2: RealExecutor Test Expected No Trailing Newline
+
+**Expected Behavior:** `echo "hello world"` returns `hello world`
+
+**Observed Behavior:** Returns `hello world\n` (with trailing newline)
+
+**Why:** Shell commands naturally include trailing newlines in output.
+
+**Solution Applied:** Changed assertion to use `.trim()`:
+```typescript
+expect(result.output?.trim()).toBe('hello world');
+```
+
+### Discrepancy 3: TypeScript Module Resolution with New Packages
+
+**Expected Behavior:** Types should be available immediately after creating source files.
+
+**Observed Behavior:** TypeScript IDE reports type errors until packages are rebuilt. Lint errors like "Property 'secretResolver' does not exist on type 'ExecutorOptions'" persist until `pnpm build` runs.
+
+**Why:** `tsup` builds are required to generate `.d.ts` files. The monorepo uses compiled type declarations, not source references.
+
+**Solution:** Always run `pnpm build` for affected packages before expecting types to resolve.
+
+### Discrepancy 4: Origin/Main Had Diverged
+
+**Expected Behavior:** Local main matches origin/main.
+
+**Observed Behavior:** Origin/main had 5 new commits from another session (fluent API documentation).
+
+**Solution Applied:** Used `git rebase origin/main` to cleanly apply our commit on top of the remote changes.
+
+---
+
+## SECTION 3: The Canonical Truth (Codebase Atlas)
+
+### Load-Bearing Files
+
+The following files are the critical interfaces and implementations that drive the system. They are reproduced here IN FULL for successor agents.
+
+---
+
+### FILE: `packages/secrets/src/resolver.ts` (NEW - This Session)
+
+```typescript
+/**
+ * @mset/secrets - SecretResolver Interface
+ * 
+ * A structured interface for on-demand secret resolution with source tracking.
+ */
+
+/**
+ * A resolved secret with metadata for audit.
+ */
+export interface ResolvedSecret {
+    /** The secret value */
+    value: string;
+    /** Source of the secret (e.g., 'vault', 'env', 'literal') */
+    source: string;
+    /** When the secret was resolved */
+    resolvedAt: Date;
+}
+
+/**
+ * Interface for resolving secrets on-demand.
+ * 
+ * Unlike raw Map<string, string>, this provides:
+ * - Lazy resolution (secrets fetched when needed)
+ * - Source tracking (where did the secret come from?)
+ * - Timestamp tracking (when was it resolved?)
+ */
+export interface SecretResolver {
+    /**
+     * Resolve a single secret by name.
+     * Returns undefined if the secret is not found.
+     */
+    resolve(name: string): Promise<ResolvedSecret | undefined>;
+
+    /**
+     * Resolve multiple secrets at once.
+     * Returns a map of name -> resolved secret (missing secrets are omitted).
+     */
+    resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>>;
+
+    /**
+     * Check if a secret exists without retrieving it.
+     */
+    exists(name: string): Promise<boolean>;
+}
+```
+
+---
+
+### FILE: `packages/secrets/src/create-resolver.ts` (NEW - This Session)
+
+```typescript
+/**
+ * @mset/secrets - SecretResolver Factory Functions
+ * 
+ * Create SecretResolver instances from various sources.
+ */
+
+import type { ISecretProvider } from './types.js';
+import type { SecretResolver, ResolvedSecret } from './resolver.js';
+
+/**
+ * Create a SecretResolver from an ISecretProvider.
+ * This bridges the existing provider system with the new resolver interface.
+ */
+export function createResolverFromProvider(provider: ISecretProvider): SecretResolver {
+    return {
+        async resolve(name: string): Promise<ResolvedSecret | undefined> {
+            const result = await provider.resolve(name);
+            if (!result) return undefined;
+            
+            return {
+                value: result.value,
+                source: result.source,
+                resolvedAt: new Date(),
+            };
+        },
+
+        async resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>> {
+            const results = new Map<string, ResolvedSecret>();
+            
+            // Use provider's resolveMany if available
+            if (provider.resolveMany) {
+                const providerResults = await provider.resolveMany(names);
+                for (const [name, result] of providerResults) {
+                    if (result) {
+                        results.set(name, {
+                            value: result.value,
+                            source: result.source,
+                            resolvedAt: new Date(),
+                        });
+                    }
+                }
+            } else {
+                // Fallback to individual resolution
+                await Promise.all(names.map(async (name) => {
+                    const result = await this.resolve(name);
+                    if (result) {
+                        results.set(name, result);
+                    }
+                }));
+            }
+            
+            return results;
+        },
+
+        async exists(name: string): Promise<boolean> {
+            return provider.exists(name);
+        }
+    };
+}
+
+/**
+ * Create a SecretResolver from a pre-resolved Map.
+ * Useful for backwards compatibility with existing Map<string, string> patterns.
+ */
+export function createResolverFromMap(
+    secrets: Map<string, string>, 
+    source: string = 'map'
+): SecretResolver {
+    return {
+        async resolve(name: string): Promise<ResolvedSecret | undefined> {
+            const value = secrets.get(name);
+            if (value === undefined) return undefined;
+            
+            return {
+                value,
+                source,
+                resolvedAt: new Date(),
+            };
+        },
+
+        async resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>> {
+            const results = new Map<string, ResolvedSecret>();
+            
+            for (const name of names) {
+                const value = secrets.get(name);
+                if (value !== undefined) {
+                    results.set(name, {
+                        value,
+                        source,
+                        resolvedAt: new Date(),
+                    });
+                }
+            }
+            
+            return results;
+        },
+
+        async exists(name: string): Promise<boolean> {
+            return secrets.has(name);
+        }
+    };
+}
+
+/**
+ * Create a SecretResolver that chains multiple resolvers.
+ * Tries each resolver in order until one returns a value.
+ */
+export function chainResolvers(...resolvers: SecretResolver[]): SecretResolver {
+    return {
+        async resolve(name: string): Promise<ResolvedSecret | undefined> {
+            for (const resolver of resolvers) {
+                const result = await resolver.resolve(name);
+                if (result) return result;
+            }
+            return undefined;
+        },
+
+        async resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>> {
+            const results = new Map<string, ResolvedSecret>();
+            const remaining = new Set(names);
+            
+            for (const resolver of resolvers) {
+                if (remaining.size === 0) break;
+                
+                const partialResults = await resolver.resolveMany([...remaining]);
+                for (const [name, result] of partialResults) {
+                    results.set(name, result);
+                    remaining.delete(name);
+                }
+            }
+            
+            return results;
+        },
+
+        async exists(name: string): Promise<boolean> {
+            for (const resolver of resolvers) {
+                if (await resolver.exists(name)) return true;
+            }
+            return false;
+        }
+    };
+}
+```
+
+---
+
+### FILE: `packages/exec-ssh/src/interfaces.ts` (NEW - This Session)
+
+```typescript
+/**
+ * ISshKeyManager - Interface for SSH key management dependency injection
+ */
+
+import type { ChainStep } from './types.js';
+
+/**
+ * Minimal SecretResolver interface for dependency injection.
+ */
+export interface SecretResolverLike {
+    resolve(name: string): Promise<{ value: string; source: string } | undefined>;
+}
+
+/**
+ * Interface for SSH key management.
+ * Allows dependency injection and mocking of key handling.
+ */
+export interface ISshKeyManager {
+    /**
+     * Execute a callback with temporary SSH keys injected into the chain.
+     * Keys are written to temp files and cleaned up after execution.
+     */
+    withKeys<T>(
+        chain: ChainStep[],
+        secrets: Map<string, string>,
+        callback: (chain: ChainStep[]) => Promise<T>
+    ): Promise<T>;
+
+    /**
+     * Execute a callback with temporary SSH keys resolved on-demand.
+     * Uses SecretResolver for lazy resolution with source tracking.
+     */
+    withKeysResolver<T>(
+        chain: ChainStep[],
+        resolver: SecretResolverLike,
+        callback: (chain: ChainStep[]) => Promise<T>
+    ): Promise<T>;
+
+    /**
+     * Build a command string for a chain of steps, handling ProxyCommand for multi-hop SSH.
+     */
+    buildChainCommand(chain: ChainStep[], innerCommand: string): string;
+
+    /**
+     * Build a single SSH command for one step (used internally by buildChainCommand).
+     */
+    buildSshCommand(step: ChainStep, innerCommand: string): string;
+}
+```
+
+---
+
+### FILE: `packages/exec-ssh/src/types.ts` (NEW - This Session)
+
+```typescript
+/**
+ * @mset/exec-ssh - Step Types
+ * 
+ * Discriminated unions for type-safe execution chains.
+ */
+
+/**
+ * SSH step options
+ */
+export interface SshStepOptions {
+    host: string;
+    user?: string;
+    port?: number;
+    keySecret?: string;
+    /** Runtime path to temp key file (set by withKeys) */
+    keyPath?: string;
+}
+
+/**
+ * SSH execution step
+ */
+export interface SshStep {
+    type: 'ssh';
+    target: string;
+    options?: SshStepOptions;
+}
+
+/**
+ * LXC container step options
+ */
+export interface LxcStepOptions {
+    container: string;
+}
+
+/**
+ * LXC container execution step
+ */
+export interface LxcStep {
+    type: 'lxc';
+    target: string;
+    options?: LxcStepOptions;
+}
+
+/**
+ * Docker container step options
+ */
+export interface DockerStepOptions {
+    container: string;
+    runtime?: 'docker' | 'podman';
+}
+
+/**
+ * Docker container execution step
+ */
+export interface DockerStep {
+    type: 'docker';
+    target: string;
+    options?: DockerStepOptions;
+}
+
+/**
+ * Union of all execution step types
+ */
+export type ChainStep = SshStep | LxcStep | DockerStep;
+```
+
+---
+
+### FILE: `packages/topology/src/types.ts` (MODIFIED - This Session)
+
+The critical addition is the `EdgeParams` discriminated union:
+
+```typescript
+/**
+ * Edge parameters discriminated union for type-safe connection handling.
+ */
+export interface SshEdgeParams {
+    host: string;
+    user?: string;
+    port?: number;
+    keySecret?: string;
+}
+
+export interface LxcEdgeParams {
+    container: string;
+}
+
+export interface DockerEdgeParams {
+    container: string;
+    runtime?: 'docker' | 'podman';
+}
+
+export interface K8sExecEdgeParams {
+    namespace?: string;
+    pod: string;
+    container?: string;
+}
+
+export interface TailscaleEdgeParams {
+    hostname: string;
+    tailscaleSsh?: boolean;
+}
+
+/**
+ * Union of all edge parameter types for type-safe handling.
+ */
+export type EdgeParams = 
+    | SshEdgeParams 
+    | LxcEdgeParams 
+    | DockerEdgeParams 
+    | K8sExecEdgeParams 
+    | TailscaleEdgeParams;
+```
+
+---
+
+### FILE: `packages/executor/src/types.ts` (MODIFIED - This Session)
+
+The critical additions are the `secretResolver` field and typed `topologyPath`:
+
+```typescript
+export interface ExecutorOptions {
+    /** Working directory */
+    cwd?: string;
+
+    /** Environment variables */
+    env?: Record<string, string>;
```

</details>

---

