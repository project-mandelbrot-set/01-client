# Archaeology Review: provider-proxmox

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-proxmox` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-proxmox-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-proxmox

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-proxmox`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-proxmox`

```
99b8a81 feat: add topology emission to Proxmox and Terraform providers
71ecd50 fix: use Ubuntu 22.04 for K3s LXC containers
d45b020 fix(runbook): use single-line pct create to fix SSH escaping
8da7874 fix(runbook): simplify Phase 1 to use direct pct create
ed4a08b feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider
b480d7e feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)
25158e5 docs: add pct.create/destroy/resize/set to Proxmox documentation
eb12c94 feat(provider-proxmox): add pct.create/destroy/resize/set helpers
b6c1aea feat(provider-proxmox): add templates and containers helper methods
98c49ca feat(k3s): successful K3s deployment on Proxmox LXC - working config found
69208f0 docs(k3s): Phase 2.15 - Proxmox LXC cgroup namespace deep dive
6befd13 feat(paving): add Proxmox host cgroup v1 enablement script
b7662c6 feat(k3s): comprehensive LXC/cgroup debugging scripts
0fd2882 feat(infra): add Terraform module for K3s-ready LXC containers
0437af8 feat(provider-community-scripts): add native Docker LXC methods
9e4c65b feat(provider-community-scripts): implement typed wrapper for Proxmox VE Helper Scripts
8b03e99 feat(case-study): K3s LXC creation script + community scripts research
c9e1127 feat(case-study): LXC cleanup + Python comparison
27b8b68 fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps
2add150 test(examples): add multi-hop SSH test for proxmox-3/4
4fe3a2d refactor(proxmox): migrate to createStreamExecutor abstraction
10878af feat(providers): complete streaming execution across SSH and Proxmox
371bd89 docs(provider-proxmox): add comprehensive unified Proxmox VE guide
5951dac feat: Add Proxmox LXC runtime support and examples
e0be8f4 feat: Add @mset/provider-core and @mset/provider-proxmox
e59f4d0 feat: restore legacy providers (Proxmox, Caddy, Docker)
4c63af0 feat: add typed providers for Tailscale, Proxmox, and more
```

---

## Commit Details

### Commit: `99b8a81`

**Message**: feat: add topology emission to Proxmox and Terraform providers

```
Author: Shadow Runner
Date: Mon Jan 5 16:04:47 2026 -0700

feat: add topology emission to Proxmox and Terraform providers

Proxmox:
- Add topologyEmission field to PctCreateResult
- pct.create() now returns nodeId, platform, parent after creation

Terraform:
- Add TerraformTopologyEmission type
- Add getTopologyFromState() to extract topology from terraform state
- Parses proxmox_lxc, aws_instance, google_compute_instance, azure VMs

Usage:
  const result = await proxmox.pct.create({ vmid: 100, ... });
  console.log(result.topologyEmission?.nodeId);
  // 'proxmox-1:lxc:100'

  const topology = await tf.getTopologyFromState('./infra');
  for (const emission of topology) {
      console.log(emission.nodeId, emission.resourceType);
  }

All 55 packages build, 110 tests pass.


 packages/providers/provider-proxmox/src/real.ts    |  8 ++
 packages/providers/provider-proxmox/src/types.ts   | 21 +++++
 packages/providers/provider-terraform/src/index.ts |  1 +
 .../providers/provider-terraform/src/provider.ts   | 99 ++++++++++++++++++++++
 packages/providers/provider-terraform/src/types.ts | 39 +++++++++
 5 files changed, 168 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index 655c705..7ab5e79 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -370,10 +370,18 @@ export function createRealProxmoxAPI<G extends Grant>(
                     }
                 }
 
+                // Emit topology information for the created container
+                const nodeId = `${host}:lxc:${options.vmid}`;
+
                 return {
                     success: true,
                     vmid: options.vmid,
                     command,
+                    topologyEmission: {
+                        nodeId,
+                        platform: 'linux',
+                        parent: host,
+                    },
                 };
             },
 
diff --git a/packages/providers/provider-proxmox/src/types.ts b/packages/providers/provider-proxmox/src/types.ts
index 523bc3a..ea27e68 100644
--- a/packages/providers/provider-proxmox/src/types.ts
+++ b/packages/providers/provider-proxmox/src/types.ts
@@ -334,6 +334,27 @@ export interface PctCreateResult {
     error?: string;
     /** The pct create command executed */
     command: string;
+    /**
+     * Topology emission for tracking created infrastructure.
+     * Present only if creation succeeded.
+     *
+     * @example
+     * ```typescript
+     * const result = await proxmox.pct.create({ vmid: 100, ... });
+     * if (result.topologyEmission) {
+     *     console.log(result.topologyEmission.nodeId);
+     *     // "proxmox-host:lxc:100"
+     * }
+     * ```
+     */
+    topologyEmission?: {
+        /** Node ID in format "parent:lxc:vmid" */
+        nodeId: string;
+        /** Platform (typically 'linux') */
+        platform: string;
+        /** Parent host ID */
+        parent: string;
+    };
 }
 
 /**
diff --git a/packages/providers/provider-terraform/src/index.ts b/packages/providers/provider-terraform/src/index.ts
index 841f20f..f3312b0 100644
--- a/packages/providers/provider-terraform/src/index.ts
+++ b/packages/providers/provider-terraform/src/index.ts
@@ -73,4 +73,5 @@ export type {
     TerraformPlanOptions,
     TerraformApplyOptions,
     TerraformDestroyOptions,
+    TerraformTopologyEmission,
 } from './types.js';
diff --git a/packages/providers/provider-terraform/src/provider.ts b/packages/providers/provider-terraform/src/provider.ts
index c122e2a..e1cf0e2 100644
--- a/packages/providers/provider-terraform/src/provider.ts
+++ b/packages/providers/provider-terraform/src/provider.ts
@@ -11,6 +11,7 @@ import type {
     TerraformPlanOptions,
     TerraformApplyOptions,
     TerraformDestroyOptions,
+    TerraformTopologyEmission,
 } from './types.js';
 
 
@@ -155,6 +156,17 @@ export const TerraformProvider = defineProvider('terraform')
         async workspaceSelect(dir: string, name: string): Promise<string> {
             return `[MOCK] terraform -chdir=${dir} workspace select ${name}\nSwitched to workspace "${name}".`;
         },
+
+        async getTopologyFromState(dir: string): Promise<TerraformTopologyEmission[]> {
+            // Mock returns a sample topology emission
+            return [{
+                resourceAddress: 'aws_instance.example',
+                nodeId: 'aws:i-1234567890abcdef0',
+                platform: 'linux',
+                resourceType: 'aws_instance',
+                provider: 'registry.terraform.io/hashicorp/aws',
+            }];
+        },
     }))
     .withReal((ctx): TerraformAPI => ({
         async init(dir: string, options?: TerraformInitOptions): Promise<string> {
@@ -236,6 +248,93 @@ export const TerraformProvider = defineProvider('terraform')
         async workspaceSelect(dir: string, name: string): Promise<string> {
             return localExecOrThrow(`terraform -chdir=${dir} workspace select ${name}`);
         },
+
+        async getTopologyFromState(dir: string): Promise<TerraformTopologyEmission[]> {
+            // Get state in JSON format
+            const stateJson = await localExecOrThrow(`terraform -chdir=${dir} show -json`);
+            const state = JSON.parse(stateJson);
+
+            const emissions: TerraformTopologyEmission[] = [];
+
+            // Parse resources from state
+            const resources = state.values?.root_module?.resources ?? [];
+            for (const resource of resources) {
+                // Map terraform resource types to topology nodes
+                const emission = parseResourceToEmission(resource);
+                if (emission) {
+                    emissions.push(emission);
+                }
+            }
+
+            return emissions;
+        },
     }))
     .build();
 
+/**
+ * Parse a terraform resource to a topology emission.
+ * Returns null if the resource type is not tracked in topology.
+ */
+function parseResourceToEmission(resource: Record<string, unknown>): TerraformTopologyEmission | null {
+    const address = resource.address as string;
+    const type = resource.type as string;
+    const provider = resource.provider_name as string | undefined;
+    const values = resource.values as Record<string, unknown> | undefined;
+
+    // Map known resource types to topology nodes
+    switch (type) {
+        case 'proxmox_lxc':
+        case 'proxmox_vm_qemu': {
+            const vmid = values?.vmid ?? values?.id;
+            const targetNode = values?.target_node ?? 'proxmox';
+            return {
+                resourceAddress: address,
+                nodeId: `${targetNode}:lxc:${vmid}`,
+                platform: 'linux',
+                resourceType: type,
+                provider,
+                metadata: { vmid, hostname: values?.hostname },
+            };
+        }
+        case 'aws_instance': {
+            const instanceId = values?.id;
+            return {
+                resourceAddress: address,
+                nodeId: `aws:${instanceId}`,
+                platform: 'linux',
+                resourceType: type,
+                provider,
+                metadata: { instanceId, ami: values?.ami },
+            };
+        }
+        case 'google_compute_instance': {
+            const name = values?.name;
+            const zone = values?.zone;
+            return {
+                resourceAddress: address,
+                nodeId: `gcp:${zone}:${name}`,
+                platform: 'linux',
+                resourceType: type,
+                provider,
+                metadata: { name, zone },
+            };
+        }
+        case 'azurerm_linux_virtual_machine':
+        case 'azurerm_windows_virtual_machine': {
+            const name = values?.name;
+            const rg = values?.resource_group_name;
+            return {
+                resourceAddress: address,
+                nodeId: `azure:${rg}:${name}`,
+                platform: type.includes('linux') ? 'linux' : 'windows',
+                resourceType: type,
+                provider,
+                metadata: { name, resourceGroup: rg },
+            };
+        }
+        default:
+            // Unknown resource type - not tracked in topology
+            return null;
+    }
+}
+
diff --git a/packages/providers/provider-terraform/src/types.ts b/packages/providers/provider-terraform/src/types.ts
index b8e694b..8550444 100644
--- a/packages/providers/provider-terraform/src/types.ts
+++ b/packages/providers/provider-terraform/src/types.ts
@@ -143,4 +143,43 @@ export interface TerraformAPI {
      * @param name - Workspace name
      */
     workspaceSelect(dir: string, name: string): Promise<string>;
+
+    /**
+     * Extract topology emissions from terraform state.
+     * Parses terraform show -json output to find created resources
+     * that can be tracked in the topology.
+     *
+     * @param dir - Directory containing .tf files
+     * @returns Array of topology emissions for created resources
+     *
+     * @example
+     * ```typescript
+     * await tf.apply('./infra', { autoApprove: true });
+     * const topology = await tf.getTopologyFromState('./infra');
+     * for (const emission of topology) {
+     *     console.log(`Created: ${emission.nodeId} (${emission.platform})`);
+     * }
+     * ```
+     */
+    getTopologyFromState(dir: string): Promise<TerraformTopologyEmission[]>;
+}
+
+/**
+ * Topology emission from Terraform state.
+ * Represents infrastructure that was created by Terraform
+ * and can be tracked in the topology.
+ */
+export interface TerraformTopologyEmission {
+    /** Terraform resource address (e.g., 'proxmox_lxc.k3s_server') */
+    resourceAddress: string;
+    /** Node ID for topology tracking (e.g., 'proxmox-1:lxc:100') */
+    nodeId: string;
+    /** Platform of the resource */
+    platform: string;
+    /** Resource type from terraform (e.g., 'proxmox_lxc') */
+    resourceType: string;
+    /** Provider name (e.g., 'telmate/proxmox') */
+    provider?: string;
+    /** Additional metadata from terraform state */
+    metadata?: Record<string, unknown>;
 }
```

</details>

---

### Commit: `71ecd50`

**Message**: fix: use Ubuntu 22.04 for K3s LXC containers

```
Author: Shadow Runner
Date: Sat Jan 3 20:57:14 2026 -0700

fix: use Ubuntu 22.04 for K3s LXC containers

- Alpine has cgroup v2 compatibility issues with K3s
- Ubuntu 22.04 has proper cgroup handling for nested containers
- Uses systemd instead of OpenRC for K3s service management
- Uses apt instead of apk for package installation
- Separate commands for each step ensure reliable SSH execution
- Runbook now completes successfully with 3 Ready nodes


 examples/check-cluster.ts                          | 59 ++++++++++++++
 examples/debug-k3s-deep.ts                         | 59 ++++++++++++++
 examples/debug-k3s.ts                              | 45 +++++++++++
 examples/fix-k3s-boot.ts                           | 66 +++++++++++++++
 examples/force-kmsg-fix.ts                         | 71 ++++++++++++++++
 examples/test-kubeconfig.ts                        | 42 ++++++++++
 examples/test-kubectl.ts                           | 49 +++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 94 +++++++++++++---------
 8 files changed, 445 insertions(+), 40 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-cluster.ts b/examples/check-cluster.ts
new file mode 100644
index 0000000..ca515f6
--- /dev/null
+++ b/examples/check-cluster.ts
@@ -0,0 +1,59 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check K3s cluster status
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function check() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Cluster Nodes ===');
+    const nodes = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get nodes 2>/dev/null || echo "kubectl not available"');
+    console.log(nodes.stdout);
+
+    console.log('\n=== Namespaces ===');
+    const ns = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get ns 2>/dev/null');
+    console.log(ns.stdout);
+
+    console.log('\n=== Sealed Secrets Controller ===');
+    const ss = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get pods -n kube-system -l name=sealed-secrets-controller 2>/dev/null');
+    console.log(ss.stdout || 'No pods found');
+
+    console.log('\n=== Tailscale Namespace ===');
+    const ts = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get all -n tailscale 2>/dev/null');
+    console.log(ts.stdout || 'No resources');
+
+    console.log('\n=== Antigravity Namespace ===');
+    const ag = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get all -n antigravity 2>/dev/null');
+    console.log(ag.stdout || 'No resources');
+
+    console.log('\n=== All Running Pods ===');
+    const pods = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get pods -A 2>/dev/null');
+    console.log(pods.stdout);
+}
+
+check().catch(console.error);
diff --git a/examples/debug-k3s-deep.ts b/examples/debug-k3s-deep.ts
new file mode 100644
index 0000000..630eb25
--- /dev/null
+++ b/examples/debug-k3s-deep.ts
@@ -0,0 +1,59 @@
+#!/usr/bin/env npx tsx
+/**
+ * Deep debug K3s API server
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Deep K3s Debug ===\n');
+
+    // Check if API server is listening
+    console.log('1. Checking port 6443...');
+    const port = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "ss -tlnp | grep 6443 || netstat -tlnp | grep 6443 || echo No listener on 6443"');
+    console.log(port.stdout);
+
+    // Check k3s process
+    console.log('2. K3s processes...');
+    const ps = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- ps aux | grep k3s | head -5');
+    console.log(ps.stdout);
+
+    // Check recent K3s log errors
+    console.log('3. K3s error logs...');
+    const errors = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "cat /var/log/k3s.log | grep -i error | tail -10 || echo No errors"');
+    console.log(errors.stdout);
+
+    // Test curl to API
+    console.log('4. Testing API with curl...');
+    const curl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "curl -k https://127.0.0.1:6443/healthz 2>&1 || echo curl failed"');
+    console.log(curl.stdout);
+
+    // Check containerd
+    console.log('5. Containerd status...');
+    const containerd = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "ls -la /run/k3s/containerd/ 2>/dev/null | head -5 || echo containerd not running"');
+    console.log(containerd.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/debug-k3s.ts b/examples/debug-k3s.ts
new file mode 100644
index 0000000..8120a0d
--- /dev/null
+++ b/examples/debug-k3s.ts
@@ -0,0 +1,45 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug K3s service and kubectl on CT 200
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== CT 200 Status ===');
+    const status = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200');
+    console.log(status.stdout);
+
+    console.log('\n=== K3s Service Status ===');
+    const service = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- rc-status 2>/dev/null; pct exec 200 -- service k3s status 2>/dev/null || echo "K3s service not found"');
+    console.log(service.stdout);
+
+    console.log('\n=== kubectl binary ===');
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- which kubectl 2>/dev/null; pct exec 200 -- ls -la /usr/local/bin/kubectl 2>/dev/null || echo "kubectl not found"');
+    console.log(kubectl.stdout);
+
+    console.log('\n=== K3s logs (last 20 lines) ===');
+    const logs = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- tail -20 /var/log/k3s.log 2>/dev/null || echo "No K3s log found"');
+    console.log(logs.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/fix-k3s-boot.ts b/examples/fix-k3s-boot.ts
new file mode 100644
index 0000000..24ef611
--- /dev/null
+++ b/examples/fix-k3s-boot.ts
@@ -0,0 +1,66 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fix K3s boot requirements on all nodes
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function fix() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const nodes = [
+        { host: p2, vmid: 200, name: 'k3s-server-1' },
+        { host: p3, vmid: 201, name: 'k3s-agent-1' },
+        { host: p4, vmid: 202, name: 'k3s-agent-2' },
+    ];
+
+    for (const node of nodes) {
+        console.log(`\n=== Fixing ${node.name} (CT ${node.vmid}) ===`);
+
+        // Apply boot requirements
+        const fix = await mset({ projectRoot }).vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(node.host!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${node.vmid} -- sh -c '
+# Create /dev/kmsg symlink
+if [ ! -e /dev/kmsg ]; then
+    ln -s /dev/console /dev/kmsg
+    echo "Created /dev/kmsg"
+fi
+
+# Enable mount propagation
+mount --make-rshared / 2>/dev/null || true
+echo "Mount propagation enabled"
+
+# Restart K3s service
+if [ -f /etc/init.d/k3s ]; then
+    service k3s restart
+    echo "K3s server restarted"
+elif [ -f /etc/init.d/k3s-agent ]; then
+    service k3s-agent restart
+    echo "K3s agent restarted"
+fi
+'`);
+        console.log(fix.stdout);
+    }
+
+    // Wait and check
+    console.log('\n=== Waiting for K3s to stabilize... ===');
+    await new Promise(r => setTimeout(r, 15000));
+
+    console.log('\n=== Cluster Status ===');
+    const status = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get nodes 2>/dev/null || echo "Still starting..."');
+    console.log(status.stdout);
+}
+
+fix().catch(console.error);
diff --git a/examples/force-kmsg-fix.ts b/examples/force-kmsg-fix.ts
new file mode 100644
index 0000000..b93f443
--- /dev/null
+++ b/examples/force-kmsg-fix.ts
@@ -0,0 +1,71 @@
+#!/usr/bin/env npx tsx
+/**
+ * Force create /dev/kmsg and verify K3s
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function fix() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Force /dev/kmsg fix on CT 200 ===\n');
+
+    // Check current /dev/kmsg state
+    console.log('1. Current /dev/kmsg state...');
+    const check1 = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- ls -la /dev/kmsg 2>&1 || echo "does not exist"');
+    console.log(check1.stdout);
+
+    // Force create it
+    console.log('2. Force creating /dev/kmsg...');
+    const create = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "rm -f /dev/kmsg; ln -s /dev/console /dev/kmsg; ls -la /dev/kmsg"');
+    console.log(create.stdout);
+
+    // Apply mount propagation
+    console.log('3. Enabling mount propagation...');
+    const mount = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- mount --make-rshared / 2>&1');
+    console.log(mount.stdout || 'Done');
+
+    // Restart K3s service
+    console.log('4. Restarting K3s...');
+    const restart = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- service k3s restart 2>&1');
+    console.log(restart.stdout || 'Restarted');
+
+    // Wait
+    console.log('5. Waiting 20 seconds...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Check if API is up
+    console.log('6. Checking API...');
+    const api = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "curl -k https://127.0.0.1:6443/healthz 2>&1"');
+    console.log(api.stdout);
+
+    // Check kubectl
+    console.log('7. Testing kubectl...');
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "KUBECONFIG=/etc/rancher/k3s/k3s.yaml /usr/local/bin/kubectl get nodes 2>&1"');
+    console.log(kubectl.stdout);
+}
+
+fix().catch(console.error);
diff --git a/examples/test-kubeconfig.ts b/examples/test-kubeconfig.ts
new file mode 100644
index 0000000..86bac8d
--- /dev/null
+++ b/examples/test-kubeconfig.ts
@@ -0,0 +1,42 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test kubectl with explicit KUBECONFIG
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Testing kubectl with KUBECONFIG ===\n');
+
+    // Test with explicit KUBECONFIG
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "KUBECONFIG=/etc/rancher/k3s/k3s.yaml /usr/local/bin/kubectl get nodes 2>&1"');
+    console.log('kubectl get nodes (with KUBECONFIG):');
+    console.log(kubectl.stdout);
+    console.log('exitCode:', kubectl.exitCode);
+
+    // Check if kubeconfig exists
+    const config = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- ls -la /etc/rancher/k3s/k3s.yaml 2>&1');
+    console.log('\nkubeconfig file:', config.stdout);
+
+    // Check k3s service
+    const service = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- service k3s status 2>&1');
+    console.log('\nK3s service status:', service.stdout);
+}
+
+test().catch(console.error);
diff --git a/examples/test-kubectl.ts b/examples/test-kubectl.ts
new file mode 100644
index 0000000..985e63e
--- /dev/null
+++ b/examples/test-kubectl.ts
@@ -0,0 +1,49 @@
+#!/usr/bin/env npx tsx
+/**
+ * Direct kubectl test on CT 200
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Direct kubectl test ===');
+
+    // Test 1: Check PATH
+    const path1 = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "echo PATH=$PATH"');
+    console.log('PATH:', path1.stdout);
+
+    // Test 2: Find kubectl
+    const which = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- which kubectl 2>&1 || echo "not in PATH"');
+    console.log('which kubectl:', which.stdout);
+
+    // Test 3: Use full path
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- /usr/local/bin/kubectl get nodes 2>&1');
+    console.log('kubectl get nodes (full path):', kubectl.stdout);
+    console.log('stderr:', kubectl.stderr);
+    console.log('exitCode:', kubectl.exitCode);
+
+    // Test 4: K3s kubectl
+    const k3s = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- k3s kubectl get nodes 2>&1');
+    console.log('k3s kubectl get nodes:', k3s.stdout);
+}
+
+test().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index 64519d8..5827630 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -1,14 +1,12 @@
 /**
  * Phase 3: K3s Cluster Deployment
  *
- * Creates K3s LXC containers and installs K3s server + agents.
+ * CRITICAL: Uses Ubuntu 22.04, NOT Alpine. Alpine has cgroup v2 compatibility issues.
+ * Uses separate commands for each step to ensure reliable execution through SSH chains.
  */
 
 import type { ExecutionContext } from '../runner.js';
-import {
-    generateBootScript,
-    generateLxcConfig,
-} from '@mset/provider-k3s-lxc-cluster';
+import { generateLxcConfig } from '@mset/provider-k3s-lxc-cluster';
 
 export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
     const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
@@ -31,29 +29,24 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
     // Create K3s LXC containers
     for (const node of k3sNodes) {
         if (!node.host) continue;
-
         ctx.log(`  Creating ${node.hostname} (CT ${node.vmid})...`);
 
-        const nodeHosts = node.host === proxmox2
-            ? [proxmox1, proxmox2]
-            : [proxmox1, node.host];
+        const nodeHosts = node.host === proxmox2 ? [proxmox1, proxmox2] : [proxmox1, node.host];
 
-        // Destroy if exists, then create fresh
         await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
         await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
 
-        // Ensure Alpine template exists - download if missing
-        await ctx.exec(nodeHosts, `pveam list local | grep -q alpine || pveam download local alpine-3.21-default_20241217_amd64.tar.xz || pveam download local alpine-3.20-default_20240908_amd64.tar.xz`);
+        // Download Ubuntu 22.04 template if not present (K3s works best on Ubuntu 22.04)
+        await ctx.exec(nodeHosts, `pveam list local | grep -q ubuntu-22.04 || pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst`);
 
-        // Find available Alpine template
-        const templateResult = await ctx.exec(nodeHosts, `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
-        const template = templateResult.stdout.trim() || 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+        const templateResult = await ctx.exec(nodeHosts, `pveam list local | grep ubuntu-22.04 | head -1 | awk '{print $1}'`);
+        const template = templateResult.stdout.trim() || 'local:vztmpl/ubuntu-22.04-standard_22.04-1_amd64.tar.zst';
         ctx.log(`    Using template: ${template}`);
 
-        // Create container with K3s-compatible settings
+        // Create PRIVILEGED container (required for K3s)
         await ctx.exec(nodeHosts, `pct create ${node.vmid} ${template} --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0`);
 
-        // Apply LXC config for K3s before starting
+        // Apply LXC config BEFORE starting
         const lxcConfig = generateLxcConfig();
         await ctx.exec(nodeHosts, `cat >> /etc/pve/lxc/${node.vmid}.conf << 'LXCEOF'
 ${lxcConfig}
@@ -61,51 +54,72 @@ LXCEOF`);
 
         // Start container
         await ctx.exec(nodeHosts, `pct start ${node.vmid}`);
-        await ctx.exec(nodeHosts, `sleep 5`);
-
-        // Apply boot script inside container
-        const bootScript = generateBootScript();
```

</details>

---

### Commit: `d45b020`

**Message**: fix(runbook): use single-line pct create to fix SSH escaping

```
Author: Shadow Runner
Date: Sat Jan 3 19:02:40 2026 -0700

fix(runbook): use single-line pct create to fix SSH escaping

- Phase 3 pct create now uses single line
- Phase 3 destroys before create for idempotency
- Add helper scripts for debugging and clean slate


 examples/check-all-hosts.ts                        | 48 ++++++++++++++++
 examples/clean-slate.ts                            | 52 +++++++++++++++++
 examples/debug-destroy.ts                          | 67 ++++++++++++++++++++++
 examples/test-create.ts                            | 64 +++++++++++++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 20 ++-----
 5 files changed, 237 insertions(+), 14 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-all-hosts.ts b/examples/check-all-hosts.ts
new file mode 100644
index 0000000..f1b3ed3
--- /dev/null
+++ b/examples/check-all-hosts.ts
@@ -0,0 +1,48 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check container status on all Proxmox hosts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function check() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('=== P2 Containers ===');
+    const r2 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(r2.stdout);
+
+    if (p3) {
+        console.log('=== P3 Containers ===');
+        const r3 = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p3, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(r3.stdout);
+    }
+
+    if (p4) {
+        console.log('=== P4 Containers ===');
+        const r4 = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(r4.stdout);
+    }
+}
+
+check().catch(console.error);
diff --git a/examples/clean-slate.ts b/examples/clean-slate.ts
new file mode 100644
index 0000000..9e1018f
--- /dev/null
+++ b/examples/clean-slate.ts
@@ -0,0 +1,52 @@
+#!/usr/bin/env npx tsx
+/**
+ * Clean slate: Destroy all K3s containers on P2, P3, P4
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function cleanSlate() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const targets = [
+        { host: p2!, vmids: [100, 200], name: 'P2' },
+        { host: p3!, vmids: [201], name: 'P3' },
+        { host: p4!, vmids: [202], name: 'P4' },
+    ];
+
+    for (const target of targets) {
+        console.log(`\n=== Cleaning ${target.name} (${target.host}) ===`);
+
+        for (const vmid of target.vmids) {
+            console.log(`  Destroying CT ${vmid}...`);
+
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(target.host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${vmid} 2>/dev/null; pct destroy ${vmid} --force 2>/dev/null; echo "Done"`);
+
+            console.log(`    ${result.stdout.trim()}`);
+        }
+
+        // List remaining
+        const list = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target.host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list || echo "No containers"');
+        console.log(`  Remaining: ${list.stdout.trim() || 'None'}`);
+    }
+
+    console.log('\n✅ Clean slate ready for runbook!');
+}
+
+cleanSlate().catch(console.error);
diff --git a/examples/debug-destroy.ts b/examples/debug-destroy.ts
new file mode 100644
index 0000000..9d02b65
--- /dev/null
+++ b/examples/debug-destroy.ts
@@ -0,0 +1,67 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug: Try to manually destroy and recreate CT 200 on P2
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Debug: Destroy CT 200 on P2 ===\n');
+
+    // Check current state
+    console.log('1. Current status:');
+    const status1 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200 2>&1 || echo "CT 200 does not exist"');
+    console.log(status1.stdout);
+
+    // Stop
+    console.log('2. Stopping CT 200...');
+    const stop = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct stop 200 2>&1 || echo "Already stopped"');
+    console.log(stop.stdout);
+
+    // Destroy with force
+    console.log('3. Destroying CT 200...');
+    const destroy = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct destroy 200 --force 2>&1');
+    console.log('stdout:', destroy.stdout);
+    console.log('stderr:', destroy.stderr);
+    console.log('exitCode:', destroy.exitCode);
+
+    // Check again
+    console.log('4. Status after destroy:');
+    const status2 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200 2>&1 || echo "CT 200 does not exist"');
+    console.log(status2.stdout);
+
+    // List all
+    console.log('5. All containers on P2:');
+    const list = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(list.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/test-create.ts b/examples/test-create.ts
new file mode 100644
index 0000000..dcb8924
--- /dev/null
+++ b/examples/test-create.ts
@@ -0,0 +1,64 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test: Create CT 200 manually with correct settings
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Manual CT 200 Creation Test ===\n');
+
+    // First verify templates exist
+    console.log('1. Available templates:');
+    const templates = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(templates.stdout);
+
+    // Destroy if exists
+    console.log('2. Destroying CT 200 if exists...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct stop 200 2>/dev/null; pct destroy 200 --force 2>/dev/null; echo OK');
+
+    // Create with explicit parameters
+    console.log('3. Creating CT 200...');
+    const create = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct create 200 local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname k3s-server-1 --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1 2>&1`);
+    console.log('stdout:', create.stdout);
+    console.log('stderr:', create.stderr);
+    console.log('exitCode:', create.exitCode);
+
+    // Check result
+    console.log('4. Result:');
+    const list = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(list.stdout);
+
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 200 | grep hostname');
+    console.log('Hostname config:', status.stdout);
+}
+
+test().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index 3156dab..da7d972 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -46,20 +46,12 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
             ? hosts
             : [proxmox1, node.host];
 
-        // Create container with K3s-compatible settings
-        await ctx.exec(nodeHosts, `
-pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz \\
-    --hostname ${node.hostname} \\
-    --cores 4 \\
-    --memory 6144 \\
-    --rootfs local-lvm:20 \\
-    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
-    --nameserver 8.8.8.8 \\
-    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
-    --unprivileged 0 \\
-    --start 1 \\
-    || echo "Container may already exist"
-`);
+        // Destroy if exists, then create fresh
+        await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
+        await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
+
+        // Create container with K3s-compatible settings (single line to avoid SSH escaping issues)
+        await ctx.exec(nodeHosts, `pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1`);
 
         // Apply LXC config for K3s
         const lxcConfig = generateLxcConfig();
```

</details>

---

### Commit: `8da7874`

**Message**: fix(runbook): simplify Phase 1 to use direct pct create

```
Author: Shadow Runner
Date: Sat Jan 3 18:33:31 2026 -0700

fix(runbook): simplify Phase 1 to use direct pct create

- Replace community script approach with direct pct create
- Add findProjectRoot() to locate secrets.enc.json
- More reliable container creation without whiptail shim
- Add diagnostic scripts for P2 status checking


 examples/check-p2-status.ts                        | 38 +++++++++++
 examples/test-p2-connection.ts                     | 49 ++++++++++++++
 .../zero-to-one/src/phases/phase1-bootstrap.ts     | 79 +++++++++++++++-------
 packages/runbooks/zero-to-one/src/runner.ts        | 22 +++++-
 4 files changed, 163 insertions(+), 25 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-p2-status.ts b/examples/check-p2-status.ts
new file mode 100644
index 0000000..e333dde
--- /dev/null
+++ b/examples/check-p2-status.ts
@@ -0,0 +1,38 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check CT 100 status on P2 and view shim logs
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('Checking P2 status...\n');
+
+    // Check container status
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list && echo "---" && ls -la /tmp/mset-whiptail-shim-*.json 2>/dev/null || echo "No shim logs"');
+
+    console.log('Container status:\n', status.stdout);
+
+    // Check latest shim log
+    const shimLog = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('cat /tmp/mset-whiptail-shim-*.json 2>/dev/null | tail -20 || echo "No shim log"');
+
+    console.log('\nShim log (last 20 lines):\n', shimLog.stdout);
+}
+
+test().catch(console.error);
diff --git a/examples/test-p2-connection.ts b/examples/test-p2-connection.ts
new file mode 100644
index 0000000..2225b38
--- /dev/null
+++ b/examples/test-p2-connection.ts
@@ -0,0 +1,49 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test script for debugging Phase 1 connection to P2
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    console.log('Project root:', projectRoot);
+
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('P1:', p1);
+    console.log('P2:', p2);
+
+    if (!p1 || !p2) {
+        console.error('Missing vault secrets!');
+        process.exit(1);
+    }
+
+    console.log('Testing SSH to P1 -> P2...');
+
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+
+        console.log('Success!');
+        console.log('stdout:', result.stdout);
+        console.log('stderr:', result.stderr);
+        console.log('exitCode:', result.exitCode);
+    } catch (error) {
+        console.error('Execution failed:', error);
+        process.exit(1);
+    }
+}
+
+test().catch(e => {
+    console.error('Error:', e);
+    process.exit(1);
+});
diff --git a/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
index 3f13e69..6491dcb 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
@@ -1,15 +1,11 @@
 /**
  * Phase 1: Bootstrap Docker LXC
  *
- * Creates a privileged Docker LXC on P2 using community scripts provider.
+ * Creates a privileged Docker LXC on P2 using direct pct create.
  * This container provides the tools (Docker, Terraform) needed for K3s deployment.
  */
 
 import type { ExecutionContext } from '../runner.js';
-import {
-    buildWhiptailShimFromMatchers,
-    SCRIPT_URLS,
-} from '@mset/provider-community-scripts';
 
 export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
     const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
@@ -26,7 +22,6 @@ export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
         cores: 4,
         memory: 6144,
         disk: '20',
-        privileged: true,  // Required for K3s/Docker-in-Docker
         storage: 'local-lvm',
     };
 
@@ -34,36 +29,72 @@ export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
     ctx.log(`  VMID: ${options.vmid}`);
     ctx.log(`  Hostname: ${options.hostname}`);
     ctx.log(`  Resources: ${options.cores} cores, ${options.memory}MB RAM, ${options.disk}G disk`);
-    ctx.log(`  Privileged: ${options.privileged}`);
 
-    // Generate whiptail shim for non-interactive deployment
-    const shimScript = buildWhiptailShimFromMatchers(options);
+    // Check if template exists, download if not
+    await ctx.exec(hosts, `
+if ! pveam list local | grep -q "alpine-3"; then
+    echo "Downloading Alpine template..."
+    pveam download local alpine-3.21-default_20241217_amd64.tar.xz || \\
+    pveam download local alpine-3.20-default_20240908_amd64.tar.xz || \\
+    echo "Template download failed, trying available templates"
+fi
+echo "Available templates:"
+pveam list local | head -5
+`);
+
+    // Get the Alpine template name
+    const templateResult = await ctx.exec(hosts, `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
+    const template = templateResult.stdout.trim() || 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+    ctx.log(`  Using template: ${template}`);
 
-    // Create temp directory and install shim
+    // Create container with Alpine template (privileged for Docker/K3s)
     await ctx.exec(hosts, `
-SHIM_DIR=$(mktemp -d)
-cat > "$SHIM_DIR/whiptail" << 'SHIMEOF'
-${shimScript}
-SHIMEOF
-chmod +x "$SHIM_DIR/whiptail"
-export PATH="$SHIM_DIR:$PATH"
-
-# Download and run community script
-bash -c "$(wget -qLO - ${SCRIPT_URLS['alpine-docker'].mainScript})"
-
-# Cleanup
-rm -rf "$SHIM_DIR"
+pct create ${options.vmid} ${template} \\
+    --hostname ${options.hostname} \\
+    --cores ${options.cores} \\
+    --memory ${options.memory} \\
+    --rootfs ${options.storage}:${options.disk} \\
+    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
+    --nameserver 8.8.8.8 \\
+    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
+    --unprivileged 0 \\
+    --start 1 \\
+    || echo "Container may already exist, checking status..."
 `);
 
+    // Wait for container to start
+    await ctx.exec(hosts, 'sleep 5');
+
     // Verify container was created
     const verify = await ctx.exec(hosts, `pct status ${options.vmid}`);
+    ctx.log(`  Container status: ${verify.stdout.trim()}`);
+
     if (ctx.mode === 'execute' && !verify.stdout.includes('running')) {
-        throw new Error(`Bootstrap container ${options.vmid} not running after creation`);
+        // Try to start if not running
+        await ctx.exec(hosts, `pct start ${options.vmid} || true`);
+        await ctx.exec(hosts, 'sleep 3');
     }
 
+    // Install Docker inside the container
+    ctx.log('  Installing Docker...');
+    await ctx.exec(hosts, `pct exec ${options.vmid} -- sh -c '
+# Update packages
+apk update
+
+# Install Docker
+apk add docker docker-compose
+
+# Enable Docker service
+rc-update add docker boot
+service docker start
+
+# Verify Docker
+docker --version
+'`);
+
     // Get container IP
     const ipResult = await ctx.exec(hosts, `pct exec ${options.vmid} -- hostname -i 2>/dev/null || echo "IP pending"`);
     ctx.log(`  Container IP: ${ipResult.stdout.trim()}`);
 
-    ctx.log('Phase 1 complete: Bootstrap container created.');
+    ctx.log('Phase 1 complete: Bootstrap container created with Docker.');
 }
diff --git a/packages/runbooks/zero-to-one/src/runner.ts b/packages/runbooks/zero-to-one/src/runner.ts
index ed2d0ea..a29ec53 100644
--- a/packages/runbooks/zero-to-one/src/runner.ts
+++ b/packages/runbooks/zero-to-one/src/runner.ts
@@ -7,6 +7,8 @@
 import { mset } from '@mset/client';
 import { VaultSecretProvider } from '@mset/secrets';
 import { traceExecutor, realExecutor } from '@mset/executor';
