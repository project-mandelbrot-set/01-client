# Archaeology Review: provider-terraform

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-terraform` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-terraform-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-terraform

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-terraform`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-terraform`

```
99b8a81 feat: add topology emission to Proxmox and Terraform providers
0fd2882 feat(infra): add Terraform module for K3s-ready LXC containers
a6f807f docs(provider-terraform): add comprehensive Infrastructure as Code guide
01ea758 feat: Add Kubernetes and Terraform providers (P0 complete)
6a3c3d9 feat(experiments): add Terraform provider + delete docker-compose from main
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

### Commit: `a6f807f`

**Message**: docs(provider-terraform): add comprehensive Infrastructure as Code guide

```
Author: Shadow Runner
Date: Tue Dec 30 22:33:34 2025 -0700

docs(provider-terraform): add comprehensive Infrastructure as Code guide

Create exceptional README for @mset/provider-terraform:

Why This Provider:
- Type-safe Terraform wrapper
- Variable and target handling
- Workspace management
- Mock outputs for testing

TerraformAPI Interface:
- init: Initialize with backend config
- plan: Generate with vars/targets/out file
- apply: With autoApprove, planFile, vars, targets
- destroy: With safety options
- output: Get outputs as JSON
- show: Display current state
- validate: Check configuration
- fmt: Format with check/recursive
- version: Get Terraform version
- import: Import existing resources
- workspaceList: List workspaces
- workspaceSelect: Switch workspace

Options Types:
- TerraformInitOptions (reconfigure, backendConfig, upgrade)
- TerraformPlanOptions (out, vars, varFiles, targets)
- TerraformApplyOptions (autoApprove, planFile, vars, varFiles, targets)
- TerraformDestroyOptions (autoApprove, vars, varFiles, targets)

Mock Implementation:
- Realistic init/plan/apply/destroy output
- Mock workspace list
- Mock output JSON

Patterns:
- Safe deployment pipeline
- Multi-environment deployment
- Targeted resource update
- Destroy with safety check
- Infrastructure import flow
- CI/CD integration

Pitfalls:
- Platform grant required
- autoApprove danger
- planFile ignores other options
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-terraform/README.md b/packages/providers/provider-terraform/README.md
new file mode 100644
index 0000000..e29fdfa
--- /dev/null
+++ b/packages/providers/provider-terraform/README.md
@@ -0,0 +1,799 @@
+# @mset/provider-terraform
+
+> **Infrastructure as Code with Terraform**
+
+The Terraform provider delivers a **complete interface** for managing infrastructure using HashiCorp Terraform. It wraps all common Terraform commands with type-safe options, variable handling, and workspace management.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The TerraformProvider](#the-terraformprovider)
+- [TerraformAPI Interface](#terraformapi-interface)
+- [Initialization](#initialization)
+- [Planning & Applying](#planning--applying)
+- [Destroying Infrastructure](#destroying-infrastructure)
+- [Outputs & State](#outputs--state)
+- [Validation & Formatting](#validation--formatting)
+- [Workspaces](#workspaces)
+- [Importing Resources](#importing-resources)
+- [Mock Implementation](#mock-implementation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Terraform is the industry standard for Infrastructure as Code. This provider gives you:
+
+| Feature | Benefit |
+|---------|---------|
+| **Type-safe options** | IDE autocomplete for all flags |
+| **Variable handling** | -var and -var-file support |
+| **Target support** | Deploy specific resources |
+| **Workspace management** | Multi-environment support |
+| **Mock support** | Realistic output for testing |
+
+```typescript
+const tf = TerraformProvider.attach(ctx);
+
+// Initialize and apply
+await tf.init('./infra');
+await tf.apply('./infra', { autoApprove: true });
+
+// Get outputs
+const outputs = await tf.output('./infra');
+console.log(JSON.parse(outputs));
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
+import { TerraformProvider } from '@mset/provider-terraform';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(platGrant('linux'));
+
+const tf = TerraformProvider.attach(ctx);
+
+// Initialize
+await tf.init('./infra');
+
+// Plan
+const plan = await tf.plan('./infra');
+console.log(plan);
+
+// Apply
+await tf.apply('./infra', { autoApprove: true });
+```
+
+### Full Deployment Flow
+
+```typescript
+// 1. Initialize with backend config
+await tf.init('./infra', {
+    backendConfig: {
+        bucket: 'my-tf-state',
+        key: 'prod/terraform.tfstate',
+    },
+});
+
+// 2. Validate
+await tf.validate('./infra');
+
+// 3. Plan and save
+await tf.plan('./infra', {
+    out: 'tfplan',
+    vars: { environment: 'production' },
+});
+
+// 4. Apply saved plan
+await tf.apply('./infra', { planFile: 'tfplan' });
+
+// 5. Get outputs
+const outputs = await tf.output('./infra');
+```
+
+---
+
+## The TerraformProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const TerraformProvider = defineProvider('terraform')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withMock((): TerraformAPI => ({ ... }))
+    .withReal((ctx): TerraformAPI => ({ ... }))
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
+## TerraformAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface TerraformAPI {
+    // Core Operations
+    init(dir: string, options?: TerraformInitOptions): Promise<string>;
+    plan(dir: string, options?: TerraformPlanOptions): Promise<string>;
+    apply(dir: string, options?: TerraformApplyOptions): Promise<string>;
+    destroy(dir: string, options?: TerraformDestroyOptions): Promise<string>;
+    
+    // State & Outputs
+    output(dir: string, name?: string): Promise<string>;
+    show(dir: string): Promise<string>;
+    
+    // Validation & Formatting
+    validate(dir: string): Promise<string>;
+    fmt(dir: string, options?): Promise<string>;
+    version(): Promise<string>;
+    
+    // Workspaces
+    workspaceList(dir: string): Promise<string>;
+    workspaceSelect(dir: string, name: string): Promise<string>;
+    
+    // Import
+    import(dir: string, address: string, id: string): Promise<string>;
+}
+```
+
+**Note**: All methods use `-chdir=<dir>` to operate in the specified directory.
+
+---
+
+## Initialization
+
+### init
+
+Initialize Terraform working directory:
+
+```typescript
+// Basic init
+await tf.init('./infra');
+
+// Reconfigure backend
+await tf.init('./infra', { reconfigure: true });
+
+// Upgrade providers
+await tf.init('./infra', { upgrade: true });
+
+// With backend configuration
+await tf.init('./infra', {
+    backendConfig: {
+        bucket: 'terraform-state',
+        key: 'prod/state.tfstate',
+        region: 'us-west-2',
+    },
+});
+```
+
+### TerraformInitOptions
+
+```typescript
+interface TerraformInitOptions {
+    reconfigure?: boolean;                    // -reconfigure
+    backendConfig?: Record<string, string>;   // -backend-config="key=value"
+    upgrade?: boolean;                        // -upgrade
+}
+```
+
+---
+
+## Planning & Applying
+
+### plan
+
+Generate execution plan:
+
+```typescript
+// Basic plan
+const output = await tf.plan('./infra');
+console.log(output);
+
+// Save plan to file
+await tf.plan('./infra', { out: 'tfplan' });
+
+// With variables
+await tf.plan('./infra', {
+    vars: { environment: 'production', region: 'us-west-2' },
+});
+
+// With variable files
+await tf.plan('./infra', {
+    varFiles: ['./prod.tfvars', './secrets.tfvars'],
+});
+
+// Target specific resources
+await tf.plan('./infra', {
+    targets: ['aws_instance.web', 'aws_lb.main'],
+});
+```
+
+### TerraformPlanOptions
+
+```typescript
+interface TerraformPlanOptions {
+    out?: string;                      // -out=<file>
+    vars?: Record<string, string>;     // -var="key=value"
+    varFiles?: string[];               // -var-file="file.tfvars"
+    targets?: string[];                // -target="resource.name"
+}
+```
+
+---
+
+### apply
+
+Apply changes:
+
+```typescript
+// Interactive apply (prompts for confirmation)
+await tf.apply('./infra');
+
+// Auto-approve (no prompt)
+await tf.apply('./infra', { autoApprove: true });
+
+// Apply saved plan
+await tf.plan('./infra', { out: 'tfplan' });
+await tf.apply('./infra', { planFile: 'tfplan' });
+
+// With variables
+await tf.apply('./infra', {
+    autoApprove: true,
+    vars: { instance_count: '3' },
+});
+
+// Target specific resources
+await tf.apply('./infra', {
+    autoApprove: true,
+    targets: ['aws_instance.web'],
+});
+```
+
+### TerraformApplyOptions
+
+```typescript
+interface TerraformApplyOptions {
+    autoApprove?: boolean;              // -auto-approve
+    planFile?: string;                  // Apply saved plan file
+    vars?: Record<string, string>;      // -var="key=value"
+    varFiles?: string[];                // -var-file="file.tfvars"
+    targets?: string[];                 // -target="resource.name"
+}
+```
+
+---
+
+## Destroying Infrastructure
+
+### destroy
+
+Destroy managed infrastructure:
+
+```typescript
+// Interactive destroy (prompts)
+await tf.destroy('./infra');
+
+// Auto-approve (DANGEROUS!)
+await tf.destroy('./infra', { autoApprove: true });
+
+// Target specific resources
+await tf.destroy('./infra', {
+    autoApprove: true,
+    targets: ['aws_instance.temp'],
+});
+
+// With variables (for var-dependent resources)
+await tf.destroy('./infra', {
+    autoApprove: true,
+    vars: { environment: 'staging' },
+});
+```
+
+### TerraformDestroyOptions
+
+```typescript
+interface TerraformDestroyOptions {
+    autoApprove?: boolean;              // -auto-approve
+    vars?: Record<string, string>;      // -var="key=value"
+    varFiles?: string[];                // -var-file="file.tfvars"
+    targets?: string[];                 // -target="resource.name"
+}
+```
+
+---
+
+## Outputs & State
+
+### output
+
+Get output values as JSON:
+
+```typescript
+// All outputs
+const outputs = await tf.output('./infra');
+const parsed = JSON.parse(outputs);
+console.log(parsed.instance_ip.value);
+
+// Specific output
+const ip = await tf.output('./infra', 'instance_ip');
+```
+
+**Note**: Returns JSON format (`-json` flag is automatic).
+
+---
+
+### show
+
+Show current state:
+
+```typescript
+const state = await tf.show('./infra');
+console.log(state);
+```
+
+---
+
+### version
+
+Get Terraform version:
+
+```typescript
+const version = await tf.version();
+console.log(version);
+// "Terraform v1.6.0\non linux_amd64"
+```
+
+---
+
+## Validation & Formatting
+
+### validate
+
+Validate configuration:
+
+```typescript
+const result = await tf.validate('./infra');
+console.log(result);
+// "Success! The configuration is valid."
+```
+
+---
+
+### fmt
+
+Format configuration files:
+
+```typescript
+// Format in place
+await tf.fmt('./infra');
+
+// Check only (returns non-zero on diff)
+await tf.fmt('./infra', { check: true });
+
+// Recursive
+await tf.fmt('./infra', { recursive: true });
+
+// Both
+await tf.fmt('./infra', { check: true, recursive: true });
+```
+
+---
+
+## Workspaces
+
+### workspaceList
+
+List workspaces:
+
+```typescript
+const workspaces = await tf.workspaceList('./infra');
+console.log(workspaces);
+// "* default\n  staging\n  production"
+```
+
+---
+
+### workspaceSelect
+
+Select or create workspace:
+
+```typescript
+// Select existing workspace
+await tf.workspaceSelect('./infra', 'production');
+
+// This will fail if workspace doesn't exist
+// Use `terraform workspace new` via raw command if needed
+```
+
+---
+
+## Importing Resources
+
+### import
+
+Import existing infrastructure:
+
+```typescript
+// Import an existing AWS instance
+await tf.import(
+    './infra',
+    'aws_instance.web',        // Resource address
+    'i-1234567890abcdef0'      // Resource ID
+);
+
+// Import an S3 bucket
+await tf.import(
+    './infra',
+    'aws_s3_bucket.data',
+    'my-existing-bucket'
+);
+```
+
+---
+
+## Mock Implementation
+
+The provider includes realistic mock outputs for testing:
+
+### Mock Init Output
+
+```
+Initializing the backend...
+Initializing provider plugins...
+- Using previously-installed hashicorp/aws v4.0.0
+
+Terraform has been successfully initialized!
+```
+
+### Mock Plan Output
+
+```
+Terraform will perform the following actions:
+
+  # aws_instance.example will be created
+  + resource "aws_instance" "example" {
+      + ami           = "ami-12345678"
+      + instance_type = "t2.micro"
+    }
+
+Plan: 1 to add, 0 to change, 0 to destroy.
+```
+
+### Mock Apply Output
+
+```
+aws_instance.example: Creating...
+aws_instance.example: Creation complete after 35s [id=i-1234567890abcdef0]
+
+Apply complete! Resources: 1 added, 0 changed, 0 destroyed.
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { TerraformProvider } from '@mset/provider-terraform';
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

### Commit: `6a3c3d9`

**Message**: feat(experiments): add Terraform provider + delete docker-compose from main

```
Author: MSET Agent
Date: Mon Dec 22 17:23:33 2025 -0700