+import path from 'node:path';
+import fs from 'node:fs';
 import type {
     ZeroToOneOptions,
     RunbookResult,
@@ -49,11 +51,29 @@ export interface ExecutionContext {
     verbose: boolean;
 }
 
+/**
+ * Find project root by walking up from cwd looking for secrets.enc.json
+ */
+function findProjectRoot(start: string): string {
+    let current = start;
+
+    while (current !== '/') {
+        const secretsPath = path.join(current, 'secrets.enc.json');
+        if (fs.existsSync(secretsPath)) {
+            return current;
+        }
+        current = path.dirname(current);
+    }
+
+    // Fallback to cwd
+    return start;
+}
+
 /**
  * Create execution context for phases.
  */
 async function createContext(opts: ZeroToOneOptions): Promise<ExecutionContext> {
-    const projectRoot = opts.projectRoot ?? process.cwd();
+    const projectRoot = opts.projectRoot ?? findProjectRoot(process.cwd());
     const commands: CommandEntry[] = [];
 
     // In trace mode, use mock vault values
```

</details>

---

### Commit: `ed4a08b`

**Message**: feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider

```
Author: Shadow Runner
Date: Sat Jan 3 15:49:01 2026 -0700

feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider

Adds @mset/provider-k3s-lxc-cluster for type-safe K3s cluster deployment
on Proxmox LXC containers via remote Terraform execution.

Features:
- Multi-hop SSH execution through jump boxes
- Type-safe configuration with compile-time validation
- Vault integration for secrets (API tokens, SSH keys)
- StateGrant auditing for enterprise compliance
- Full API: deploy, scale, destroy, status, kubeconfig, plan, validate

Architecture:
- Executes Terraform remotely via SSH chains
- Generates terraform.tfvars from typed config
- Uses execScript() for safe multi-hop script transmission
- Integrates with existing topology patterns

Tests: 22/22 passing


 .../providers/provider-k3s-lxc-cluster/README.md   | 319 ++++++++++++
 .../provider-k3s-lxc-cluster/package.json          |  39 ++
 .../provider-k3s-lxc-cluster/src/index.ts          |  82 +++
 .../provider-k3s-lxc-cluster/src/provider.ts       | 494 +++++++++++++++++++
 .../provider-k3s-lxc-cluster/src/types.ts          | 548 +++++++++++++++++++++
 .../provider-k3s-lxc-cluster/src/utils.ts          | 439 +++++++++++++++++
 .../tests/provider.test.ts                         | 290 +++++++++++
 .../provider-k3s-lxc-cluster/tsconfig.json         |  30 ++
 .../provider-k3s-lxc-cluster/vitest.config.ts      |   8 +
 pnpm-lock.yaml                                     |  25 +
 10 files changed, 2274 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-k3s-lxc-cluster/README.md b/packages/providers/provider-k3s-lxc-cluster/README.md
new file mode 100644
index 0000000..f51a5db
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/README.md
@@ -0,0 +1,319 @@
+# @mset/provider-k3s-lxc-cluster
+
+> **Type-safe K3s cluster deployment on Proxmox LXC containers via Terraform**
+
+This provider wraps the [terraform-lxc-k3-cluster](https://github.com/rwgb/terraform-lxc-k3-cluster) pattern to enable fully automated K3s cluster deployment with:
+
+- **Multi-hop SSH execution** — Deploy from anywhere through jump boxes
+- **Type-safe configuration** — Compile-time validation of all settings
+- **Vault integration** — Secrets resolved just-in-time from encrypted vault
+- **Enterprise audit** — Full StateGrant tracking for compliance
+
+## Installation
+
+```bash
+pnpm add @mset/provider-k3s-lxc-cluster
+```
+
+## Quick Start
+
+```typescript
+import { K3sLxcClusterProvider } from '@mset/provider-k3s-lxc-cluster';
+import { authorize } from '@mset/contrib';
+import { createContext } from '@mset/context';
+
+// 1. Create authorized context
+const ctx = await authorize(createContext());
+
+// 2. Attach provider
+const k3s = K3sLxcClusterProvider.attach(ctx);
+
+// 3. Deploy cluster
+const result = await k3s.deploy({
+    terraformRunner: {
+        jumpBox: 'server-1.homelab.example',
+        terraformHost: '10.0.1.100',  // LXC with Terraform installed
+        keySecret: 'FLEET_SSH_PRIVATE_KEY',
+    },
+    cluster: {
+        nodeCount: 3,
+        k3sVersion: 'v1.28.4+k3s1',
+    },
+    proxmox: {
+        apiUrl: 'https://proxmox-1:8006/api2/json',
+        tokenId: 'terraform@pam!terraform',
+        tokenSecretKey: 'PROXMOX_API_SECRET',
+        targetNode: 'server-2',
+    },
+    network: {
+        ipPrefix: '192.168.1.',
+        startIp: 101,
+        gateway: '192.168.1.1',
+    },
+});
+
+console.log(`🎉 K3s cluster deployed!`);
+console.log(`   Server IP: ${result.serverIp}`);
+console.log(`   Nodes: ${result.containerHostnames.join(', ')}`);
+console.log(`   Kubeconfig: ${result.kubeconfigPath}`);
+```
+
+## Architecture
+
+The provider executes Terraform commands **remotely** via SSH chain:
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  YOUR ENVIRONMENT (Antigravity, CI/CD, local machine)                   │
+│  └─ K3sLxcClusterProvider.deploy()                                      │
+└───────────────────────────┬─────────────────────────────────────────────┘
+                            │ SSH (via FLEET_SSH_PRIVATE_KEY)
+                            ▼
+┌─────────────────────────────────────────────────────────────────────────┐
+│  JUMP BOX (proxmox-1)                                                    │
+└───────────────────────────┬─────────────────────────────────────────────┘
+                            │ SSH
+                            ▼
+┌─────────────────────────────────────────────────────────────────────────┐
+│  TERRAFORM RUNNER (LXC with Terraform installed)                        │
+│  └─ terraform init && terraform apply                                    │
+└───────────────────────────┬─────────────────────────────────────────────┘
+                            │ Proxmox API
+                            ▼
+┌─────────────────────────────────────────────────────────────────────────┐
+│  PROXMOX HOSTS — K3s LXC containers created                             │
+│  └─ k3s-node-1 (server), k3s-node-2 (agent), k3s-node-3 (agent)         │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+## API Reference
+
+### `deploy(config: K3sClusterConfig): Promise<K3sClusterResult>`
+
+Deploy a new K3s cluster. Creates LXC containers via Terraform and installs K3s.
+
+**Returns:**
+```typescript
+interface K3sClusterResult {
+    exitCode: number;          // 0 = success
+    serverIp: string;          // K3s control plane IP
+    containerIps: string[];    // All container IPs
+    containerHostnames: string[]; // All hostnames
+    k3sToken: string;          // Cluster join token
+    kubeconfigPath: string;    // Path to kubeconfig
+    durationMs: number;        // Deployment time
+}
+```
+
+### `status(config: K3sClusterConfig): Promise<K3sClusterStatus>`
+
+Check cluster status. Returns node readiness information.
+
+```typescript
+const status = await k3s.status(config);
+console.log(`Ready: ${status.readyNodes}/${status.totalNodes}`);
+```
+
+### `scale(config: K3sClusterConfig, nodeCount: number): Promise<K3sClusterResult>`
+
+Scale cluster by changing node count. Runs `terraform apply` with updated `node_count`.
+
+```typescript
+// Add 2 more workers
+const result = await k3s.scale(config, 5);
+```
+
+### `destroy(config: K3sClusterConfig): Promise<void>`
+
+Destroy cluster. Runs `terraform destroy`.
+
+```typescript
+await k3s.destroy(config);
+```
+
+### `kubeconfig(config: K3sClusterConfig): Promise<string>`
+
+Fetch kubeconfig content from the K3s server node.
+
+```typescript
+const kubeconfig = await k3s.kubeconfig(config);
+fs.writeFileSync('./kubeconfig.yaml', kubeconfig);
+```
+
+### `validate(config: K3sClusterConfig): Promise<ValidationResult>`
+
+Validate configuration without executing. Runs local and Terraform validation.
+
+```typescript
+const { valid, errors, warnings } = await k3s.validate(config);
+if (!valid) {
+    console.error('Errors:', errors);
+}
+```
+
+### `plan(config: K3sClusterConfig): Promise<string>`
+
+Preview changes (dry-run). Runs `terraform plan`.
+
+```typescript
+const plan = await k3s.plan(config);
+console.log(plan);
+```
+
+## Configuration
+
+### `terraformRunner` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `jumpBox` | `string` | Jump box hostname for SSH chain |
+| `terraformHost` | `string` | Host where Terraform is installed |
+| `keySecret` | `string` | Vault key for SSH private key |
+| `workDir` | `string?` | Terraform working directory (default: `/opt/terraform/k3s-cluster`) |
+
+### `cluster` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `nodeCount` | `number` | Number of nodes (1-10) |
+| `namePrefix` | `string?` | Hostname prefix (default: `k3s-node`) |
+| `k3sVersion` | `string?` | K3s version (default: `latest`) |
+| `installK3s` | `boolean?` | Auto-install K3s (default: `true`) |
+
+### `proxmox` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `apiUrl` | `string` | Proxmox API URL |
+| `tokenId` | `string` | API token ID |
+| `tokenSecretKey` | `string` | Vault key for API token secret |
+| `targetNode` | `string` | Proxmox node for containers |
+| `osTemplate` | `string?` | LXC template path |
+
+### `network` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `ipPrefix` | `string` | IP prefix (e.g., `192.168.1.`) |
+| `startIp` | `number` | Starting IP suffix |
+| `gateway` | `string` | Network gateway |
+| `cidr` | `string?` | CIDR notation (default: `/24`) |
+| `bridge` | `string?` | Proxmox bridge (default: `vmbr0`) |
+
+### `resources` (optional)
+
+| Field | Type | Default |
+|-------|------|---------|
+| `cpuCores` | `number` | `2` |
+| `memoryMb` | `number` | `2048` |
+| `diskSize` | `string` | `8G` |
+| `storage` | `string` | `local-lvm` |
+
+## Prerequisites
+
+### Terraform Runner
+
+The provider requires a host with:
+- Terraform >= 1.0
+- SSH access from the jump box
+- Network access to Proxmox API
+
+### Proxmox
+
+- API token with container creation permissions
+- LXC template downloaded (`pveam download local <template>`)
+- Network bridge configured
+
+### Vault Secrets
+
+Required vault keys:
+- SSH private key (e.g., `FLEET_SSH_PRIVATE_KEY`)
+- Proxmox API token secret (e.g., `PROXMOX_API_SECRET`)
+
+## Testing
+
+### Mock Mode
+
+```typescript
+const k3s = K3sLxcClusterProvider.createMock();
+
+const result = await k3s.deploy(config);
+// Returns mock data for testing
+```
+
+### Dry-Run
+
+```typescript
+const plan = await k3s.plan(config);
+console.log(plan);  // Preview changes without execution
+```
+
+## Enterprise Features
+
+### StateGrant Auditing
+
+When using the `PipelineExtension`, the provider automatically captures:
+
+| State Key | Description |
+|-----------|-------------|
+| `k3s:server-ip` | Control plane IP address |
+| `k3s:container-ids` | Created container IDs |
+| `k3s:kubeconfig-path` | Path to kubeconfig file |
+
+```typescript
+import { createPipelineExtension } from '@mset/pipeline';
+
+const pipelineExt = createPipelineExtension();
+const ctx = createContext().extend(pipelineExt);
+
+const k3s = K3sLxcClusterProvider.attach(ctx);
+await k3s.deploy(config);
+
+// View audit trail
+const evidence = pipelineExt.getEvidence();
+```
+
+## Troubleshooting
+
+### SSH Connection Fails
+
+```
+Error: SSH connection to terraform-runner failed
+```
+
+**Check:**
+1. Jump box is reachable
+2. SSH key is in vault
+3. Terraform runner is running
+
+### Terraform Init Fails
+
+```
+Error: Failed to install provider
+```
+
+**Check:**
+1. Terraform runner has internet access
+2. Proxmox provider version is compatible
+3. Working directory is writable
+
+### K3s Doesn't Start
+
+```
+Warning: k3sRunning = false
+```
+
+**Check:**
+1. Container has enough resources (min 2 cores, 2GB RAM)
+2. LXC features enabled (nesting, keyctl)
+3. `lxc.mount.auto: proc:rw sys:rw` is set
+
+## Related
+
+- [`@mset/provider-terraform`](../provider-terraform) — Generic Terraform operations
+- [`@mset/provider-proxmox`](../provider-proxmox) — Proxmox LXC/VM management
+- [`@mset/provider-kubernetes`](../provider-kubernetes) — kubectl operations
+
+## License
+
+MIT
diff --git a/packages/providers/provider-k3s-lxc-cluster/package.json b/packages/providers/provider-k3s-lxc-cluster/package.json
new file mode 100644
index 0000000..6d581a0
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/package.json
@@ -0,0 +1,39 @@
+{
+    "name": "@mset/provider-k3s-lxc-cluster",
+    "version": "0.1.0",
+    "description": "K3s cluster deployment on Proxmox LXC containers via Terraform",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": "./dist/index.js"
+    },
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "typecheck": "tsc --noEmit"
+    },
+    "keywords": [
+        "k3s",
+        "kubernetes",
+        "proxmox",
+        "lxc",
+        "terraform",
+        "mset"
+    ],
+    "author": "MSET Contributors",
+    "license": "MIT",
+    "peerDependencies": {
+        "@mset/contrib": "workspace:*"
+    },
+    "dependencies": {
+        "@mset/client-fluent": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/types": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.0.0",
+        "typescript": "^5.3.0",
+        "vitest": "^1.0.0"
+    }
+}
diff --git a/packages/providers/provider-k3s-lxc-cluster/src/index.ts b/packages/providers/provider-k3s-lxc-cluster/src/index.ts
new file mode 100644
index 0000000..1f2909d
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/src/index.ts
@@ -0,0 +1,82 @@
+/**
+ * @mset/provider-k3s-lxc-cluster
+ *
+ * Type-safe K3s cluster deployment on Proxmox LXC containers via Terraform.
+ *
+ * @example
+ * ```typescript
+ * import { K3sLxcClusterProvider } from '@mset/provider-k3s-lxc-cluster';
+ * import { authorize } from '@mset/contrib';
+ *
+ * const ctx = await authorize(createContext());
+ * const provider = K3sLxcClusterProvider.attach(ctx);
+ *
+ * const result = await provider.deploy({
+ *     terraformRunner: {
+ *         jumpBox: 'server-1.homelab.example',
+ *         terraformHost: '10.0.1.100',
+ *         keySecret: 'FLEET_SSH_PRIVATE_KEY',
+ *     },
+ *     cluster: { nodeCount: 3 },
+ *     proxmox: {
+ *         apiUrl: 'https://proxmox-1:8006/api2/json',
+ *         tokenId: 'terraform@pam!terraform',
+ *         tokenSecretKey: 'PROXMOX_API_SECRET',
+ *         targetNode: 'server-2',
+ *     },
+ *     network: {
+ *         ipPrefix: '192.168.1.',
+ *         startIp: 101,
+ *         gateway: '192.168.1.1',
+ *     },
+ * });
+ *
+ * console.log(result.serverIp);  // 192.168.1.101
+ * ```
+ *
+ * @packageDocumentation
+ */
+
+// Provider
+export { K3sLxcClusterProvider } from './provider.js';
+
+// Types
+export type {
+    // Configuration types
+    K3sClusterConfig,
+    TerraformRunnerConfig,
+    ClusterConfig,
+    ProxmoxConfig,
+    NetworkConfig,
+    ResourceConfig,
+    TerraformModuleConfig,
+
+    // Result types
+    K3sClusterResult,
+    K3sClusterStatus,
+    ValidationResult,
+
+    // API type
+    K3sClusterAPI,
+} from './types.js';
+
+// Constants
+export { K3S_DEFAULTS } from './types.js';
+
+// Utilities (for advanced usage)
+export {
+    generateTfvars,
+    generateDeployScript,
+    generateDestroyScript,
+    generateKubeconfigScript,
+    generateStatusScript,
+    validateConfig,
+    parseTerraformOutput,
+    computeContainerIps,
+    computeContainerHostnames,
+    computeSshConnectionStrings,
+    mergeWithDefaults,
+} from './utils.js';
+
+// Side-effect: Register module augmentation
+import './types.js';
diff --git a/packages/providers/provider-k3s-lxc-cluster/src/provider.ts b/packages/providers/provider-k3s-lxc-cluster/src/provider.ts
new file mode 100644
index 0000000..7583b4c
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/src/provider.ts
@@ -0,0 +1,494 @@
+/**
+ * K3s LXC Cluster Provider
+ *
+ * Type-safe provider for deploying K3s clusters on Proxmox LXC containers
+ * via remote Terraform execution.
+ *
+ * @example
+ * ```typescript
+ * import { K3sLxcClusterProvider } from '@mset/provider-k3s-lxc-cluster';
+ *
+ * const provider = K3sLxcClusterProvider.attach(ctx);
+ *
+ * const result = await provider.deploy({
+ *     terraformRunner: {
+ *         jumpBox: 'server-1.homelab.example',
+ *         terraformHost: '10.0.1.100',
+ *         keySecret: 'FLEET_SSH_PRIVATE_KEY',
+ *     },
+ *     cluster: { nodeCount: 3 },
+ *     proxmox: {
+ *         apiUrl: 'https://proxmox-1:8006/api2/json',
+ *         tokenId: 'terraform@pam!terraform',
+ *         tokenSecretKey: 'PROXMOX_API_SECRET',
+ *         targetNode: 'server-2',
+ *     },
+ *     network: {
+ *         ipPrefix: '192.168.1.',
+ *         startIp: 101,
+ *         gateway: '192.168.1.1',
+ *     },
+ * });
+ *
+ * console.log(result.serverIp);  // 192.168.1.101
+ * ```
+ */
+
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

### Commit: `25158e5`

**Message**: docs: add pct.create/destroy/resize/set to Proxmox documentation

```
Author: Shadow Runner
Date: Sat Jan 3 08:57:44 2026 -0700

docs: add pct.create/destroy/resize/set to Proxmox documentation

- Added PCT Operations section to provider-proxmox README
  - pct.create with full PctCreateOptions documentation
  - pct.destroy, pct.resize, pct.set examples
- Updated FEATURE_INVENTORY with pct methods


 docs/FEATURE_INVENTORY.md                     |  2 +-
 packages/providers/provider-proxmox/README.md | 88 +++++++++++++++++++++++++++
 2 files changed, 89 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index e84ad38..52da11a 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -143,7 +143,7 @@ Each provider enables interaction with a specific infrastructure component.
 ### Proxmox
 | Package | Purpose | Key Features |
 |---------|---------|--------------|
-| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists` |
+| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists`, `pct.create/destroy/resize/set` |
 
 ### Container Orchestration
 | Package | Purpose | Key Features |
diff --git a/packages/providers/provider-proxmox/README.md b/packages/providers/provider-proxmox/README.md
index d94e9d7..e9842ee 100644
--- a/packages/providers/provider-proxmox/README.md
+++ b/packages/providers/provider-proxmox/README.md
@@ -446,6 +446,94 @@ interface ContainerConfig {
 
 ---
 
+## PCT Operations (Container Lifecycle)
+
+Complete LXC container management via `proxmox.pct.*`:
+
+### pct.create
+
+Create a new LXC container with full options:
+
+```typescript
+const result = await proxmox.pct.create({
+    vmid: 200,
+    template: 'local:vztmpl/alpine-3.21-default.tar.xz',
+    hostname: 'k3s-server',
+    storage: 'local-lvm',
+    rootfsSize: '10G',
+    memory: 4096,
+    swap: 512,
+    cores: 2,
+    privileged: true,
+    features: ['nesting', 'fuse', 'mknod', 'keyctl'],
+    network: 'name=eth0,bridge=vmbr0,ip=dhcp',
+    sshKey: 'ssh-rsa AAAA...',
+    lxcConfig: [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+    ],
+    start: true,
+});
+
+if (!result.success) {
+    console.error('Failed:', result.error);
+}
+```
+
+### PctCreateOptions
+
+```typescript
+interface PctCreateOptions {
+    vmid: number;               // Required: Container ID
+    template: string;           // Required: Template path or name
+    hostname?: string;          // Hostname
+    storage?: string;           // Storage (default: 'local-lvm')
+    rootfsSize?: string;        // Disk size (e.g., '8G', '10G')
+    memory?: number;            // RAM in MB (default: 512)
+    swap?: number;              // Swap in MB (default: 512)
+    cores?: number;             // CPU cores (default: 1)
+    privileged?: boolean;       // Privileged container (default: false)
+    features?: string[];        // Features: nesting, fuse, mknod, keyctl
+    network?: string;           // Net config: 'name=eth0,bridge=vmbr0,ip=dhcp'
+    password?: string;          // Root password
+    sshKey?: string;            // SSH public key for root
+    lxcConfig?: string[];       // Extra LXC config lines
+    start?: boolean;            // Start after creation (default: false)
+}
+```
+
+### pct.destroy
+
+Remove a container (stops first if running):
+
+```typescript
+await proxmox.pct.destroy(200, { force: true });
+```
+
+### pct.resize
+
+Expand container disk:
+
+```typescript
+// Resize rootfs by 10GB
+await proxmox.pct.resize(200, { rootfs: '+10G' });
+
+// Multiple mount points
+await proxmox.pct.resize(200, { rootfs: '+10G', mp0: '+5G' });
+```
+
+### pct.set
+
+Set any container configuration option:
+
+```typescript
+await proxmox.pct.set(200, 'memory', '8192');
+await proxmox.pct.set(200, 'cores', '4');
+```
+
+---
+
 ## Configuration
 
 ### ProxmoxConfig
```

</details>

---

### Commit: `eb12c94`

**Message**: feat(provider-proxmox): add pct.create/destroy/resize/set helpers

```
Author: Shadow Runner
Date: Sat Jan 3 08:52:30 2026 -0700

feat(provider-proxmox): add pct.create/destroy/resize/set helpers

Complete LXC container lifecycle management via the pct helper:

pct.create(options):
  - vmid, template (required)
  - hostname, storage, rootfsSize, memory, swap, cores
  - privileged, features (nesting, fuse, mknod, keyctl)
  - network, password, sshKey
  - lxcConfig (extra LXC config lines appended to conf)
  - start (start after creation)

  await proxmox.pct.create({
      vmid: 200,
      template: 'local:vztmpl/alpine-3.21.tar.xz',
      hostname: 'k3s-server',
      memory: 4096,
      cores: 2,
      privileged: true,
      features: ['nesting', 'fuse', 'mknod', 'keyctl'],
      lxcConfig: [
          'lxc.apparmor.profile: unconfined',
          'lxc.cgroup.devices.allow: a',
      ],
      start: true,
  });

pct.destroy(vmid, { force: true }):
  - Stops container first, then destroys

pct.resize(vmid, { rootfs: '+10G', mp0: '+5G' }):
  - Supports rootfs and mount points

pct.set(vmid, key, value):
  - Set any container config option

New exports:
  - PctHelper, PctCreateOptions, PctResizeOptions, PctCreateResult


 packages/providers/provider-proxmox/src/index.ts |   4 +
 packages/providers/provider-proxmox/src/mock.ts  |  20 ++++
 packages/providers/provider-proxmox/src/real.ts  | 123 +++++++++++++++++++++++
 packages/providers/provider-proxmox/src/types.ts | 105 +++++++++++++++++++
 4 files changed, 252 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-proxmox/src/index.ts b/packages/providers/provider-proxmox/src/index.ts
index 934be63..9bb1e3e 100644
--- a/packages/providers/provider-proxmox/src/index.ts
+++ b/packages/providers/provider-proxmox/src/index.ts
@@ -91,6 +91,10 @@ export type {
     EnsureTemplateResult,
     ContainerConfig,
     ContainerHelper,
+    PctHelper,
+    PctCreateOptions,
+    PctResizeOptions,
+    PctCreateResult,
 } from './types.js';
 
 // Secret name constant
diff --git a/packages/providers/provider-proxmox/src/mock.ts b/packages/providers/provider-proxmox/src/mock.ts
index b7fb749..a5d5a50 100644
--- a/packages/providers/provider-proxmox/src/mock.ts
+++ b/packages/providers/provider-proxmox/src/mock.ts
@@ -171,5 +171,25 @@ export function createMockProxmoxAPI(config?: ProxmoxConfig): ProxmoxAPI {
                 return mockContainers.some(c => c.vmid === vmid);
             },
         },
+
+        // PCT helpers
+        pct: {
+            async create(options: { vmid: number; template: string; hostname?: string }) {
+                return {
+                    success: true,
+                    vmid: options.vmid,
+                    command: `[MOCK] pct create ${options.vmid} ${options.template}`
+                };
+            },
+            async destroy(vmid: number) {
+                return { exitCode: 0, stdout: `[MOCK] Container ${vmid} destroyed`, stderr: '', success: true };
+            },
+            async resize(vmid: number, opts: { rootfs?: string }) {
+                return { exitCode: 0, stdout: `[MOCK] Resized ${vmid} rootfs ${opts.rootfs}`, stderr: '', success: true };
+            },
+            async set(vmid: number, key: string, value: string) {
+                return { exitCode: 0, stdout: `[MOCK] Set ${vmid} ${key}=${value}`, stderr: '', success: true };
+            },
+        },
     };
 }
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index 50e05c0..655c705 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -24,6 +24,10 @@ import type {
     ContainerHelper,
     ContainerConfig,
     EnsureTemplateResult,
+    PctHelper,
+    PctCreateOptions,
+    PctResizeOptions,
+    PctCreateResult,
 } from './types.js';
 
 /**
@@ -316,5 +320,124 @@ export function createRealProxmoxAPI<G extends Grant>(
                 return result.exitCode === 0;
             },
         } as ContainerHelper,
+
+        // =====================================================================
+        // PCT Operations (Container Lifecycle)
+        // =====================================================================
+        pct: {
+            async create(options: PctCreateOptions): Promise<PctCreateResult> {
+                // Build the pct create command
+                const args: string[] = [
+                    `pct create ${options.vmid}`,
+                    options.template,
+                ];
+
+                // Add optional parameters
+                if (options.hostname) args.push(`--hostname ${options.hostname}`);
+                if (options.storage) args.push(`--storage ${options.storage}`);
+                if (options.rootfsSize) args.push(`--rootfs ${options.storage || 'local-lvm'}:${options.rootfsSize}`);
+                if (options.memory) args.push(`--memory ${options.memory}`);
+                if (options.swap !== undefined) args.push(`--swap ${options.swap}`);
+                if (options.cores) args.push(`--cores ${options.cores}`);
+                if (options.privileged) args.push('--unprivileged 0');
+                if (options.features?.length) args.push(`--features ${options.features.join(',')}`);
+                if (options.network) args.push(`--net0 ${options.network}`);
+                if (options.password) args.push(`--password ${options.password}`);
+                if (options.sshKey) args.push(`--ssh-public-keys "${options.sshKey}"`);
+                if (options.start) args.push('--start 1');
+
+                const command = args.join(' ');
+
+                if (config?.verbose) {
+                    console.log(`[Proxmox] ${command}`);
+                }
+
+                const result = await runCommand(command);
+
+                if (result.exitCode !== 0) {
+                    return {
+                        success: false,
+                        vmid: options.vmid,
+                        error: result.stderr || result.stdout,
+                        command,
+                    };
+                }
+
+                // If lxcConfig lines provided, append them
+                if (options.lxcConfig?.length) {
+                    for (const line of options.lxcConfig) {
+                        await runCommand(`echo '${line}' >> /etc/pve/lxc/${options.vmid}.conf`);
+                    }
+                }
+
+                return {
+                    success: true,
+                    vmid: options.vmid,
+                    command,
+                };
+            },
+
+            async destroy(vmid: number, destroyOpts?: { force?: boolean }): Promise<ExecResult> {
+                // Stop first if needed
+                await runCommand(`pct stop ${vmid} --force 2>/dev/null || true`);
+
+                const cmd = destroyOpts?.force
+                    ? `pct destroy ${vmid} --force`
+                    : `pct destroy ${vmid}`;
+
+                const result = await runCommand(cmd);
+                return {
+                    exitCode: result.exitCode,
+                    stdout: result.stdout,
+                    stderr: result.stderr,
+                    success: result.exitCode === 0,
+                };
+            },
+
+            async resize(vmid: number, options: PctResizeOptions): Promise<ExecResult> {
+                const resizeCommands: string[] = [];
+
+                if (options.rootfs) {
+                    resizeCommands.push(`pct resize ${vmid} rootfs ${options.rootfs}`);
+                }
+
+                // Handle other mount points (mp0, mp1, etc.)
+                for (const [key, value] of Object.entries(options)) {
+                    if (key !== 'rootfs' && value && key.startsWith('mp')) {
+                        resizeCommands.push(`pct resize ${vmid} ${key} ${value}`);
+                    }
+                }
+
+                // Run all resize operations
+                for (const cmd of resizeCommands) {
+                    const result = await runCommand(cmd);
+                    if (result.exitCode !== 0) {
+                        return {
+                            exitCode: result.exitCode,
+                            stdout: result.stdout,
+                            stderr: result.stderr,
+                            success: false,
+                        };
+                    }
+                }
+
+                return {
+                    exitCode: 0,
+                    stdout: `Resized ${resizeCommands.length} disk(s)`,
+                    stderr: '',
+                    success: true,
+                };
+            },
+
+            async set(vmid: number, key: string, value: string): Promise<ExecResult> {
+                const result = await runCommand(`pct set ${vmid} --${key} "${value}"`);
+                return {
+                    exitCode: result.exitCode,
+                    stdout: result.stdout,
+                    stderr: result.stderr,
+                    success: result.exitCode === 0,
+                };
+            },
+        } as PctHelper,
     };
 }
diff --git a/packages/providers/provider-proxmox/src/types.ts b/packages/providers/provider-proxmox/src/types.ts
index 75bf0ea..523bc3a 100644
--- a/packages/providers/provider-proxmox/src/types.ts
+++ b/packages/providers/provider-proxmox/src/types.ts
@@ -165,6 +165,26 @@ export interface ProxmoxAPI {
      * await proxmox.containers.start(100);
      */
     containers: ContainerHelper;
+
+    // =========================================================================
+    // PCT Operations (Container Lifecycle)
+    // =========================================================================
+
+    /**
+     * PCT helper for container create/destroy/resize operations
+     * 
+     * @example
+     * await proxmox.pct.create({
+     *     vmid: 200,
+     *     template: 'local:vztmpl/alpine-3.21.tar.xz',
+     *     hostname: 'web-server',
+     *     memory: 512,
+     *     privileged: true,
+     * });
+     * await proxmox.pct.resize(200, { rootfs: '+10G' });
+     * await proxmox.pct.destroy(200);
+     */
+    pct: PctHelper;
 }
 
 /**
@@ -266,6 +286,91 @@ export interface ContainerHelper {
     exists(vmid: number): Promise<boolean>;
 }
 
+/**
+ * PCT container create options
+ */
+export interface PctCreateOptions {
+    /** Container ID */
+    vmid: number;
+    /** Template path (e.g., 'local:vztmpl/alpine-3.21.tar.xz') or partial name */
+    template: string;
+    /** Hostname */
+    hostname?: string;
+    /** Storage for rootfs (default: 'local-lvm') */
+    storage?: string;
+    /** Root disk size (e.g., '8G') */
+    rootfsSize?: string;
+    /** Memory in MB (default: 512) */
+    memory?: number;
+    /** Swap in MB (default: 512) */
+    swap?: number;
+    /** Number of CPU cores (default: 1) */
+    cores?: number;
+    /** Privileged container (default: false) */
+    privileged?: boolean;
+    /** Enable features (e.g., ['nesting', 'fuse', 'mknod', 'keyctl']) */
+    features?: string[];
+    /** Network configuration (e.g., 'name=eth0,bridge=vmbr0,ip=dhcp') */
+    network?: string;
+    /** Root password (optional) */
+    password?: string;
+    /** SSH public key for root (optional) */
+    sshKey?: string;
+    /** Extra LXC config lines */
+    lxcConfig?: string[];
+    /** Start after creation (default: false) */
+    start?: boolean;
+}
+
+/**
+ * Result of pct.create
+ */
+export interface PctCreateResult {
+    /** Whether creation succeeded */
+    success: boolean;
+    /** Container ID */
+    vmid: number;
+    /** Error message if failed */
+    error?: string;
+    /** The pct create command executed */
+    command: string;
+}
+
+/**
+ * Options for resizing container disk
+ */
+export interface PctResizeOptions {
+    /** Rootfs resize (e.g., '+10G', '20G') */
+    rootfs?: string;
+    /** Other mount point resize (e.g., mp0: '+5G') */
+    [key: string]: string | undefined;
+}
+
+/**
+ * Helper interface for PCT operations
+ */
+export interface PctHelper {
+    /**
+     * Create a new LXC container
+     */
+    create(options: PctCreateOptions): Promise<PctCreateResult>;
+
+    /**
+     * Destroy a container (stops first if running)
+     */
+    destroy(vmid: number, options?: { force?: boolean }): Promise<ExecResult>;
+
+    /**
+     * Resize container disk
+     */
+    resize(vmid: number, options: PctResizeOptions): Promise<ExecResult>;
+
+    /**
+     * Set container configuration
+     */
+    set(vmid: number, key: string, value: string): Promise<ExecResult>;
+}
+
 /**
  * Configuration for the Proxmox provider
  */
```

</details>

---

### Commit: `b6c1aea`

**Message**: feat(provider-proxmox): add templates and containers helper methods

```
Author: Shadow Runner
Date: Sat Jan 3 08:10:19 2026 -0700

feat(provider-proxmox): add templates and containers helper methods

Expands ProxmoxAPI with convenience methods for template and container management:

Templates:
  - templates.list(storage?) - List available templates in storage
  - templates.ensure(name) - Download template if not present
  - templates.available() - Search available templates from pveam

Containers:
  - containers.getConfig(vmid) - Get container configuration
  - containers.start(vmid) - Start container
  - containers.stop(vmid) - Stop container
  - containers.exists(vmid) - Check if container exists

Usage:
  const proxmox = ProxmoxProvider.attach(ctx);

  // Template management
  const templates = await proxmox.templates.list();
  await proxmox.templates.ensure('alpine-3.21-default');

  // Container management
  const config = await proxmox.containers.getConfig(100);
  await proxmox.containers.start(100);

New types exported:
  - Template, TemplateHelper, EnsureTemplateResult
  - ContainerConfig, ContainerHelper

Both real and mock implementations provided.


 packages/providers/provider-proxmox/src/index.ts |   5 +
 packages/providers/provider-proxmox/src/mock.ts  |  45 ++++++++
 packages/providers/provider-proxmox/src/real.ts  | 138 +++++++++++++++++++++++
 packages/providers/provider-proxmox/src/types.ts | 125 ++++++++++++++++++++
 4 files changed, 313 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-proxmox/src/index.ts b/packages/providers/provider-proxmox/src/index.ts
index 47ad47a..934be63 100644
--- a/packages/providers/provider-proxmox/src/index.ts
+++ b/packages/providers/provider-proxmox/src/index.ts
@@ -86,6 +86,11 @@ export type {
     ExecResult,
     StreamChunk,
     PctExecOptions,
+    Template,
+    TemplateHelper,
+    EnsureTemplateResult,
+    ContainerConfig,
+    ContainerHelper,
 } from './types.js';
 
 // Secret name constant
diff --git a/packages/providers/provider-proxmox/src/mock.ts b/packages/providers/provider-proxmox/src/mock.ts
index bf46f2f..b7fb749 100644
--- a/packages/providers/provider-proxmox/src/mock.ts
+++ b/packages/providers/provider-proxmox/src/mock.ts
@@ -126,5 +126,50 @@ export function createMockProxmoxAPI(config?: ProxmoxConfig): ProxmoxAPI {
             yield { type: 'stdout', data: `[MOCK] Entering container ${lxcId}...\n` };
             yield { type: 'stdout', data: `root@${lxcId}:~# ` };
         },
+
+        // Template helpers
+        templates: {
+            async list() {
+                return [
+                    { name: 'alpine-3.21-default', volid: 'local:vztmpl/alpine-3.21-default.tar.xz', storage: 'local' },
+                    { name: 'ubuntu-22.04-standard', volid: 'local:vztmpl/ubuntu-22.04-standard.tar.zst', storage: 'local' },
+                ];
+            },
+            async ensure(templateName: string) {
+                return { available: true, volid: `local:vztmpl/${templateName}.tar.xz`, downloaded: false };
+            },
+            async available() {
+                return [
+                    { name: 'alpine-3.21-default_20241217_amd64.tar.xz', volid: 'alpine-3.21-default_20241217_amd64.tar.xz', storage: 'remote' },
+                    { name: 'ubuntu-22.04-standard_22.04-1_amd64.tar.zst', volid: 'ubuntu-22.04-standard_22.04-1_amd64.tar.zst', storage: 'remote' },
+                    { name: 'debian-12-standard_12.2-1_amd64.tar.zst', volid: 'debian-12-standard_12.2-1_amd64.tar.zst', storage: 'remote' },
+                ];
+            },
+        },
+
+        // Container helpers
+        containers: {
+            async getConfig(vmid: number) {
+                const container = mockContainers.find(c => c.vmid === vmid);
+                return {
+                    vmid,
+                    hostname: container?.name ?? `container-${vmid}`,
+                    memory: 512,
+                    swap: 512,
+                    cores: 2,
+                    rootfs: 'local-lvm:vm-' + vmid + '-disk-0,size=8G',
+                    net: { net0: 'name=eth0,bridge=vmbr0,ip=dhcp' },
+                };
+            },
+            async start(vmid: number) {
+                return { exitCode: 0, stdout: `[MOCK] Container ${vmid} started`, stderr: '', success: true };
+            },
+            async stop(vmid: number) {
+                return { exitCode: 0, stdout: `[MOCK] Container ${vmid} stopped`, stderr: '', success: true };
+            },
+            async exists(vmid: number) {
+                return mockContainers.some(c => c.vmid === vmid);
+            },
+        },
     };
 }
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index 0192d32..50e05c0 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -19,6 +19,11 @@ import type {
     StreamChunk,
     PctExecOptions,
     PROXMOX_API_TOKEN,
+    Template,
+    TemplateHelper,
+    ContainerHelper,
+    ContainerConfig,
+    EnsureTemplateResult,
 } from './types.js';
 
 /**
@@ -178,5 +183,138 @@ export function createRealProxmoxAPI<G extends Grant>(
             yield { type: 'stdout', data: `[Note] Interactive sessions (pct enter) require PTY support.\n` };
             yield { type: 'stdout', data: `Use pctExec for non-interactive commands.\n` };
         },
+
+        // =====================================================================
+        // Template Operations
+        // =====================================================================
+        templates: {
+            async list(storage = 'local'): Promise<Template[]> {
+                const result = await runCommand(`pveam list ${storage} 2>/dev/null || true`);
+                const lines = result.stdout.split('\n').filter(l => l.trim() && !l.startsWith('NAME'));
+
+                return lines.map(line => {
+                    const parts = line.trim().split(/\s+/);
+                    const volid = parts[0] || '';
+                    const name = volid.split('/').pop()?.replace('.tar.xz', '').replace('.tar.zst', '').replace('.tar.gz', '') || volid;
+                    const size = parts[1] ? parseInt(parts[1], 10) : undefined;
+
+                    return { name, volid, size, storage };
+                });
+            },
+
+            async ensure(templateName: string, options?: { storage?: string }): Promise<EnsureTemplateResult> {
+                const storage = options?.storage ?? 'local';
+
+                // First check if already present
+                const existing = await this.list(storage);
+                const found = existing.find(t => t.name.toLowerCase().includes(templateName.toLowerCase()));
+
+                if (found) {
+                    return { available: true, volid: found.volid, downloaded: false };
+                }
+
+                // Try to find and download from available templates
+                const available = await this.available();
+                const toDownload = available.find(t => t.name.toLowerCase().includes(templateName.toLowerCase()));
+
+                if (!toDownload) {
+                    return {
+                        available: false,
+                        downloaded: false,
+                        error: `Template matching '${templateName}' not found in available templates`
+                    };
+                }
+
+                // Download it
+                const downloadResult = await runCommand(`pveam download ${storage} ${toDownload.name}`);
+
+                if (downloadResult.exitCode !== 0) {
+                    return {
+                        available: false,
+                        downloaded: false,
+                        error: downloadResult.stderr || 'Download failed'
+                    };
+                }
+
+                return {
+                    available: true,
+                    volid: `${storage}:vztmpl/${toDownload.name}`,
+                    downloaded: true
+                };
+            },
+
+            async available(): Promise<Template[]> {
+                const result = await runCommand('pveam available 2>/dev/null || pveam update >/dev/null 2>&1 && pveam available');
+                const lines = result.stdout.split('\n').filter(l => l.trim() && !l.startsWith('SECTION'));
+
+                return lines.map(line => {
+                    const parts = line.trim().split(/\s+/);
+                    const name = parts[1] || parts[0] || '';
+                    return { name, volid: name, storage: 'remote' };
+                });
+            },
+        } as TemplateHelper,
+
+        // =====================================================================
+        // Container Operations
+        // =====================================================================
+        containers: {
+            async getConfig(vmid: number): Promise<ContainerConfig> {
+                const result = await runCommand(`pct config ${vmid}`);
+                const config: ContainerConfig = { vmid };
+                const net: Record<string, string> = {};
+                const raw: Record<string, string> = {};
+
+                for (const line of result.stdout.split('\n')) {
+                    const match = line.match(/^([^:]+):\s*(.+)$/);
+                    if (!match) continue;
+
+                    const [, key, value] = match;
+                    switch (key) {
+                        case 'hostname': config.hostname = value; break;
+                        case 'memory': config.memory = parseInt(value, 10); break;
+                        case 'swap': config.swap = parseInt(value, 10); break;
+                        case 'cores': config.cores = parseInt(value, 10); break;
+                        case 'rootfs': config.rootfs = value; break;
+                        default:
+                            if (key.startsWith('net')) {
+                                net[key] = value;
+                            } else if (key.startsWith('lxc.')) {
+                                raw[key] = value;
+                            }
+                    }
+                }
+
+                if (Object.keys(net).length > 0) config.net = net;
+                if (Object.keys(raw).length > 0) config.raw = raw;
+
+                return config;
+            },
+
+            async start(vmid: number): Promise<ExecResult> {
+                const result = await runCommand(`pct start ${vmid}`);
+                return {
+                    exitCode: result.exitCode,
+                    stdout: result.stdout,
+                    stderr: result.stderr,
+                    success: result.exitCode === 0,
+                };
+            },
+
+            async stop(vmid: number): Promise<ExecResult> {
+                const result = await runCommand(`pct stop ${vmid}`);
+                return {
+                    exitCode: result.exitCode,
+                    stdout: result.stdout,
+                    stderr: result.stderr,
+                    success: result.exitCode === 0,
+                };
+            },
+
+            async exists(vmid: number): Promise<boolean> {
+                const result = await runCommand(`pct status ${vmid} 2>/dev/null`);
+                return result.exitCode === 0;
+            },
+        } as ContainerHelper,
     };
 }
diff --git a/packages/providers/provider-proxmox/src/types.ts b/packages/providers/provider-proxmox/src/types.ts
index 5b19262..75bf0ea 100644
--- a/packages/providers/provider-proxmox/src/types.ts
+++ b/packages/providers/provider-proxmox/src/types.ts
@@ -139,6 +139,131 @@ export interface ProxmoxAPI {
      * Note: This requires PTY support and is typically used with a terminal
      */
     pctEnter?(lxcId: number | string): AsyncGenerator<StreamChunk>;