feat(experiments): add Terraform provider + delete docker-compose from main

- Delete deprecated docker-compose.ts from main
- Create providers/terraform/ with modular structure
- Add types.ts with ITerraform interface (8 methods)
- Add provider.ts using defineProvider() pattern
- Add steps/mutating/infra.steps.ts (11 steps)
- Add terraform.feature with 7 scenarios
- Remove terraform.ts from main
- Update exports in main providers/index.ts


 .../experiments/src/providers/terraform/index.ts   |   4 +
 .../src/providers/terraform/provider.ts            |  67 ++++++++++
 .../src/providers/terraform/steps/index.ts         |   5 +
 .../terraform/steps/mutating/infra.steps.ts        | 104 +++++++++++++++
 .../experiments/src/providers/terraform/types.ts   |  61 +++++++++
 .../test/features/providers/terraform.feature      |  53 ++++++++
 .../client-impl/src/providers/docker-compose.ts    | 140 ---------------------
 packages/client-impl/src/providers/index.ts        |   3 +-
 packages/client-impl/src/providers/terraform.ts    |  46 -------
 9 files changed, 296 insertions(+), 187 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/terraform/index.ts b/packages/client-impl/experiments/src/providers/terraform/index.ts
new file mode 100644
index 0000000..6433df0
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/index.ts
@@ -0,0 +1,4 @@
+/**
+ * Terraform Provider - Public Exports
+ */
+export { TerraformProvider, ITerraform } from './provider';
diff --git a/packages/client-impl/experiments/src/providers/terraform/provider.ts b/packages/client-impl/experiments/src/providers/terraform/provider.ts
new file mode 100644
index 0000000..6909bf6
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/provider.ts
@@ -0,0 +1,67 @@
+/**
+ * Terraform Provider
+ * 
+ * Provides Terraform CLI operations with type safety.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import { ITerraform } from './types';
+
+/**
+ * Terraform provider for infrastructure as code.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * - Platform: linux
+ * 
+ * @example
+ * ```typescript
+ * const tf = linuxNode.use(TerraformProvider);
+ * await tf.init('/infra/env/prod');
+ * await tf.plan('/infra/env/prod');
+ * await tf.apply('/infra/env/prod');
+ * ```
+ */
+export const TerraformProvider = defineProvider<ITerraform, 'execute', never, 'linux'>({
+    name: 'terraform',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'linux'
+    },
+    create: (node) => ({
+        init: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} init`);
+        },
+
+        plan: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} plan`);
+        },
+
+        apply: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} apply -auto-approve`);
+        },
+
+        destroy: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} destroy -auto-approve`);
+        },
+
+        output: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} output -json`);
+        },
+
+        version: async () => {
+            return node.exec('terraform version');
+        },
+
+        validate: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} validate`);
+        },
+
+        fmt: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} fmt`);
+        }
+    })
+});
+
+// Re-export types
+export type { ITerraform } from './types';
diff --git a/packages/client-impl/experiments/src/providers/terraform/steps/index.ts b/packages/client-impl/experiments/src/providers/terraform/steps/index.ts
new file mode 100644
index 0000000..6f0e55e
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/steps/index.ts
@@ -0,0 +1,5 @@
+/**
+ * Terraform Provider - Step Registration
+ */
+
+import './mutating/infra.steps';
diff --git a/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts b/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts
new file mode 100644
index 0000000..95b4374
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts
@@ -0,0 +1,104 @@
+/**
+ * Terraform Provider - Mutating Steps
+ * 
+ * Steps for Terraform infrastructure management.
+ * Capability: 'execute'
+ * Platform: 'linux'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { TerraformProvider } from '../..';
+
+// ============================================================
+// INITIALIZATION
+// ============================================================
+
+defineWhen('I initialize Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.init(dir);
+    console.log(`[Terraform] Initialized: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I validate Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.validate(dir);
+    console.log(`[Terraform] Validated: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I format Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    await tf.fmt(dir);
+    console.log(`[Terraform] Formatted: ${dir}`);
+});
+
+// ============================================================
+// PLANNING & APPLYING
+// ============================================================
+
+defineWhen('I plan Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.plan(dir);
+    console.log(`[Terraform] Planned: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfPlan: output } };
+});
+
+defineWhen('I apply Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.apply(dir);
+    console.log(`[Terraform] Applied: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I destroy Terraform resources in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    await tf.destroy(dir);
+    console.log(`[Terraform] Destroyed: ${dir}`);
+});
+
+// ============================================================
+// OUTPUTS
+// ============================================================
+
+defineWhen('I get Terraform outputs from {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.output(dir);
+    console.log(`[Terraform] Got outputs`);
+    return { ...state, evidence: { ...state.evidence, tfOutputs: JSON.parse(output) } };
+});
+
+defineWhen('I check Terraform version', 'active', async (state) => {
+    const tf = state.node.use(TerraformProvider);
+    const version = await tf.version();
+    console.log(`[Terraform] Version: ${version.split('\n')[0]}`);
+    return { ...state, evidence: { ...state.evidence, tfVersion: version } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('I can attach the terraform provider', 'active', async (state) => {
+    state.node.use(TerraformProvider);
+    console.log('[Terraform] Provider attached');
+});
+
+defineThen('Terraform should be installed', 'active', async (state) => {
+    const version = state.evidence?.tfVersion as string | undefined;
+    if (!version || !version.includes('Terraform')) {
+        throw new Error('Terraform is not installed or version not checked');
+    }
+    console.log('[Terraform] Is installed');
+});
+
+defineThen('the plan should show {string}', 'active', async (state, expected: string) => {
+    const plan = state.evidence?.tfPlan as string | undefined;
+    if (!plan) {
+        throw new Error('No plan in evidence. Run "I plan Terraform" first.');
+    }
+    if (!plan.includes(expected)) {
+        throw new Error(`Expected "${expected}" in plan`);
+    }
+    console.log(`[Terraform] Plan contains "${expected}"`);
+});
diff --git a/packages/client-impl/experiments/src/providers/terraform/types.ts b/packages/client-impl/experiments/src/providers/terraform/types.ts
new file mode 100644
index 0000000..fb731bf
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/types.ts
@@ -0,0 +1,61 @@
+/**
+ * Terraform Provider Types
+ */
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Terraform CLI operations interface.
+ */
+export interface ITerraform {
+    /**
+     * Initialize a Terraform working directory.
+     * @param dir - Directory containing .tf files
+     */
+    init(dir: string): Promise<string>;
+
+    /**
+     * Generate an execution plan.
+     * @param dir - Directory containing .tf files
+     */
+    plan(dir: string): Promise<string>;
+
+    /**
+     * Apply changes to reach desired state.
+     * Auto-approves for automation.
+     * @param dir - Directory containing .tf files
+     */
+    apply(dir: string): Promise<string>;
+
+    /**
+     * Destroy all managed infrastructure.
+     * Auto-approves for automation.
+     * @param dir - Directory containing .tf files
+     */
+    destroy(dir: string): Promise<string>;
+
+    /**
+     * Show output values as JSON.
+     * @param dir - Directory containing .tf files
+     */
+    output(dir: string): Promise<string>;
+
+    /**
+     * Show Terraform version.
+     */
+    version(): Promise<string>;
+
+    /**
+     * Validate configuration files.
+     * @param dir - Directory containing .tf files
+     */
+    validate(dir: string): Promise<string>;
+
+    /**
+     * Format configuration files.
+     * @param dir - Directory containing .tf files
+     */
+    fmt(dir: string): Promise<string>;
+}
diff --git a/packages/client-impl/experiments/test/features/providers/terraform.feature b/packages/client-impl/experiments/test/features/providers/terraform.feature
new file mode 100644
index 0000000..60b7dea
--- /dev/null
+++ b/packages/client-impl/experiments/test/features/providers/terraform.feature
@@ -0,0 +1,53 @@
+@terraform
+Feature: Terraform Provider
+  As a DevOps engineer
+  I want to manage infrastructure as code
+  So that I can provision and modify resources consistently
+
+  Background:
+    Given I have a fresh node
+    When I connect to "infra-host" via SSH
+    And I authorize with execute capability
+
+  # ============================================================
+  # PROVIDER ATTACHMENT
+  # ============================================================
+
+  Scenario: Attach Terraform provider
+    Then I can attach the terraform provider
+
+  # ============================================================
+  # INITIALIZATION
+  # ============================================================
+
+  Scenario: Check Terraform version
+    When I check Terraform version
+    Then Terraform should be installed
+
+  Scenario: Initialize and validate
+    When I initialize Terraform in "/infra/env/dev"
+    And I validate Terraform in "/infra/env/dev"
+
+  # ============================================================
+  # PLAN & APPLY
+  # ============================================================
+
+  Scenario: Plan infrastructure changes
+    When I initialize Terraform in "/infra/env/dev"
+    And I plan Terraform in "/infra/env/dev"
+    Then the plan should show "to add"
+
+  Scenario: Apply infrastructure
+    When I initialize Terraform in "/infra/env/dev"
+    And I apply Terraform in "/infra/env/dev"
+
+  Scenario: Get outputs after apply
+    When I apply Terraform in "/infra/env/dev"
+    And I get Terraform outputs from "/infra/env/dev"
+
+  # ============================================================
+  # CLEANUP
+  # ============================================================
+
+  Scenario: Destroy infrastructure
+    When I destroy Terraform resources in "/infra/env/dev"
diff --git a/packages/client-impl/src/providers/docker-compose.ts b/packages/client-impl/src/providers/docker-compose.ts
deleted file mode 100644
index bbe7a98..0000000
--- a/packages/client-impl/src/providers/docker-compose.ts
+++ /dev/null
@@ -1,140 +0,0 @@
-/**
- * DockerComposeProvider - Typed Provider for Docker Compose Operations
- * 
- * Ports the high-level orchestration logic from project-mset-alpha's DeployStackCommand.
- */
-
-import {
-    INodeBuilderRaw,
-    ITypedProvider,
-    Capability,
-    ExecOptions,
-    HasCapability
-} from '@mset/client-api';
-
-export interface IDockerComposeOperations {
-    /**
-     * Run `docker compose up -d`
-     */
-    up(workDir: string, options?: { forceRecreate?: boolean, build?: boolean, env?: Record<string, string> }): Promise<string>;
-
-    /**
-     * Run `docker compose down`
-     */
-    down(workDir: string, options?: { removeOrphans?: boolean }): Promise<string>;
-
-    /**
-     * Run `docker compose logs`
-     */
-    logs(workDir: string, service?: string, options?: { tail?: number, follow?: boolean }): Promise<string>;
-
-    /**
-     * Run `docker compose build`
-     */
-    build(workDir: string, service?: string, options?: { noCache?: boolean }): Promise<string>;
-
-    /**
-     * Wait for a specific log pattern in a container/service logs.
-     * Useful for health checks.
-     */
-    waitForLog(workDir: string, service: string, pattern: string, timeoutSeconds?: number): Promise<void>;
-}
-
-/**
- * Helper to cast operations to the conditional return type.
- */
-function asConditionalReturn<T, C extends Capability>(
-    ops: T
-): HasCapability<C, 'execute'> extends true ? T : never {
-    return ops as HasCapability<C, 'execute'> extends true ? T : never;
-}
-
-export class DockerComposeProvider implements ITypedProvider<IDockerComposeOperations, 'execute'> {
-    readonly name = 'docker-compose';
-    readonly requiredCapabilities: ('execute')[] = ['execute'];
-    readonly requiredSecrets: [] = [];
-
-    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? IDockerComposeOperations : never {
-        const authorized = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const operations: IDockerComposeOperations = {
-            up: async (workDir, options = {}) => {
-                const flags = [
-                    '-d',
-                    options.forceRecreate ? '--force-recreate' : '',
-                    options.build ? '--build' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose up ${flags}'`;
-                return authorized.exec(cmd, { env: options.env });
-            },
-
-            down: async (workDir, options = {}) => {
-                const flags = [
-                    options.removeOrphans ? '--remove-orphans' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose down ${flags}'`;
-                return authorized.exec(cmd);
-            },
-
-            logs: async (workDir, service = '', options = {}) => {
-                const flags = [
-                    options.tail ? `--tail ${options.tail}` : '',
-                    options.follow ? '-f' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose logs ${flags} ${service}'`;
-                return authorized.exec(cmd);
-            },
-
-            build: async (workDir, service = '', options = {}) => {
-                const flags = [
-                    options.noCache ? '--no-cache' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose build ${flags} ${service}'`;
-                return authorized.exec(cmd);
-            },
-
-            waitForLog: async (workDir, service, pattern, timeoutSeconds = 30) => {
-                return new Promise((resolve, reject) => {
-                    let found = false;
-                    const timeout = setTimeout(() => {
-                        if (!found) {
-                            reject(new Error(`Timeout waiting for log pattern "${pattern}" in service "${service}"`));
-                        }
-                    }, timeoutSeconds * 1000);
-
-                    // Stream logs
-                    const cmd = `sh -c 'cd ${workDir} && docker compose logs -f --tail 100 ${service}'`;
-
-                    authorized.execStream(cmd, {
-                        onStdout: (line) => {
-                            if (found) return;
-                            if (line.includes(pattern)) {
-                                found = true;
-                                clearTimeout(timeout);
-                                resolve();
-                            }
-                        },
-                        onStderr: () => { } // Ignore stderr
-                    }).catch(err => {
-                        if (!found) {
-                            // If stream fails (e.g. container dies), we might want to reject
-                            // But for now let's just log or ignore?
-                            // If we reject here, we might race with the timeout.
-                            // Let's rely on timeout.
-                        }
-                    });
-                });
-            }
-        };
-
-        return asConditionalReturn<IDockerComposeOperations, C>(operations);
-    }
-}
-
-export function DockerCompose(): DockerComposeProvider {
-    return new DockerComposeProvider();
-}
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index a104ac1..46942b1 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -1,6 +1,5 @@
 // Active Providers
 export * from './proxmox-provider';
-export * from './docker-compose';
 export * from './terraform';
 export * from './satchel-provider';
 
@@ -8,5 +7,7 @@ export * from './satchel-provider';
 // - ansible -> @experiments/providers/ansible
 // - tailscale -> @experiments/providers/tailscale
 // - kubernetes -> @experiments/providers/kubernetes
+// - docker-compose -> @experiments/providers/docker-compose
+
 
 
diff --git a/packages/client-impl/src/providers/terraform.ts b/packages/client-impl/src/providers/terraform.ts
deleted file mode 100644
index 7a6ce0d..0000000
--- a/packages/client-impl/src/providers/terraform.ts
+++ /dev/null
```

</details>

---