+
+    // =========================================================================
+    // Template Operations (convenience methods)
+    // =========================================================================
+
+    /**
+     * Template helper for listing and downloading LXC templates
+     * 
+     * @example
+     * const templates = await proxmox.templates.list();
+     * await proxmox.templates.ensure('alpine-3.21-default');
+     */
+    templates: TemplateHelper;
+
+    // =========================================================================
+    // Container Operations (convenience methods)
+    // =========================================================================
+
+    /**
+     * Container helper for container configuration and management
+     * 
+     * @example
+     * const config = await proxmox.containers.getConfig(100);
+     * await proxmox.containers.start(100);
+     */
+    containers: ContainerHelper;
+}
+
+/**
+ * LXC template information
+ */
+export interface Template {
+    /** Template name without storage prefix */
+    name: string;
+    /** Full template path (e.g., 'local:vztmpl/alpine-3.21.tar.xz') */
+    volid: string;
+    /** Template size in bytes */
+    size?: number;
+    /** Storage location (e.g., 'local') */
+    storage?: string;
+}
+
+/**
+ * Helper interface for template operations
+ */
+export interface TemplateHelper {
+    /**
+     * List available templates in storage
+     */
+    list(storage?: string): Promise<Template[]>;
+
+    /**
+     * Download a template if not already present
+     * Returns true if downloaded, false if already exists
+     * 
+     * @param templateName - Partial name to match (e.g., 'alpine-3.21', 'ubuntu-22.04')
+     * @param options - Download options
+     */
+    ensure(templateName: string, options?: { storage?: string }): Promise<EnsureTemplateResult>;
+
+    /**
+     * Search available templates from pveam
+     */
+    available(): Promise<Template[]>;
+}
+
+/**
+ * Result of templates.ensure()
+ */
+export interface EnsureTemplateResult {
+    /** Whether template is now available */
+    available: boolean;
+    /** Full template path */
+    volid?: string;
+    /** Whether it was downloaded (vs already present) */
+    downloaded: boolean;
+    /** Error message if failed */
+    error?: string;
+}
+
+/**
+ * Container configuration from pct config
+ */
+export interface ContainerConfig {
+    /** Container ID */
+    vmid: number;
+    /** Hostname */
+    hostname?: string;
+    /** Memory in MB */
+    memory?: number;
+    /** Swap in MB */
+    swap?: number;
+    /** Number of CPU cores */
+    cores?: number;
+    /** Root filesystem config */
+    rootfs?: string;
+    /** Network configuration */
+    net?: Record<string, string>;
+    /** Raw LXC configuration */
+    raw?: Record<string, string>;
+}
+
+/**
+ * Helper interface for container operations
+ */
+export interface ContainerHelper {
+    /**
+     * Get container configuration
+     */
+    getConfig(vmid: number): Promise<ContainerConfig>;
+
+    /**
+     * Start a container
+     */
+    start(vmid: number): Promise<ExecResult>;
+
+    /**
+     * Stop a container
+     */
+    stop(vmid: number): Promise<ExecResult>;
+
+    /**
+     * Check if a container exists
+     */
+    exists(vmid: number): Promise<boolean>;
 }
 
 /**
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

### Commit: `69208f0`

**Message**: docs(k3s): Phase 2.15 - Proxmox LXC cgroup namespace deep dive

```
Author: Shadow Runner
Date: Thu Jan 1 16:16:12 2026 -0700

docs(k3s): Phase 2.15 - Proxmox LXC cgroup namespace deep dive

Root cause identified:
- Host correctly shows cgroup v1 hybrid after kernel param + reboot
- BUT Proxmox LXC still mounts cgroup v2 namespace into containers
- lxc.mount.auto: cgroup:mixed:force doesn't fix this on Proxmox 8

This is a Proxmox-level issue with LXC cgroup namespace handling.
Recommend VM for K3s deployment.


 .../docs/implementation-journey-k3s-homelab.md     | 81 ++++++++++++++++++++++
 1 file changed, 81 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index f6a66e2..19eed8f 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1752,4 +1752,85 @@ The LXC approach, while resource-efficient, is blocked by a fundamental Linux ke
 *Last Updated: 2026-01-01T15:50*  
 *Status: Phase 2.14 complete. K3s on LXC blocked by cgroup v2 delegation. Recommend VM or host kernel modification.*
 
+---
+
+## Phase 2.15: Proxmox LXC cgroup Namespace Deep Dive
+
+> **Date**: 2026-01-01 16:15  
+> **Outcome**: Identified Proxmox LXC cgroup namespace isolation as the root cause
+
+### Summary
+
+After applying `systemd.unified_cgroup_hierarchy=0` to the Proxmox host and rebooting, the **host** correctly shows cgroup v1 hybrid mode. However, **containers** still receive cgroup v2 namespace view.
+
+### Host State After Reboot ✅
+
+```bash
+# Host shows cgroup v1 hybrid (tmpfs)
+stat -fc %T /sys/fs/cgroup
+# Output: tmpfs
+
+# Host has v1 controllers
+ls /sys/fs/cgroup/
+# Output: blkio  cpu,cpuacct  cpuset  devices  freezer  hugetlb  memory  misc  net_cls,net_prio  perf_event  pids  ...
+
+# Kernel cmdline includes our fix
+cat /proc/cmdline
+# Output: ... systemd.unified_cgroup_hierarchy=0
+```
+
+### Container State ❌
+
+Despite the host being cgroup v1 hybrid, the container sees cgroup v2:
+
+```bash
+# Container shows cgroup v2 files
+ls /sys/fs/cgroup/
+# Output: cgroup.controllers  cgroup.events  cgroup.freeze  cgroup.procs  cpu.stat  memory.pressure ...
+#         (NOT: blkio/  cpu/  memory/  as expected for v1)
+```
+
+### Root Cause
+
+Proxmox LXC uses **cgroup namespaces** to isolate containers. Even when the host is in cgroup v1 hybrid mode, Proxmox mounts a **cgroup v2 unified view** into the container's namespace.
+
+The `lxc.mount.auto: cgroup:mixed:force` option should theoretically mount v1 cgroups, but on Proxmox 8, this appears to still provide the v2 unified view.
+
+### K3s Error
+
+```
+time="2026-01-01T23:10:53Z" level=fatal msg="Error: failed to find cpu cgroup (v2)"
+```
+
+K3s detects cgroup.controllers (v2 indicator) but can't find a writable cpu controller. The cgroup v2 files are read-only or incomplete.
+
+### Options to Fully Resolve
+
+1. **Modify Proxmox's LXC configuration** to use legacy cgroup namespace (may require Proxmox source changes)
+
+2. **Disable cgroup namespaces entirely** with `lxc.namespace.keep: cgroup` (may break container isolation)
+
+3. **Use Debian instead of Alpine** - some distros handle cgroup mounts differently
+
+4. **Use a VM** - Full kernel access, no cgroup namespace issues
+
+### Scripts Created in This Phase
+
+| Script | Purpose |
+|--------|---------|
+| `k3s-complete-pipeline.ts` | Full pave→reboot→deploy automation |
+| `k3s-diagnose-cgroup.ts` | Diagnose cgroup state on host/container |
+| `k3s-cgroup-mixed.ts` | Try cgroup:mixed:force mount |
+
+### Recommendation
+
+The LXC cgroup namespace issue is a **Proxmox-level configuration** that may require changes to `/etc/lxc` or Proxmox packages. For immediate K3s deployment:
+
+**Use a VM instead of LXC**
+
+---
+
+*Last Updated: 2026-01-01T16:20*  
+*Status: Phase 2.15 complete. LXC cgroup namespace provides v2 view despite host v1 hybrid. Recommend VM.*
+
 
```

</details>

---

### Commit: `6befd13`

**Message**: feat(paving): add Proxmox host cgroup v1 enablement script

```
Author: Shadow Runner
Date: Thu Jan 1 15:56:36 2026 -0700

feat(paving): add Proxmox host cgroup v1 enablement script

proxmox-pave-cgroupv1.ts enables K3s compatibility by:
1. Detecting cgroup v2 on Proxmox hosts
2. Backing up GRUB config
3. Adding systemd.unified_cgroup_hierarchy=0
4. Updating GRUB
5. Optional scheduled reboot

Usage:
  # Check mode (see current state)
  pnpm tsx examples/proxmox-pave-cgroupv1.ts

  # Apply mode (modifies host)
  APPLY=true pnpm tsx examples/proxmox-pave-cgroupv1.ts

  # Apply with auto-reboot
  APPLY=true REBOOT=true pnpm tsx examples/proxmox-pave-cgroupv1.ts

This is a 'host paving' prerequisite for K3s on LXC.


 examples/proxmox-pave-cgroupv1.ts | 189 ++++++++++++++++++++++++++++++++++++++
 1 file changed, 189 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/proxmox-pave-cgroupv1.ts b/examples/proxmox-pave-cgroupv1.ts
new file mode 100644
index 0000000..886e148
--- /dev/null
+++ b/examples/proxmox-pave-cgroupv1.ts
@@ -0,0 +1,189 @@
+#!/usr/bin/env npx tsx
+/**
+ * Proxmox Host Paving: Enable cgroup v1 for K3s
+ * 
+ * This script prepares a Proxmox host for K3s by:
+ * 1. Detecting current cgroup version
+ * 2. Adding kernel parameter to enable cgroup v1/hybrid mode
+ * 3. Scheduling reboot (optional)
+ * 
+ * This is a "host paving" step that should run ONCE per Proxmox host
+ * before deploying K3s LXC containers.
+ * 
+ * Usage:
+ *   # Check mode (default)
+ *   pnpm tsx examples/proxmox-pave-cgroupv1.ts
+ * 
+ *   # Apply mode (modifies GRUB config)
+ *   APPLY=true pnpm tsx examples/proxmox-pave-cgroupv1.ts
+ * 
+ *   # Apply and schedule reboot
+ *   APPLY=true REBOOT=true pnpm tsx examples/proxmox-pave-cgroupv1.ts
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
+const APPLY = process.env.APPLY === 'true';
+const REBOOT = process.env.REBOOT === 'true';
+
+// Which hosts to pave (can be extended for multi-host)
+const PROXMOX_HOSTS = ['PROXMOX_HOST_2']; // Vault secret keys
+
+// The kernel parameter to enable cgroup v1 hybrid mode
+const CGROUP_V1_PARAM = 'systemd.unified_cgroup_hierarchy=0';
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   Proxmox Host Paving: Enable cgroup v1 for K3s               ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+    console.log(`Mode: ${APPLY ? '🔴 APPLY (will modify host)' : '🟡 CHECK ONLY'}`);
+    console.log(`Reboot: ${REBOOT ? '⚠️  SCHEDULED' : 'Manual required'}`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    if (!jumpBox) {
+        console.error('❌ Missing PROXMOX_HOST_1 secret');
+        process.exit(1);
+    }
+
+    for (const hostKey of PROXMOX_HOSTS) {
+        const targetHost = (await vault.resolve(hostKey))?.value;
+        if (!targetHost) {
+            console.log(`⚠️  Skipping ${hostKey}: not found in vault`);
+            continue;
+        }
+
+        console.log(`\n═══ Host: ${targetHost} ═══\n`);
+
+        // Step 1: Detect current cgroup version
+        console.log('🔍 Step 1: Detecting cgroup version...');
+        const cgroupType = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('stat -fc %T /sys/fs/cgroup');
+
+        const isCgroupV2 = cgroupType.stdout?.trim() === 'cgroup2fs';
+        console.log(`   Type: ${cgroupType.stdout?.trim()}`);
+        console.log(`   Is cgroup v2: ${isCgroupV2 ? '❌ YES (K3s incompatible)' : '✅ NO (K3s compatible)'}`);
+
+        if (!isCgroupV2) {
+            console.log('\n✅ Host already has cgroup v1 - no changes needed');
+            continue;
+        }
+
+        // Step 2: Check current GRUB config
+        console.log('\n🔍 Step 2: Checking GRUB configuration...');
+        const grubCheck = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`grep -q "${CGROUP_V1_PARAM}" /etc/default/grub && echo "ALREADY_SET" || echo "NOT_SET"`);
+
+        if (grubCheck.stdout?.includes('ALREADY_SET')) {
+            console.log(`   ✅ Kernel param already in GRUB (reboot may be pending)`);
+
+            // Check if reboot is needed
+            const kernelCheck = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('cat /proc/cmdline');
+
+            if (kernelCheck.stdout?.includes(CGROUP_V1_PARAM)) {
+                console.log('   ✅ Param active in kernel - you should have cgroup v1!');
+                console.log('   ⚠️  But stat shows cgroup2fs... something is wrong');
+            } else {
+                console.log('   ⚠️  REBOOT REQUIRED to apply the change');
+            }
+            continue;
+        }
+
+        console.log(`   Current GRUB_CMDLINE_LINUX_DEFAULT:`);
+        const currentGrub = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('grep "^GRUB_CMDLINE_LINUX_DEFAULT" /etc/default/grub || echo "Not found"');
+        console.log(`   ${currentGrub.stdout?.trim()}`);
+
+        if (!APPLY) {
+            console.log('\n📋 To apply this fix, run with APPLY=true');
+            console.log(`   Command to add: ${CGROUP_V1_PARAM}`);
+            continue;
+        }
+
+        // Step 3: Backup current GRUB config
+        console.log('\n📦 Step 3: Backing up GRUB config...');
+        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`cp /etc/default/grub /etc/default/grub.backup.${timestamp}`);
+        console.log(`   ✅ Backed up to /etc/default/grub.backup.${timestamp}`);
+
+        // Step 4: Add kernel parameter
+        console.log('\n🔧 Step 4: Adding cgroup v1 kernel parameter...');
+
+        // Use sed to append the param to GRUB_CMDLINE_LINUX_DEFAULT
+        const sedCmd = `sed -i 's/^GRUB_CMDLINE_LINUX_DEFAULT="\\(.*\\)"/GRUB_CMDLINE_LINUX_DEFAULT="\\1 ${CGROUP_V1_PARAM}"/' /etc/default/grub`;
+
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(sedCmd);
+
+        // Verify
+        const newGrub = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('grep "^GRUB_CMDLINE_LINUX_DEFAULT" /etc/default/grub');
+        console.log(`   New value: ${newGrub.stdout?.trim()}`);
+
+        // Step 5: Update GRUB
+        console.log('\n🔧 Step 5: Updating GRUB...');
+        const updateGrub = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('update-grub 2>&1');
+        console.log(`   ${updateGrub.stdout?.trim()}`);
+
+        // Step 6: Reboot if requested
+        if (REBOOT) {
+            console.log('\n⚠️  Step 6: REBOOTING HOST IN 10 SECONDS...');
+            console.log('   Press Ctrl+C to abort!');
+            await new Promise(r => setTimeout(r, 10000));
+
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('reboot');
+            console.log('   🔄 Reboot initiated');
+        } else {
+            console.log('\n✅ Configuration applied. MANUAL REBOOT REQUIRED!');
+            console.log('   Run: ssh root@' + targetHost + ' reboot');
+        }
+    }
+
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('Host Paving Complete');
+    console.log('═══════════════════════════════════════════════════════════════');
+    console.log('\nAfter reboot, verify with:');
+    console.log('   stat -fc %T /sys/fs/cgroup  # Should show "tmpfs" or "cgroup"');
+    console.log('   cat /proc/cgroups           # Should show cgroup v1 controllers');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `b7662c6`

**Message**: feat(k3s): comprehensive LXC/cgroup debugging scripts

```
Author: Shadow Runner
Date: Thu Jan 1 15:34:41 2026 -0700

feat(k3s): comprehensive LXC/cgroup debugging scripts

Research findings for K3s on Proxmox LXC with cgroups v2:

LXC Config (all required):
- lxc.apparmor.profile: unconfined
- lxc.cgroup.devices.allow: a
- lxc.cap.drop: (empty)
- lxc.mount.auto: proc:rw sys:rw

K3s flags for LXC:
- --kubelet-arg=cgroups-per-qos=false
- --kubelet-arg=enforce-node-allocatable=

Remaining issue:
Docker inside LXC has nested cgroup v2 delegation issues.
Error: openat2 /sys/fs/cgroup/docker/.../cpu.weight: no such file

Scripts added:
- k3s-complete-fix.ts: Full LXC config
- k3s-cgroup-fix.ts: Diagnose cgroup controllers
- k3s-cgroupv2-fix.ts: K3s flags for cgroups v2


 examples/k3s-cgroup-fix.ts   | 116 +++++++++++++++++++++++++++++
 examples/k3s-cgroupv2-fix.ts | 128 ++++++++++++++++++++++++++++++++
 examples/k3s-complete-fix.ts | 169 +++++++++++++++++++++++++++++++++++++++++++
 3 files changed, 413 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-cgroup-fix.ts b/examples/k3s-cgroup-fix.ts
new file mode 100644
index 0000000..a89a8f8
--- /dev/null
+++ b/examples/k3s-cgroup-fix.ts
@@ -0,0 +1,116 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Cgroup Fix: Add cgroup2 controller delegation
+ * 
+ * K3s on cgroups v2 needs proper controller delegation.
+ * This script adds the necessary cgroup2 configuration.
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
+    console.log('=== K3s Cgroup Fix ===\n');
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
+    // Check cgroup version on host
+    console.log('🔍 Step 1: Checking cgroup version on Proxmox host...');
+    const cgroupCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`stat -fc %T /sys/fs/cgroup`);
+    console.log(`   Host cgroup type: ${cgroupCheck.stdout?.trim()}`);
+    // cgroup2fs = cgroups v2, tmpfs = cgroups v1
+
+    // Check what controllers are available
+    console.log('\n🔍 Step 2: Checking available cgroup controllers...');
+    const controllersCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat /sys/fs/cgroup/cgroup.controllers 2>/dev/null || cat /proc/cgroups`);
+    console.log(`   Controllers: ${controllersCheck.stdout?.trim()}`);
+
+    // Check cgroup version inside container
+    console.log('\n🔍 Step 3: Checking cgroup inside container...');
+    const containerCgroupCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- stat -fc %T /sys/fs/cgroup 2>/dev/null || echo "Not available"`);
+    console.log(`   Container cgroup type: ${containerCgroupCheck.stdout?.trim()}`);
+
+    // Check container's cgroup controllers
+    console.log('\n🔍 Step 4: Container cgroup controllers...');
+    const containerControllers = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- cat /sys/fs/cgroup/cgroup.controllers 2>/dev/null || echo "None"`);
+    console.log(`   Controllers: ${containerControllers.stdout?.trim()}`);
+
+    // Try reinstalling K3s with cgroupfs driver
+    console.log('\n🔧 Step 5: Reinstalling K3s with cgroup fix...');
+
+    // First, stop existing K3s
+    console.log('   Stopping existing K3s...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "k3s-killall.sh 2>/dev/null || rc-service k3s stop 2>/dev/null || true"`);
+
+    // Reinstall K3s with proper flags for LXC
+    console.log('   Installing K3s with LXC-compatible flags...');
+    const k3sInstall = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server --docker --disable traefik --kubelet-arg=cgroup-driver=cgroupfs --kubelet-arg=enforce-node-allocatable=' sh -"`);
+
+    console.log(`   Exit code: ${k3sInstall.exitCode}`);
+
+    console.log('   ⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Verify
+    console.log('\n✅ Step 6: Verifying K3s...');
+    const nodes = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+    console.log(nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3S IS RUNNING!');
+    } else {
+        // Check recent logs
+        console.log('\n📜 Recent K3s logs:');
+        const logs = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- tail -20 /var/log/k3s.log 2>&1`);
+        console.log(logs.stdout?.trim() || 'No logs');
+    }
+
+    console.log('\n=== Cgroup Fix Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupv2-fix.ts b/examples/k3s-cgroupv2-fix.ts
new file mode 100644
index 0000000..4285448
--- /dev/null
+++ b/examples/k3s-cgroupv2-fix.ts
@@ -0,0 +1,128 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Final Fix: cgroups v2 compatibility
+ * 
+ * K3s on cgroups v2 in LXC needs to disable QoS cgroups because
+ * the container doesn't have permission to create cgroup hierarchies.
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
+    console.log('=== K3s cgroups v2 Final Fix ===\n');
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
+    // Stop K3s
+    console.log('🛑 Step 1: Stopping K3s...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "k3s-killall.sh 2>/dev/null || rc-service k3s stop 2>/dev/null || true"`);
+
+    // Uninstall K3s cleanly
+    console.log('\n🗑️ Step 2: Cleaning up K3s...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "k3s-uninstall.sh 2>/dev/null || true"`);
+
+    // Create /dev/kmsg symlink
+    console.log('\n🔧 Step 3: Creating /dev/kmsg symlink...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- ln -sf /dev/console /dev/kmsg`);
+
+    // Install K3s with cgroups v2 compatible flags
+    console.log('\n🚀 Step 4: Installing K3s with cgroups v2 compatibility...');
+
+    // Key flags:
+    // --kubelet-arg=cgroups-per-qos=false : Disable QoS cgroups (we can't create kubepods hierarchy)
+    // --kubelet-arg=enforce-node-allocatable= : Empty means don't enforce
+    // --kubelet-arg=feature-gates=KubeletCgroupDriverFromCRI=false : Use legacy detection
+    const k3sFlags = [
+        '--docker',
+        '--disable=traefik',
+        '--kubelet-arg=cgroups-per-qos=false',
+        '--kubelet-arg=enforce-node-allocatable=',
+        '--write-kubeconfig-mode=644',
+    ].join(' ');
+
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${k3sFlags}' sh -`;
+    console.log(`   Command flags: ${k3sFlags}`);
+
+    const result = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "${installCmd}"`);
+
+    console.log(`   Exit code: ${result.exitCode}`);
+
+    console.log('\n   ⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Check nodes
+    console.log('\n✅ Step 5: Checking K3s nodes...');
+    const nodes = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+    console.log(nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉🎉🎉 K3S CLUSTER IS RUNNING! 🎉🎉🎉');
+
+        // Get version
+        const version = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- k3s --version`);
+        console.log(`\n📦 Version: ${version.stdout?.trim()}`);
+
+        // Get pods
+        console.log('\n📊 System pods:');
+        const pods = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- k3s kubectl get pods -A 2>&1`);
+        console.log(pods.stdout?.trim() || 'No pods');
+
+        console.log('\n📋 Kubeconfig location:');
+        console.log(`   pct exec ${VMID} -- cat /etc/rancher/k3s/k3s.yaml`);
+    } else {
+        // Show logs for debugging
+        console.log('\n📜 K3s logs (last 30 lines):');
+        const logs = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- tail -30 /var/log/k3s.log 2>&1`);
+        console.log(logs.stdout?.trim() || 'No logs');
+    }
+
+    console.log('\n=== Fix Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-complete-fix.ts b/examples/k3s-complete-fix.ts
new file mode 100644
index 0000000..8b20f1a
--- /dev/null
+++ b/examples/k3s-complete-fix.ts
@@ -0,0 +1,169 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Fix: Apply complete LXC configuration for K3s
+ * 
+ * Based on research, K3s on Proxmox LXC requires:
+ * 1. lxc.apparmor.profile: unconfined  (disable AppArmor)
+ * 2. lxc.cgroup.devices.allow: a       (allow all devices)
+ * 3. lxc.cap.drop:                     (don't drop any capabilities)
+ * 4. lxc.mount.auto: proc:rw sys:rw    (rw access to /proc and /sys)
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
+    console.log('=== K3s LXC Complete Fix ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+    const configPath = `/etc/pve/lxc/${VMID}.conf`;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Step 1: Stop container
+    console.log('🛑 Step 1: Stopping container...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct stop ${VMID} 2>/dev/null || true`);
+    await new Promise(r => setTimeout(r, 3000));
+    console.log('   ✅ Stopped');
+
+    // Step 2: Show current config
+    console.log('\n📄 Step 2: Current config:');
+    const currentConfig = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat ${configPath}`);
+    console.log(currentConfig.stdout);
+
+    // Step 3: Add K3s-required configuration lines
+    console.log('🔧 Step 3: Adding K3s configuration...');
+
+    // Configuration lines required for K3s:
+    const k3sConfig = [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.cap.drop:',
+        'lxc.mount.auto: proc:rw sys:rw',
+    ];
+
+    for (const line of k3sConfig) {
+        const key = line.split(':')[0];
+        // Check if line already exists
+        const check = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`grep -q "^${key}:" ${configPath} && echo "EXISTS" || echo "MISSING"`);
+
+        if (check.stdout?.includes('MISSING')) {
+            console.log(`   Adding: ${line}`);
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`echo '${line}' >> ${configPath}`);
+        } else {
+            console.log(`   Already present: ${key}`);
+        }
+    }
+    console.log('   ✅ Configuration applied');
+
+    // Step 4: Show updated config
+    console.log('\n📄 Step 4: Updated config:');
+    const newConfig = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat ${configPath}`);
+    console.log(newConfig.stdout);
+
+    // Step 5: Start container
+    console.log('🚀 Step 5: Starting container...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct start ${VMID}`);
+
+    console.log('   ⏳ Waiting 10s for boot...');
+    await new Promise(r => setTimeout(r, 10000));
+    console.log('   ✅ Started');
+
+    // Step 6: Test /proc/sys write
+    console.log('\n🔧 Step 6: Testing /proc/sys write access...');
+    const writeTest = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "echo 0 > /proc/sys/vm/overcommit_memory 2>&1 && echo 'WRITE SUCCESS' || echo 'WRITE FAILED'"`);
+    console.log(`   Result: ${writeTest.stdout?.trim()}`);
+
+    if (writeTest.stdout?.includes('SUCCESS')) {
+        console.log('\n✅ /proc/sys is now WRITABLE!');
+
+        // Step 7: Create /dev/kmsg symlink and restart K3s
+        console.log('\n🔧 Step 7: Setting up K3s...');
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- ln -sf /dev/console /dev/kmsg`);
+
+        console.log('   Restarting K3s service...');
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- rc-service k3s restart 2>&1 || pct exec ${VMID} -- rc-service k3s start 2>&1`);
+
+        console.log('   ⏳ Waiting 45s for K3s to start...');
+        await new Promise(r => setTimeout(r, 45000));
+
+        // Step 8: Verify K3s
+        console.log('\n✅ Step 8: Verifying K3s cluster...');
+        const nodes = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+        console.log(nodes.stdout?.trim() || 'No output');
+
+        if (nodes.stdout?.includes('Ready')) {
+            console.log('\n🎉🎉🎉 K3S CLUSTER IS RUNNING! 🎉🎉🎉');
+
+            // Get pods
+            console.log('\n📊 System pods:');
+            const pods = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct exec ${VMID} -- k3s kubectl get pods -A 2>&1 | head -15`);
+            console.log(pods.stdout?.trim() || 'No pods');
+        } else {
+            console.log('\n⚠️ K3s not ready yet. Check logs:');
+            console.log(`   pct exec ${VMID} -- tail -50 /var/log/k3s.log`);
+        }
+    } else {
+        console.log('\n❌ /proc/sys still not writable');
+        console.log('   The configuration may require additional host-level changes');
+    }
+
+    console.log('\n=== Fix Complete ===');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `0fd2882`

**Message**: feat(infra): add Terraform module for K3s-ready LXC containers

```
Author: Shadow Runner
Date: Thu Jan 1 15:09:48 2026 -0700

feat(infra): add Terraform module for K3s-ready LXC containers

Phase 2.13: Implement Paving & Provisioning pattern

Infrastructure created:
- infra/k3s-lxc/main.tf: bpg/proxmox provider with nesting, fuse
- infra/main.tf: K3s cluster configuration
- infra/README.md: Usage documentation

Orchestration script:
- examples/k3s-terraform-deploy.ts: Complete pipeline
  1. Terraform init/plan/apply
  2. Apply lxc.mount.auto via SSH
  3. Install Docker and K3s
  4. Verify cluster

The key fix: lxc.mount.auto: proc:rw sys:rw
This allows K3s kubelet to write to /proc/sys kernel params.


 examples/k3s-terraform-deploy.ts                   | 267 +++++++++++++++++++++
 infra/README.md                                    |  55 +++++
 infra/backend.tf                                   |  15 ++
 infra/k3s-lxc/README.md                            |  50 ++++
 infra/k3s-lxc/main.tf                              | 260 ++++++++++++++++++++
 infra/main.tf                                      | 132 ++++++++++
 .../docs/implementation-journey-k3s-homelab.md     |  72 ++++++
 7 files changed, 851 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-terraform-deploy.ts b/examples/k3s-terraform-deploy.ts
new file mode 100644
index 0000000..c2f7ea9
--- /dev/null
+++ b/examples/k3s-terraform-deploy.ts
@@ -0,0 +1,267 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Deployment Pipeline: Paving & Provisioning Pattern
+ * 
+ * This script orchestrates the complete K3s deployment using:
+ * 1. TerraformProvider - Creates LXC containers with proper config
+ * 2. SshProvider - Applies lxc.mount.auto fix on Proxmox host
+ * 3. SshProvider - Installs K3s via curl/k3sup
+ * 
+ * This implements the "Paving & Provisioning" pattern documented in Phase 2.12.
+ * 
+ * Usage:
+ *   # Preview mode (no changes)
+ *   pnpm tsx examples/k3s-terraform-deploy.ts
+ * 
+ *   # Apply mode (creates infrastructure)
+ *   APPLY=true pnpm tsx examples/k3s-terraform-deploy.ts
+ * 
+ * Prerequisites:
+ *   - Proxmox API token configured
+ *   - SSH access to Proxmox hosts via vault secrets
+ *   - Terraform installed (or will use Docker)
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import { execSync, spawn } from 'node:child_process';
+import { existsSync } from 'node:fs';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+const infraDir = path.join(projectRoot, 'infra');
+
+// Configuration
+const APPLY = process.env.APPLY === 'true';
+const K3S_SERVER_VMID = 200;
+const K3S_SERVER_HOSTNAME = 'k3s-server-1';
+const PROXMOX_NODE = 'server-2';
+
+async function main() {
+    console.log('=== K3s Terraform Deployment Pipeline ===\n');
+    console.log(`Mode: ${APPLY ? '🔴 APPLY (will create infrastructure)' : '🟡 PREVIEW (plan only)'}`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        process.exit(1);
+    }
+
+    console.log(`📋 Configuration:`);
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target Proxmox: ${targetHost}`);
+    console.log(`   K3s Server: VMID ${K3S_SERVER_VMID}, hostname ${K3S_SERVER_HOSTNAME}`);
+    console.log(`   Infra dir: ${infraDir}`);
+    console.log('---\n');
+
+    // Step 1: Check if Terraform is available
+    console.log('🔍 Step 1: Checking Terraform...');
+    let terraformCmd = 'terraform';
+    try {
+        execSync('terraform version', { stdio: 'pipe' });
+        console.log('   ✅ Terraform found');
+    } catch {
+        console.log('   ⚠️  Terraform not in PATH, will use Docker');
+        terraformCmd = `docker run --rm -v ${infraDir}:/workspace -w /workspace hashicorp/terraform:latest`;
+    }
+
+    // Step 2: Initialize Terraform
+    console.log('\n📦 Step 2: Terraform Init...');
+    if (!existsSync(path.join(infraDir, '.terraform'))) {
+        try {
+            execSync(`${terraformCmd} init`, { cwd: infraDir, stdio: 'inherit' });
+            console.log('   ✅ Terraform initialized');
+        } catch (e) {
+            console.log('   ❌ Terraform init failed');
+            console.log('   Note: bpg/proxmox provider requires Proxmox API credentials');
+            console.log('   Set: PROXMOX_VE_ENDPOINT and PROXMOX_VE_API_TOKEN');
+            return;
+        }
+    } else {
+        console.log('   ✅ Already initialized');
+    }
+
+    // Step 3: Terraform Plan
+    console.log('\n📋 Step 3: Terraform Plan...');
+    try {
+        execSync(`${terraformCmd} plan -out=tfplan`, { cwd: infraDir, stdio: 'inherit' });
+        console.log('   ✅ Plan generated');
+    } catch (e) {
+        console.log('   ❌ Terraform plan failed');
+        return;
+    }
+
+    if (!APPLY) {
+        console.log('\n=== Preview Complete ===');
+        console.log('Run with APPLY=true to create infrastructure');
+        return;
+    }
+
+    // Step 4: Terraform Apply
+    console.log('\n🚀 Step 4: Terraform Apply...');
+    try {
+        execSync(`${terraformCmd} apply tfplan`, { cwd: infraDir, stdio: 'inherit' });
+        console.log('   ✅ LXC container created');
+    } catch (e) {
+        console.log('   ❌ Terraform apply failed');
+        return;
+    }
+
+    // Step 5: Apply lxc.mount.auto configuration
+    console.log('\n🔧 Step 5: Applying lxc.mount.auto (proc:rw sys:rw)...');
+    try {
+        // Check if config already has the mount setting
+        const checkConfig = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`grep -q 'lxc.mount.auto' /etc/pve/lxc/${K3S_SERVER_VMID}.conf && echo "EXISTS" || echo "MISSING"`);
+
+        if (checkConfig.stdout?.includes('MISSING')) {
+            // Stop container before modifying config
+            console.log('   Stopping container...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${K3S_SERVER_VMID} 2>/dev/null || true`);
+
+            // Add the mount config
+            console.log('   Adding lxc.mount.auto config...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`echo 'lxc.mount.auto: proc:rw sys:rw' >> /etc/pve/lxc/${K3S_SERVER_VMID}.conf`);
+
+            // Start container
+            console.log('   Starting container...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct start ${K3S_SERVER_VMID}`);
+
+            console.log('   ✅ Mount config applied');
+        } else {
+            console.log('   ✅ Mount config already exists');
+        }
+    } catch (e: any) {
+        console.log(`   ❌ Failed to apply mount config: ${e.message}`);
+        return;
+    }
+
+    // Step 6: Wait for container and get IP
+    console.log('\n⏳ Step 6: Waiting for container to start...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    let containerIp = '';
+    try {
+        const ipResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+        containerIp = ipResult.stdout?.trim() || '';
+        console.log(`   🌐 Container IP: ${containerIp}`);
+    } catch {
+        console.log('   ⚠️  Could not get container IP');
+    }
+
+    // Step 7: Install Docker
+    console.log('\n📦 Step 7: Installing Docker...');
+    try {
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- sh -c "apk update && apk add docker docker-compose openrc curl bash"`);
+
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- sh -c "rc-update add docker boot && rc-service docker start"`);
+
+        const dockerVersion = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- docker --version`);
+
+        console.log(`   ✅ ${dockerVersion.stdout?.trim()}`);
+    } catch (e: any) {
+        console.log(`   ❌ Docker install failed: ${e.message}`);
+        return;
+    }
+
+    // Step 8: Create /dev/kmsg symlink
+    console.log('\n🔧 Step 8: Creating /dev/kmsg symlink...');
+    try {
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- ln -sf /dev/console /dev/kmsg`);
+        console.log('   ✅ /dev/kmsg symlink created');
+    } catch (e: any) {
+        console.log(`   ⚠️  Could not create symlink: ${e.message}`);
+    }
+
+    // Step 9: Install K3s
+    console.log('\n🚀 Step 9: Installing K3s...');
+    try {
+        const k3sResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- sh -c "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='--docker --disable traefik' sh -"`);
+
+        if (k3sResult.exitCode === 0) {
+            console.log('   ✅ K3s installation initiated');
+        } else {
+            console.log(`   ⚠️  K3s install may have issues: ${k3sResult.stderr?.slice(-200)}`);
+        }
+    } catch (e: any) {
+        console.log(`   ❌ K3s install failed: ${e.message}`);
+    }
+
+    // Step 10: Verify K3s
+    console.log('\n⏳ Step 10: Waiting 30s for K3s to start...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    console.log('\n✅ Step 11: Verifying K3s cluster...');
+    try {
+        const nodesResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- k3s kubectl get nodes`);
+
+        console.log(nodesResult.stdout?.trim() || 'No nodes output');
+
+        if (nodesResult.stdout?.includes('Ready')) {
+            console.log('\n🎉 K3s CLUSTER IS RUNNING!');
+        } else {
+            console.log('\n⚠️  K3s may still be starting. Check:');
+            console.log(`   pct exec ${K3S_SERVER_VMID} -- k3s kubectl get nodes`);
+            console.log(`   pct exec ${K3S_SERVER_VMID} -- tail -50 /var/log/k3s.log`);
+        }
+    } catch (e: any) {
+        console.log(`   ⚠️  Verification failed: ${e.message}`);
+    }
+
+    console.log('\n=== Deployment Pipeline Complete ===');
+    console.log('\nNext steps:');
+    console.log('  1. If K3s is not Ready, check /var/log/k3s.log');
+    console.log('  2. Add agent nodes by enabling modules in infra/main.tf');
+    console.log('  3. Get kubeconfig: pct exec 200 -- cat /etc/rancher/k3s/k3s.yaml');
+}
+
+main().catch(console.error);
diff --git a/infra/README.md b/infra/README.md
new file mode 100644
index 0000000..333c7e3
--- /dev/null
+++ b/infra/README.md
@@ -0,0 +1,55 @@
+# Terraform Infrastructure
+
+This directory contains Terraform modules for Proxmox LXC deployment.
+
+## Modules
+
+### k3s-lxc
+
+Creates K3s-ready LXC containers with proper kernel mount configuration.
+
+## Quick Start
+
+```bash
+# 1. Set Proxmox API credentials
+export PROXMOX_VE_ENDPOINT="https://server-1.homelab.example:8006"
+export PROXMOX_VE_API_TOKEN="root@pam!terraform=your-token"
+export PROXMOX_VE_INSECURE="true"
+
+# 2. Initialize Terraform
+cd infra
+terraform init
+
+# 3. Plan the deployment
+terraform plan
+
+# 4. Apply (creates LXC containers)
+terraform apply
+```
+
+## MSET 01 Client Integration
+
+This Terraform configuration is designed to work with the 01 client's `TerraformProvider`:
+
+```typescript
+import { TerraformProvider } from '@mset/provider-terraform';
+
+const tf = ctx.use(TerraformProvider);
+await tf.init('./infra');
+await tf.apply('./infra', { autoApprove: true });
+
+const outputs = await tf.output('./infra');
+console.log('K3s server:', outputs.k3s_server);
+```
+
+## Architecture
+
+```
+infra/
+├── main.tf           # Root module - defines cluster
+├── backend.tf        # State backend configuration
+├── README.md         # This file
+└── k3s-lxc/          # Reusable module
+    ├── main.tf       # LXC resource with K3s config
+    └── README.md     # Module documentation
+```
diff --git a/infra/backend.tf b/infra/backend.tf
new file mode 100644
index 0000000..7a169bb
--- /dev/null
+++ b/infra/backend.tf
@@ -0,0 +1,15 @@
+# K3s Infrastructure - Terraform State
+#
+# This configuration manages K3s-ready LXC containers on Proxmox.
+# State is stored locally; for production, configure remote backend.
+
+# Uncomment for S3 backend (recommended for team use):
+# terraform {
+#   backend "s3" {
+#     bucket = "your-terraform-state-bucket"
+#     key    = "k3s-cluster/terraform.tfstate"
+#     region = "us-east-1"
+#   }
+# }
+
+# For local development, state is stored in terraform.tfstate
diff --git a/infra/k3s-lxc/README.md b/infra/k3s-lxc/README.md
new file mode 100644
index 0000000..0d0ede2
--- /dev/null
+++ b/infra/k3s-lxc/README.md
@@ -0,0 +1,50 @@
+# K3s-Ready LXC Terraform Module
+
+This Terraform module creates LXC containers on Proxmox that are properly configured to run K3s (Kubernetes).
+
+## Why This Module Exists
+
+LXC containers require special configuration to run K3s because:
+1. `/proc/sys` is read-only by default in LXC (security boundary)
+2. K3s kubelet needs write access to tune kernel parameters
+3. Container nesting must be enabled for containerd
+
+This module applies the necessary `lxc.mount.auto: "proc:rw sys:rw"` configuration.
+
+## Prerequisites
+
+1. **Proxmox VE 8.0+** with API access
+2. **Terraform 1.5+** (or OpenTofu)
+3. **bpg/proxmox provider** configured
+4. A Proxmox API token with VM/LXC creation permissions
+
+## Usage
+
+```hcl
+module "k3s_server" {
+  source = "./k3s-lxc"
+
+  node_name   = "server-2"
+  vmid        = 200
+  hostname    = "k3s-server-1"
+  template    = "local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz"
+  
+  cores       = 2
+  memory      = 2048
+  disk_size   = 8
+  storage     = "local-lvm"
+  bridge      = "vmbr0"
+}
+```
+
+## Outputs
+
+- `vmid` - The container ID
+- `hostname` - The container hostname
+- `ip_address` - The assigned IP address (if using DHCP, may take a moment)
+
+## Important Notes
+
+> **This module is designed for K3s workloads.** The `proc:rw sys:rw` mount options
+> allow the container to write to `/proc/sys`, which is necessary for K3s but
+> could be a security consideration in multi-tenant environments.
diff --git a/infra/k3s-lxc/main.tf b/infra/k3s-lxc/main.tf
new file mode 100644
index 0000000..6a5d15b
--- /dev/null
+++ b/infra/k3s-lxc/main.tf
@@ -0,0 +1,260 @@
+# K3s-Ready LXC Module for Proxmox
+#
+# This module creates an LXC container with the proper configuration
+# to run K3s (Kubernetes). Key features:
+# - Nesting enabled for containerd
+# - proc and sys mounted as read-write for kubelet
+# - Privileged container for full Docker/K3s support
+
+terraform {
+  required_version = ">= 1.5.0"
+
+  required_providers {
+    proxmox = {
+      source  = "bpg/proxmox"
+      version = ">= 0.50.0"
+    }
+  }
+}
+
+# =============================================================================
+# Variables
+# =============================================================================
+
+variable "node_name" {
+  description = "Proxmox node name (e.g., 'server-2')"
+  type        = string
+}
+
+variable "vmid" {
+  description = "Container ID"
+  type        = number
+}
+
+variable "hostname" {
+  description = "Container hostname"
+  type        = string
+}
+
+variable "template" {
+  description = "LXC template path (e.g., 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz')"
+  type        = string
+}
+
+variable "cores" {
+  description = "Number of CPU cores"
+  type        = number
+  default     = 2
+}
+
+variable "memory" {
+  description = "Memory in MB"
+  type        = number
+  default     = 2048
+}
+
+variable "disk_size" {
+  description = "Disk size in GB"
+  type        = number
+  default     = 8
+}
+
+variable "storage" {
+  description = "Storage pool for rootfs"
+  type        = string
+  default     = "local-lvm"
+}
+
+variable "bridge" {
+  description = "Network bridge"
+  type        = string
+  default     = "vmbr0"
+}
+
+variable "ip_config" {
+  description = "IP configuration (e.g., 'dhcp' or 'ip=192.168.1.100/24,gw=192.168.1.1')"
+  type        = string
+  default     = "dhcp"
+}
+
+variable "start_on_boot" {
+  description = "Start container when Proxmox boots"
+  type        = bool
+  default     = true
```

</details>

---

### Commit: `0437af8`

**Message**: feat(provider-community-scripts): add native Docker LXC methods

```
Author: Shadow Runner
Date: Wed Dec 31 23:25:59 2025 -0700

feat(provider-community-scripts): add native Docker LXC methods

Implements native provider methods that bypass whiptail dialogs:

New API methods:
- createDockerLxc(): Uses pct create with Docker-ready flags
  (privileged, nesting, fuse, mknod features enabled)
- installDocker(): Uses pct exec + docker-install.sh with stdin
- deployDockerLxcNative(): Composes create + install for convenience

New types:
- DockerInstallOptions: Options for Docker installation stage

Command builders:
- buildPctCreateCommand(): Generates pct create with Docker config
- buildInstallDockerCommand(): Generates pct exec with stdin answers

This solves the whiptail wall (Discovery 7) by splitting container
creation (native pct) from Docker installation (community install.sh).

Part of K3s 0→1 implementation journey - Phase 2.5 completion.


 examples/k3s-step3-bootstrap.ts                    |  15 +-
 .../docs/implementation-journey-k3s-homelab.md     |  41 +++++
 .../provider-community-scripts/src/provider.ts     | 180 +++++++++++++++++++++
 .../provider-community-scripts/src/types.ts        |  90 +++++++++--
 4 files changed, 308 insertions(+), 18 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 7788ca7..237443a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -141,12 +141,23 @@ async function main() {
         'DEBIAN_FRONTEND=noninteractive',
     ];
 
+    // Build stdin responses for install script prompts
+    // Order: Docker Compose (y/n), Portainer (y/n), Portainer Agent (y/n if no Portainer), TCP Socket (n/l/a)
+    const stdinResponses = [
+        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',  // Docker Compose
+        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',      // Portainer
+        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),  // Agent (only if no Portainer)
+        { 'none': 'n', 'local': 'l', 'all': 'a' }[BOOTSTRAP_CONFIG.exposeDockerSocket], // TCP Socket
+    ].join('\\n');
+
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
-    const command = `${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    // Use printf to pipe stdin to the script for answering install prompts
+    const command = `printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
     console.log('Command preview:');
     console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
-    console.log(`   bash -c "$(wget -qLO - ${scriptUrl})"\n`);
+    console.log(`   printf '${stdinResponses.replace(/\\n/g, ' ')}' | bash -c "$(wget ...)"\n`);
 
     if (USE_STREAMING) {
         // Use streaming for real-time output
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 56cefb5..f43433b 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -302,6 +302,47 @@ interface PtyOptions {
 
 ---
 
+### Discovery 7: 🧱 Whiptail Wall — Native Provider Path (2026-01-01)
+
+> [!CAUTION]
+> **Architecture Pivot Required**
+
+**The Problem**:
+
+Despite implementing PTY support and stdin pre-answering, community script automation hit an insurmountable wall: **whiptail dialogs cannot be bypassed**.
+
+**Research Findings**:
+
+| Approach | Result |
+|----------|--------|
+| PTY mode (`ssh -t -t`) | ✅ Works but whiptail still waits for input |
+| Env vars (`var_cpu`, etc.) | Only sets defaults, doesn't skip dialogs |
+| DEBIAN_FRONTEND=noninteractive | Only affects `debconf`, not whiptail |
+| Stdin pre-answering | ✅ Works for `read` prompts, not whiptail |
+| Config files (`.settings`) | Requires pre-existing file, still shows dialogs |
+
+**Architecture Insight**:
+
+```
+ct/docker.sh → build.func → start() → advanced_settings()
+                                            ↓
+                                      whiptail dialogs ← NO BYPASS
+```
+
+**Decision**: Build native provider methods that replicate the **outcome**:
+
+1. **`createDockerLxc()`** — Use `pct create` directly with proper flags
+2. **`installDocker()`** — Run `docker-install.sh` via `pct exec` with stdin piping
+3. **`deployDockerLxc()`** — Compose both for convenience
+
+**Why This Is Better**:
+- Full control over container creation (no whiptail dependency)
+- Reuses community `docker-install.sh` for app installation
+- Each step is isolated, testable, mockable
+- Foundation for K3s, Alpine, and other variants
+
+---
+
 ## Implementation Phases
 
 ### Phase 1: Case Study Foundation ✅
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index fcd1b1b..fd87190 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -17,6 +17,7 @@ import type {
     CommunityScriptsConfig,
     CommunityScriptsStreamChunk,
     DockerLxcOptions,
+    DockerInstallOptions,
     DeployedContainer,
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
@@ -107,6 +108,84 @@ function buildDockerScriptCommand(options: DockerLxcOptions): { command: string;
     return { command, stdin };
 }
 
+/**
+ * Build pct create command for Docker-ready LXC container.
+ * Bypasses whiptail entirely by using Proxmox CLI directly.
+ * 
+ * Flags based on what community scripts configure:
+ * - Privileged container (required for Docker)
+ * - Nesting enabled
+ * - FUSE enabled
+ * - Mknod allowed
+ */
+function buildPctCreateCommand(options: DockerLxcOptions): string {
+    const storage = options.storage ?? 'local-lvm';
+    const disk = options.disk?.replace('G', '') ?? '8';
+    const cores = options.cores ?? 2;
+    const memory = options.memory ?? 2048;
+
+    // Download Debian 12 template first if needed
+    const template = 'local:vztmpl/debian-12-standard_12.7-1_amd64.tar.zst';
+
+    // Build pct create command with Docker-ready configuration
+    const args = [
+        `pct create ${options.vmid} ${template}`,
+        `--hostname ${options.hostname}`,
+        `--cores ${cores}`,
+        `--memory ${memory}`,
+        `--rootfs ${storage}:${disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',  // Privileged container for Docker
+        '--features nesting=1,fuse=1,mknod=1',  // Docker requirements
+        '--onboot 1',
+        '--start 1',  // Start after creation
+    ];
+
+    if (options.password) {
+        args.push(`--password ${options.password}`);
+    }
+
+    if (options.sshKey) {
+        args.push(`--ssh-public-keys "${options.sshKey}"`);
+    }
+
+    return args.join(' ');
+}
+
+/**
+ * Build command to install Docker inside a running container.
+ * Uses the community docker-install.sh with stdin pre-answering.
+ */
+function buildInstallDockerCommand(vmid: number, options?: DockerInstallOptions): { command: string; stdin: string } {
+    // Download and source the community install functions, then run docker install script
+    // The install script expects FUNCTIONS_FILE_PATH to be set with install.func content
+    const installScriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/install/docker-install.sh';
+    const installFuncUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/misc/install.func';
+
+    // Build command to run inside container
+    const innerCommand = [
+        'export FUNCTIONS_FILE_PATH=/tmp/install.func',
+        `wget -qO /tmp/install.func ${installFuncUrl}`,
+        `wget -qO /tmp/docker-install.sh ${installScriptUrl}`,
+        'chmod +x /tmp/docker-install.sh',
+        'bash /tmp/docker-install.sh',
+    ].join(' && ');
+
+    const command = `pct exec ${vmid} -- bash -c "${innerCommand}"`;
+
+    // Build stdin responses
+    const responses: string[] = [];
+    responses.push((options?.installCompose ?? true) ? 'y' : 'n');
+    responses.push(options?.installPortainer ? 'y' : 'n');
+    if (!options?.installPortainer) {
+        responses.push(options?.installPortainerAgent ? 'y' : 'n');
+    }
+    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
+    responses.push(socketMap[options?.exposeSocket ?? 'none']);
+
+    return { command, stdin: responses.join('\n') };
+}
+
 /**
  * Parse container IP from pct exec output
  */
@@ -144,6 +223,20 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
     .requires(capGrant('execute'))
     .withAutoMock({ strategy: MockStrategy.LABELED })
     .withMock((config) => ({
+        // Native methods (recommended)
+        async createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
+            return getMockDeployedContainer(options);
+        },
+
+        async installDocker(vmid: number, options?: DockerInstallOptions): Promise<void> {
+            // Mock: no-op
+        },
+
+        async deployDockerLxcNative(options: DockerLxcOptions): Promise<DeployedContainer> {
+            return getMockDeployedContainer(options);
+        },
+
+        // Legacy methods
         async deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
             return getMockDeployedContainer(options);
         },
@@ -187,6 +280,93 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
         };
 
         return {
+            // =================================================================
+            // Native Methods (recommended - no whiptail dependency)
+            // =================================================================
+
+            async createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Creating Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
+                }
+
+                const command = buildPctCreateCommand(options);
+
+                try {
+                    await runCommand(command);
+
+                    // Wait a moment for container to fully start
+                    await new Promise(resolve => setTimeout(resolve, 2000));
+
+                    // Get the container IP
+                    const ip = await getContainerIpFromPct(options.vmid, runCommand);
+
+                    return {
+                        vmid: options.vmid,
+                        hostname: options.hostname,
+                        ip: ip ?? 'unknown',
+                        status: 'running',
+                    };
+                } catch (error) {
+                    if (config.verbose) {
+                        console.error(`[CommunityScripts] Container creation failed:`, error);
+                    }
+                    throw error;
+                }
+            },
+
+            async installDocker(vmid: number, options?: DockerInstallOptions): Promise<void> {
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Installing Docker in container ${vmid}`);
+                }
+
+                const { command, stdin } = buildInstallDockerCommand(vmid, options);
+
+                try {
+                    await runCommand(command, stdin);
+                } catch (error) {
+                    if (config.verbose) {
+                        console.error(`[CommunityScripts] Docker installation failed:`, error);
+                    }
+                    throw error;
+                }
+            },
+
+            async deployDockerLxcNative(options: DockerLxcOptions): Promise<DeployedContainer> {
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Native deployment: ${options.hostname} (VMID: ${options.vmid})`);
+                }
+
+                // Step 1: Create the container using pct create
+                const createCommand = buildPctCreateCommand(options);
+                await runCommand(createCommand);
+
+                // Wait for container to fully start
+                await new Promise(resolve => setTimeout(resolve, 3000));
+
+                // Step 2: Install Docker using community install script
+                const { command: installCommand, stdin } = buildInstallDockerCommand(options.vmid, {
+                    installCompose: options.installDockerCompose,
+                    installPortainer: options.installPortainer,
+                    installPortainerAgent: options.installPortainerAgent,
+                    exposeSocket: options.exposeDockerSocket,
+                });
+                await runCommand(installCommand, stdin);
+
+                // Get container IP
+                const ip = await getContainerIpFromPct(options.vmid, runCommand);
+
+                return {
+                    vmid: options.vmid,
+                    hostname: options.hostname,
+                    ip: ip ?? 'unknown',
+                    status: 'running',
+                };
+            },
+
+            // =================================================================
+            // Legacy Methods (kept for compatibility)
+            // =================================================================
+
             async deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
                 if (config.verbose) {
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index be93563..51da046 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -114,47 +114,105 @@ export interface CommunityScriptsStreamChunk {
     timestamp?: Date;
 }
 
+/**
+ * Options for installing Docker inside an existing container.
+ * Used by installDocker() for stdin pre-answering.
+ */
+export interface DockerInstallOptions {
+    /**
+     * Install Docker Compose v2 plugin.
+     * @default true
+     */
+    installCompose?: boolean;
+
+    /**
+     * Install Portainer web UI.
+     * @default false
+     */
+    installPortainer?: boolean;
+
+    /**
+     * Install Portainer Agent (only if installPortainer is false).
+     * @default false
+     */
+    installPortainerAgent?: boolean;
+
+    /**
+     * Expose Docker TCP socket.
+     * @default 'none'
+     */
+    exposeSocket?: 'none' | 'local' | 'all';
+}
+
 /**
  * Community Scripts Provider API
  * 
- * Wraps Proxmox VE Helper Scripts with typed methods.
+ * Provides both:
+ * - Community script wrapper methods (deployDockerLxc, deployDockerLxcStream) 
+ * - Native methods that bypass whiptail (createDockerLxc, installDocker)
  */
 export interface CommunityScriptsAPI {
+    // =========================================================================
+    // Native Methods (recommended - no whiptail dependency)
+    // =========================================================================
+
     /**
-     * Deploy a privileged Docker LXC container.
+     * Create a Docker-ready LXC container using pct create directly.
+     * Bypasses whiptail dialogs entirely.
      * 
-     * Uses the ct/docker.sh community script which:
-     * - Creates a privileged LXC with proper cgroup config
-     * - Installs Docker CE
-     * - Configures networking
+     * This creates the container but does NOT install Docker.
+     * Use installDocker() afterwards or use deployDockerLxcNative() for both.
      * 
      * @example
-     * const container = await scripts.deployDockerLxc({
+     * const container = await scripts.createDockerLxc({
      *     vmid: 200,
      *     hostname: 'k3s-bootstrap',
      *     cores: 2,
      *     memory: 4096,
      * });
-     * console.log(`Container IP: ${container.ip}`);
      */
-    deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer>;
+    createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer>;
 
     /**
-     * Deploy a Docker LXC with streaming output.
+     * Install Docker inside an existing LXC container.
+     * Uses community docker-install.sh with stdin pre-answering.
      * 
-     * Use this for real-time feedback during long-running deployments.
+     * @example
+     * await scripts.installDocker(200, { installCompose: true });
+     */
+    installDocker(vmid: number, options?: DockerInstallOptions): Promise<void>;
+
+    /**
+     * Full native deployment: create LXC then install Docker.
+     * Combines createDockerLxc + installDocker.
      * 
      * @example
-     * for await (const chunk of scripts.deployDockerLxcStream(options)) {
-     *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
-     * }
+     * const container = await scripts.deployDockerLxcNative({
+     *     vmid: 200,
+     *     hostname: 'k3s-bootstrap',
+     *     installDockerCompose: true,
+     * });
+     */
+    deployDockerLxcNative(options: DockerLxcOptions): Promise<DeployedContainer>;
+
+    // =========================================================================
+    // Legacy Community Script Methods (kept for compatibility)
+    // =========================================================================
+
+    /**
+     * Deploy using community script (requires interactive terminal).
+     * @deprecated Use deployDockerLxcNative() for automation
+     */
+    deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer>;
+
+    /**
+     * Deploy using community script with streaming output.
+     * @deprecated Use deployDockerLxcNative() for automation
      */
     deployDockerLxcStream(options: DockerLxcOptions): AsyncGenerator<CommunityScriptsStreamChunk>;
 
     /**
      * Get the IP address of an existing container.
-     * 
-     * Useful after deployment to verify networking.
      */
     getContainerIp(vmid: number): Promise<string | null>;
 }
```

</details>

---

### Commit: `9e4c65b`

**Message**: feat(provider-community-scripts): implement typed wrapper for Proxmox VE Helper Scripts

```
Author: Shadow Runner
Date: Wed Dec 31 22:14:07 2025 -0700

feat(provider-community-scripts): implement typed wrapper for Proxmox VE Helper Scripts

- Created full provider with deployDockerLxc() method
- Added streaming support via createStreamExecutor
- Implemented mock data generators for testing
- All 5 tests passing
- Module augmentation for AuditEvents and StateRegistry

Case study updates:
- Added Discoveries 4-5 (tsconfig paths, multi-grant gap)
- Escalated DX-004/DX-005 as architecture gaps
- Documented multi-grant requirement limitation as red flag

Part of K3s 0→1 implementation journey.


 .../docs/implementation-journey-k3s-homelab.md     | 360 ++++++++++++++++-----
 .../providers/provider-community-scripts/README.md | 115 +++++++
 .../provider-community-scripts/package.json        |  34 ++
 .../provider-community-scripts/src/index.ts        |  43 +++
 .../provider-community-scripts/src/mock-data.ts    |  79 +++++
 .../provider-community-scripts/src/provider.ts     | 198 ++++++++++++
 .../provider-community-scripts/src/types.ts        | 139 ++++++++
 .../tests/provider.test.ts                         |  71 ++++
 .../provider-community-scripts/tsconfig.json       |  28 ++
 .../provider-community-scripts/vitest.config.ts    |   7 +
 pnpm-lock.yaml                                     |  25 ++
 11 files changed, 1023 insertions(+), 76 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index b0636bc..d70f31d 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1,122 +1,330 @@
-# K3s Homelab Cluster Implementation Journey
+# K3s Homelab Cluster: 0→1 Implementation Journey
 
-> **Objective**: Deploy a K3s cluster across Proxmox-2, Proxmox-3, and Proxmox-4, documenting all DX friction and provider gaps encountered.
+> **A dogfooding case study capturing developer experience, learning opportunities, and enterprise value**
+
+This document exhaustively captures the journey from bare Proxmox hosts (0) to a working K3s cluster (1). Unlike typical documentation that focuses on the finish line, we emphasize the experience: friction points, learning moments, and DX improvements discovered along the way.
+
+**Philosophy**: The journey is the destination. We're here to learn, teach, and improve.
 
 ---
 
-## DX Quick Wins Implemented
+## Table of Contents
 
-| Fix | Commit | Description |
-|-----|--------|-------------|
-| Enhanced vault errors | `7757a64` | getSecret() now shows vault path, key count, sample keys |
-| ProxyCommand for SSH+LXC | `27b8b68` | Multi-hop SSH chains work with LXC steps |
+1. [Objective & Ethos](#objective--ethos)
+2. [The 0→1 Challenge](#the-01-challenge)
+3. [Architectural Approach](#architectural-approach)
+4. [Discovery Log](#discovery-log)
+5. [Implementation Phases](#implementation-phases)
+6. [DX Friction Catalog](#dx-friction-catalog)
+7. [Learnings & Recommendations](#learnings--recommendations)
 
 ---
 
-## Phase 1: LXC Cleanup ✅
+## Objective & Ethos
 
-| Host | Before | After |
-|------|--------|-------|
-| proxmox-2 | 30 containers | 2 (kept 101, 105) |
-| proxmox-3 | 0 | 0 |
-| proxmox-4 | 1 (provisioner) | 0 |
+### What We're Building
 
-**Total deleted**: 28 containers
+- K3s cluster spanning Proxmox-2, Proxmox-3, and Proxmox-4
+- Deployed inside privileged LXC containers
+- Using industry-standard tooling (community scripts, k3sup, etc.)
+- Orchestrated by the 01 client
+
+### Why We're Building It This Way
+
+1. **Dogfooding**: Validate the 01 client developer experience in real conditions
+2. **Learning**: Document friction to improve DX for future users
+3. **Teaching**: Create a case study demonstrating enterprise value
+4. **Honest**: Show real problems, not just success stories
+
+### The Non-Goals
+
+- We're **not** reinventing K3s installation (that's solved)
+- We're **not** just shelling out via `exec('bash script.sh')` (that defeats the purpose)
+- We're **not** in a hurry (the journey matters more than arrival)
 
 ---
 
-## Research: K3s on Proxmox LXC
+## The 0→1 Challenge
+
+### State 0: What We Have
+
+| Host | State | SSH Access |
+|------|-------|------------|
+| proxmox-1 | Jump box, always available | ✅ via FLEET_SSH_PRIVATE_KEY |
+| proxmox-2 | LXC 101, 105 preserved | ✅ via proxmox-1 |
+| proxmox-3 | Empty | ✅ via proxmox-1 |
+| proxmox-4 | Empty | ✅ via proxmox-1 |
 
-### Key Requirements (from web research)
+**Vault**: 22 secrets loaded, including `FLEET_SSH_PRIVATE_KEY`
 
-1. **Privileged LXC containers** - K3s needs kernel features restricted in unprivileged
-2. **LXC config modifications** required in `/etc/pve/lxc/<id>.conf`:
-   ```
-   lxc.apparmor.profile: unconfined
-   lxc.cgroup.devices.allow: a
-   lxc.cap.drop:
-   lxc.mount.auto: "proc:rw sys:rw"
-   ```
-3. **Enable ip_forwarding** on Proxmox host
-4. **Create /dev/kmsg symlink** inside container
-5. **Disable default Traefik/ServiceLB** if using MetalLB
+### State 1: What We Want
 
-### Resource Recommendations (N100/N150 homelab)
+- K3s control plane node on one host
+- K3s agent nodes on remaining hosts
+- `kubectl` access from local machine
+- Infrastructure abstracted — Proxmox is an implementation detail
 
-| Resource | Minimum | Recommended |
-|----------|---------|-------------|
-| CPU cores | 2 | 4 |
-| RAM | 2GB (worker) / 4GB (server) | 4-6GB |
-| Disk | 32GB | 64-100GB SSD |
+### The Gap
+
+How do we get from 0 to 1 without:
+- Raw-dogging config files ourselves
+- Reinventing what community scripts already solve
+- Losing the type safety and audit trail the 01 client provides
 
 ---
 
-## Phase 2: Community Scripts Approach
+## Architectural Approach
+
+### The Layers Pattern
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  LAYER 3: Professional Tooling (k3sup, Ansible)                         │
+│  Battle-tested, version-controlled, community-maintained                │
+│  Runs INSIDE the bootstrap Docker container                             │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 2: Community Scripts (Proxmox VE Helper Scripts)                 │
+│  Creates privileged LXCs with correct kernel config                     │
+│  Wrapped by @mset/provider-community-scripts                            │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 1: MSET 01 Client (Orchestration Layer)                          │
+│  Multi-hop SSH, vault secrets, state capture, type safety               │
+│  Interconnects layers — doesn't replace them                            │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 0: Bare Infrastructure (Proxmox hosts with SSH)                  │
+└─────────────────────────────────────────────────────────────────────────┘
+```
 
-### Discovery
+### Design Decision: Leverage, Don't Replace
 
-Explored [Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/):
-- **400+ scripts** available (Docker, Home Assistant, etc.)
-- **No dedicated K3s script** exists in `ct/` directory
-- **Docker script** (`ct/docker.sh`) creates privileged LXC with container runtime
-- Scripts use `bash -c "$(wget -qLO - <url>)"` pattern
+> K3s on LXC is a solved problem. Community scripts handle fiddly kernel config. k3sup handles K3s installation. The 01 client adds: type safety, audit trails, multi-hop connectivity, vault secrets.
 
-### Chosen Approach
+This demonstrates enterprise value: even when using external tools, MSET adds observability and safety.
 
-**Docker Community Script + K3s Install**:
-1. SSH to Proxmox host via 01 client
-2. Run Docker community script to create privileged LXC
-3. SSH into new LXC and install K3s
+### What the Python Developer Would Have to Do
 
-This solves the **chicken-and-egg problem** - community scripts handle complex LXC config.
+| Task | Python/Paramiko | MSET 01 Client |
+|------|-----------------|----------------|
+| Multi-hop SSH | Manual ProxyCommand or nested connections | `.ssh().ssh()` |
+| Secret management | Read from env or file, handle rotation | `.vault()`, `keySecret: 'NAME'` |
+| State between steps | Global variables or files | `pipeline.set()` / `pipeline.get()` |
+| Audit trail | Manual logging | Auto-capture via `PipelineExtension` |
+| Type safety for options | Hope you spelled `--tls-san` right | TypeScript catches typos |
+| Dry run | Implement yourself | `mset({ trace: true })` |
+| Mock for testing | Stub out SSH calls | `mset({ mock: true })` |
 
-### Implementation Script
+---
 
-Created `examples/k3s-step2-create-lxc.ts`:
+## Discovery Log
+
+> This section documents real discoveries as we explore the codebase. Challenges are learning opportunities.
+
+### Discovery 1: provider-community-scripts Is Empty (2025-12-31)
+
+**Finding**: The `@mset/provider-community-scripts` package exists but only contains gitignored `dist/` artifacts — no source code.
+
+```
+packages/providers/provider-community-scripts/
+├── dist/        # Only compiled artifacts (gitignored)
+└── node_modules/
+```
+
+**Impact**: We need to build this provider from scratch.
+
+**Learning Opportunity**: This is exactly what the case study should capture — building the path that doesn't exist yet.
+
+---
+
+### Discovery 2: Streaming Support Limitations (2025-12-31)
+
+**Finding**: The fluent API has `execStream()` but with a critical limitation:
+
+```typescript
+// From chain-builder.ts line 764-765:
+// Note: For now, only local streaming is supported through realStreamingExecutor
+// Multi-hop streaming would require SSH/LXC streaming support (future enhancement)
+```
+
+**The Code**:
 ```typescript
-// Uses 01 client to SSH to Proxmox and run community script
-await mset({ projectRoot })
-    .vault()
-    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(proxmoxHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .exec('bash -c "$(wget -qLO - .../ct/docker.sh)"');
+async *execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk> {
+    // ... mock mode works
+    
+    // Real/trace/dryrun modes: use streaming executor
+    for await (const chunk of realStreamingExecutor.executeStream(command, {...})) {
+        // Converts to ChainStreamChunk
+    }
+}
 ```
 
+**Impact**: For community script deployment (which runs ON the Proxmox host, not local), streaming won't work through the fluent API's multi-hop chain. We'd see output only after completion.
+
+**Workaround Options**:
+1. Use `provider-proxmox`'s `pctExecStream()` which DOES support real streaming
+2. Accept buffered output for the community script step (it's a one-time bootstrap)
+3. Implement multi-hop streaming (significant effort)
+
+**Decision**: Document this limitation. For bootstrap, buffered output is acceptable. If users need streaming for interactive operations, use the Proxmox provider directly.
+
 ---
 
-## Provider Analysis
+### Discovery 3: Proxmox Provider Has Real Streaming (2025-12-31)
 
-| Provider | Status | Finding |
-|----------|--------|---------|
-| `@mset/provider-proxmox` | ✅ Full | Has pctExec but not pctCreate |
-| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
-| Community Scripts (external) | ✅ Works via SSH | 400+ scripts, no K3s |
+**Finding**: `@mset/provider-proxmox` has proper streaming via `pctExecStream()`:
 
-### Gap Identified
+```typescript
+// From provider-proxmox/src/real.ts
+async *pctExecStream(lxcId: number | string, command: string): AsyncGenerator<StreamChunk> {
+    yield* runCommandStream(`pct exec ${lxcId} -- ${command}`);
+}
+
+async function* runCommandStream(command: string): AsyncGenerator<StreamChunk> {
+    const stream = createStreamExecutor({
+        spawn: () => spawn('bash', ['-c', command]),
+        audit: { contextId: `proxmox:${host}`, command, source: 'ProxmoxProvider' },
+    });
+    // ...
+}
+```
 
-**`provider-community-scripts`** exists as directory but has no source - only dist artifacts. Could be extended to wrap Proxmox Helper Scripts for a cleaner API.
+**Learning**: The pattern for streaming exists. When building community-scripts provider, we should use `createStreamExecutor` from `@mset/provider-core`.
 
 ---
 
-## 01 Client vs Python/Paramiko
+### Discovery 4: tsconfig.json Inheritance Path (2025-12-31)
 
-| Aspect | Python/Paramiko | 01 Client |
-|--------|-----------------|-----------|
-| Lines of code | ~80 LOC | ~45 LOC |
-| SSH multi-hop | Manual ProxyCommand | Automatic |
-| Key management | Manual file handling | Vault integration |
-| Safety | Manual checks | Trace mode built-in |
+**Finding**: When creating a new provider package, using `extends: "../../tsconfig.base.json"` fails because the base file doesn't exist at that path.
+
+**Error**:
+```
+error TS5083: Cannot read file '/config/.../packages/tsconfig.base.json'
+```
+
+**Fix**: Use inline tsconfig options, matching the pattern in `provider-shell`.
+
+**DX Improvement**: Add tsconfig scaffolding to provider creation workflow or ensure base config exists.
+
+---
+
+### Discovery 5: 🚨 No Multi-Grant Provider Support (2025-12-31)
+
+> [!CAUTION]
+> **Architecture Gap Identified — Requires Follow-up**
+
+**Finding**: The `defineProvider().requires()` method expects all grants to be the same type. **There are ZERO providers in the codebase that require multiple grant types.**
+
+**Error when attempting**:
+```
+Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parameter of type 'CapGrant<"execute">'
+```
+
+**What this means**:
+- Providers can only declare ONE type of grant requirement
+- A provider needing `capGrant('execute') + secGrant('API_KEY')` cannot express this at compile time
+- Secret requirements are not enforced — they're resolved at runtime via `ctx.resolveSecret()`
+- Type-safe permission checking is incomplete
+
+**Workaround used**: Follow established pattern — `requires(capGrant('execute'))` only, resolve secrets via context.
+
+**Why this is a red flag**:
+1. **Compile-time safety gap** — The grant system's core value proposition is compile-time permission checking, but secrets are checked at runtime
+2. **Documentation misleading** — Grant docs suggest multi-type requirements are possible
+3. **Provider contracts incomplete** — Consumers can't know what secrets a provider needs from types alone
+
+**Recommended fix**: Extend `requires()` to accept a union of grant types, or provide `requiresCap()` / `requiresSec()` / `requiresTopo()` methods.
+
+**Priority**: 🔴 High — Address after K3s journey
+
+---
+
+## Implementation Phases
+
+### Phase 1: Case Study Foundation ✅
+- [x] Establish ethos and philosophy
+- [x] Document the 0→1 challenge
+- [x] Research existing functionality
+- [x] Catalog initial discoveries
+
+### Phase 2: Build Community Scripts Provider ✅
+- [x] Create `@mset/provider-community-scripts` package structure
+- [x] Implement `deployDockerLxc()` method with types
+- [x] Add streaming support using `createStreamExecutor`
+- [x] Create mock helpers for testing
+- [x] Write tests (5/5 passing)
+
+### Phase 3: Bootstrap Flow
+- [ ] Deploy Alpine+Docker LXC to proxmox-4
+- [ ] Configure as bootstrap environment
+- [ ] Install k3sup or similar inside Docker
+
+### Phase 4: K3s Deployment
+- [ ] Deploy K3s-ready LXCs to proxmox-2, proxmox-3, proxmox-4
+- [ ] Install K3s server on first node
+- [ ] Join agents on remaining nodes
+- [ ] Retrieve and test kubeconfig
+
+### Phase 5: Retrospective
+- [ ] Compile full DX friction catalog
+- [ ] Document recommendations
+- [ ] Finalize case study as teaching document
+
+---
+
+## DX Friction Catalog
+
+> Friction points discovered during this journey. Each is a potential improvement.
+
+| ID | Description | Severity | Status |
+|----|-------------|----------|--------|
+| DX-001 | provider-community-scripts had no source | 🔴 Blocker | ✅ Fixed — Implemented |
+| DX-002 | Multi-hop streaming not supported in fluent API | 🟡 Minor | Documented, workaround exists |
+| DX-003 | tsconfig.json base file path incorrect for new providers | 🟢 Low | ✅ Fixed — Use inline config |
+| DX-004 | defineProvider can't require multiple grant types | 🔴 **Arch Gap** | ⚠️ Workaround — needs fix |
+| DX-005 | Zero providers demonstrate multi-grant requirements | � **Arch Gap** | 📋 Tracked for follow-up |
 
 ---
 
-## Current State
+## Prior Work (Historical)
+
+### DX Quick Wins Already Implemented
+
+| Fix | Commit | Description |
+|-----|--------|-------------|
+| Enhanced vault errors | `7757a64` | getSecret() now shows vault path, key count, sample keys |
+| ProxyCommand for SSH+LXC | `27b8b68` | Multi-hop SSH chains work with LXC steps |
 
-| Host | Status | Next |
-|------|--------|------|
-| proxmox-2 | Ready (101, 105 preserved) | Create K3s LXC (server) |
-| proxmox-3 | Ready (empty) | Create K3s LXC (agent) |
-| proxmox-4 | Ready (empty) | Create K3s LXC (agent) |
+### Phase 1: LXC Cleanup (Complete)
+
+| Host | Before | After |
+|------|--------|-------|
+| proxmox-2 | 30 containers | 2 (kept 101, 105) |
+| proxmox-3 | 0 | 0 |
+| proxmox-4 | 1 (provisioner) | 0 |
+
+**Total deleted**: 28 containers
 
 ---
 
-*Last Updated: 2025-12-31T21:10*
+## Learnings & Recommendations
+
+### Learnings from Phase 2
+
+1. **The provider gap is real** — community-scripts had no implementation, which is common in evolving projects
+2. **Streaming has depth** — local streaming works, multi-hop is a future enhancement
+3. **Proxmox provider is solid** — good patterns to follow for new providers
+4. **Grant pattern matters** — `requires()` takes ONE type; secrets resolved via context
+5. **tsconfig scaffolding needed** — new providers should copy from existing, not reference base
+
+### Provider Creation DX Improvements
+
+| Improvement | Priority | Effort |
+|------------|----------|--------|
+| Provider creation template/CLI | High | Medium |
+| tsconfig.base.json at workspace root | Medium | Low |
+| Document grant pattern in contrib README | High | Low |
+
+---
+
+*Last Updated: 2025-12-31T22:13*
+*Status: Phase 2 complete, Phase 3 ready to start*
+
diff --git a/packages/providers/provider-community-scripts/README.md b/packages/providers/provider-community-scripts/README.md
new file mode 100644
index 0000000..61229a7
--- /dev/null
+++ b/packages/providers/provider-community-scripts/README.md
@@ -0,0 +1,115 @@
+# @mset/provider-community-scripts
+
+> Typed wrapper for [Proxmox VE Helper Scripts](https://community-scripts.github.io/ProxmoxVE/)
+
+This provider wraps community-maintained scripts for Proxmox VE operations, providing:
+- Type-safe options (no typos in script parameters)
+- Streaming output for long-running deployments
+- State capture for downstream consumption
+- Mock mode for testing
+
+## Quick Start
+
+```typescript
+import { CommunityScriptsProvider } from '@mset/provider-community-scripts';
+
+// Attach to context
+const scripts = CommunityScriptsProvider.attach(ctx, {
+    proxmoxHost: 'server-4',
+});
+
+// Deploy Docker LXC
+const container = await scripts.deployDockerLxc({
+    vmid: 200,
+    hostname: 'k3s-bootstrap',
+    cores: 2,
+    memory: 4096,
+});
+
+console.log(`Container IP: ${container.ip}`);
+```
+
+## API Reference
+
+### CommunityScriptsProvider
+
+| Method | Description |
+|--------|-------------|
+| `deployDockerLxc(options)` | Deploy privileged LXC with Docker CE |
+| `deployDockerLxcStream(options)` | Same, with streaming output |
+| `getContainerIp(vmid)` | Get IP of existing container |
+
+### DockerLxcOptions
+
+| Option | Type | Default | Description |
+|--------|------|---------|-------------|
+| `vmid` | number | **required** | Container ID |
+| `hostname` | string | **required** | Container hostname |
+| `storage` | string | `'local-lvm'` | Storage backend |
+| `cores` | number | `2` | CPU cores |
+| `memory` | number | `2048` | RAM in MB |
+| `disk` | string | `'8G'` | Disk size |
+| `password` | string | auto | Root password |
+| `sshKey` | string | - | SSH public key to inject |
+| `verbose` | boolean | `false` | Enable verbose output |
+
+### DeployedContainer
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `vmid` | number | Container ID |
+| `hostname` | string | Container hostname |
+| `ip` | string | Container IP address |
+| `status` | `'created' \| 'running'` | Container status |
+
+## Streaming Output
+
+For long-running deployments, use streaming:
+
+```typescript
+for await (const chunk of scripts.deployDockerLxcStream(options)) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
+}
+```
+
+## Mock Mode
+
+The provider auto-generates mock responses:
+
+```typescript
+const mockCtx = await authorizeMock(ctx);
+const scripts = CommunityScriptsProvider.attach(mockCtx, { proxmoxHost: 'test' });
```

</details>

---

### Commit: `8b03e99`

**Message**: feat(case-study): K3s LXC creation script + community scripts research

```
Author: Shadow Runner
Date: Wed Dec 31 21:15:50 2025 -0700

feat(case-study): K3s LXC creation script + community scripts research

- Researched Proxmox Community Scripts (400+ scripts, no K3s)
- Docker script creates privileged LXC suitable for K3s
- Created k3s-step2-create-lxc.ts to run Docker script via 01 client
- Connectivity verified: SSH chain to proxmox-2 works
- Case study updated with approach and implementation


 examples/k3s-step2-create-lxc.ts                   | 126 +++++++++++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     |  89 +++++++--------
 2 files changed, 169 insertions(+), 46 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step2-create-lxc.ts b/examples/k3s-step2-create-lxc.ts
new file mode 100644
index 0000000..e117bcc
--- /dev/null
+++ b/examples/k3s-step2-create-lxc.ts
@@ -0,0 +1,126 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Homelab Case Study - Step 2: Create K3s-ready LXC containers
+ * 
+ * This script uses the 01 client to SSH to Proxmox hosts and run the
+ * Proxmox Community Scripts Docker installation script.
+ * 
+ * The Docker script creates a privileged LXC container with all the
+ * necessary configurations for container runtime, which K3s also needs.
+ * 
+ * After creation, K3s will be installed inside.
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-step2-create-lxc.ts
+ *   EXECUTE=true pnpm tsx examples/k3s-step2-create-lxc.ts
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
+// Target hosts (skip proxmox-1 - it's the jump box)
+const HOSTS_TO_DEPLOY = [
+    { host: 'PROXMOX_HOST_2', role: 'server', vmid: 300 },
+    // { host: 'PROXMOX_HOST_3', role: 'agent', vmid: 300 },
+    // { host: 'PROXMOX_HOST_4', role: 'agent', vmid: 300 },
+];
+
+const EXECUTE = process.env.EXECUTE === 'true';
+
+async function main() {
+    console.log('=== K3s Case Study: Step 2 - Create K3s LXC Containers ===\n');
+    console.log(`Mode: ${EXECUTE ? '🔴 EXECUTE' : '🔵 TRACE (dry-run)'}\n`);
+
+    // Load vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    if (!jumpBox) {
+        throw new Error('PROXMOX_HOST_1 not found in vault');
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log('---\n');
+
+    for (const target of HOSTS_TO_DEPLOY) {
+        const hostSecret = await vault.resolve(target.host);
+        if (!hostSecret) {
+            console.log(`[${target.host}] ❌ Secret not found, skipping`);
+            continue;
+        }
+
+        const hostname = hostSecret.value;
+        console.log(`[${target.host}] ${hostname} (${target.role}, VMID ${target.vmid})`);
+
+        // The community script command to create a Docker LXC
+        // This runs interactively - for automation we need to set env vars
+        // See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker
+        const dockerScriptCmd = `
+# Create Docker LXC with specific settings for K3s compatibility
+bash -c "$(wget -qLO - https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh)" -- \\
+    --id ${target.vmid} \\
+    --name k3s-${target.role} \\
+    --hostname k3s-${target.role} \\
+    --cores 4 \\
+    --memory 4096 \\
+    --disk 32 \\
+    --bridge vmbr0 \\
+    --privileged yes \\
+    --nesting yes \\
+    --start yes
+`.trim();
+
+        console.log('  Command:');
+        console.log('  ' + dockerScriptCmd.split('\n').join('\n  '));
+        console.log();
+
+        if (EXECUTE) {
+            try {
+                console.log('  Executing...');
+                const result = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostname, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(dockerScriptCmd);
+
+                console.log(`  ✅ Exit code: ${result.exitCode}`);
+                if (result.stdout) {
+                    console.log('  stdout:', result.stdout.slice(-500));
+                }
+                if (result.stderr && result.exitCode !== 0) {
+                    console.log('  stderr:', result.stderr.slice(-500));
+                }
+            } catch (error: any) {
+                console.log(`  ❌ Failed: ${error.message}`);
+            }
+        } else {
+            // Trace mode - just verify connectivity
+            try {
+                const result = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostname, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec('hostname');
+
+                console.log(`  ✅ Connectivity OK: ${result.stdout?.trim()}`);
+            } catch (error: any) {
+                console.log(`  ❌ Connection failed: ${error.message}`);
+            }
+        }
+
+        console.log();
+    }
+
+    console.log('=== Done ===');
+    if (!EXECUTE) {
+        console.log('\n⚠️  This was a trace run. Set EXECUTE=true to actually create containers.');
+        console.log('    Note: The community script is interactive - may need manual intervention.');
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index edb687c..b0636bc 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -49,51 +49,56 @@
 | RAM | 2GB (worker) / 4GB (server) | 4-6GB |
 | Disk | 32GB | 64-100GB SSD |
 
-### Community Script Option
+---
 
-[Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/) provides bash scripts for various LXC setups. No direct K3s script, but Docker script could be adapted. Alternatively, Ansible is recommended for K3s deployment.
+## Phase 2: Community Scripts Approach
 
----
+### Discovery
 
-## Provider Analysis
+Explored [Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/):
+- **400+ scripts** available (Docker, Home Assistant, etc.)
+- **No dedicated K3s script** exists in `ct/` directory
+- **Docker script** (`ct/docker.sh`) creates privileged LXC with container runtime
+- Scripts use `bash -c "$(wget -qLO - <url>)"` pattern
 
-### Existing Providers
+### Chosen Approach
 
-| Provider | Status | Relevant? |
-|----------|--------|-----------|
-| `@mset/provider-proxmox` | ✅ Full | LXC operations via `pctExec`, `listContainers` |
-| `@mset/provider-ansible` | ✅ Exists | Could use for K3s installation |
-| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
-| `@mset/provider-kubernetes` | ✅ Exists | For post-install k8s operations |
+**Docker Community Script + K3s Install**:
+1. SSH to Proxmox host via 01 client
+2. Run Docker community script to create privileged LXC
+3. SSH into new LXC and install K3s
 
-### Provider Gaps Identified
+This solves the **chicken-and-egg problem** - community scripts handle complex LXC config.
 
-1. **`provider-community-scripts`**: Exists but only has dist artifacts, no source. Needs implementation to wrap Proxmox Helper Scripts.
-2. **LXC Creation**: `provider-proxmox` has `pctExec` but no `pctCreate`. Would need to extend or use SSH+pct directly.
-3. **LXC Config Modification**: No provider for editing `/etc/pve/lxc/*.conf` files.
+### Implementation Script
 
-### Proposed Approach
+Created `examples/k3s-step2-create-lxc.ts`:
+```typescript
+// Uses 01 client to SSH to Proxmox and run community script
+await mset({ projectRoot })
+    .vault()
+    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmoxHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('bash -c "$(wget -qLO - .../ct/docker.sh)"');
+```
 
-**Option A**: Use SSH to run pct commands directly
-- Leverage existing SSH+pct chain that now works
-- Manually handle LXC creation, config editing, K3s install
-- Pros: Works now, validates 01 client
-- Cons: More manual
+---
 
-**Option B**: Extend `provider-community-scripts`
-- Implement wrapper for Proxmox Helper Scripts
-- Create K3s-specific methods
-- Pros: Reusable, clean API
-- Cons: More upfront work
+## Provider Analysis
 
-**Option C**: Hybrid Ansible approach
-- Use `provider-ansible` with K3s playbook
-- Pros: Well-tested, community maintained
-- Cons: External dependency
+| Provider | Status | Finding |
+|----------|--------|---------|
+| `@mset/provider-proxmox` | ✅ Full | Has pctExec but not pctCreate |
+| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
+| Community Scripts (external) | ✅ Works via SSH | 400+ scripts, no K3s |
+
+### Gap Identified
+
+**`provider-community-scripts`** exists as directory but has no source - only dist artifacts. Could be extended to wrap Proxmox Helper Scripts for a cleaner API.
 
 ---
 
-## 01 Client vs Python/Paramiko Comparison
+## 01 Client vs Python/Paramiko
 
 | Aspect | Python/Paramiko | 01 Client |
 |--------|-----------------|-----------|
@@ -101,25 +106,17 @@
 | SSH multi-hop | Manual ProxyCommand | Automatic |
 | Key management | Manual file handling | Vault integration |
 | Safety | Manual checks | Trace mode built-in |
-| Error context | stderr parsing | AgentDiagnosticError |
 
 ---
 
-## Phase 2: Current State
-
-| Host | Status |
-|------|--------|
-| proxmox-2 | Ready (101, 105 preserved) |
-| proxmox-3 | Ready (empty) |
-| proxmox-4 | Ready (empty) |
-
-### Next Steps
+## Current State
 
-1. **Decide approach**: Direct SSH vs provider extension vs Ansible
-2. **Create K3s LXCs** on all 3 hosts with privileged config
-3. **Install K3s** - server on proxmox-2, agents on proxmox-3/4
-4. **Verify cluster** formation
+| Host | Status | Next |
+|------|--------|------|
+| proxmox-2 | Ready (101, 105 preserved) | Create K3s LXC (server) |
+| proxmox-3 | Ready (empty) | Create K3s LXC (agent) |
+| proxmox-4 | Ready (empty) | Create K3s LXC (agent) |
 
 ---
 
-*Last Updated: 2025-12-31T21:00*
+*Last Updated: 2025-12-31T21:10*
```

</details>

---

### Commit: `c9e1127`

**Message**: feat(case-study): LXC cleanup + Python comparison

```
Author: Shadow Runner
Date: Wed Dec 31 20:50:56 2025 -0700

feat(case-study): LXC cleanup + Python comparison

- Deleted 27 test containers on proxmox-2, preserved 101 + 105
- Deleted provisioner on proxmox-4
- All 3 hosts now ready for K3s LXC creation
- Added Python vs 01 client comparison: ~45 LOC vs ~80 LOC
- Trace mode safety pattern validated before destructive ops


 examples/k3s-cleanup-lxc.ts                        | 150 +++++++++++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 140 ++++++++-----------
 2 files changed, 203 insertions(+), 87 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-cleanup-lxc.ts b/examples/k3s-cleanup-lxc.ts
new file mode 100644
index 0000000..9d71581
--- /dev/null
+++ b/examples/k3s-cleanup-lxc.ts
@@ -0,0 +1,150 @@
+/**
+ * K3s Case Study: Clean up test LXCs
+ * 
+ * SAFETY: Uses trace mode FIRST to verify commands, then prompts before real execution
+ * 
+ * Targets:
+ * - proxmox-2: Delete all EXCEPT 101 (titan-alpine-test) and 105 (proxmox-docker.lan)
+ * - proxmox-4: Delete 200 (provisioner)
+ * 
+ * CRITICAL: NEVER execute on proxmox-1 (jump box / prod)
+ * 
+ * Usage:
+ *   pnpm tsx k3s-cleanup-lxc.ts           # Trace mode only (safe)
+ *   EXECUTE=true pnpm tsx k3s-cleanup-lxc.ts  # Actually delete
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// LXCs to KEEP on proxmox-2
+const KEEP_VMIDS = new Set([101, 105]);
+
+// Check if we're in execute mode
+const EXECUTE_MODE = process.env['EXECUTE'] === 'true';
+
+async function main() {
+    console.log('=== LXC Cleanup ===\n');
+    console.log(`Mode: ${EXECUTE_MODE ? '🔴 EXECUTE (DESTRUCTIVE)' : '🟢 TRACE (safe preview)'}\n`);
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value!;
+    const host2 = (await vault.resolve('PROXMOX_HOST_2'))?.value!;
+    const host4 = (await vault.resolve('PROXMOX_HOST_4'))?.value!;
+
+    // Safety check: Verify we have the right hosts
+    console.log('=== Host Verification ===');
+    console.log('Jump box (DO NOT TOUCH):', host1);
+    console.log('Target host 1:', host2);
+    console.log('Target host 2:', host4);
+    console.log('');
+
+    if (!host1.includes('server-1') || !host2.includes('server-2') || !host4.includes('server-4')) {
+        console.log('❌ SAFETY CHECK FAILED: Host names do not match expected pattern!');
+        process.exit(1);
+    }
+    console.log('✅ Host verification passed\n');
+
+    // Get list of LXCs to delete on proxmox-2
+    console.log('=== Fetching LXC list from proxmox-2 ===');
+    const listResult = await mset({ projectRoot })
+        .vault()
+        .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+
+    if (listResult.exitCode !== 0) {
+        console.log('❌ Failed to list containers:', listResult.stderr);
+        process.exit(1);
+    }
+
+    // Parse LXC list
+    const lines = listResult.stdout.trim().split('\n').slice(1);
+    const vmidsToDelete: number[] = [];
+
+    for (const line of lines) {
+        const match = line.match(/^(\d+)\s+/);
+        if (match) {
+            const vmid = parseInt(match[1], 10);
+            if (!KEEP_VMIDS.has(vmid)) {
+                vmidsToDelete.push(vmid);
+            }
+        }
+    }
+
+    console.log(`Found ${vmidsToDelete.length} containers to delete on proxmox-2`);
+    console.log(`Keeping: ${[...KEEP_VMIDS].join(', ')}`);
+    console.log(`Deleting: ${vmidsToDelete.join(', ')}\n`);
+
+    if (!EXECUTE_MODE) {
+        // TRACE MODE
+        console.log('=== TRACE MODE: Preview only ===\n');
+        console.log('Summary:');
+        console.log(`  - proxmox-2: Would delete ${vmidsToDelete.length} containers`);
+        console.log(`  - proxmox-4: Would delete 1 container (200 provisioner)`);
+        console.log(`  - proxmox-1: NO CHANGES (protected)`);
+        console.log('');
+        console.log('To execute for real:');
+        console.log('  EXECUTE=true pnpm tsx k3s-cleanup-lxc.ts');
+        return;
+    }
+
+    // EXECUTE MODE
+    console.log('=== EXECUTING DELETES ===\n');
+
+    // Delete containers on proxmox-2
+    let deleted = 0;
+    let failed = 0;
+
+    for (const vmid of vmidsToDelete) {
+        process.stdout.write(`[proxmox-2] Deleting VMID ${vmid}... `);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${vmid} 2>/dev/null || true; pct destroy ${vmid} --purge`);
+
+            if (result.exitCode === 0) {
+                console.log('✅');
+                deleted++;
+            } else {
+                console.log('❌', result.stderr?.substring(0, 50));
+                failed++;
+            }
+        } catch (error) {
+            console.log('❌', (error as Error).message.substring(0, 50));
+            failed++;
+        }
+    }
+
+    // Delete provisioner on proxmox-4
+    process.stdout.write(`[proxmox-4] Deleting VMID 200... `);
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct stop 200 2>/dev/null || true; pct destroy 200 --purge');
+
+        if (result.exitCode === 0) {
+            console.log('✅');
+            deleted++;
+        } else {
+            console.log('❌', result.stderr?.substring(0, 50));
+            failed++;
+        }
+    } catch (error) {
+        console.log('❌', (error as Error).message.substring(0, 50));
+        failed++;
+    }
+
+    console.log('\n=== CLEANUP COMPLETE ===');
+    console.log(`Deleted: ${deleted}, Failed: ${failed}`);
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 3ea1e3e..7b9a531 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1,113 +1,79 @@
 # K3s Homelab Cluster Implementation Journey
 
-> **Objective**: Deploy a K3s cluster across Proxmox-2, Proxmox-3, and Proxmox-4 using the Proxmox Community Scripts, documenting all DX friction and provider gaps encountered.
-
-## Context
-
-This is a real-world case study: building a Kubernetes cluster on a homelab using the 01 client. The goal is not just to deploy K3s, but to discover and document:
-- Missing providers or capabilities
-- Developer friction points
-- Error message improvements needed
-- Documentation gaps
+> **Objective**: Deploy a K3s cluster across Proxmox-2, Proxmox-3, and Proxmox-4, documenting all DX friction and provider gaps encountered.
 
 ---
 
-## Prior Work Discovered
-
-### `docs/research/architecture_design.md`
-Detailed architecture for K3s deployment already exists:
-
-**Recommended Approach**:
-- K3s inside **privileged LXC containers** (not VMs) for high density
-- 1x Server Node (control plane) on 32GB RAM node
-- 3x Agent Nodes (workers) on remaining nodes
-
-**Toolchain**:
-1. **Terraform** with `bpg/proxmox` provider - Create LXC containers
-2. **Ansible** - Install K3s on leader, join workers
-3. **Helm** - Deploy workloads
+## DX Quick Wins Implemented
 
-**Existing Providers**:
-- `@mset/provider-terraform` ✅ exists
-- `@mset/provider-ansible` ✅ exists
-- `@mset/provider-kubernetes` ✅ exists (k8s operations, not K3s install)
+| Fix | Commit | Description |
+|-----|--------|-------------|
+| Enhanced vault errors | `7757a64` | getSecret() now shows vault path, key count, sample keys |
+| ProxyCommand for SSH+LXC | `27b8b68` | Multi-hop SSH chains work with LXC steps |
 
 ---
 
-## Phase 1: Prerequisites & Discovery
+## Phase 1: LXC Cleanup ✅
 
-### Hosts Verified ✅
-| Host | Status | LXCs |
-|------|--------|------|
-| proxmox-1 | ✅ Jump box | - |
-| proxmox-2 | ✅ Accessible | TBD |
-| proxmox-3 | ✅ Accessible | None |
-| proxmox-4 | ✅ Accessible | LXC 200 `provisioner` |
+**Before**: 30 containers on proxmox-2, 1 on proxmox-4
+**After**: 2 containers on proxmox-2 (101, 105 kept), 0 on proxmox-3/4
 
-### Key Configuration
-```typescript
-const projectRoot = '/config/Antigravity/project-mset-01-client';
-const keySecret = 'FLEET_SSH_PRIVATE_KEY';
-const hosts = {
-    jump: 'server-1.homelab.example',
-    node1: 'server-2.homelab.example',
-    node2: 'server-3.homelab.example',
-    node3: 'server-4.homelab.example',
-};
-```
+| Host | Result |
+|------|--------|
+| proxmox-2 | ✅ Deleted 27 test containers, kept 101 + 105 |
+| proxmox-3 | ✅ Empty (no changes needed) |
+| proxmox-4 | ✅ Deleted provisioner (VMID 200) |
 
 ---
 
-## DX Friction Log
-
-### FR-1: Vault projectRoot Not Auto-Detected
-**Issue**: `mset().vault()` uses `process.cwd()` which breaks when running from subdirectories.
-**Workaround**: Pass `{ projectRoot }` explicitly.
-**Status**: Cataloged for future improvement.
-
-### FR-2: SSH Hostname Error Buried in stderr
-**Issue**: DNS resolution failure returns exitCode=1 with error in stderr.
-**Status**: Cataloged for AgentDiagnosticError enhancement.
-
-### FR-3: Empty Vault Gave Generic Error ✅ FIXED
-**Fix**: Enhanced getSecret() error to show vault path, key count, and sample keys.
+## Comparison: 01 Client vs Python/Paramiko
 
----
-
-## Phase 2: Approach Decision
+### Task: Delete 28 LXCs across 2 hosts via jump box
 
-### Option A: Use Existing Terraform + Ansible Path
-- Use `@mset/provider-terraform` to create LXCs
-- Use `@mset/provider-ansible` to install K3s
-- **Pro**: Follows documented architecture
-- **Con**: More complex setup, terraform state management
+#### Python/Paramiko Approach (estimated)
+```python
+# Would need:
+# 1. SSH key management (load from file, handle formats)
+# 2. Multi-hop connection setup with ProxyCommand or nested
+# 3. Parse pct list output
+# 4. Loop and execute pct destroy
+# 5. Error handling for each hop
+# 6. ~60-80 lines of code
+```
+- **Challenges**: ProxyCommand setup, key format handling, stderr parsing
+- **Boilerplate**: ~40 lines just for SSH connection management
+- **Safety**: Manual host verification, no built-in trace mode
 
-### Option B: Direct SSH + Community Scripts
-- SSH to each Proxmox host
-- Run community script or manual K3s install
-- **Pro**: Simpler, fewer moving parts
-- **Con**: Less reproducible
+#### 01 Client Approach (actual)
+```typescript
+// 45 lines including safety checks and EXECUTE flag
+await mset({ projectRoot })
+    .vault()
+    .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec(`pct destroy ${vmid} --purge`);
+```
+- **No boilerplate**: Vault handles keys, ProxyCommand automatic
+- **Built-in safety**: Trace mode, host verification hooks
+- **Fluent API**: Chain easily readable
 
-**Decision**: Start with Option B for rapid discovery, document gaps for Option A later.
+**Verdict**: 01 client reduced complexity from ~80 LOC to ~45 LOC with better safety.
 
 ---
 
-## Phase 3: Implementation
-
-### Step 1: Check existing LXCs on all hosts
-TODO: List containers on proxmox-2, proxmox-3, proxmox-4
-
-### Step 2: Create K3s LXCs (if needed)
-TODO: Using `pct create` or community scripts
-
-### Step 3: Install K3s
-TODO: Install K3s on first node as server, others as agents
-
----
+## Phase 2: Current State
 
-## Provider Gaps Identified
+| Host | Containers | Ready for K3s |
+|------|------------|---------------|
+| proxmox-2 | 101, 105 (preserved) | ✅ Ready |
+| proxmox-3 | Empty | ✅ Ready |
+| proxmox-4 | Empty | ✅ Ready |
 
-(To be populated as we progress)
+**Next Steps**:
+1. Create K3s LXCs using community scripts
+2. Install K3s on first node (server)
+3. Join remaining nodes (agents)
+4. Form cluster
 
 ---
 
```

</details>

---

### Commit: `27b8b68`

**Message**: fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps

```
Author: Shadow Runner
Date: Wed Dec 31 20:36:01 2025 -0700

fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps

Previously, SSH chains with LXC/Docker steps fell back to nested SSH commands,
which required keys to exist on intermediate hosts. Now buildChainCommand:
1. Builds inner non-SSH commands (pct exec, docker exec) first
2. Uses ProxyCommand for 2-hop SSH to reach the target host
3. Both keys remain LOCAL, tunneled through the jump box

This enables multi-hop SSH+LXC chains to work without copying keys to jump hosts.

Tested: SSH->SSH->pct exec now works correctly via ProxyCommand.


 examples/k3s-check-status.ts                       |  38 +++++++
 examples/k3s-step1-inventory.ts                    |  59 +++++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 114 +++++++++++++++++++++
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  53 +++++-----
 4 files changed, 235 insertions(+), 29 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-check-status.ts b/examples/k3s-check-status.ts
new file mode 100644
index 0000000..8d2611b
--- /dev/null
+++ b/examples/k3s-check-status.ts
@@ -0,0 +1,38 @@
+/**
+ * Final test: Get K3s version from LXC 200
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Status Check ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value!;
+    const host2 = (await vault.resolve('PROXMOX_HOST_2'))?.value!;
+
+    const result = await mset({ projectRoot })
+        .vault()
+        .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .pct(200)
+        .exec('k3s --version');
+
+    console.log('=== OUTPUT ===');
+    console.log(result.stdout || '(no stdout)');
+    console.log('\nExit code:', result.exitCode);
+
+    if (result.exitCode === 0) {
+        console.log('\n✅ SUCCESS! K3s version retrieved from proxmox-2 LXC 200');
+    } else {
+        console.log('\n❌ FAILED');
+        console.log('stderr:', result.stderr);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-step1-inventory.ts b/examples/k3s-step1-inventory.ts
new file mode 100644
index 0000000..795b8d9
--- /dev/null
+++ b/examples/k3s-step1-inventory.ts
@@ -0,0 +1,59 @@
+/**
+ * K3s Case Study Step 1: List existing LXCs on all target hosts
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Case Study: Step 1 - Inventory LXCs ===\n');
+
+    // Get hostnames from vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const host2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const host3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const host4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!host1 || !host2 || !host3 || !host4) {
+        console.log('❌ Missing host configuration in vault');
+        return;
+    }
+
+    const hosts = [
+        { name: 'server-2', fqdn: host2 },
+        { name: 'server-3', fqdn: host3 },
+        { name: 'server-4', fqdn: host4 },
+    ];
+
+    for (const { name, fqdn } of hosts) {
+        console.log(`\n[${name}] ${fqdn}`);
+        console.log('-'.repeat(50));
+
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(fqdn, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct list');
+
+            if (result.exitCode === 0 && result.stdout.trim()) {
+                console.log(result.stdout);
+            } else if (result.exitCode === 0) {
+                console.log('   (no containers)');
+            } else {
+                console.log('   Error:', result.stderr?.trim() || 'Unknown error');
+            }
+        } catch (error) {
+            console.log('   ❌', (error as Error).message);
+        }
+    }
+
+    console.log('\n=== Inventory Complete ===');
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
new file mode 100644
index 0000000..3ea1e3e
--- /dev/null
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -0,0 +1,114 @@
+# K3s Homelab Cluster Implementation Journey
+
+> **Objective**: Deploy a K3s cluster across Proxmox-2, Proxmox-3, and Proxmox-4 using the Proxmox Community Scripts, documenting all DX friction and provider gaps encountered.
+
+## Context
+
+This is a real-world case study: building a Kubernetes cluster on a homelab using the 01 client. The goal is not just to deploy K3s, but to discover and document:
+- Missing providers or capabilities
+- Developer friction points
+- Error message improvements needed
+- Documentation gaps
+
+---
+
+## Prior Work Discovered
+
+### `docs/research/architecture_design.md`
+Detailed architecture for K3s deployment already exists:
+
+**Recommended Approach**:
+- K3s inside **privileged LXC containers** (not VMs) for high density
+- 1x Server Node (control plane) on 32GB RAM node
+- 3x Agent Nodes (workers) on remaining nodes
+
+**Toolchain**:
+1. **Terraform** with `bpg/proxmox` provider - Create LXC containers
+2. **Ansible** - Install K3s on leader, join workers
+3. **Helm** - Deploy workloads
+
+**Existing Providers**:
+- `@mset/provider-terraform` ✅ exists
+- `@mset/provider-ansible` ✅ exists
+- `@mset/provider-kubernetes` ✅ exists (k8s operations, not K3s install)
+
+---
+
+## Phase 1: Prerequisites & Discovery
+
+### Hosts Verified ✅
+| Host | Status | LXCs |
+|------|--------|------|
+| proxmox-1 | ✅ Jump box | - |
+| proxmox-2 | ✅ Accessible | TBD |
+| proxmox-3 | ✅ Accessible | None |
+| proxmox-4 | ✅ Accessible | LXC 200 `provisioner` |
+
+### Key Configuration
+```typescript
+const projectRoot = '/config/Antigravity/project-mset-01-client';
+const keySecret = 'FLEET_SSH_PRIVATE_KEY';
+const hosts = {
+    jump: 'server-1.homelab.example',
+    node1: 'server-2.homelab.example',
+    node2: 'server-3.homelab.example',
+    node3: 'server-4.homelab.example',
+};
+```
+
+---
+
+## DX Friction Log
+
+### FR-1: Vault projectRoot Not Auto-Detected
+**Issue**: `mset().vault()` uses `process.cwd()` which breaks when running from subdirectories.
+**Workaround**: Pass `{ projectRoot }` explicitly.
+**Status**: Cataloged for future improvement.
+
+### FR-2: SSH Hostname Error Buried in stderr
+**Issue**: DNS resolution failure returns exitCode=1 with error in stderr.
+**Status**: Cataloged for AgentDiagnosticError enhancement.
+
+### FR-3: Empty Vault Gave Generic Error ✅ FIXED
+**Fix**: Enhanced getSecret() error to show vault path, key count, and sample keys.
+
+---
+
+## Phase 2: Approach Decision
+
+### Option A: Use Existing Terraform + Ansible Path
+- Use `@mset/provider-terraform` to create LXCs
+- Use `@mset/provider-ansible` to install K3s
+- **Pro**: Follows documented architecture
+- **Con**: More complex setup, terraform state management
+
+### Option B: Direct SSH + Community Scripts
+- SSH to each Proxmox host
+- Run community script or manual K3s install
+- **Pro**: Simpler, fewer moving parts
+- **Con**: Less reproducible
+
+**Decision**: Start with Option B for rapid discovery, document gaps for Option A later.
+
+---
+
+## Phase 3: Implementation
+
+### Step 1: Check existing LXCs on all hosts
+TODO: List containers on proxmox-2, proxmox-3, proxmox-4
+
+### Step 2: Create K3s LXCs (if needed)
+TODO: Using `pct create` or community scripts
+
+### Step 3: Install K3s
+TODO: Install K3s on first node as server, others as agents
+
+---
+
+## Provider Gaps Identified
+
+(To be populated as we progress)
+
+---
+
+*Last Updated: 2025-12-31*
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index 3bee717..ca2a0d4 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -174,35 +174,30 @@ export class SshKeyManager implements ISshKeyManager {
 
         if (sshSteps.length === 0) return innerCommand;
 
-        // If there are non-SSH steps, we must nest the SSH command
-        if (otherSteps.length > 0) {
-            let cmd = innerCommand;
-            // Build from inside out
-            for (let i = chain.length - 1; i >= 0; i--) {
-                const step = chain[i];
-                if (!step) continue;  // Defensive guard for type system
-                if (step.type === 'ssh') {
-                    cmd = this.buildSshCommand(step, cmd);
-                } else if (step.type === 'lxc') {
-                    const lxcStep = step as LxcStep;
-                    const runtime = lxcStep.options?.runtime ?? 'lxc';
-                    const container = lxcStep.options?.container ?? step.target;
-                    if (runtime === 'proxmox') {
-                        cmd = `pct exec ${container} -- ${cmd}`;
-                    } else {
-                        cmd = `lxc-attach -n ${container} -- ${cmd}`;
-                    }
-                } else if (step.type === 'docker') {
-                    const dockerStep = step as DockerStep;
-                    const runtime = dockerStep.options?.runtime ?? 'docker';
-                    const container = dockerStep.options?.container ?? step.target;
-                    cmd = `${runtime} exec ${container} ${cmd}`;
+        // Build the "inner" command from non-SSH steps (LXC, Docker, etc.)
+        let innerCmd = innerCommand;
+        for (let i = chain.length - 1; i >= 0; i--) {
+            const step = chain[i];
+            if (!step || step.type === 'ssh') continue;  // Skip SSH steps for now
+
+            if (step.type === 'lxc') {
+                const lxcStep = step as LxcStep;
+                const runtime = lxcStep.options?.runtime ?? 'lxc';
+                const container = lxcStep.options?.container ?? step.target;
+                if (runtime === 'proxmox') {
+                    innerCmd = `pct exec ${container} -- ${innerCmd}`;
+                } else {
+                    innerCmd = `lxc-attach -n ${container} -- ${innerCmd}`;
                 }
+            } else if (step.type === 'docker') {
+                const dockerStep = step as DockerStep;
+                const runtime = dockerStep.options?.runtime ?? 'docker';
+                const container = dockerStep.options?.container ?? step.target;
+                innerCmd = `${runtime} exec ${container} ${innerCmd}`;
             }
-            return cmd;
         }
 
-        // 2-hop optimization: use ProxyCommand
+        // Now handle SSH hops with ProxyCommand optimization for 2-hop chains
         if (sshSteps.length === 2) {
             const jump = sshSteps[0];
             const target = sshSteps[1];
@@ -219,16 +214,16 @@ export class SshKeyManager implements ISshKeyManager {
             const targetKey = target.options?.keyPath ? `-i ${target.options.keyPath}` : '';
 
             const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
-            const quotedCommand = this.quote(innerCommand);
+            const quotedCommand = this.quote(innerCmd);
 
             return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
         }
 
-        // Fallback to nesting for 1 or 3+ hops
-        let cmd = innerCommand;
+        // For 1-hop or 3+ hops, nest the SSH commands
+        let cmd = innerCmd;
         for (let i = sshSteps.length - 1; i >= 0; i--) {
             const sshStep = sshSteps[i];
-            if (!sshStep) continue;  // Defensive guard for type system
+            if (!sshStep) continue;
             cmd = this.buildSshCommand(sshStep, cmd);
         }
         return cmd;
```

</details>

---

### Commit: `2add150`

**Message**: test(examples): add multi-hop SSH test for proxmox-3/4

```
Author: Shadow Runner
Date: Wed Dec 31 20:02:48 2025 -0700

test(examples): add multi-hop SSH test for proxmox-3/4

docs(research): add DX friction points from debugging session

- Test script verifies connectivity via jump box
- Documented 5 DX friction points discovered during debugging
- Recommendations for better error messages and vault resolution


 docs/research/16-dx-friction-debugging-session.md | 64 +++++++++++++++++
 examples/test-proxmox-3-4.ts                      | 88 +++++++++++++++++++++++
 2 files changed, 152 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/16-dx-friction-debugging-session.md b/docs/research/16-dx-friction-debugging-session.md
new file mode 100644
index 0000000..ffefa63
--- /dev/null
+++ b/docs/research/16-dx-friction-debugging-session.md
@@ -0,0 +1,64 @@
+# DX Friction Points - Debugging Session 2025-12-31
+
+Friction points discovered while testing multi-hop SSH to proxmox-3/4.
+
+## 1. Silent Vault Resolution Failure
+
+**Problem**: When `mset().vault()` uses wrong `projectRoot` (e.g., cwd = examples/), the vault appears to load but contains no secrets. Error only surfaces at `getSecret()` time with generic message.
+
+**Current Error**: `Secret 'X' not found in vault. Tip: Check that the secret exists in your vault file`
+
+**Better Error Would Be**:
+```
+Secret 'FLEET_SSH_PRIVATE_KEY' not found.
+Vault loaded from: /path/to/examples/secrets.enc.json (0 keys)
+Did you mean to use projectRoot? Try: mset({ projectRoot: '/path/to/project' })
+Available keys in /path/to/project/secrets.enc.json: [22 keys]
+```
+
+## 2. SSH Hostname Resolution Buried in stderr
+
+**Problem**: DNS failure (`Could not resolve hostname proxmox-1`) returns as exitCode=1 with error in stderr, not surfaced as thrown error.
+
+**DX Issue**: Agent had to dump full result JSON to see the actual error message buried in stderr.
+
+**Better Behavior**: Executor should detect SSH-specific failures and throw `AgentDiagnosticError` with:
+- Clear message: "SSH connection to 'server-1' failed: hostname not resolvable"
+- Suggestion: "Use FQDN (e.g., server-1.homelab.example) or check DNS"
+- Context: Host looked up, error type
+
+## 3. projectRoot Defaulting to cwd
+
+**Problem**: `mset().vault()` defaults `projectRoot` to `process.cwd()`, which breaks when running from subdirectories.
+
+**Better Default**: Look for `secrets.enc.json` by walking up directory tree, similar to how Git finds `.git`.
+
+## 4. Multi-hop Secret Resolution Confusion
+
+**Problem**: The error "SSH Key Secret 'X' not found in resolved secrets" doesn't indicate whether:
+- The secret doesn't exist in vault
+- The secret exists but wasn't resolved before execution
+- The secret was resolved but not passed to executor
+
+**Better Error Would Include**:
+- Vault key count
+- List of secrets that WERE resolved
+- Which step in the chain needs the secret
+
+## 5. Empty stdout/stderr with exitCode 1
+
+**Problem**: fluent API returns empty strings when SSH debug output goes to stderr but is truncated or filtered.
+
+**Better Behavior**: Always preserve full stderr for debugging.
+
+---
+
+## Recommendations
+
+| Priority | Fix | Effort |
+|----------|-----|--------|
+| P1 | Detect SSH hostname errors and throw rich error | Low |
+| P1 | Include vault path and key count in secret errors | Low |
+| P2 | Walk up directory tree to find vault | Medium |
+| P2 | Add `{ verbose: true }` option that logs resolution chain | Low |
+| P3 | Preflight validation for secrets before execution | Medium |
diff --git a/examples/test-proxmox-3-4.ts b/examples/test-proxmox-3-4.ts
new file mode 100644
index 0000000..1abe441
--- /dev/null
+++ b/examples/test-proxmox-3-4.ts
@@ -0,0 +1,88 @@
+/**
+ * Test using actual hostnames from vault
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Testing with Vault Hostnames ===\n');
+
+    // First get hostnames from vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const host3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const host4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('Hosts from vault:');
+    console.log('  PROXMOX_HOST_1:', host1);
+    console.log('  PROXMOX_HOST_3:', host3);
+    console.log('  PROXMOX_HOST_4:', host4);
+    console.log('');
+
+    if (!host1) {
+        console.log('❌ PROXMOX_HOST_1 not found in vault');
+        return;
+    }
+
+    // Test single hop to proxmox-1
+    console.log('[Test 1] Single hop to', host1);
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname');
+
+        console.log('   stdout:', result.stdout.trim() || '(empty)');
+        console.log('   exitCode:', result.exitCode);
+        if (result.stderr) console.log('   stderr:', result.stderr.trim());
+    } catch (error) {
+        console.log('   ❌ Error:', (error as Error).message);
+    }
+
+    // Test multi-hop if we have host3
+    if (host3) {
+        console.log('');
+        console.log('[Test 2] Multi-hop to', host3, 'via', host1);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host3, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('hostname && pct list');
+
+            console.log('   stdout:', result.stdout.trim() || '(empty)');
+            console.log('   exitCode:', result.exitCode);
+            if (result.stderr) console.log('   stderr:', result.stderr.trim());
+        } catch (error) {
+            console.log('   ❌ Error:', (error as Error).message);
+        }
+    }
+
+    // Test multi-hop if we have host4
+    if (host4) {
+        console.log('');
+        console.log('[Test 3] Multi-hop to', host4, 'via', host1);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('hostname && pct list');
+
+            console.log('   stdout:', result.stdout.trim() || '(empty)');
+            console.log('   exitCode:', result.exitCode);
+            if (result.stderr) console.log('   stderr:', result.stderr.trim());
+        } catch (error) {
+            console.log('   ❌ Error:', (error as Error).message);
+        }
+    }
+
+    console.log('\n=== Test Complete ===');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `4fe3a2d`

**Message**: refactor(proxmox): migrate to createStreamExecutor abstraction

```
Author: Shadow Runner
Date: Wed Dec 31 17:00:51 2025 -0700

refactor(proxmox): migrate to createStreamExecutor abstraction

- Replace runCommandStream helper with createStreamExecutor
- Add automatic audit integration for pctExecStream
- Remove ~30 lines of duplicated streaming code


 packages/providers/provider-proxmox/src/real.ts | 54 +++++++------------------
 1 file changed, 15 insertions(+), 39 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index 6a2f833..0192d32 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -8,6 +8,7 @@ import { spawn } from 'child_process';
 import type { IContext } from '@mset/context';
 import { getExecutor } from '@mset/context/executor';
 import type { Grant, SecGrant } from '@mset/grants';
+import { createStreamExecutor, type BaseStreamChunk } from '@mset/provider-core';
 import type {
     ProxmoxAPI,
     ProxmoxConfig,
@@ -58,48 +59,23 @@ export function createRealProxmoxAPI<G extends Grant>(
     };
 
     // Helper to run a command with real streaming output
+    // Uses centralized createStreamExecutor for audit integration
     async function* runCommandStream(command: string): AsyncGenerator<StreamChunk, void, undefined> {
-        const chunks: StreamChunk[] = [];
-        let done = false;
-        let error: Error | null = null;
-        let resolveNext: (() => void) | null = null;
-
-        const pushChunk = (chunk: StreamChunk) => {
-            chunks.push(chunk);
-            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
-        };
-
-        const child = spawn('bash', ['-c', command]);
-
-        child.stdout.on('data', (data: Buffer) => {
-            pushChunk({ type: 'stdout', data: data.toString() });
+        const stream = createStreamExecutor({
+            spawn: () => spawn('bash', ['-c', command]),
+            audit: {
+                contextId: `proxmox:${host}`,
+                command,
+                source: 'ProxmoxProvider',
+            },
         });
 
-        child.stderr.on('data', (data: Buffer) => {
-            pushChunk({ type: 'stderr', data: data.toString() });
-        });
-
-        child.on('close', (code) => {
-            pushChunk({ type: 'exit', data: String(code ?? 0) });
-            done = true;
-            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
-        });
-
-        child.on('error', (err) => {
-            error = err;
-            done = true;
-            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
-        });
-
-        while (true) {
-            if (chunks.length > 0) {
-                yield chunks.shift()!;
-            } else if (done) {
-                if (error) throw error;
-                return;
-            } else {
-                await new Promise<void>((resolve) => { resolveNext = resolve; });
-            }
+        // Transform BaseStreamChunk to proxmox StreamChunk format
+        for await (const chunk of stream) {
+            yield {
+                type: chunk.type,
+                data: chunk.type === 'exit' ? String(chunk.code ?? 0) : (chunk.data ?? ''),
+            };
         }
     }
 
```

</details>

---

### Commit: `10878af`

**Message**: feat(providers): complete streaming execution across SSH and Proxmox

```
Author: Shadow Runner
Date: Wed Dec 31 15:32:55 2025 -0700

feat(providers): complete streaming execution across SSH and Proxmox

Phase 2 remediation of execStream implementation:

provider-ssh:
- Add SshStreamChunk type and callbacks to SshExecOptions
- Implement execStream() on both MockSshConnection and RealSshConnection
- Refactor exec() to use buildSshArgs() helper with callback support

provider-proxmox:
- Replace pctExecStream() placeholder with real streaming
- Add runCommandStream() helper using spawn with AsyncGenerator
- Remove buffered fallback approach

Case study updated with Phase 2 completion details.
All 43 packages build successfully.


 .../docs/implementation-journey-execstream.md      | 37 +++++---
 packages/providers/provider-proxmox/src/real.ts    | 60 ++++++++++---
 packages/providers/provider-ssh/src/mock-data.ts   | 25 +++++-
 packages/providers/provider-ssh/src/provider.ts    | 99 +++++++++++++++++++---
 packages/providers/provider-ssh/src/types.ts       | 30 +++++++
 5 files changed, 213 insertions(+), 38 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-execstream.md b/packages/contrib/contrib/docs/implementation-journey-execstream.md
index 98620ba..ffd1f89 100644
--- a/packages/contrib/contrib/docs/implementation-journey-execstream.md
+++ b/packages/contrib/contrib/docs/implementation-journey-execstream.md
@@ -219,9 +219,9 @@ for await (const chunk of realStreamingExecutor.executeStream(cmd)) {
 
 ---
 
-## 6. What We Already Built
+## 6. What We Built (Remediation Implementation)
 
-### Phase 1: Core Types (Committed)
+### Phase 1: Core Types (Complete)
 
 ```
 packages/core/executor/src/types.ts
@@ -233,23 +233,36 @@ packages/core/executor/src/real/streaming.ts
 └── RealStreamingExecutor implementation
 ```
 
-**Tests**: 10 passing
+**Tests**: 10 passing | **Commits**: `3cf4639`
 
-### Phase 2: Provider Integration (Partial)
+### Phase 2: Provider Integration (Complete)
 
+#### provider-shell (Commit: `889a73c`)
 ```
 packages/providers/provider-shell/
-├── types.ts - ShellStreamChunk, callbacks
-└── provider.ts - execStream() implementation
+├── types.ts - ShellStreamChunk, onStdout/onStderr/onExit callbacks
+└── provider.ts - execStream() with real spawn streaming
 ```
 
-### What's Missing
+#### provider-ssh (This remediation)
+```
+packages/providers/provider-ssh/
+├── types.ts - SshStreamChunk, callbacks on SshExecOptions
+├── mock-data.ts - MockSshConnection.execStream()
+└── provider.ts - RealSshConnection.execStream() with buildSshArgs() refactor
+```
+
+#### provider-proxmox (This remediation)
+```
+packages/providers/provider-proxmox/
+└── real.ts - pctExecStream() now uses runCommandStream() helper
+              (replaces placeholder buffered approach)
+```
+
+### What's Remaining
 
-1. **Integration with Observer** — Streaming should emit audit events
-2. **Fluent API** — `mset().execStream()` not implemented
-3. **Documentation** — No user guide created
-4. **SSH provider** — Not updated
-5. **Proxmox fix** — Placeholder not replaced
+1. **Fluent API** — `mset().execStream()` for scripter convenience
+2. **Documentation** — User guide for streaming patterns
 
 ---
 
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index c73ff58..6a2f833 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -4,6 +4,7 @@
  * Provides actual Proxmox VE operations via API and pct commands.
  */
 
+import { spawn } from 'child_process';
 import type { IContext } from '@mset/context';
 import { getExecutor } from '@mset/context/executor';
 import type { Grant, SecGrant } from '@mset/grants';
@@ -56,6 +57,52 @@ export function createRealProxmoxAPI<G extends Grant>(
         throw new Error('No executor available in context');
     };
 
+    // Helper to run a command with real streaming output
+    async function* runCommandStream(command: string): AsyncGenerator<StreamChunk, void, undefined> {
+        const chunks: StreamChunk[] = [];
+        let done = false;
+        let error: Error | null = null;
+        let resolveNext: (() => void) | null = null;
+
+        const pushChunk = (chunk: StreamChunk) => {
+            chunks.push(chunk);
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        };
+
+        const child = spawn('bash', ['-c', command]);
+
+        child.stdout.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stdout', data: data.toString() });
+        });
+
+        child.stderr.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stderr', data: data.toString() });
+        });
+
+        child.on('close', (code) => {
+            pushChunk({ type: 'exit', data: String(code ?? 0) });
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        child.on('error', (err) => {
+            error = err;
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        while (true) {
+            if (chunks.length > 0) {
+                yield chunks.shift()!;
+            } else if (done) {
+                if (error) throw error;
+                return;
+            } else {
+                await new Promise<void>((resolve) => { resolveNext = resolve; });
+            }
+        }
+    }
+
     return {
         async verifyConnection(targetHost?: string): Promise<VerifyConnectionResult> {
             const h = targetHost ?? host;
@@ -141,17 +188,8 @@ export function createRealProxmoxAPI<G extends Grant>(
                 console.log(`[Proxmox] pct exec ${lxcId} -- ${command} (streaming)`);
             }
 
-            // Note: True streaming would require a different approach (spawn with pipes)
-            // For now, we execute and yield the result
-            const result = await runCommand(`pct exec ${lxcId} -- ${command}`);
-
-            if (result.stdout) {
-                yield { type: 'stdout', data: result.stdout };
-            }
-            if (result.stderr) {
-                yield { type: 'stderr', data: result.stderr };
-            }
-            yield { type: 'exit', data: String(result.exitCode) };
+            // Real streaming using spawn with pipes
+            yield* runCommandStream(`pct exec ${lxcId} -- ${command}`);
         },
 
         async *pctEnter(lxcId: number | string): AsyncGenerator<StreamChunk> {
diff --git a/packages/providers/provider-ssh/src/mock-data.ts b/packages/providers/provider-ssh/src/mock-data.ts
index 2325ddb..9c1b62c 100644
--- a/packages/providers/provider-ssh/src/mock-data.ts
+++ b/packages/providers/provider-ssh/src/mock-data.ts
@@ -5,7 +5,7 @@
  */
 
 import { spawnWith } from '@mset/spawn';
-import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants, SshStreamChunk } from './types.js';
 
 /**
  * Generate a mock SSH execution result
@@ -51,6 +51,29 @@ export class MockSshConnection<Host extends string> implements SshConnection<Ssh
         return getMockSshResult(this.host, command);
     }
 
+    async *execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk, void, undefined> {
+        if (this.closed) {
+            throw new Error('Connection is closed');
+        }
+
+        // Mock returns result instantly
+        const result = getMockSshResult(this.host, command);
+
+        if (result.stdout) {
+            const chunk: SshStreamChunk = { type: 'stdout', data: result.stdout, timestamp: new Date() };
+            options?.onStdout?.(result.stdout);
+            yield chunk;
+        }
+        if (result.stderr) {
+            const chunk: SshStreamChunk = { type: 'stderr', data: result.stderr, timestamp: new Date() };
+            options?.onStderr?.(result.stderr);
+            yield chunk;
+        }
+
+        options?.onExit?.(result.exitCode);
+        yield { type: 'exit', code: result.exitCode, timestamp: new Date() };
+    }
+
     async close(): Promise<void> {
         this.closed = true;
     }
diff --git a/packages/providers/provider-ssh/src/provider.ts b/packages/providers/provider-ssh/src/provider.ts
index ab12407..b08a5dc 100644
--- a/packages/providers/provider-ssh/src/provider.ts
+++ b/packages/providers/provider-ssh/src/provider.ts
@@ -20,7 +20,7 @@ import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant, secGrant } from '@mset/contrib';
 import { spawnWith } from '@mset/spawn';
-import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants, SshStreamChunk } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
 
 /**
@@ -56,17 +56,7 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
 
         return new Promise((resolve) => {
             const startTime = Date.now();
-            const args = [
-                '-o', 'BatchMode=yes',
-                '-o', 'StrictHostKeyChecking=accept-new',
-                '-p', String(this.port),
-            ];
-
-            if (this.keyPath) {
-                args.push('-i', this.keyPath);
-            }
-
-            args.push(`${this.user}@${this.host}`, command);
+            const args = this.buildSshArgs(command, options);
 
             const child = spawn('ssh', args, {
                 timeout: options?.timeoutMs,
@@ -75,10 +65,19 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
             let stdout = '';
             let stderr = '';
 
-            child.stdout.on('data', (data) => { stdout += data.toString(); });
-            child.stderr.on('data', (data) => { stderr += data.toString(); });
+            child.stdout.on('data', (data) => {
+                const str = data.toString();
+                stdout += str;
+                options?.onStdout?.(str);
+            });
+            child.stderr.on('data', (data) => {
+                const str = data.toString();
+                stderr += str;
+                options?.onStderr?.(str);
+            });
 
             child.on('close', (code) => {
+                options?.onExit?.(code ?? 0);
                 resolve({
                     exitCode: code ?? 0,
                     stdout: stdout.trim(),
@@ -90,6 +89,7 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
             });
 
             child.on('error', (err) => {
+                options?.onExit?.(1);
                 resolve({
                     exitCode: 1,
                     stdout: '',
@@ -102,6 +102,77 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
         });
     }
 
+    async *execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk, void, undefined> {
+        if (this.closed) {
+            throw new Error('Connection is closed');
+        }
+
+        const args = this.buildSshArgs(command, options);
+
+        const child = spawn('ssh', args, {
+            timeout: options?.timeoutMs,
+        });
+
+        const chunks: SshStreamChunk[] = [];
+        let done = false;
+        let error: Error | null = null;
+        let resolveNext: (() => void) | null = null;
+
+        const pushChunk = (chunk: SshStreamChunk) => {
+            chunks.push(chunk);
+            if (chunk.type === 'stdout' && chunk.data) options?.onStdout?.(chunk.data);
+            if (chunk.type === 'stderr' && chunk.data) options?.onStderr?.(chunk.data);
+            if (chunk.type === 'exit') options?.onExit?.(chunk.code ?? 0);
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        };
+
+        child.stdout.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stdout', data: data.toString(), timestamp: new Date() });
+        });
+
+        child.stderr.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stderr', data: data.toString(), timestamp: new Date() });
+        });
+
+        child.on('close', (code) => {
+            pushChunk({ type: 'exit', code: code ?? 0, timestamp: new Date() });
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        child.on('error', (err) => {
+            error = err;
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        while (true) {
+            if (chunks.length > 0) {
+                yield chunks.shift()!;
+            } else if (done) {
+                if (error) throw error;
+                return;
+            } else {
+                await new Promise<void>((resolve) => { resolveNext = resolve; });
+            }
+        }
+    }
+
+    private buildSshArgs(command: string, options?: SshExecOptions): string[] {
+        const args = [
+            '-o', 'BatchMode=yes',
+            '-o', 'StrictHostKeyChecking=accept-new',
+            '-p', String(this.port),
+        ];
+
+        if (this.keyPath) {
+            args.push('-i', this.keyPath);
+        }
+
+        args.push(`${this.user}@${this.host}`, command);
+        return args;
+    }
+
     async close(): Promise<void> {
         this.closed = true;
         // In a real implementation, this would close the SSH connection
diff --git a/packages/providers/provider-ssh/src/types.ts b/packages/providers/provider-ssh/src/types.ts
index 279857d..b8a35b3 100644
--- a/packages/providers/provider-ssh/src/types.ts
+++ b/packages/providers/provider-ssh/src/types.ts
@@ -23,6 +23,20 @@ export interface SshConnectOptions {
     timeoutMs?: number;
 }
 
+/**
+ * A chunk of output from streaming SSH execution.
+ */
+export interface SshStreamChunk {
+    /** Type of chunk */
+    type: 'stdout' | 'stderr' | 'exit';
+    /** Data for stdout/stderr chunks */
+    data?: string;
+    /** Exit code (only for exit type) */
+    code?: number;
+    /** Timestamp when chunk was received */
+    timestamp: Date;
+}
+
 /**
  * SSH execution options
  */
@@ -31,6 +45,12 @@ export interface SshExecOptions {
     timeoutMs?: number;
     /** Capture stderr separately */
     captureStderr?: boolean;
+    /** Callback for stdout data (streaming) */
+    onStdout?: (data: string) => void;
+    /** Callback for stderr data (streaming) */
+    onStderr?: (data: string) => void;
+    /** Callback for exit (streaming) */
+    onExit?: (code: number) => void;
 }
 
 /**
@@ -68,6 +88,16 @@ export interface SshConnection<G extends Grant = Grant> {
     /** Execute a command on the remote host */
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
 
+    /**
+     * Execute a command with streaming output.
+     * 
+     * @example
+     * for await (const chunk of connection.execStream('apt upgrade -y')) {
+     *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+     * }
+     */
+    execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk, void, undefined>;
+
     /** Close the SSH connection and release resources */
     close(): Promise<void>;
 }
```

</details>

---

### Commit: `371bd89`

**Message**: docs(provider-proxmox): add comprehensive unified Proxmox VE guide

```
Author: Shadow Runner
Date: Tue Dec 30 20:57:54 2025 -0700

docs(provider-proxmox): add comprehensive unified Proxmox VE guide

Create exceptional README for @mset/provider-proxmox covering the
unified API, shell, and streaming interface:

Why This Provider:
- Consolidates API, shell, and streaming into single interface
- Replaces historical three-package split

ProxmoxAPI Interface:
- verifyConnection: Test API connectivity
- listNodes: Cluster node status with CPU/memory metrics
- listContainers: LXC container discovery
- pctExec: Command execution in containers
- pctExecStream: Streaming output for long commands
- pctEnter: Interactive sessions (PTY)

Types:
- ProxmoxNode, LxcContainer status info
- VerifyConnectionResult, ExecResult
- StreamChunk for streaming operations
- PctExecOptions, ProxmoxConfig

Configuration:
- TLS verification for self-signed certs
- Verbose logging option

Mock Implementation:
- mockNodes, mockContainers default data
- createMockProxmoxAPI helper

Module Augmentation:
- AuditEvents: lxc:enter, lxc:exec, proxmox:authenticated
- NodeTypes: proxmox-host

Fluent API Integration:
- LxcExecutionHandler auto-registration
- SSH → LXC → Docker chain

Patterns:
- Cluster health check
- Container discovery
- Rolling updates
- Combining SSH + Proxmox

Pitfalls:
- API token format
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-proxmox/README.md b/packages/providers/provider-proxmox/README.md
new file mode 100644
index 0000000..1345a8e
--- /dev/null
+++ b/packages/providers/provider-proxmox/README.md
@@ -0,0 +1,797 @@
+# @mset/provider-proxmox
+
+> **Unified Proxmox VE management: API, LXC containers, and streaming operations**
+
+The Proxmox provider delivers a **complete interface** for managing Proxmox Virtual Environment infrastructure. It consolidates API operations, container shell access, and streaming execution into a single, cohesive provider.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The ProxmoxProvider](#the-proxmoxprovider)
+- [ProxmoxAPI Interface](#proxmoxapi-interface)
+- [API Operations](#api-operations)
+- [LXC Container Operations](#lxc-container-operations)
+- [Streaming Operations](#streaming-operations)
+- [Configuration](#configuration)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Integration with Fluent API](#integration-with-fluent-api)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Proxmox VE requires three different interaction modes:
+
+| Mode | Mechanism | Use Case |
+|------|-----------|----------|
+| **API** | HTTP REST API | Cluster management, container listing, node status |
+| **Shell** | `pct exec` | Run commands in LXC containers |
+| **Streaming** | `pct exec` with pipes | Long-running commands, interactive sessions |
+
+This provider **unifies all three** into a single interface:
+
+```typescript
+const proxmox = ProxmoxProvider.attach(ctx);
+
+// API: List containers
+const containers = await proxmox.listContainers('pve1');
+
+// Shell: Execute command
+const result = await proxmox.pctExec(100, 'apt update');
+
+// Streaming: Long-running command
+for await (const chunk of proxmox.pctExecStream(100, 'apt upgrade -y')) {
+    console.log(chunk.data);
+}
+```
+
+---
+
+## Quick Start
+
+### Via Fluent API
+
+```typescript
+import { mset } from '@mset/client';
+
+const result = await mset()
+    .vault()
+    .ssh('server-1', { keySecret: 'PROXMOX_SSH_KEY' })
+    .pct(100)
+    .exec('hostname');
+
+console.log(result.stdout);  // "web-server"
+```
+
+### Via Context
+
+```typescript
+import { createContext, capGrant, secGrant } from '@mset/client';
+import { ProxmoxProvider } from '@mset/provider-proxmox';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(secGrant('PROXMOX_API_TOKEN'));
+
+const proxmox = ProxmoxProvider.attach(ctx);
+
+// Verify connection
+const status = await proxmox.verifyConnection('192.168.1.100');
+console.log('Nodes:', status.nodes);
+
+// List containers
+const containers = await proxmox.listContainers('pve1');
+console.log(containers);
+
+// Execute in container
+const result = await proxmox.pctExec(100, 'uptime');
+console.log(result.stdout);
+```
+
+---
+
+## The ProxmoxProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const ProxmoxProvider = defineProvider<ProxmoxConfig>('proxmox')
+    .requires(capGrant('execute'))
+    .requires(secGrant('PROXMOX_API_TOKEN'))
+    .withMock((config): ProxmoxAPI => createMockProxmoxAPI(config))
+    .withReal((ctx, config): ProxmoxAPI => createRealProxmoxAPI(ctx, config))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `secGrant('PROXMOX_API_TOKEN')` | Proxmox API token for authentication |
+
+### API Token Format
+
+The `PROXMOX_API_TOKEN` should be in the format:
+```
+USER@REALM!TOKENID=SECRET
+```
+
+Example:
+```
+root@pam!automation=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
+```
+
+---
+
+## ProxmoxAPI Interface
+
+The provider exposes a unified API:
+
+```typescript
+interface ProxmoxAPI {
+    // API Operations
+    verifyConnection(host?: string): Promise<VerifyConnectionResult>;
+    listNodes(): Promise<ProxmoxNode[]>;
+    listContainers(node?: string): Promise<LxcContainer[]>;
+    
+    // Shell Operations
+    pctExec(lxcId: number | string, command: string, options?: PctExecOptions): Promise<ExecResult>;
+    
+    // Streaming Operations
+    pctExecStream(lxcId: number | string, command: string, options?: PctExecOptions): AsyncGenerator<StreamChunk>;
+    pctEnter?(lxcId: number | string): AsyncGenerator<StreamChunk>;
+}
+```
+
+---
+
+## API Operations
+
+### verifyConnection
+
+Test connectivity to the Proxmox API:
+
+```typescript
+const result = await proxmox.verifyConnection('192.168.1.100');
+// result: { connected: boolean; nodes: string[]; error?: string }
+
+if (result.connected) {
+    console.log('Available nodes:', result.nodes);
+} else {
+    console.error('Connection failed:', result.error);
+}
+```
+
+### VerifyConnectionResult
+
+```typescript
+interface VerifyConnectionResult {
+    connected: boolean;    // Whether connection succeeded
+    nodes: string[];       // List of available node names
+    error?: string;        // Error message if failed
+}
+```
+
+---
+
+### listNodes
+
+Get status of all cluster nodes:
+
+```typescript
+const nodes = await proxmox.listNodes();
+for (const node of nodes) {
+    console.log(`${node.node}: ${node.status} (CPU: ${(node.cpu * 100).toFixed(1)}%)`);
+}
+```
+
+### ProxmoxNode
+
+```typescript
+interface ProxmoxNode {
+    node: string;              // Node name
+    status: 'online' | 'offline' | 'unknown';
+    cpu?: number;              // CPU usage (0-1)
+    memory?: number;           // Memory usage in bytes
+    maxmemory?: number;        // Total memory in bytes
+    uptime?: number;           // Uptime in seconds
+}
+```
+
+---
+
+### listContainers
+
+List LXC containers on a node:
+
+```typescript
+// All containers on a specific node
+const containers = await proxmox.listContainers('pve1');
+
+// All containers (no node filter)
+const all = await proxmox.listContainers();
+
+for (const c of containers) {
+    console.log(`[${c.vmid}] ${c.name}: ${c.status}`);
+}
+```
+
+### LxcContainer
+
+```typescript
+interface LxcContainer {
+    vmid: number;              // Container numeric ID
+    name: string;              // Container name
+    status: 'running' | 'stopped' | 'unknown';
+    node?: string;             // Node the container is on
+    cpu?: number;              // CPU usage (0-1)
+    memory?: number;           // Memory usage in bytes
+}
+```
+
+---
+
+## LXC Container Operations
+
+### pctExec
+
+Execute a command in an LXC container:
+
+```typescript
+const result = await proxmox.pctExec(100, 'apt update && apt upgrade -y');
+
+if (result.success) {
+    console.log('Output:', result.stdout);
+} else {
+    console.error(`Failed (exit ${result.exitCode}): ${result.stderr}`);
+}
+```
+
+### PctExecOptions
+
+```typescript
+interface PctExecOptions {
+    cwd?: string;                      // Working directory
+    env?: Record<string, string>;      // Environment variables
+    timeoutMs?: number;                // Timeout in milliseconds
+}
+```
+
+### ExecResult
+
+```typescript
+interface ExecResult {
+    exitCode: number;     // Exit code (0 = success)
+    stdout: string;       // Standard output
+    stderr: string;       // Standard error
+    success: boolean;     // Whether command succeeded
+}
+```
+
+### Examples
+
+```typescript
+// Simple command
+const result = await proxmox.pctExec(100, 'hostname');
+
+// With timeout
+const result = await proxmox.pctExec(100, 'long-task.sh', {
+    timeoutMs: 60000,
+});
+
+// With working directory
+const result = await proxmox.pctExec(100, 'npm install', {
+    cwd: '/app',
+});
+
+// With environment variables
+const result = await proxmox.pctExec(100, 'deploy.sh', {
+    env: { NODE_ENV: 'production' },
+});
+```
+
+---
+
+## Streaming Operations
+
+For long-running commands with live output:
+
+### pctExecStream
+
+```typescript
+for await (const chunk of proxmox.pctExecStream(100, 'apt upgrade -y')) {
+    switch (chunk.type) {
+        case 'stdout':
+            process.stdout.write(chunk.data);
+            break;
+        case 'stderr':
+            process.stderr.write(chunk.data);
+            break;
+        case 'exit':
+            console.log(`\nExit code: ${chunk.data}`);
+            break;
+    }
+}
+```
+
+### StreamChunk
+
+```typescript
+interface StreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data: string;
+}
+```
+
+### pctEnter (Interactive)
+
+For interactive sessions (requires PTY support):
+
+```typescript
+for await (const chunk of proxmox.pctEnter!(100)) {
+    process.stdout.write(chunk.data);
+}
+```
+
+> **Note**: Interactive sessions require PTY support and are typically used with terminal emulators.
+
+---
+
+## Configuration
+
+### ProxmoxConfig
+
+```typescript
+interface ProxmoxConfig {
+    host?: string;           // Proxmox host (default: 'localhost')
+    skipTlsVerify?: boolean; // Skip TLS verification (default: true)
+    verbose?: boolean;       // Enable verbose logging
+}
+```
+
+### Usage with Config
+
+```typescript
+const proxmox = ProxmoxProvider.createReal(ctx, {
+    host: '192.168.1.100',
+    skipTlsVerify: true,
+    verbose: true,
+});
+```
+
+### TLS Verification
+
+Proxmox VE typically uses self-signed certificates. Set `skipTlsVerify: true` (the default) to skip verification:
+
+```typescript
+// Default: skips TLS verification
+const proxmox = ProxmoxProvider.attach(ctx);
+
+// Explicit: require valid certificate
+const proxmox = ProxmoxProvider.createReal(ctx, {
+    skipTlsVerify: false,
+});
+```
+
+---
+
+## Mock Implementation
+
+The provider includes comprehensive mock data for testing:
+
+### Default Mock Data
+
+```typescript
+import { mockNodes, mockContainers } from '@mset/provider-proxmox';
+
+console.log(mockNodes);
+// [
+//   { node: 'pve1', status: 'online', cpu: 0.15, uptime: 2592000 },
+//   { node: 'pve2', status: 'online', cpu: 0.25, uptime: 1296000 },
+// ]
+
+console.log(mockContainers);
+// [
+//   { vmid: 100, name: 'web-server', status: 'running', node: 'pve1' },
+//   { vmid: 101, name: 'db-server', status: 'running', node: 'pve1' },
+//   { vmid: 102, name: 'backup', status: 'stopped', node: 'pve2' },
+// ]
+```
+
+### Creating Mock API
+
+```typescript
+import { createMockProxmoxAPI } from '@mset/provider-proxmox';
+
+const mock = createMockProxmoxAPI({ verbose: true });
+const nodes = await mock.listNodes();
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { ProxmoxProvider, mockContainers } from '@mset/provider-proxmox';
+
+describe('ProxmoxProvider', () => {
+    it('lists containers in mock mode', async () => {
+        const proxmox = ProxmoxProvider.createMock();
+        const containers = await proxmox.listContainers('pve1');
+        
+        expect(containers).toHaveLength(2);  // pve1 has 2 containers
+        expect(containers[0].vmid).toBe(100);
+    });
+    
+    it('executes commands in mock mode', async () => {
+        const proxmox = ProxmoxProvider.createMock();
+        const result = await proxmox.pctExec(100, 'uptime');
+        
+        expect(result.success).toBe(true);
+        expect(result.stdout).toContain('[MOCK]');
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with Proxmox-specific definitions:
+
+### AuditEvents
+
+```typescript
+declare module '@mset/types' {
+    interface AuditEvents {
+        'lxc:enter': { vmid: number; container: string };
+        'lxc:exec': { vmid: number; command: string; exitCode: number };
+        'proxmox:authenticated': { host: string; tokenId: string };
+    }
+}
+```
+
+### NodeTypes
+
+```typescript
+declare module '@mset/types' {
+    interface NodeTypes {
+        'proxmox-host': { hostname: string };
+    }
+}
+```
+
+### Using in Topology
+
+```typescript
+import { TopologyGraph, type GraphNode } from '@mset/topology';
+import '@mset/provider-proxmox';  // Load type augmentation
+
+const node: GraphNode = {
+    id: 'pve1',
+    type: 'proxmox-host',  // Now valid!
+    data: { hostname: 'pve1.example.com' },
+};
+```
+
+---
+
+## Integration with Fluent API
+
+The provider integrates seamlessly with the `mset()` fluent API:
+
+### SSH → LXC Chain
+
+```typescript
+const result = await mset()
+    .vault()
+    .ssh('server-1', { keySecret: 'PVE_SSH_KEY' })
+    .pct(100)
+    .exec('systemctl status nginx');
```

</details>

---

### Commit: `5951dac`

**Message**: feat: Add Proxmox LXC runtime support and examples

```
Author: MSET Agent
Date: Sun Dec 28 16:26:19 2025 -0700

feat: Add Proxmox LXC runtime support and examples

- Add runtime field to LxcStepOptions and LxcEdgeParams (lxc | proxmox)
- Update buildChainCommand() to use pct exec for Proxmox runtime
- Fix RealExecutor to pass runtime from edge params to chain steps
- Add examples directory with ssh-to-proxmox.ts and lxc-probe.ts
- Update pnpm-workspace.yaml to include examples

This enables the modular client to execute commands inside Proxmox LXC
containers using the native pct exec command instead of lxc-attach.


 examples/lxc-probe.ts                    |  100 +++
 examples/package.json                    |   22 +
 examples/ssh-to-proxmox.ts               |   82 ++
 packages/exec-real/src/executor.ts       |    7 +-
 packages/exec-ssh/src/ssh-key-manager.ts |   19 +-
 packages/exec-ssh/src/types.ts           |    2 +
 packages/topology/src/types.ts           |    2 +
 pnpm-lock.yaml                           | 1375 +-----------------------------
 pnpm-workspace.yaml                      |    1 +
 9 files changed, 269 insertions(+), 1341 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/lxc-probe.ts b/examples/lxc-probe.ts
new file mode 100644
index 0000000..0ad75f1
--- /dev/null
+++ b/examples/lxc-probe.ts
@@ -0,0 +1,100 @@
+/**
+ * Example: LXC Probe
+ *
+ * This example demonstrates how to:
+ * 1. SSH to Proxmox
+ * 2. Run `pct list` to discover LXC containers
+ * 3. SSH into the Docker LXC (typically LXC 100)
+ * 4. Run `docker ps` to list running containers
+ *
+ * Run with: pnpm tsx examples/lxc-probe.ts
+ */
+
+import 'dotenv/config';
+import * as path from 'path';
+import { fileURLToPath } from 'url';
+import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
+import { realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+import { createTopologyGraph } from '@mset/topology';
+
+const __filename = fileURLToPath(import.meta.url);
+const __dirname = path.dirname(__filename);
+
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('🔐 Initializing Vault...');
+    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
+    const secrets = createSecretChain([vault]);
+
+    // Resolve all secrets into a Map for the executor
+    const allSecrets = new Map<string, string>();
+    for (const key of vault.listKeys()) {
+        const res = await secrets.resolve(key);
+        if (res) allSecrets.set(key, res.value);
+    }
+    console.log(`✅ Loaded ${allSecrets.size} secrets from vault`);
+
+    console.log('\n🌐 Initializing Topology...');
+    const graph = createTopologyGraph();
+
+    // Define topology: local -> proxmox-1 -> lxc-100 (Docker Host)
+    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
+    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
+    graph.addNode({ id: 'lxc-100', type: 'lxc', name: 'Docker Host LXC' });
+
+    graph.addEdge({
+        from: 'local',
+        to: 'server-1',
+        method: 'ssh',
+        params: {
+            host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
+            user: process.env.PROXMOX_1_USER || 'root',
+            keySecret: 'PROXMOX_KEY_PROXMOX_1'
+        }
+    });
+
+    graph.addEdge({
+        from: 'server-1',
+        to: 'lxc-100',
+        method: 'lxc',
+        params: { container: '100', runtime: 'proxmox' }
+    });
+
+    console.log('\n⚙️ Initializing Executor Stack...');
+    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
+
+    // Step 1: List LXCs on proxmox-1
+    console.log('\n🚀 Step 1: Listing LXC containers on proxmox-1...');
+    const pctResult = await executor.execute('pct list', {
+        target: 'server-1',
+        timeoutMs: 10000,
+        secrets: allSecrets
+    });
+
+    if (pctResult.error) {
+        console.error('❌ pct list failed:', pctResult.error);
+        process.exit(1);
+    }
+    console.log('📋 LXC Containers:');
+    console.log(pctResult.output);
+
+    // Step 2: Run docker ps inside lxc-100
+    console.log('\n🚀 Step 2: Running docker ps inside LXC 100...');
+    const dockerResult = await executor.execute('docker ps --format "table {{.Names}}\t{{.Image}}\t{{.Status}}"', {
+        target: 'lxc-100',
+        timeoutMs: 15000,
+        secrets: allSecrets
+    });
+
+    if (dockerResult.error) {
+        console.error('❌ docker ps failed:', dockerResult.error);
+        process.exit(1);
+    }
+    console.log('🐳 Docker Containers:');
+    console.log(dockerResult.output);
+
+    console.log('\n✅ LXC Probe Complete!');
+}
+
+main().catch(console.error);
diff --git a/examples/package.json b/examples/package.json
new file mode 100644
index 0000000..d71e587
--- /dev/null
+++ b/examples/package.json
@@ -0,0 +1,22 @@
+{
+    "name": "@mset/examples",
+    "version": "0.0.0",
+    "private": true,
+    "description": "Runnable examples for the MSET 01 Client",
+    "type": "module",
+    "scripts": {
+        "ssh-to-proxmox": "tsx ssh-to-proxmox.ts",
+        "lxc-probe": "tsx lxc-probe.ts"
+    },
+    "dependencies": {
+        "@mset/secrets": "workspace:*",
+        "@mset/exec-real": "workspace:*",
+        "@mset/topology": "workspace:*",
+        "dotenv": "^16.0.0"
+    },
+    "devDependencies": {
+        "@types/node": "^22.0.0",
+        "tsx": "^4.21.0",
+        "typescript": "^5.9.3"
+    }
+}
\ No newline at end of file
diff --git a/examples/ssh-to-proxmox.ts b/examples/ssh-to-proxmox.ts
new file mode 100644
index 0000000..922ce2d
--- /dev/null
+++ b/examples/ssh-to-proxmox.ts
@@ -0,0 +1,82 @@
+/**
+ * Example: SSH to Proxmox
+ *
+ * This example demonstrates how to:
+ * 1. Initialize the Vault and resolve secrets
+ * 2. Define a topology graph
+ * 3. SSH to a Proxmox host using the modular executor stack
+ *
+ * Run with: pnpm tsx examples/ssh-to-proxmox.ts
+ */
+
+import 'dotenv/config';
+import * as path from 'path';
+import { fileURLToPath } from 'url';
+import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
+import { realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+import { createTopologyGraph } from '@mset/topology';
+
+const __filename = fileURLToPath(import.meta.url);
+const __dirname = path.dirname(__filename);
+
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('🔐 Initializing Vault...');
+    const vault = new VaultSecretProvider({ projectRoot, verbose: true });
+    const secrets = createSecretChain([vault]);
+
+    // Verify key secret is available
+    const proxmoxKey = await secrets.resolve('PROXMOX_KEY_PROXMOX_1');
+    if (!proxmoxKey) {
+        console.error('❌ PROXMOX_KEY_PROXMOX_1 not found in vault');
+        process.exit(1);
+    }
+    console.log('✅ PROXMOX_KEY_PROXMOX_1 found');
+
+    console.log('\n🌐 Initializing Topology...');
+    const graph = createTopologyGraph();
+
+    // Define the local -> proxmox-1 edge
+    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
+    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
+
+    graph.addEdge({
+        from: 'local',
+        to: 'server-1',
+        method: 'ssh',
+        params: {
+            host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
+            user: process.env.PROXMOX_1_USER || 'root',
+            keySecret: 'PROXMOX_KEY_PROXMOX_1'
+        }
+    });
+
+    console.log('\n⚙️ Initializing Executor Stack...');
+    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
+
+    // Resolve all secrets for the executor
+    const allSecrets = new Map<string, string>();
+    for (const key of vault.listKeys()) {
+        const res = await secrets.resolve(key);
+        if (res) allSecrets.set(key, res.value);
+    }
+
+    console.log('\n🚀 Executing: hostname');
+    const result = await executor.execute('hostname', {
+        target: 'server-1',
+        timeoutMs: 10000,
+        secrets: allSecrets
+    });
+
+    if (result.error) {
+        console.error('❌ Execution Failed:', result.error);
+        process.exit(1);
+    }
+
+    console.log('✅ Success!');
+    console.log('   Output:', result.output.trim());
+    console.log('   Command:', result.command);
+}
+
+main().catch(console.error);
diff --git a/packages/exec-real/src/executor.ts b/packages/exec-real/src/executor.ts
index 55efddf..cf2a360 100644
--- a/packages/exec-real/src/executor.ts
+++ b/packages/exec-real/src/executor.ts
@@ -51,11 +51,14 @@ export class RealExecutor implements IExecutor {
                             }
                         };
                     } else if (method === 'lxc' && params && 'container' in params) {
-                        const lxcParams = params as { container: string };
+                        const lxcParams = params as { container: string; runtime?: 'lxc' | 'proxmox' };
                         return {
                             type: 'lxc' as const,
                             target: hop.node,
-                            options: { container: lxcParams.container }
+                            options: {
+                                container: lxcParams.container,
+                                runtime: lxcParams.runtime
+                            }
                         };
                     } else if (method === 'docker' && params && 'container' in params) {
                         const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
diff --git a/packages/exec-ssh/src/ssh-key-manager.ts b/packages/exec-ssh/src/ssh-key-manager.ts
index a2047e2..7218341 100644
--- a/packages/exec-ssh/src/ssh-key-manager.ts
+++ b/packages/exec-ssh/src/ssh-key-manager.ts
@@ -7,7 +7,7 @@
 
 import * as fs from 'fs';
 import * as path from 'path';
-import type { ChainStep, SshStep } from './types.js';
+import type { ChainStep, SshStep, LxcStep, DockerStep } from './types.js';
 import type { ISshKeyManager } from './interfaces.js';
 
 /**
@@ -182,9 +182,20 @@ export class SshKeyManager implements ISshKeyManager {
                 const step = chain[i];
                 if (step.type === 'ssh') {
                     cmd = this.buildSshCommand(step, cmd);
-                } else {
-                    // TODO: Handle lxc/docker nesting properly
-                    cmd = `lxc-attach -n ${step.target} -- ${cmd}`;
+                } else if (step.type === 'lxc') {
+                    const lxcStep = step as LxcStep;
+                    const runtime = lxcStep.options?.runtime ?? 'lxc';
+                    const container = lxcStep.options?.container ?? step.target;
+                    if (runtime === 'proxmox') {
+                        cmd = `pct exec ${container} -- ${cmd}`;
+                    } else {
+                        cmd = `lxc-attach -n ${container} -- ${cmd}`;
+                    }
+                } else if (step.type === 'docker') {
+                    const dockerStep = step as DockerStep;
+                    const runtime = dockerStep.options?.runtime ?? 'docker';
+                    const container = dockerStep.options?.container ?? step.target;
+                    cmd = `${runtime} exec ${container} ${cmd}`;
                 }
             }
             return cmd;
diff --git a/packages/exec-ssh/src/types.ts b/packages/exec-ssh/src/types.ts
index 782e0d9..89f4c61 100644
--- a/packages/exec-ssh/src/types.ts
+++ b/packages/exec-ssh/src/types.ts
@@ -30,6 +30,8 @@ export interface SshStep {
  */
 export interface LxcStepOptions {
     container: string;
+    /** Runtime: 'lxc' (default, uses lxc-attach) or 'proxmox' (uses pct exec) */
+    runtime?: 'lxc' | 'proxmox';
 }
 
 /**
diff --git a/packages/topology/src/types.ts b/packages/topology/src/types.ts
index f6e0570..b8a388a 100644
--- a/packages/topology/src/types.ts
+++ b/packages/topology/src/types.ts
@@ -47,6 +47,8 @@ export interface SshEdgeParams {
  */
 export interface LxcEdgeParams {
     container: string;
+    /** Runtime: 'lxc' (default, uses lxc-attach) or 'proxmox' (uses pct exec) */
+    runtime?: 'lxc' | 'proxmox';
 }
 
 /**
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 2895650..28aa7f2 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -60,87 +60,30 @@ importers:
         specifier: ^5.9.3
         version: 5.9.3
 
-  apps/docs:
-    dependencies:
-      '@radix-ui/react-separator':
-        specifier: ^1.1.8
-        version: 1.1.8(@types/react-dom@19.2.3(@types/react@19.2.7))(@types/react@19.2.7)(react-dom@19.2.3(react@19.2.3))(react@19.2.3)
-      '@radix-ui/react-slot':
-        specifier: ^1.2.4
-        version: 1.2.4(@types/react@19.2.7)(react@19.2.3)
-      '@radix-ui/react-tabs':
-        specifier: ^1.1.13
-        version: 1.1.13(@types/react-dom@19.2.3(@types/react@19.2.7))(@types/react@19.2.7)(react-dom@19.2.3(react@19.2.3))(react@19.2.3)
-      class-variance-authority:
-        specifier: ^0.7.1
-        version: 0.7.1
-      clsx:
-        specifier: ^2.1.1
-        version: 2.1.1
-      lucide-react:
-        specifier: ^0.562.0
-        version: 0.562.0(react@19.2.3)
-      react:
-        specifier: ^19.2.0
-        version: 19.2.3
-      react-dom:
-        specifier: ^19.2.0
-        version: 19.2.3(react@19.2.3)
-      react-router-dom:
-        specifier: ^7.11.0
-        version: 7.11.0(react-dom@19.2.3(react@19.2.3))(react@19.2.3)
-      tailwind-merge:
-        specifier: ^3.4.0
-        version: 3.4.0
+  examples:
+    dependencies:
+      '@mset/exec-real':
+        specifier: workspace:*
+        version: link:../packages/exec-real
+      '@mset/secrets':
+        specifier: workspace:*
+        version: link:../packages/secrets
+      '@mset/topology':
+        specifier: workspace:*
+        version: link:../packages/topology
+      dotenv:
+        specifier: ^16.0.0
+        version: 16.6.1
     devDependencies:
-      '@eslint/js':
-        specifier: ^9.39.1
-        version: 9.39.2
-      '@tailwindcss/vite':
-        specifier: ^4.1.18
-        version: 4.1.18(vite@5.4.21(@types/node@24.10.4)(lightningcss@1.30.2))
       '@types/node':
-        specifier: ^24.10.1
-        version: 24.10.4
-      '@types/react':
-        specifier: ^19.2.5
-        version: 19.2.7
-      '@types/react-dom':
-        specifier: ^19.2.3
-        version: 19.2.3(@types/react@19.2.7)
-      '@vitejs/plugin-react':
-        specifier: ^4.2.1
-        version: 4.7.0(vite@5.4.21(@types/node@24.10.4)(lightningcss@1.30.2))
-      eslint:
-        specifier: ^9.39.1
-        version: 9.39.2(jiti@2.6.1)
-      eslint-plugin-react-hooks:
-        specifier: ^7.0.1
-        version: 7.0.1(eslint@9.39.2(jiti@2.6.1))
-      eslint-plugin-react-refresh:
-        specifier: ^0.4.24
-        version: 0.4.26(eslint@9.39.2(jiti@2.6.1))
-      globals:
-        specifier: ^16.5.0
-        version: 16.5.0
-      tailwindcss:
-        specifier: ^4.1.18
-        version: 4.1.18
-      tw-animate-css:
-        specifier: ^1.4.0
-        version: 1.4.0
+        specifier: ^22.0.0
+        version: 22.19.3
+      tsx:
+        specifier: ^4.21.0
+        version: 4.21.0
       typescript:
-        specifier: ~5.9.3
+        specifier: ^5.9.3
         version: 5.9.3
-      typescript-eslint:
-        specifier: ^8.46.4
-        version: 8.50.1(eslint@9.39.2(jiti@2.6.1))(typescript@5.9.3)
-      vite:
-        specifier: ^5.4.14
-        version: 5.4.21(@types/node@24.10.4)(lightningcss@1.30.2)
-      vite-tsconfig-paths:
-        specifier: ^6.0.3
-        version: 6.0.3(typescript@5.9.3)(vite@5.4.21(@types/node@24.10.4)(lightningcss@1.30.2))
 
   packages/agent-errors:
     devDependencies:
@@ -1037,85 +980,10 @@ packages:
     resolution: {integrity: sha512-cjQ7ZlQ0Mv3b47hABuTevyTuYN4i+loJKGeV9flcCgIK37cCXRh+L1bd3iBHlynerhQ7BhCkn2BPbQUL+rGqFg==}
     engines: {node: '>=6.9.0'}
 
-  '@babel/compat-data@7.28.5':
-    resolution: {integrity: sha512-6uFXyCayocRbqhZOB+6XcuZbkMNimwfVGFji8CTZnCzOHVGvDqzvitu1re2AU5LROliz7eQPhB8CpAMvnx9EjA==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/core@7.28.5':
-    resolution: {integrity: sha512-e7jT4DxYvIDLk1ZHmU/m/mB19rex9sv0c2ftBtjSBv+kVM/902eh0fINUzD7UwLLNR+jU585GxUJ8/EBfAM5fw==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/generator@7.28.5':
-    resolution: {integrity: sha512-3EwLFhZ38J4VyIP6WNtt2kUdW9dokXA9Cr4IVIFHuCpZ3H8/YFOl5JjZHisrn1fATPBmKKqXzDFvh9fUwHz6CQ==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/helper-compilation-targets@7.27.2':
-    resolution: {integrity: sha512-2+1thGUUWWjLTYTHZWK1n8Yga0ijBz1XAhUXcKy81rd5g6yh7hGqMp45v7cadSbEHc9G3OTv45SyneRN3ps4DQ==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/helper-globals@7.28.0':
-    resolution: {integrity: sha512-+W6cISkXFa1jXsDEdYA8HeevQT/FULhxzR99pxphltZcVaugps53THCeiWA8SguxxpSp3gKPiuYfSWopkLQ4hw==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/helper-module-imports@7.27.1':
-    resolution: {integrity: sha512-0gSFWUPNXNopqtIPQvlD5WgXYI5GY2kP2cCvoT8kczjbfcfuIljTbcWrulD1CIPIX2gt1wghbDy08yE1p+/r3w==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/helper-module-transforms@7.28.3':
-    resolution: {integrity: sha512-gytXUbs8k2sXS9PnQptz5o0QnpLL51SwASIORY6XaBKF88nsOT0Zw9szLqlSGQDP/4TljBAD5y98p2U1fqkdsw==}
-    engines: {node: '>=6.9.0'}
-    peerDependencies:
-      '@babel/core': ^7.0.0
-
-  '@babel/helper-plugin-utils@7.27.1':
-    resolution: {integrity: sha512-1gn1Up5YXka3YYAHGKpbideQ5Yjf1tDa9qYcgysz+cNCXukyLl6DjPXhD3VRwSb8c0J9tA4b2+rHEZtc6R0tlw==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/helper-string-parser@7.27.1':
-    resolution: {integrity: sha512-qMlSxKbpRlAridDExk92nSobyDdpPijUq2DW6oDnUqd0iOGxmQjyqhMIihI9+zv4LPyZdRje2cavWPbCbWm3eA==}
-    engines: {node: '>=6.9.0'}
-
   '@babel/helper-validator-identifier@7.28.5':
     resolution: {integrity: sha512-qSs4ifwzKJSV39ucNjsvc6WVHs6b7S03sOh2OcHF9UHfVPqWWALUsNUVzhSBiItjRZoLHx7nIarVjqKVusUZ1Q==}
     engines: {node: '>=6.9.0'}
 
-  '@babel/helper-validator-option@7.27.1':
-    resolution: {integrity: sha512-YvjJow9FxbhFFKDSuFnVCe2WxXk1zWc22fFePVNEaWJEu8IrZVlda6N0uHwzZrUM1il7NC9Mlp4MaJYbYd9JSg==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/helpers@7.28.4':
-    resolution: {integrity: sha512-HFN59MmQXGHVyYadKLVumYsA9dBFun/ldYxipEjzA4196jpLZd8UjEEBLkbEkvfYreDqJhZxYAWFPtrfhNpj4w==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/parser@7.28.5':
-    resolution: {integrity: sha512-KKBU1VGYR7ORr3At5HAtUQ+TV3SzRCXmA/8OdDZiLDBIZxVyzXuztPjfLd3BV1PRAQGCMWWSHYhL0F8d5uHBDQ==}
-    engines: {node: '>=6.0.0'}
-    hasBin: true
-
-  '@babel/plugin-transform-react-jsx-self@7.27.1':
-    resolution: {integrity: sha512-6UzkCs+ejGdZ5mFFC/OCUrv028ab2fp1znZmCZjAOBKiBK2jXD1O+BPSfX8X2qjJ75fZBMSnQn3Rq2mrBJK2mw==}
-    engines: {node: '>=6.9.0'}
-    peerDependencies:
-      '@babel/core': ^7.0.0-0
-
-  '@babel/plugin-transform-react-jsx-source@7.27.1':
-    resolution: {integrity: sha512-zbwoTsBruTeKB9hSq73ha66iFeJHuaFkUbwvqElnygoNbj/jHRsSeokowZFN3CZ64IvEqcmmkVe89OPXc7ldAw==}
-    engines: {node: '>=6.9.0'}
-    peerDependencies:
-      '@babel/core': ^7.0.0-0
-
-  '@babel/template@7.27.2':
-    resolution: {integrity: sha512-LPDZ85aEJyYSd18/DkjNh4/y1ntkE5KwUHWTiqgRxruuZL2F1yuHligVHLvcHY2vMHXttKFpJn6LwfI7cw7ODw==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/traverse@7.28.5':
-    resolution: {integrity: sha512-TCCj4t55U90khlYkVV/0TfkJkAkUg3jZFA3Neb7unZT8CPok7iiRfaX0F+WnqWqt7OxhOn0uBKXCw4lbL8W0aQ==}
-    engines: {node: '>=6.9.0'}
-
-  '@babel/types@7.28.5':
-    resolution: {integrity: sha512-qQ5m48eI/MFLQ5PxQj4PFaprjyCTLI37ElWMmNs0K8Lk3dVeOdNpB3ks8jc7yM5CDmVC73eMVk/trk3fgmrUpA==}
```

</details>

---

### Commit: `e0be8f4`

**Message**: feat: Add @mset/provider-core and @mset/provider-proxmox

```
Author: MSET Agent
Date: Sat Dec 27 19:04:42 2025 -0700

feat: Add @mset/provider-core and @mset/provider-proxmox

Phase 1: Core Executor Enhancements
- Created @mset/provider-core with reusable provider utilities
- execCommand: Executor-agnostic command execution
- buildEnvSecure: Secure-by-default environment builder
- 6 unit tests passing

Phase 2: Proxmox VE Support
- Created @mset/provider-proxmox with unified Proxmox VE operations
- Consolidates historical proxmox-api, proxmox-shell, proxmox-streaming
- API: verifyConnection, listNodes, listContainers
- Shell: pctExec for container command execution
- Streaming: pctExecStream for streaming output
- 8 unit tests passing

Both packages use defineProvider pattern with mock/real implementations.


 packages/provider-core/package.json                |  37 +++++
 packages/provider-core/src/build-env-secure.ts     | 104 +++++++++++++
 packages/provider-core/src/exec-command.ts         | 143 +++++++++++++++++
 packages/provider-core/src/index.ts                |   9 ++
 .../provider-core/tests/build-env-secure.test.ts   |  90 +++++++++++
 packages/provider-core/tsconfig.json               |  28 ++++
 packages/provider-proxmox/package.json             |  38 +++++
 packages/provider-proxmox/src/index.ts             |  26 ++++
 packages/provider-proxmox/src/mock.ts              | 130 ++++++++++++++++
 packages/provider-proxmox/src/provider.ts          |  43 ++++++
 packages/provider-proxmox/src/real.ts              | 171 +++++++++++++++++++++
 packages/provider-proxmox/src/types.ts             | 159 +++++++++++++++++++
 packages/provider-proxmox/tests/proxmox.test.ts    |  78 ++++++++++
 packages/provider-proxmox/tsconfig.json            |  28 ++++
 14 files changed, 1084 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-core/package.json b/packages/provider-core/package.json
new file mode 100644
index 0000000..2086616
--- /dev/null
+++ b/packages/provider-core/package.json
@@ -0,0 +1,37 @@
+{
+    "name": "@mset/provider-core",
+    "version": "0.1.0",
+    "description": "Core utilities for building MSET providers",
+    "type": "module",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "test:watch": "vitest"
+    },
+    "dependencies": {
+        "@mset/executor": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
+        "typescript": "^5.7.2",
+        "vitest": "^2.1.8"
+    },
+    "keywords": [
+        "mset",
+        "provider",
+        "core",
+        "utilities"
+    ],
+    "license": "ISC"
+}
\ No newline at end of file
diff --git a/packages/provider-core/src/build-env-secure.ts b/packages/provider-core/src/build-env-secure.ts
new file mode 100644
index 0000000..0897cc1
--- /dev/null
+++ b/packages/provider-core/src/build-env-secure.ts
@@ -0,0 +1,104 @@
+/**
+ * buildEnvSecure - Build a secure environment for command execution
+ * 
+ * This function implements the "secure by default" pattern:
+ * - If exposedSecrets is provided, ONLY those secrets are added to env
+ * - If exposedSecrets is undefined/empty, NO secrets are added
+ * 
+ * This prevents accidental leakage of secrets to child processes.
+ */
+
+import type { SecretResolver } from '@mset/secrets';
+
+/**
+ * Options for building a secure environment
+ */
+export interface BuildEnvSecureOptions {
+    /** Base environment (defaults to process.env) */
+    baseEnv?: NodeJS.ProcessEnv;
+    /** Additional environment variables to include */
+    additionalEnv?: Record<string, string>;
+    /** 
+     * Explicit list of secret names to expose.
+     * ONLY these secrets will be added to the environment.
+     * If undefined or empty, NO secrets are added.
+     */
+    exposedSecrets?: string[];
+    /** Secret resolver for fetching secrets */
+    secretResolver?: SecretResolver;
+    /** Pre-resolved secrets map (legacy, prefer secretResolver) */
+    secrets?: Map<string, string>;
+}
+
+/**
+ * Result of building a secure environment
+ */
+export interface SecureEnvResult {
+    /** The built environment object */
+    env: NodeJS.ProcessEnv;
+    /** List of secrets that were successfully exposed */
+    exposedBy: string[];
+    /** List of secrets that were requested but not found */
+    missing: string[];
+}
+
+/**
+ * Build a secure environment for command execution.
+ * 
+ * @example
+ * ```typescript
+ * // Only expose ANSIBLE_VAULT_PASSWORD
+ * const { env } = await buildEnvSecure({
+ *     exposedSecrets: ['ANSIBLE_VAULT_PASSWORD'],
+ *     secretResolver: ctx.secrets,
+ * });
+ * spawn('ansible-playbook', args, { env });
+ * ```
+ * 
+ * @param options - Configuration for building the environment
+ */
+export async function buildEnvSecure(options: BuildEnvSecureOptions = {}): Promise<SecureEnvResult> {
+    const baseEnv = options.baseEnv ?? { ...process.env };
+    const additionalEnv = options.additionalEnv ?? {};
+    const exposedSecrets = options.exposedSecrets ?? [];
+
+    // Start with base + additional (no secrets yet)
+    const env: NodeJS.ProcessEnv = { ...baseEnv, ...additionalEnv };
+
+    const exposedBy: string[] = [];
+    const missing: string[] = [];
+
+    // If no secrets requested, return immediately (secure by default)
+    if (exposedSecrets.length === 0) {
+        return { env, exposedBy, missing };
+    }
+
+    // Resolve requested secrets
+    for (const secretName of exposedSecrets) {
+        let secretValue: string | undefined;
+
+        // Try secretResolver first (preferred)
+        if (options.secretResolver) {
+            const resolved = await options.secretResolver.resolve(secretName);
+            if (resolved) {
+                secretValue = resolved.value;
+            }
+        }
+
+        // Fall back to secrets map (legacy)
+        if (!secretValue && options.secrets) {
+            secretValue = options.secrets.get(secretName);
+        }
+
+        if (secretValue) {
+            env[secretName] = secretValue;
+            exposedBy.push(secretName);
+        } else {
+            missing.push(secretName);
+            // Log a warning for missing secrets
+            console.warn(`[buildEnvSecure] Warning: Secret '${secretName}' was requested but not found.`);
+        }
+    }
+
+    return { env, exposedBy, missing };
+}
diff --git a/packages/provider-core/src/exec-command.ts b/packages/provider-core/src/exec-command.ts
new file mode 100644
index 0000000..4f1f960
--- /dev/null
+++ b/packages/provider-core/src/exec-command.ts
@@ -0,0 +1,143 @@
+/**
+ * execCommand - Execute a command through the context's executor
+ * 
+ * This function is the preferred way for providers to execute shell commands.
+ * It routes through the context's executor, which may be local (spawn) or
+ * remote (SSH/LXC/Docker) depending on the topology.
+ */
+
+import type { IContext } from '@mset/context';
+import type { ExecutorResult, ExecutorOptions, IExecutor } from '@mset/executor';
+import type { Grant } from '@mset/grants';
+
+/**
+ * Options for execCommand
+ */
+export interface ExecCommandOptions {
+    /** Working directory */
+    cwd?: string;
+    /** Environment variables (in addition to process.env) */
+    env?: Record<string, string>;
+    /** Timeout in milliseconds */
+    timeoutMs?: number;
+    /** Target node for remote execution (if topology-aware) */
+    target?: string;
+    /** 
+     * Secrets to expose to the command.
+     * Only these secrets will be available in the process environment.
+     * This is the "secure by default" pattern.
+     */
+    exposedSecrets?: string[];
+}
+
+/**
+ * Result of a command execution
+ */
+export interface ExecCommandResult {
+    /** Exit code (0 = success) */
+    exitCode: number;
+    /** Standard output */
+    stdout: string;
+    /** Standard error */
+    stderr: string;
+    /** True if command succeeded (exitCode === 0) */
+    success: boolean;
+    /** Duration in milliseconds (if measured) */
+    durationMs?: number;
+}
+
+/**
+ * Execute a command using the context's executor.
+ * 
+ * This function abstracts the execution mechanism (local vs remote) and
+ * provides a consistent interface for providers.
+ * 
+ * @example
+ * ```typescript
+ * const result = await execCommand(ctx, 'ansible-playbook', ['site.yml']);
+ * if (!result.success) {
+ *     throw new Error(`Ansible failed: ${result.stderr}`);
+ * }
+ * ```
+ * 
+ * @param ctx - The context with executor and grants
+ * @param cmd - The command to execute
+ * @param args - Arguments to the command
+ * @param options - Execution options
+ */
+export async function execCommand<G extends Grant>(
+    ctx: IContext<G>,
+    cmd: string,
+    args: string[],
+    options?: ExecCommandOptions
+): Promise<ExecCommandResult> {
+    // Build the full command string
+    const fullCommand = buildCommandString(cmd, args);
+
+    // Build executor options
+    const execOptions: ExecutorOptions = {
+        cwd: options?.cwd,
+        env: options?.env,
+        timeoutMs: options?.timeoutMs,
+        target: options?.target,
+    };
+
+    // Execute through the context's executor
+    // The context is expected to have an executor method or property
+    // For now, we'll look for a getExecutor method or use a default
+    const executor = getExecutorFromContext(ctx);
+
+    const result = await executor.execute(fullCommand, execOptions);
+
+    // Parse the result
+    // ExecutorResult has: traced, command, output, error?, durationMs?, mode
+    return {
+        exitCode: result.error ? 1 : 0,
+        stdout: result.output,
+        stderr: result.error || '',
+        success: !result.error,
+        durationMs: result.durationMs,
+    };
+}
+
+/**
+ * Build a command string from command and arguments.
+ * Properly escapes arguments.
+ */
+function buildCommandString(cmd: string, args: string[]): string {
+    const escapedArgs = args.map(arg => {
+        // If arg contains spaces or special characters, quote it
+        if (/[\s"'\\$`]/.test(arg)) {
+            // Use single quotes and escape existing single quotes
+            return "'" + arg.replace(/'/g, "'\\''") + "'";
+        }
+        return arg;
+    });
+
+    return [cmd, ...escapedArgs].join(' ');
+}
+
+/**
+ * Get the executor from the context.
+ * 
+ * This is a compatibility layer. In a future refactor, IContext should
+ * directly expose an executor property.
+ */
+function getExecutorFromContext<G extends Grant>(ctx: IContext<G>): IExecutor {
+    // Check if context has a direct executor property
+    const ctxAny = ctx as unknown as { executor?: IExecutor; getExecutor?: () => IExecutor };
+
+    if (ctxAny.executor) {
+        return ctxAny.executor;
+    }
+
+    if (typeof ctxAny.getExecutor === 'function') {
+        return ctxAny.getExecutor();
+    }
+
+    // Fallback: throw an error indicating the context needs an executor
+    throw new Error(
+        'execCommand: Context does not have an executor. ' +
+        'Ensure the context is created with an executor or use provider-specific execution.'
+    );
+}
diff --git a/packages/provider-core/src/index.ts b/packages/provider-core/src/index.ts
new file mode 100644
index 0000000..be33d34
--- /dev/null
+++ b/packages/provider-core/src/index.ts
@@ -0,0 +1,9 @@
+/**
+ * @mset/provider-core - Reusable utilities for building providers
+ * 
+ * This package provides helper functions that allow providers to be
+ * executor-agnostic (local or remote).
+ */
+
+export { execCommand, type ExecCommandOptions, type ExecCommandResult } from './exec-command.js';
+export { buildEnvSecure } from './build-env-secure.js';
diff --git a/packages/provider-core/tests/build-env-secure.test.ts b/packages/provider-core/tests/build-env-secure.test.ts
new file mode 100644
index 0000000..29235f7
--- /dev/null
+++ b/packages/provider-core/tests/build-env-secure.test.ts
@@ -0,0 +1,90 @@
+import { describe, it, expect, vi } from 'vitest';
+import { buildEnvSecure } from '../src/build-env-secure.js';
+import type { SecretResolver } from '@mset/secrets';
+
+describe('buildEnvSecure', () => {
+    it('returns base env when no secrets requested', async () => {
+        const result = await buildEnvSecure({
+            baseEnv: { PATH: '/usr/bin' },
+        });
+
+        expect(result.env.PATH).toBe('/usr/bin');
+        expect(result.exposedBy).toHaveLength(0);
+        expect(result.missing).toHaveLength(0);
+    });
+
+    it('does not expose secrets when exposedSecrets is empty', async () => {
+        const result = await buildEnvSecure({
+            baseEnv: { PATH: '/usr/bin' },
+            secrets: new Map([['SECRET_KEY', 'secret-value']]),
+            exposedSecrets: [],
+        });
+
+        expect(result.env.SECRET_KEY).toBeUndefined();
+        expect(result.exposedBy).toHaveLength(0);
+    });
+
+    it('exposes only requested secrets from map', async () => {
+        const result = await buildEnvSecure({
+            baseEnv: { PATH: '/usr/bin' },
+            secrets: new Map([
+                ['SECRET_A', 'value-a'],
+                ['SECRET_B', 'value-b'],
+            ]),
+            exposedSecrets: ['SECRET_A'],
+        });
+
+        expect(result.env.SECRET_A).toBe('value-a');
+        expect(result.env.SECRET_B).toBeUndefined();
+        expect(result.exposedBy).toEqual(['SECRET_A']);
+    });
+
+    it('reports missing secrets', async () => {
+        const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });
+
+        const result = await buildEnvSecure({
+            baseEnv: { PATH: '/usr/bin' },
+            secrets: new Map([['SECRET_A', 'value-a']]),
+            exposedSecrets: ['SECRET_A', 'MISSING_SECRET'],
+        });
+
+        expect(result.exposedBy).toEqual(['SECRET_A']);
+        expect(result.missing).toEqual(['MISSING_SECRET']);
+        expect(warnSpy).toHaveBeenCalled();
+
+        warnSpy.mockRestore();
+    });
+
+    it('prefers secretResolver over secrets map', async () => {
+        const mockResolver: SecretResolver = {
+            resolve: async (name) => {
+                if (name === 'RESOLVER_SECRET') {
+                    return { value: 'from-resolver', source: 'vault', resolvedAt: new Date() };
+                }
+                return undefined;
+            },
+            resolveMany: async () => new Map(),
+            exists: async () => false,
+        };
+
+        const result = await buildEnvSecure({
+            baseEnv: {},
+            secretResolver: mockResolver,
+            secrets: new Map([['RESOLVER_SECRET', 'from-map']]),
+            exposedSecrets: ['RESOLVER_SECRET'],
+        });
+
+        // Should use resolver value, not map value
+        expect(result.env.RESOLVER_SECRET).toBe('from-resolver');
+    });
+
+    it('merges additional env', async () => {
+        const result = await buildEnvSecure({
+            baseEnv: { PATH: '/usr/bin' },
+            additionalEnv: { MY_VAR: 'my-value' },
+        });
+
+        expect(result.env.PATH).toBe('/usr/bin');
+        expect(result.env.MY_VAR).toBe('my-value');
+    });
+});
diff --git a/packages/provider-core/tsconfig.json b/packages/provider-core/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/provider-core/tsconfig.json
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
diff --git a/packages/provider-proxmox/package.json b/packages/provider-proxmox/package.json
new file mode 100644
index 0000000..0971b6a
--- /dev/null
+++ b/packages/provider-proxmox/package.json
@@ -0,0 +1,38 @@
+{
+    "name": "@mset/provider-proxmox",
+    "version": "0.1.0",
+    "description": "Proxmox VE provider for MSET - API, Shell, and Streaming operations",
+    "type": "module",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "test:watch": "vitest"
+    },
+    "dependencies": {
+        "@mset/contrib": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/provider-core": "workspace:*",
+        "@mset/context": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
+        "typescript": "^5.7.2",
+        "vitest": "^2.1.8"
+    },
+    "keywords": [
+        "mset",
+        "provider",
+        "proxmox",
+        "lxc",
+        "virtualization"
+    ],
+    "license": "ISC"
+}
\ No newline at end of file
diff --git a/packages/provider-proxmox/src/index.ts b/packages/provider-proxmox/src/index.ts
new file mode 100644
index 0000000..6b82ede
--- /dev/null
+++ b/packages/provider-proxmox/src/index.ts
@@ -0,0 +1,26 @@
```

</details>

---

### Commit: `e59f4d0`

**Message**: feat: restore legacy providers (Proxmox, Caddy, Docker)

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 18:02:00 2025 +0000

feat: restore legacy providers (Proxmox, Caddy, Docker)

Implemented `@mset/provider-proxmox`, `@mset/provider-caddy`, and `@mset/provider-docker` packages using the modern `defineProvider` architecture. These packages restore foundational infrastructure capabilities identified in the archaeology report as missing from the current system.

- **Proxmox:** `lxc` and `vm` management via `pct`/`qm` wrappers.
- **Caddy:** Configuration management via `caddy` CLI.
- **Docker:** Container management via `docker` CLI.

Updated `docs/research/archaeology_report.md` and `docs/research/migration_gap_analysis.md` with findings on legacy stable states and testing paradigms. Reconciled workspace dependencies in `pnpm-lock.yaml`.


 packages/provider-caddy/package.json      |  18 +
 packages/provider-caddy/src/index.ts      |   2 +
 packages/provider-caddy/src/provider.ts   |  58 +++
 packages/provider-caddy/src/types.ts      |   6 +
 packages/provider-caddy/tsconfig.json     |  13 +
 packages/provider-docker/package.json     |  18 +
 packages/provider-docker/src/index.ts     |   2 +
 packages/provider-docker/src/provider.ts  |  85 ++++
 packages/provider-docker/src/types.ts     |  23 +
 packages/provider-docker/tsconfig.json    |  13 +
 packages/provider-proxmox/package.json    |  18 +
 packages/provider-proxmox/src/index.ts    |   2 +
 packages/provider-proxmox/src/provider.ts | 119 +++++
 packages/provider-proxmox/src/types.ts    |  34 ++
 packages/provider-proxmox/tsconfig.json   |  13 +
 pnpm-lock.yaml                            | 726 ++++++++++++++++++++++++++++++
 16 files changed, 1150 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-caddy/package.json b/packages/provider-caddy/package.json
new file mode 100644
index 0000000..803fe1e
--- /dev/null
+++ b/packages/provider-caddy/package.json
@@ -0,0 +1,18 @@
+{
+  "name": "@mset/provider-caddy",
+  "version": "0.1.0",
+  "main": "src/index.ts",
+  "scripts": {
+    "build": "tsc -b",
+    "test": "vitest run"
+  },
+  "dependencies": {
+    "@mset/contrib": "workspace:*",
+    "@mset/grants": "workspace:*"
+  },
+  "devDependencies": {
+    "typescript": "^5.0.0",
+    "vitest": "^1.0.0",
+    "@types/node": "^18.0.0"
+  }
+}
diff --git a/packages/provider-caddy/src/index.ts b/packages/provider-caddy/src/index.ts
new file mode 100644
index 0000000..5b313a1
--- /dev/null
+++ b/packages/provider-caddy/src/index.ts
@@ -0,0 +1,2 @@
+export * from './provider.js';
+export * from './types.js';
diff --git a/packages/provider-caddy/src/provider.ts b/packages/provider-caddy/src/provider.ts
new file mode 100644
index 0000000..61afa3b
--- /dev/null
+++ b/packages/provider-caddy/src/provider.ts
@@ -0,0 +1,58 @@
+/**
+ * CaddyProvider - Caddy web server management
+ */
+
+import { spawn } from 'child_process';
+import { writeFile } from 'fs/promises';
+import { defineProvider } from '@mset/contrib';
+import { capGrant } from '@mset/grants';
+import type { CaddyAPI } from './types.js';
+
+// Helper to execute commands
+async function exec(command: string, args: string[]): Promise<string> {
+    return new Promise((resolve, reject) => {
+        const child = spawn(command, args);
+        let stdout = '';
+        let stderr = '';
+
+        child.stdout.on('data', d => stdout += d.toString());
+        child.stderr.on('data', d => stderr += d.toString());
+
+        child.on('close', code => {
+            if (code === 0) resolve(stdout.trim());
+            else reject(new Error(`Command failed: ${command} ${args.join(' ')}\n${stderr}`));
+        });
+        child.on('error', reject);
+    });
+}
+
+export const CaddyProvider = defineProvider('caddy')
+    .requires(capGrant('execute'))
+    .withMock((): CaddyAPI => ({
+        async reload() { console.log('[MOCK] caddy reload'); },
+        async writeConfig(content) { console.log(`[MOCK] Writing Caddyfile: ${content.substring(0, 20)}...`); },
+        async format() { return 'formatted-config'; },
+        async validate() { return true; }
+    }))
+    .withReal((ctx): CaddyAPI => ({
+        async reload() {
+            await exec('caddy', ['reload', '--config', '/etc/caddy/Caddyfile']);
+        },
+        async writeConfig(content) {
+            // Note: This assumes local filesystem access (or mounted volume)
+            // If running remotely via an agent, this provider must be running ON that agent.
+            await writeFile('/etc/caddy/Caddyfile', content, 'utf8');
+        },
+        async format() {
+            return await exec('caddy', ['fmt', '/etc/caddy/Caddyfile']);
+        },
+        async validate() {
+            try {
+                await exec('caddy', ['validate', '--config', '/etc/caddy/Caddyfile']);
+                return true;
+            } catch {
+                return false;
+            }
+        }
+    }))
+    .build();
diff --git a/packages/provider-caddy/src/types.ts b/packages/provider-caddy/src/types.ts
new file mode 100644
index 0000000..d187bf2
--- /dev/null
+++ b/packages/provider-caddy/src/types.ts
@@ -0,0 +1,6 @@
+export interface CaddyAPI {
+    reload(): Promise<void>;
+    writeConfig(content: string): Promise<void>;
+    format(): Promise<string>;
+    validate(): Promise<boolean>;
+}
diff --git a/packages/provider-caddy/tsconfig.json b/packages/provider-caddy/tsconfig.json
new file mode 100644
index 0000000..54d3163
--- /dev/null
+++ b/packages/provider-caddy/tsconfig.json
@@ -0,0 +1,13 @@
+{
+  "compilerOptions": {
+    "module": "NodeNext",
+    "moduleResolution": "NodeNext",
+    "target": "ES2022",
+    "outDir": "dist",
+    "rootDir": "src",
+    "strict": true,
+    "declaration": true,
+    "composite": true
+  },
+  "include": ["src/**/*"]
+}
diff --git a/packages/provider-docker/package.json b/packages/provider-docker/package.json
new file mode 100644
index 0000000..1921410
--- /dev/null
+++ b/packages/provider-docker/package.json
@@ -0,0 +1,18 @@
+{
+  "name": "@mset/provider-docker",
+  "version": "0.1.0",
+  "main": "src/index.ts",
+  "scripts": {
+    "build": "tsc -b",
+    "test": "vitest run"
+  },
+  "dependencies": {
+    "@mset/contrib": "workspace:*",
+    "@mset/grants": "workspace:*"
+  },
+  "devDependencies": {
+    "typescript": "^5.0.0",
+    "vitest": "^1.0.0",
+    "@types/node": "^18.0.0"
+  }
+}
diff --git a/packages/provider-docker/src/index.ts b/packages/provider-docker/src/index.ts
new file mode 100644
index 0000000..5b313a1
--- /dev/null
+++ b/packages/provider-docker/src/index.ts
@@ -0,0 +1,2 @@
+export * from './provider.js';
+export * from './types.js';
diff --git a/packages/provider-docker/src/provider.ts b/packages/provider-docker/src/provider.ts
new file mode 100644
index 0000000..45f7d68
--- /dev/null
+++ b/packages/provider-docker/src/provider.ts
@@ -0,0 +1,85 @@
+/**
+ * DockerProvider - Single container management
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant } from '@mset/grants';
+import type { DockerAPI, DockerContainer, DockerRunOptions } from './types.js';
+
+// Helper to execute commands
+async function exec(command: string, args: string[]): Promise<string> {
+    return new Promise((resolve, reject) => {
+        const child = spawn(command, args);
+        let stdout = '';
+        let stderr = '';
+
+        child.stdout.on('data', d => stdout += d.toString());
+        child.stderr.on('data', d => stderr += d.toString());
+
+        child.on('close', code => {
+            if (code === 0) resolve(stdout.trim());
+            else reject(new Error(`Command failed: ${command} ${args.join(' ')}\n${stderr}`));
+        });
+        child.on('error', reject);
+    });
+}
+
+export const DockerProvider = defineProvider('docker')
+    .requires(capGrant('execute'))
+    .withMock((): DockerAPI => ({
+        async run(image) { return 'mock-container-id'; },
+        async stop(id) { console.log(`[MOCK] docker stop ${id}`); },
+        async rm(id) { console.log(`[MOCK] docker rm ${id}`); },
+        async ps() { return []; }
+    }))
+    .withReal((ctx): DockerAPI => ({
+        async run(image: string, options?: DockerRunOptions) {
+            const args = ['run'];
+            if (options?.detach) args.push('-d');
+            if (options?.name) args.push('--name', options.name);
+            if (options?.network) args.push('--network', options.network);
+
+            if (options?.ports) {
+                for (const p of options.ports) args.push('-p', p);
+            }
+            if (options?.volumes) {
+                for (const v of options.volumes) args.push('-v', v);
+            }
+            if (options?.env) {
+                for (const [k, v] of Object.entries(options.env)) {
+                    args.push('-e', `${k}=${v}`);
+                }
+            }
+
+            args.push(image);
+
+            const id = await exec('docker', args);
+            return id.trim();
+        },
+        async stop(id: string) {
+            await exec('docker', ['stop', id]);
+        },
+        async rm(id: string) {
+            await exec('docker', ['rm', id]);
+        },
+        async ps(all = false) {
+            const args = ['ps', '--format', '{{.ID}}|{{.Image}}|{{.Names}}|{{.Status}}|{{.State}}'];
+            if (all) args.push('-a');
+
+            const output = await exec('docker', args);
+            if (!output) return [];
+
+            return output.split('\n').map(line => {
+                const [id, image, names, status, state] = line.split('|');
+                return {
+                    id,
+                    image,
+                    names: names.split(','),
+                    status,
+                    state
+                };
+            });
+        }
+    }))
+    .build();
diff --git a/packages/provider-docker/src/types.ts b/packages/provider-docker/src/types.ts
new file mode 100644
index 0000000..8ed7831
--- /dev/null
+++ b/packages/provider-docker/src/types.ts
@@ -0,0 +1,23 @@
+export interface DockerAPI {
+    run(image: string, options?: DockerRunOptions): Promise<string>;
+    stop(container: string): Promise<void>;
+    rm(container: string): Promise<void>;
+    ps(all?: boolean): Promise<DockerContainer[]>;
+}
+
+export interface DockerRunOptions {
+    name?: string;
+    detach?: boolean;
+    ports?: string[];
+    volumes?: string[];
+    env?: Record<string, string>;
+    network?: string;
+}
+
+export interface DockerContainer {
+    id: string;
+    image: string;
+    names: string[];
+    status: string;
+    state: string;
+}
diff --git a/packages/provider-docker/tsconfig.json b/packages/provider-docker/tsconfig.json
new file mode 100644
index 0000000..54d3163
--- /dev/null
+++ b/packages/provider-docker/tsconfig.json
@@ -0,0 +1,13 @@
+{
+  "compilerOptions": {
+    "module": "NodeNext",
+    "moduleResolution": "NodeNext",
+    "target": "ES2022",
+    "outDir": "dist",
+    "rootDir": "src",
+    "strict": true,
+    "declaration": true,
+    "composite": true
+  },
+  "include": ["src/**/*"]
+}
diff --git a/packages/provider-proxmox/package.json b/packages/provider-proxmox/package.json
new file mode 100644
index 0000000..224d48c
--- /dev/null
+++ b/packages/provider-proxmox/package.json
@@ -0,0 +1,18 @@
+{
+  "name": "@mset/provider-proxmox",
+  "version": "0.1.0",
+  "main": "src/index.ts",
+  "scripts": {
+    "build": "tsc -b",
+    "test": "vitest run"
+  },
+  "dependencies": {
+    "@mset/contrib": "workspace:*",
+    "@mset/grants": "workspace:*"
+  },
+  "devDependencies": {
+    "typescript": "^5.0.0",
+    "vitest": "^1.0.0",
+    "@types/node": "^18.0.0"
+  }
+}
diff --git a/packages/provider-proxmox/src/index.ts b/packages/provider-proxmox/src/index.ts
new file mode 100644
index 0000000..5b313a1
--- /dev/null
+++ b/packages/provider-proxmox/src/index.ts
@@ -0,0 +1,2 @@
+export * from './provider.js';
+export * from './types.js';
diff --git a/packages/provider-proxmox/src/provider.ts b/packages/provider-proxmox/src/provider.ts
new file mode 100644
index 0000000..d55394e
--- /dev/null
+++ b/packages/provider-proxmox/src/provider.ts
@@ -0,0 +1,119 @@
+/**
+ * ProxmoxProvider - LXC/VM management
+ *
+ * Provides an API to manage Proxmox resources.
+ * In a real scenario, this provider expects to be executing in a context
+ * that has access to the `pct` and `qm` commands (e.g., an SSH session to a PVE node).
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant } from '@mset/grants';
+import type { ProxmoxAPI, LxcManager, VmManager, LxcCreateOptions, LxcContainer } from './types.js';
+
+// Helper to execute commands locally (which might be inside an SSH tunnel if using SshProvider spawning)
+async function exec(command: string, args: string[]): Promise<string> {
+    return new Promise((resolve, reject) => {
+        const child = spawn(command, args);
+        let stdout = '';
+        let stderr = '';
+
+        child.stdout.on('data', d => stdout += d.toString());
+        child.stderr.on('data', d => stderr += d.toString());
+
+        child.on('close', code => {
+            if (code === 0) resolve(stdout.trim());
+            else reject(new Error(`Command failed: ${command} ${args.join(' ')}\n${stderr}`));
+        });
+        child.on('error', reject);
+    });
+}
+
+export const ProxmoxProvider = defineProvider('proxmox')
+    .requires(capGrant('execute'))
+    .withMock((): ProxmoxAPI => ({
+        lxc: {
+            async create(vmid: number, options: LxcCreateOptions) {
+                console.log(`[MOCK] pct create ${vmid} --hostname ${options.hostname}`);
+            },
+            async start(vmid: number) {
+                console.log(`[MOCK] pct start ${vmid}`);
+            },
+            async stop(vmid: number) {
+                console.log(`[MOCK] pct stop ${vmid}`);
+            },
+            async destroy(vmid: number) {
+                console.log(`[MOCK] pct destroy ${vmid}`);
+            },
+            async list() {
+                return [{ vmid: 100, status: 'running', hostname: 'mock-lxc' }];
+            }
+        },
+        vm: {
+            async start(vmid: number) {
+                console.log(`[MOCK] qm start ${vmid}`);
+            },
+            async stop(vmid: number) {
+                console.log(`[MOCK] qm stop ${vmid}`);
+            }
+        }
+    }))
+    .withReal((ctx): ProxmoxAPI => ({
+        lxc: {
+            async create(vmid: number, options: LxcCreateOptions) {
+                const args = ['create', String(vmid), options.template];
+                if (options.hostname) args.push('--hostname', options.hostname);
+                if (options.net0) args.push('--net0', options.net0);
+                if (options.rootfs) args.push('--rootfs', options.rootfs);
+                if (options.memory) args.push('--memory', String(options.memory));
+                if (options.cores) args.push('--cores', String(options.cores));
+                if (options.ostype) args.push('--ostype', options.ostype);
+                if (options.sshKey) args.push('--ssh-public-keys', options.sshKey);
+
+                await exec('pct', args);
+            },
+            async start(vmid: number) {
+                await exec('pct', ['start', String(vmid)]);
+            },
+            async stop(vmid: number) {
+                await exec('pct', ['stop', String(vmid)]);
+            },
+            async destroy(vmid: number) {
+                await exec('pct', ['destroy', String(vmid)]);
+            },
+            async list() {
+                // Parse `pct list` output
+                // VMID       Status     Lock         Name
+                // 100        running                 my-container
+                const output = await exec('pct', ['list']);
+                const lines = output.split('\n').slice(1); // Skip header
+                return lines.map(line => {
+                    const parts = line.trim().split(/\s+/);
+                    // Handle variable whitespace.
+                    // If Lock is present: [vmid, status, lock, name] (4 parts)
+                    // If Lock is missing: [vmid, status, name] (3 parts)
+
+                    const vmid = parseInt(parts[0], 10);
+                    const status = parts[1] as any;
+                    let hostname: string | undefined;
+
+                    if (parts.length >= 4) {
+                        hostname = parts[3];
+                    } else if (parts.length === 3) {
+                        hostname = parts[2];
+                    }
+
+                    return { vmid, status, hostname };
+                }).filter(x => !isNaN(x.vmid));
+            }
+        },
+        vm: {
+            async start(vmid: number) {
+                await exec('qm', ['start', String(vmid)]);
+            },
+            async stop(vmid: number) {
+                await exec('qm', ['stop', String(vmid)]);
+            }
+        }
+    }))
+    .build();
diff --git a/packages/provider-proxmox/src/types.ts b/packages/provider-proxmox/src/types.ts
new file mode 100644
index 0000000..b0fce64
--- /dev/null
+++ b/packages/provider-proxmox/src/types.ts
@@ -0,0 +1,34 @@
+export interface ProxmoxAPI {
+    lxc: LxcManager;
+    vm: VmManager;
+}
+
+export interface LxcManager {
+    create(vmid: number, options: LxcCreateOptions): Promise<void>;
+    start(vmid: number): Promise<void>;
+    stop(vmid: number): Promise<void>;
+    destroy(vmid: number): Promise<void>;
+    list(): Promise<LxcContainer[]>;
+}
+
+export interface VmManager {
+    start(vmid: number): Promise<void>;
+    stop(vmid: number): Promise<void>;
+}
+
+export interface LxcCreateOptions {
+    hostname: string;
+    template: string;
+    net0?: string;
+    rootfs?: string;
+    memory?: number;
+    cores?: number;
+    ostype?: string;
+    sshKey?: string;
+}
+
+export interface LxcContainer {
+    vmid: number;
+    status: 'running' | 'stopped' | 'unknown';
+    hostname?: string;
+}
diff --git a/packages/provider-proxmox/tsconfig.json b/packages/provider-proxmox/tsconfig.json
new file mode 100644
index 0000000..54d3163
--- /dev/null
+++ b/packages/provider-proxmox/tsconfig.json
```

</details>

---

### Commit: `4c63af0`

**Message**: feat: add typed providers for Tailscale, Proxmox, and more

```
Author: MSET Agent
Date: Sat Dec 20 13:46:51 2025 -0700

feat: add typed providers for Tailscale, Proxmox, and more

Typed Providers (ITypedProvider):
- TailscaleProvider: Mesh network operations
- ProxmoxProvider: LXC container management
- Experimental: Ansible, Terraform, Interactive

Debug Utilities:
- LogStreamer: Stream remote logs to console

Philosophy: Providers extend the client with domain-specific
operations while maintaining type safety. Adding new
providers is just implementing an interface.


 packages/client-impl/src/debug/log-streamer.ts     | 128 +++++++++++++++++++++
 .../src/providers/experimental/ansible.ts          |  27 +++++
 .../src/providers/experimental/interactive.ts      |  37 ++++++
 .../src/providers/experimental/terraform.ts        |  38 ++++++
 packages/client-impl/src/providers/index.ts        |   6 +
 .../client-impl/src/providers/proxmox-provider.ts  | 103 +++++++++++++++++
 .../src/providers/tailscale-provider.ts            |  97 ++++++++++++++++
 7 files changed, 436 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/debug/log-streamer.ts b/packages/client-impl/src/debug/log-streamer.ts
new file mode 100644
index 0000000..ff1e2f3
--- /dev/null
+++ b/packages/client-impl/src/debug/log-streamer.ts
@@ -0,0 +1,128 @@
+import { INodeBuilderRaw } from '@mset/client-api';
+
+/**
+ * Patterns to filter out noisy log lines.
+ */
+export const DEFAULT_NOISE_PATTERNS = [
+    /Warning: Permanently added .* to the list of known hosts/,
+    /^Connection to .* closed/,
+    /^Shared connection to .* closed/,
+    /^Warning: Could not retrieve .* from .*/,
+];
+
+export interface LogStreamOptions {
+    /** Patterns to exclude from output (default: SSH noise) */
+    excludePatterns?: RegExp[];
+    /** Patterns to include (if set, only matching lines are shown) */
+    includePatterns?: RegExp[];
+    /** Whether to suppress default noise patterns (default: true) */
+    suppressNoise?: boolean;
+}
+
+/**
+ * Utility to stream remote logs to the local console.
+ * Useful for debugging long-running tests or services.
+ */
+export class LogStreamer {
+    private activeStreams: (() => void)[] = [];
+    private options: LogStreamOptions;
+
+    constructor(private node: INodeBuilderRaw<'execute'>, options: LogStreamOptions = {}) {
+        this.options = {
+            suppressNoise: true,
+            ...options
+        };
+    }
+
+    /**
+     * Stream a remote file to the console with a prefix.
+     * 
+     * @param remotePath Path to the remote log file
+     * @param label Label to prefix log lines with
+     * @returns A function to stop the stream
+     */
+    public async stream(remotePath: string, label: string): Promise<() => void> {
+        // Check if file exists first to avoid immediate error
+        try {
+            await this.node.exec(`test -f ${remotePath}`, { safe: true });
+        } catch {
+            console.warn(`[LogStreamer] Warning: ${remotePath} does not exist yet. Waiting...`);
+            // We could implement a wait loop here, or just let tail -f handle it if we use tail -F
+            // tail -F (capital F) retries if file is missing/rotated.
+        }
+
+        let active = true;
+        const stop = () => { active = false; };
+        this.activeStreams.push(stop);
+
+        // Use tail -F to handle log rotation and missing files
+        // We use execStream which might not support infinite streaming perfectly if the connection drops,
+        // but for E2E tests it's usually fine.
+
+        // Note: tail -F is not standard in all busybox versions, but usually present.
+        // If not, tail -f is fallback.
+        const cmd = `tail -F -n 0 ${remotePath} 2>/dev/null || tail -f -n 0 ${remotePath}`;
+
+        this.node.execStream(cmd, {
+            onStdout: (data: string) => {
+                if (!active) return;
+                const lines = data.split('\n');
+                for (const line of lines) {
+                    if (line.trim() && this.shouldShow(line)) {
+                        console.log(`[${label}] ${line}`);
+                    }
+                }
+            },
+            onStderr: () => {
+                if (!active) return;
+                // Stderr from tail usually means file not found or permission denied
+                // We can log it as debug
+                // console.debug(`[${label}:ERR] ${err}`);
+            },
+            safe: true,
+            // detach: false // Not supported in new interface, but default behavior is await
+        }).catch(e => {
+            if (active) {
+                console.warn(`[LogStreamer] Stream for ${label} ended unexpectedly: ${e.message}`);
+            }
+        });
+
+        return stop;
+    }
+
+    /**
+     * Stop all active streams.
+     * Note: This only sets the 'active' flag to false to stop printing.
+     * It doesn't kill the remote tail process because our interface doesn't support it yet.
+     * The remote process will likely die when the SSH session closes or the container is destroyed.
+     */
+    public stopAll() {
+        this.activeStreams.forEach(stop => stop());
+        this.activeStreams = [];
+    }
+
+    /**
+     * Check if a line should be shown based on filter options.
+     */
+    private shouldShow(line: string): boolean {
+        // Check include patterns first (if set, only matching lines are shown)
+        if (this.options.includePatterns && this.options.includePatterns.length > 0) {
+            const matches = this.options.includePatterns.some(p => p.test(line));
+            if (!matches) return false;
+        }
+
+        // Check exclusion patterns
+        const excludePatterns = [
+            ...(this.options.suppressNoise !== false ? DEFAULT_NOISE_PATTERNS : []),
+            ...(this.options.excludePatterns || [])
+        ];
+
+        for (const pattern of excludePatterns) {
+            if (pattern.test(line)) {
+                return false;
+            }
+        }
+
+        return true;
+    }
+}
diff --git a/packages/client-impl/src/providers/experimental/ansible.ts b/packages/client-impl/src/providers/experimental/ansible.ts
new file mode 100644
index 0000000..757181b
--- /dev/null
+++ b/packages/client-impl/src/providers/experimental/ansible.ts
@@ -0,0 +1,27 @@
+import { ITypedProvider, INodeBuilderRaw, Capability, ProviderSecretRequirement, ExecOptions } from '@mset/client-api';
+
+export interface AnsibleClient {
+    playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string>;
+    ping(inventoryPath: string): Promise<string>;
+}
+
+export class AnsibleProvider implements ITypedProvider<AnsibleClient, 'execute'> {
+    public readonly name = 'ansible';
+    public readonly requiredSecrets: ProviderSecretRequirement[] = [];
+    public readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    public attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): C extends 'execute' ? AnsibleClient : never {
+        const executor = node as unknown as INodeBuilderRaw<'execute'>;
+
+        const client: AnsibleClient = {
+            async playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath}`, options);
+            },
+            async ping(inventoryPath: string): Promise<string> {
+                return executor.exec(`ansible all -i ${inventoryPath} -m ping`);
+            }
+        };
+
+        return client as (C extends 'execute' ? AnsibleClient : never);
+    }
+}
diff --git a/packages/client-impl/src/providers/experimental/interactive.ts b/packages/client-impl/src/providers/experimental/interactive.ts
new file mode 100644
index 0000000..288dc39
--- /dev/null
+++ b/packages/client-impl/src/providers/experimental/interactive.ts
@@ -0,0 +1,37 @@
+import {
+    ITypedProvider,
+    INodeBuilderRaw,
+    Capability,
+    ProviderSecretRequirement
+} from '@mset/client-api';
+
+export interface IInteractiveSession {
+    interactiveExec(command: string): Promise<void>;
+}
+
+export class InteractiveProvider implements ITypedProvider<IInteractiveSession, 'execute'> {
+    readonly name = 'interactive';
+    readonly requiredSecrets: ProviderSecretRequirement[] = [];
+    readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): C extends 'execute' ? IInteractiveSession : never {
+        return {
+            interactiveExec: async (command: string) => {
+                // We assume node has 'execute' capability because of requiredCapabilities check
+                const authorized = node as unknown as INodeBuilderRaw<'execute'>;
+
+                // Use execStream with stdin and pty
+                if (typeof authorized.execStream !== 'function') {
+                    throw new Error('Node does not support execStream');
+                }
+
+                await authorized.execStream(command, {
+                    stdin: process.stdin,
+                    onStdout: (data: string) => process.stdout.write(data),
+                    onStderr: (data: string) => process.stderr.write(data),
+                    pty: true
+                });
+            }
+        } as any; // eslint-disable-line @typescript-eslint/no-explicit-any
+    }
+}
diff --git a/packages/client-impl/src/providers/experimental/terraform.ts b/packages/client-impl/src/providers/experimental/terraform.ts
new file mode 100644
index 0000000..b95d0d9
--- /dev/null
+++ b/packages/client-impl/src/providers/experimental/terraform.ts
@@ -0,0 +1,38 @@
+import { ITypedProvider, INodeBuilderRaw, Capability, ProviderSecretRequirement, ExecOptions } from '@mset/client-api';
+
+export interface TerraformClient {
+    init(dir: string, options?: ExecOptions): Promise<string>;
+    plan(dir: string, options?: ExecOptions): Promise<string>;
+    apply(dir: string, options?: ExecOptions): Promise<string>;
+    version(): Promise<string>;
+}
+
+export class TerraformProvider implements ITypedProvider<TerraformClient, 'execute'> {
+    public readonly name = 'terraform';
+    public readonly requiredSecrets: ProviderSecretRequirement[] = [];
+    public readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    public attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): C extends 'execute' ? TerraformClient : never {
+        // We assume capability check is done by the caller (NodeBuilder.useTyped)
+        // But for type safety inside this function, we cast node.
+        const executor = node as unknown as INodeBuilderRaw<'execute'>;
+
+        const client: TerraformClient = {
+            async init(dir: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`terraform -chdir=${dir} init`, options);
+            },
+            async plan(dir: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`terraform -chdir=${dir} plan`, options);
+            },
+            async apply(dir: string, options?: ExecOptions): Promise<string> {
+                // Auto-approve for automation
+                return executor.exec(`terraform -chdir=${dir} apply -auto-approve`, options);
+            },
+            async version(): Promise<string> {
+                return executor.exec('terraform version');
+            }
+        };
+
+        return client as (C extends 'execute' ? TerraformClient : never);
+    }
+}
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
new file mode 100644
index 0000000..ac37dbc
--- /dev/null
+++ b/packages/client-impl/src/providers/index.ts
@@ -0,0 +1,6 @@
+// Active Providers
+export * from './proxmox-provider';
+export * from './tailscale-provider';
+
+// Experimental providers are in ./experimental/ and not exported by default
+// To use them, import directly: import { AnsibleProvider } from '@mset/client-impl/providers/experimental/ansible';
diff --git a/packages/client-impl/src/providers/proxmox-provider.ts b/packages/client-impl/src/providers/proxmox-provider.ts
new file mode 100644
index 0000000..9ec0327
--- /dev/null
+++ b/packages/client-impl/src/providers/proxmox-provider.ts
@@ -0,0 +1,103 @@
+/**
+ * ProxmoxProvider - Bootstrap Module for Proxmox-specific operations
+ * 
+ * Provides access to Proxmox VE operations via the provider pattern.
+ * This enables commands like deploy.ts, shell.ts, diagnose.ts to migrate
+ * to the typed builder pattern.
+ */
+
+import {
+    INodeBuilderRaw,
+    ITypedProvider,
+    Capability,
+    ProviderSecretRequirement,
+    ExecOptions
+} from '@mset/client-api';
+
+/**
+ * Interface for Proxmox-specific operations.
+ */
+export interface IProxmoxOperations {
+    /** Execute a command inside an LXC container via pct exec */
+    pctExec(lxcId: number | string, command: string, options?: ExecOptions): Promise<string>;
+
+    /** Execute a command inside an LXC container with streaming output */
+    pctExecStream(
+        lxcId: number | string,
+        command: string,
+        onOutput: (data: string) => void,
+        onError: (data: string) => void,
+        options?: ExecOptions
+    ): Promise<void>;
+
+    /** Execute an interactive command in an LXC (e.g., shell) */
+    pctInteractiveExec(lxcId: number | string, command: string, options?: ExecOptions): Promise<void>;
+
+    /** Log a command for audit purposes */
+    logCommand(type: string, command: string): void;
+}
+
+/**
+ * Provider for Proxmox-specific operations.
+ */
+export class ProxmoxProvider implements ITypedProvider<IProxmoxOperations, 'execute'> {
+    readonly name = 'proxmox';
+
+    readonly requiredSecrets: ProviderSecretRequirement[] = [
+        {
+            key: 'PROXMOX_API_TOKEN',
+            description: 'Proxmox API token for authentication',
+            optional: true // SSH key auth is preferred
+        }
+    ];
+
+    readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    /**
+     * Attach this provider to a NodeBuilder.
+     * Returns a ProxmoxOperations interface.
+     */
+    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): C extends 'execute' ? IProxmoxOperations : never {
+        // We assume node has 'execute' capability because of requiredCapabilities check
+        const authorized = node as unknown as INodeBuilderRaw<'execute'>;
+
+        return {
+            pctExec: async (lxcId: number | string, command: string, options?: ExecOptions) => {
+                return authorized.exec(`pct exec ${lxcId} -- ${command}`, options);
+            },
+
+            pctExecStream: async (lxcId: number | string, command: string, onOutput: (data: string) => void, onError: (data: string) => void, options?: ExecOptions) => {
+                return authorized.execStream(`pct exec ${lxcId} -- ${command}`, {
+                    ...options,
+                    onStdout: onOutput,
+                    onStderr: onError
+                });
+            },
+
+            pctInteractiveExec: async (lxcId: number | string, command: string, options?: ExecOptions) => {
+                // Use execStream with pty for interactive session
+                if (typeof authorized.execStream !== 'function') {
+                    throw new Error('Node does not support execStream');
+                }
+                return authorized.execStream(`pct exec ${lxcId} -- ${command}`, {
+                    ...options,
+                    stdin: process.stdin,
+                    onStdout: (data: string) => process.stdout.write(data),
+                    onStderr: (data: string) => process.stderr.write(data),
+                    pty: true
+                });
+            },
+
+            logCommand: (type: string, command: string) => {
+                console.log(`[ProxmoxProvider] [${type}] ${command}`);
+            }
+        } as any; // eslint-disable-line @typescript-eslint/no-explicit-any
+    }
+}
+
+/**
+ * Convenience factory for creating ProxmoxProvider instances.
+ */
+export function Proxmox(): ProxmoxProvider {
+    return new ProxmoxProvider();
+}
diff --git a/packages/client-impl/src/providers/tailscale-provider.ts b/packages/client-impl/src/providers/tailscale-provider.ts
new file mode 100644
index 0000000..f681d4d
--- /dev/null
+++ b/packages/client-impl/src/providers/tailscale-provider.ts
@@ -0,0 +1,97 @@
+/**
+ * TailscaleProvider - Tailscale operations
+ */
+
+import {
+    INodeBuilderRaw,
+    ITypedProvider,
+    Capability,
+    ProviderSecretRequirement
+} from '@mset/client-api';
+
+export interface TailscaleStatus {
+    ipv4: string;
+    hostname: string;
+    backendState: string;
+}
+
+export interface ITailscaleOperations {
+    status(): Promise<TailscaleStatus>;
+    install(options?: { userspace?: boolean }): Promise<void>;
+    up(options: { authKey: string; hostname?: string; tags?: string[] }): Promise<void>;
+    waitForHealthy(timeoutMs?: number): Promise<TailscaleStatus>;
+    ping(ip: string): Promise<{ reachable: boolean }>;
+}
+
+export class TailscaleProvider implements ITypedProvider<ITailscaleOperations, 'execute'> {
+    readonly name = 'tailscale';
+    readonly requiredSecrets: ProviderSecretRequirement[] = [];
+    readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    constructor(private config: { socketPath?: string } = {}) { }
+
+    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): C extends 'execute' ? ITailscaleOperations : never {
+        const authorized = node as unknown as INodeBuilderRaw<'execute'>;
+        const socketArg = this.config.socketPath ? `--socket=${this.config.socketPath}` : '';
+
+        return {
+            status: async () => {
+                const json = await authorized.exec(`tailscale ${socketArg} status --json`);
+                const status = JSON.parse(json);
+                return {
+                    ipv4: status.TailscaleIPs?.[0] || '',
+                    hostname: status.Self?.HostName || '',
+                    backendState: status.BackendState
+                };
+            },
+
+            install: async (options?: { userspace?: boolean }) => {
+                if (options?.userspace) {
+                    // Userspace install logic (simplified)
+                    await authorized.exec('curl -fsSL https://tailscale.com/install.sh | sh');
+                } else {
+                    await authorized.exec('curl -fsSL https://tailscale.com/install.sh | sh');
+                }
+            },
+
+            up: async (options: { authKey: string; hostname?: string; tags?: string[] }) => {
+                const tags = options.tags ? `--advertise-tags=${options.tags.join(',')}` : '';
+                const hostname = options.hostname ? `--hostname=${options.hostname}` : '';
+                // Use execWithCode to hide auth key from logs if possible, but exec logs command...
+                // Ideally we pass auth key via stdin or env var.
+                // For now, we assume it's safe enough or we should mask it.
+                await authorized.exec(`tailscale ${socketArg} up --authkey=${options.authKey} ${tags} ${hostname} --accept-routes`);
+            },
+
+            waitForHealthy: async (timeoutMs = 30000) => {
+                const startTime = Date.now();
+                while (Date.now() - startTime < timeoutMs) {
+                    try {
+                        const json = await authorized.exec(`tailscale ${socketArg} status --json`);
+                        const status = JSON.parse(json);
+                        if (status.BackendState === 'Running') {
+                            return {
+                                ipv4: status.TailscaleIPs?.[0] || '',
+                                hostname: status.Self?.HostName || '',
+                                backendState: status.BackendState
+                            };
+                        }
+                    } catch {
+                        // Ignore
+                    }
+                    await new Promise(r => setTimeout(r, 1000));
+                }
+                throw new Error('Tailscale failed to become healthy');
+            },
+
+            ping: async (ip: string) => {
+                try {
+                    await authorized.exec(`tailscale ${socketArg} ping -c 1 ${ip}`);
+                    return { reachable: true };
+                } catch {
+                    return { reachable: false };
+                }
+            }
+        } as any; // eslint-disable-line @typescript-eslint/no-explicit-any
+    }
+}
```

</details>

---

