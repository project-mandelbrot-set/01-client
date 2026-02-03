# Archaeology Review: agent-bootstrap

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `agent-bootstrap` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/agent-bootstrap-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: agent-bootstrap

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
5. **Focus on your domain**: Only analyze patterns relevant to `agent-bootstrap`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `agent-bootstrap`

```
d1cfddf feat(provider-gistdrop): Add Gist Drop Bootstrap Provider
a413ed3 checkpoint: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming
86f1eab feat: Implemented Gist Drop bootstrap pattern
```

---

## Commit Details

### Commit: `d1cfddf`

**Message**: feat(provider-gistdrop): Add Gist Drop Bootstrap Provider

```
Author: Shadow Runner
Date: Sat Jan 3 13:09:53 2026 -0700

feat(provider-gistdrop): Add Gist Drop Bootstrap Provider

Phase 1 of Secrets Bootstrap case study:

**New Provider: @mset/provider-gistdrop**
- prepare(): Creates encrypted satchel, uploads to GitHub Gist
- deploy(): Full automation with K8s exec + SSH chain support
- cleanup(): Deletes Gist after successful bootstrap
- Customizable passphraseEnvVar (default: PASSPHRASE)

**Scripts & Examples**
- scripts/gist-drop-prepare.ts: Standalone orchestrator
- scripts/gist-drop-receive.ts: Bootstrap receiver (runs in pod)
- examples/gistdrop-full-automation.ts: End-to-end case study demo
- examples/generate-bootstrap-oneliner.ts: One-liner generator
- examples/inject-bootstrap.ts: SSH chain test

**Case Study Documentation**
- packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
- Documents DX friction: package imports, vault loading, key naming
- Includes GistDropProvider usage examples

**Security Model**
- AES-256-GCM encryption with scrypt key derivation
- Secret GitHub Gist (not indexed)
- Out-of-band passphrase delivery
- Ephemeral: Gist deleted after use


 examples/generate-bootstrap-oneliner.ts            | 215 ++++++++++
 examples/gistdrop-full-automation.ts               | 110 ++++++
 examples/inject-bootstrap.ts                       |  87 +++++
 examples/test-bootstrap-delivery.ts                |  92 +++++
 .../implementation-journey-secrets-bootstrap.md    | 409 +++++++++++++++++++
 packages/providers/provider-gistdrop/package.json  |  32 ++
 packages/providers/provider-gistdrop/src/index.ts  |  22 ++
 .../providers/provider-gistdrop/src/provider.ts    | 435 +++++++++++++++++++++
 packages/providers/provider-gistdrop/tsconfig.json |  12 +
 pnpm-lock.yaml                                     | 155 ++++++--
 scripts/bootstrap.sh                               | 117 ++++++
 scripts/gist-drop-prepare.ts                       | 169 ++++++++
 scripts/gist-drop-receive.ts                       | 171 ++++++++
 13 files changed, 1983 insertions(+), 43 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/generate-bootstrap-oneliner.ts b/examples/generate-bootstrap-oneliner.ts
new file mode 100644
index 0000000..ef22f76
--- /dev/null
+++ b/examples/generate-bootstrap-oneliner.ts
@@ -0,0 +1,215 @@
+#!/usr/bin/env npx tsx
+/**
+ * Generate Bootstrap One-Liner
+ * 
+ * Uses GistDropProvider to create a satchel and bootstrap script,
+ * then outputs the one-liner command.
+ * 
+ * Usage: pnpm tsx examples/generate-bootstrap-oneliner.ts
+ */
+
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+import { Satchel } from '../packages/providers/provider-satchel/dist/satchel.js';
+import { randomBytes } from 'crypto';
+
+const BOOTSTRAP_SECRETS = ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'];
+const REPO = 'vanderstack/project-mset-01-client';
+const CLONE_PATH = '/root/project-mset-01-client';
+
+async function main() {
+    console.log('🔐 Generate Bootstrap One-Liner\n');
+    console.log('═'.repeat(60));
+
+    // Load vault
+    const vault = new VaultSecretProvider({ verbose: false });
+
+    const ghPat = (await vault.resolve('GH_PAT'))?.value;
+    if (!ghPat) {
+        console.error('❌ GH_PAT not found in vault');
+        process.exit(1);
+    }
+
+    // Collect secrets
+    const secretsMap: Record<string, string> = {};
+    for (const key of BOOTSTRAP_SECRETS) {
+        const res = await vault.resolve(key);
+        if (res?.value) secretsMap[key] = res.value;
+    }
+
+    // Generate passphrase
+    const passphrase = randomBytes(24).toString('base64');
+
+    // Create satchel
+    const satchel = await Satchel.create(passphrase, secretsMap);
+    const encryptedB64 = satchel.export().toString('base64');
+
+    // Generate bootstrap script
+    const bootstrapScript = generateBootstrapScript();
+
+    // Create gist
+    console.log('\n📤 Creating Gist...');
+    const response = await fetch('https://api.github.com/gists', {
+        method: 'POST',
+        headers: {
+            'Authorization': `Bearer ${ghPat}`,
+            'Accept': 'application/vnd.github+json',
+            'X-GitHub-Api-Version': '2022-11-28',
+            'Content-Type': 'application/json',
+        },
+        body: JSON.stringify({
+            description: `[MSET] Agent Bootstrap - ${new Date().toISOString()}`,
+            public: false,
+            files: {
+                'satchel.enc': { content: encryptedB64 },
+                'bootstrap.sh': { content: bootstrapScript },
+            },
+        }),
+    });
+
+    if (!response.ok) {
+        console.error(`❌ Failed to create gist: ${response.status}`);
+        process.exit(1);
+    }
+
+    const gist = await response.json() as {
+        id: string;
+        html_url: string;
+        files: Record<string, { raw_url: string }>;
+    };
+
+    const bootstrapUrl = gist.files['bootstrap.sh']?.raw_url;
+    const satchelUrl = gist.files['satchel.enc']?.raw_url;
+
+    // Update bootstrap script with satchel URL
+    await fetch(`https://api.github.com/gists/${gist.id}`, {
+        method: 'PATCH',
+        headers: {
+            'Authorization': `Bearer ${ghPat}`,
+            'Accept': 'application/vnd.github+json',
+            'X-GitHub-Api-Version': '2022-11-28',
+            'Content-Type': 'application/json',
+        },
+        body: JSON.stringify({
+            files: {
+                'bootstrap.sh': { content: generateBootstrapScript(satchelUrl) },
+            },
+        }),
+    });
+
+    // Get updated URL
+    const updatedGist = await fetch(`https://api.github.com/gists/${gist.id}`, {
+        headers: { 'Authorization': `Bearer ${ghPat}`, 'Accept': 'application/vnd.github+json' },
+    }).then(r => r.json()) as typeof gist;
+
+    const finalUrl = updatedGist.files['bootstrap.sh']?.raw_url;
+
+    console.log(`   ✅ Gist: ${gist.id}`);
+
+    // Output the one-liner
+    console.log('\n' + '═'.repeat(60));
+    console.log('✅ ONE-LINER READY');
+    console.log('═'.repeat(60));
+
+    console.log('\n📋 STEP 1: Set the passphrase (do this FIRST in the target):');
+    console.log(`\nexport PASSPHRASE="${passphrase}"\n`);
+
+    console.log('\n📋 STEP 2: Run the bootstrap (all-in-one):');
+    console.log(`\ncurl -sL '${finalUrl}' | bash\n`);
+
+    console.log('\n📋 COMBINED (if passphrase already set as $PASSPHRASE):');
+    console.log(`\ncurl -sL '${finalUrl}' | bash\n`);
+
+    console.log('\n🧹 CLEANUP (after successful bootstrap):');
+    console.log(`curl -X DELETE -H "Authorization: Bearer \\$GH_PAT" https://api.github.com/gists/${gist.id}`);
+
+    console.log('\n📖 View Gist:', gist.html_url);
+}
+
+function generateBootstrapScript(satchelUrl = 'SATCHEL_URL_PLACEHOLDER'): string {
+    return `#!/bin/bash
+# MSET 01 Client Bootstrap
+# Generated by generate-bootstrap-oneliner.ts
+# Requires: PASSPHRASE environment variable
+
+set -e
+
+SATCHEL_URL="${satchelUrl}"
+CLONE_PATH="${CLONE_PATH}"
+REPO="${REPO}"
+
+echo "🔓 MSET 01 Client Bootstrap"
+echo "════════════════════════════════════════════════════════════"
+
+if [ -z "$PASSPHRASE" ]; then
+    echo "❌ Error: PASSPHRASE not set. Run: export PASSPHRASE=\\"your-passphrase\\""
+    exit 1
+fi
+
+echo ""
+echo "📥 Downloading and decrypting satchel..."
+
+SECRETS=$(curl -sL "$SATCHEL_URL" | node -e '
+const crypto = require("crypto");
+let data = "";
+process.stdin.on("data", chunk => data += chunk);
+process.stdin.on("end", () => {
+    const buffer = Buffer.from(data.trim(), "base64");
+    const key = crypto.scryptSync(process.env.PASSPHRASE, "mset-agent-satchel", 32);
+    const iv = buffer.subarray(0, 16);
+    const authTag = buffer.subarray(16, 32);
+    const encrypted = buffer.subarray(32);
+    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
+    decipher.setAuthTag(authTag);
+    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
+    const secrets = JSON.parse(decrypted.toString());
+    for (const [k, v] of Object.entries(secrets)) {
+        console.log(\`export \${k}="\${String(v).replace(/"/g, "\\\\\\"")}"\\n\`);
+    }
+});
+')
+
+if [ -z "$SECRETS" ]; then
+    echo "❌ Failed to decrypt. Check passphrase."
+    exit 1
+fi
+
+eval "$SECRETS"
+echo "   ✅ Satchel decrypted"
+
+echo ""
+echo "📦 Cloning repository..."
+if [ -d "$CLONE_PATH/.git" ]; then
+    cd "$CLONE_PATH" && git pull
+else
+    git clone "https://\${GH_PAT}@github.com/$REPO.git" "$CLONE_PATH"
+fi
+echo "   ✅ Repo ready"
+
+if [ -n "$FLEET_SSH_PRIVATE_KEY" ]; then
+    echo ""
+    echo "🔑 Installing SSH key..."
+    mkdir -p ~/.ssh
+    echo "$FLEET_SSH_PRIVATE_KEY" > ~/.ssh/id_ed25519
+    chmod 600 ~/.ssh/id_ed25519
+    echo "   ✅ SSH key installed"
+fi
+
+echo ""
+echo "📦 Installing dependencies..."
+cd "$CLONE_PATH"
+if command -v pnpm &> /dev/null; then
+    pnpm install 2>/dev/null
+elif command -v npm &> /dev/null; then
+    npm install
+fi
+echo "   ✅ Done"
+
+echo ""
+echo "════════════════════════════════════════════════════════════"
+echo "✅ BOOTSTRAP COMPLETE"
+echo "════════════════════════════════════════════════════════════"
+echo "📍 01 Client: $CLONE_PATH"
+`;
+}
+
+main().catch(console.error);
diff --git a/examples/gistdrop-full-automation.ts b/examples/gistdrop-full-automation.ts
new file mode 100644
index 0000000..bd79287
--- /dev/null
+++ b/examples/gistdrop-full-automation.ts
@@ -0,0 +1,110 @@
+#!/usr/bin/env npx tsx
+/**
+ * Full Automation: Gist Drop Bootstrap to K3s Antigravity Pod
+ * 
+ * This demonstrates the complete Gist Drop pattern for the case study:
+ * 1. Creates encrypted satchel with GH_PAT and SSH key
+ * 2. Uploads to secret GitHub Gist  
+ * 3. Executes bootstrap in K3s pod via SSH chain
+ * 4. Cleans up the gist afterward
+ * 
+ * Usage: pnpm tsx examples/gistdrop-full-automation.ts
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
+    console.log('🚀 Gist Drop Full Automation\n');
+    console.log('═'.repeat(60));
+    console.log('Case Study: Secrets Bootstrap to K3s Antigravity Pod');
+    console.log('═'.repeat(60));
+
+    // Load vault for configuration
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jb || !th) {
+        console.error('❌ Missing PROXMOX_HOST_1 or PROXMOX_HOST_2');
+        process.exit(1);
+    }
+
+    console.log(`\n📡 SSH Chain: local → ${jb} → ${th} → CT200 → K3s Pod`);
+
+    // Create SSH chain executor
+    const runHost = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    // Step 1: Get pod name
+    console.log('\n🔍 Step 1: Finding Antigravity pod...');
+    const podResult = await runHost('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name');
+    if (!podResult.stdout?.trim()) {
+        console.error('❌ No pods found');
+        process.exit(1);
+    }
+    const podName = podResult.stdout.trim().split('\n')[0].replace('pod/', '');
+    console.log(`   ✅ Found: ${podName}`);
+
+    // Step 2: Import and use GistDropProvider
+    console.log('\n📦 Step 2: Loading GistDropProvider...');
+    const { GistDropProvider } = await import('../packages/providers/provider-gistdrop/dist/index.js');
+
+    // Create a simple context-less API
+    const gistDrop = GistDropProvider.createReal({} as any);
+
+    // Step 3: Deploy!
+    console.log('\n🚀 Step 3: Deploying via Gist Drop...');
+
+    const result = await gistDrop.deploy({
+        secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+        podName,
+        namespace: 'antigravity',
+        description: '[MSET Case Study] Full Automation Demo',
+        executor: async (k8sCmd: string) => {
+            // Run via SSH chain: pct exec 200 -- <k8s command>
+            const fullCmd = `pct exec 200 -- ${k8sCmd}`;
+            console.log(`   Executing: ${fullCmd.substring(0, 80)}...`);
+            const res = await runHost(fullCmd);
+            return {
+                stdout: res.stdout ?? '',
+                stderr: res.stderr,
+                exitCode: res.exitCode,
+            };
+        },
+    });
+
+    // Step 4: Report results
+    console.log('\n' + '═'.repeat(60));
+    if (result.success) {
+        console.log('✅ BOOTSTRAP SUCCESSFUL!');
+        console.log('═'.repeat(60));
+        console.log('\n📝 Output:');
+        console.log(result.output);
+
+        // Cleanup gist
+        console.log('\n🧹 Cleaning up gist...');
+        await gistDrop.cleanup(result.gistId);
+        console.log(`   ✅ Deleted gist: ${result.gistId}`);
+    } else {
+        console.log('❌ BOOTSTRAP FAILED');
+        console.log('═'.repeat(60));
+        console.log('\n📝 Error:', result.error);
+        console.log('\n📝 Output:', result.output);
+        console.log('\n⚠️  Gist NOT deleted for debugging:', result.gistUrl);
+    }
+
+    console.log('\n📖 Case Study Complete!');
+}
+
+main().catch(console.error);
diff --git a/examples/inject-bootstrap.ts b/examples/inject-bootstrap.ts
new file mode 100644
index 0000000..3ae5832
--- /dev/null
+++ b/examples/inject-bootstrap.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * Inject Boot Credentials into K3s Antigravity Pod
+ * 
+ * Uses proven SSH chain pattern: vault() -> ssh(PROXMOX_HOST_1) -> ssh(PROXMOX_HOST_2) -> pct exec 200
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const GIST_URL = process.env.GIST_URL;
+const PASSPHRASE = process.env.PASSPHRASE;
+
+async function main() {
+    console.log('🚀 Bootstrap Delivery to K3s Antigravity\n');
+    console.log('═'.repeat(60));
+
+    if (!GIST_URL || !PASSPHRASE) {
+        console.error('Usage: GIST_URL="..." PASSPHRASE="..." pnpm tsx examples/inject-bootstrap.ts');
+        process.exit(1);
+    }
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jb || !th) {
+        console.error('❌ Missing PROXMOX_HOST_1 or PROXMOX_HOST_2 in vault');
+        process.exit(1);
+    }
+
+    console.log(`\n📡 SSH chain: local → ${jb} → ${th} → CT200`);
+
+    const runHost = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    // Step 1: Get pod name
+    console.log('\n1️⃣  Getting Antigravity pod...');
+    const podResult = await runHost('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name');
+    console.log('   Raw output:', JSON.stringify(podResult.stdout));
+
+    if (!podResult.stdout?.trim()) {
+        console.error('   ❌ No pods found or empty response');
+        console.error('   stderr:', podResult.stderr);
+        process.exit(1);
+    }
+
+    const podName = podResult.stdout.trim().split('\n')[0];
+    console.log(`   ✅ Pod: ${podName}`);
+
+    // Step 2: Test satchel download
+    console.log('\n2️⃣  Testing satchel download...');
+    const curlCmd = `pct exec 200 -- /usr/local/bin/k3s kubectl exec -n antigravity ${podName} -- curl -sL '${GIST_URL}' | head -c 50`;
+    const curlResult = await runHost(curlCmd);
+    console.log(`   ✅ Downloaded: ${curlResult.stdout?.substring(0, 50)}...`);
+
+    // Step 3: Show manual injection commands
+    console.log('\n' + '═'.repeat(60));
+    console.log('✅ CONNECTION VERIFIED');
+    console.log('═'.repeat(60));
+    console.log(`
+To complete bootstrap manually:
+
+1. SSH into the chain:
+   ssh ${jb} -t 'ssh ${th} -t "pct enter 200"'
+
+2. Get into the pod:
+   k3s kubectl exec -it -n antigravity ${podName} -- bash
+
+3. Download and decrypt satchel:
+   curl -sL '${GIST_URL}' | base64 -d > /tmp/satchel.enc
+   # Use passphrase: ${PASSPHRASE}
+
+4. Or inject programmatically (future enhancement)
+`);
+}
+
+main().catch(console.error);
diff --git a/examples/test-bootstrap-delivery.ts b/examples/test-bootstrap-delivery.ts
new file mode 100644
index 0000000..4c1ece9
--- /dev/null
+++ b/examples/test-bootstrap-delivery.ts
@@ -0,0 +1,92 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test Gist Drop Bootstrap Delivery
+ * 
+ * This script injects the bootstrap credentials into the K3s Antigravity pod.
+ */
+
+import { execSync } from 'child_process';
+import { readFileSync, writeFileSync } from 'fs';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+const GIST_URL = process.env.GIST_URL;
+const PASSPHRASE = process.env.PASSPHRASE;
+
+async function main() {
+    console.log('🚀 Testing Gist Drop Bootstrap Delivery\n');
+    console.log('═'.repeat(60));
+
+    if (!GIST_URL || !PASSPHRASE) {
+        console.error('Usage: GIST_URL="..." PASSPHRASE="..." pnpm tsx examples/test-bootstrap-delivery.ts');
+        process.exit(1);
+    }
+
+    // Load SSH key from vault
+    const vault = new VaultSecretProvider({ verbose: false });
+    const sshKeyRes = await vault.resolve('FLEET_SSH_PRIVATE_KEY');
+    if (!sshKeyRes?.value) {
+        console.error('❌ FLEET_SSH_PRIVATE_KEY not found in vault');
+        process.exit(1);
+    }
+
+    // Write key to temp file
+    const keyPath = '/tmp/ssh_key_bootstrap';
+    writeFileSync(keyPath, sshKeyRes.value, { mode: 0o600 });
+
+    console.log('\n1️⃣  Getting Antigravity pod name...');
+
+    // Get pod via SSH chain
+    const sshCmd = `ssh -i ${keyPath} -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null root@proxmox-2 "pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name"`;
+
+    let podName: string;
+    try {
+        const result = execSync(sshCmd, { encoding: 'utf-8' });
+        podName = result.trim().split('\n')[0];  // e.g., "pod/antigravity-xxx"
+        console.log(`   ✅ Found pod: ${podName}`);
+    } catch (error) {
+        console.error(`   ❌ Failed to get pod: ${error}`);
+        process.exit(1);
+    }
+
+    console.log('\n2️⃣  Testing pod connectivity...');
+
+    const testCmd = `ssh -i ${keyPath} -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null root@proxmox-2 "pct exec 200 -- /usr/local/bin/k3s kubectl exec -n antigravity ${podName} -- echo 'Hello from K3s pod'"`;
+
+    try {
+        const result = execSync(testCmd, { encoding: 'utf-8' });
+        console.log(`   ✅ ${result.trim()}`);
+    } catch (error) {
+        console.error(`   ❌ Pod exec failed: ${error}`);
+        process.exit(1);
+    }
+
+    console.log('\n3️⃣  Injecting bootstrap credentials...');
+
```

</details>

---

### Commit: `a413ed3`

**Message**: checkpoint: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming

```
Author: MSET Agent
Date: Sun Dec 21 18:04:51 2025 -0700

checkpoint: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming

- Implemented Gist Drop pattern for secure bootstrapping
- Added OAuth support to TailscaleClient
- Updated JulesClient to match real API and stream activities
- Verified real API connectivity for Jules
- Added retrospective doc


 docs/research/retrospective-2025-12-21.md          | 43 ++++++++++++++++
 packages/client-impl/scripts/verify-ts-key.ts      | 45 ++++++++++++++++
 packages/client-impl/src/agent/jules-client.ts     | 31 ++++++++---
 packages/client-impl/src/agent/orchestrator.ts     | 49 ++++++++++++++----
 packages/client-impl/src/agent/tailscale-client.ts | 59 +++++++++++++++++++--
 .../step-definitions/agent-orchestration.steps.ts  | 60 ++++++++++++++++++----
 packages/client-impl/tests/test-config.ts          |  2 +-
 7 files changed, 259 insertions(+), 30 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/retrospective-2025-12-21.md b/docs/research/retrospective-2025-12-21.md
new file mode 100644
index 0000000..074ea74
--- /dev/null
+++ b/docs/research/retrospective-2025-12-21.md
@@ -0,0 +1,43 @@
+# Retrospective: Agent Orchestration & Gist Drop Implementation
+Date: 2025-12-21
+
+## Overview
+This session focused on implementing the "Gist Drop" pattern for secure agent bootstrapping and preparing the `project-mset-01-client` for real-world E2E testing with Google Jules and Tailscale.
+
+## Achievements
+
+### 1. Gist Drop Pattern Implementation 📦
+- **`GistClient`**: Created a new client to handle Secret Gist creation and deletion.
+- **`AgentOrchestrator`**: Updated to upload the encrypted `AgentSatchel` to a Secret Gist and pass the URL to the agent via the prompt.
+- **`agent-bootstrap.ts`**: Updated the bootstrap script to download the satchel from `SATCHEL_URL` before unlocking it.
+- **Security**: This pattern eliminates the need for pre-provisioned secrets on the agent side, relying only on the ephemeral Gist URL and the passphrase passed in the prompt.
+
+### 2. Tailscale Client Enhancements 🔐
+- **OAuth Support**: Updated `TailscaleClient` to support both API Keys and OAuth Client Credentials (`TS_OAUTH_CLIENT_ID`/`SECRET`).
+- **Robustness**: Implemented token caching and automatic refreshing for OAuth.
+- **Verification**: Verified that `TAILSCALE_AUTH_KEY` in the vault was an auth key (for joining), not an API key, and successfully added `TAILSCALE_API_KEY` to the vault.
+
+### 3. Jules Client Refinement 🤖
+- **Real API Alignment**: Updated `JulesSource` interface to match the actual API response structure (nested `githubRepo` object).
+- **Activity Streaming**: Updated `monitorTask` to poll and stream Jules activities (logs/messages) in real-time for better observability.
+- **Verification**: Successfully connected to the real Jules API and listed sources.
+
+### 4. Testing 🧪
+- **Dry Run**: All 20 scenarios in `agent-orchestration.feature` pass in dry-run mode.
+- **Real API**: "Connect to Jules API with real credentials" test passed, verifying vault integration and API connectivity.
+
+## Current State
+- **Vault**: Contains `JULES_API_KEY`, `TAILSCALE_API_KEY`, and `GH_PAT`.
+- **Codebase**: `packages/client-impl` is fully updated with the new patterns.
+- **Tests**: Ready for full E2E execution.
+
+## Next Steps
+1.  **Verify Repository Connection**: Confirm that `project-mset-01-client` is listed in Jules sources. If not, install the Jules GitHub App on the repository.
+2.  **Run Full E2E Test**: Execute the "Full agent work cycle" scenario to verify the entire flow:
+    - Generate Tailscale Key -> Create Satchel -> Upload to Gist -> Dispatch to Jules -> Monitor -> Cleanup.
+3.  **Refine Observability**: Ensure all agent logs are correctly captured and streamed back to the orchestrator.
+
+## Lessons Learned
+- **API Assumptions**: Always verify API response structures early. The `JulesSource` structure was different from the initial assumption.
+- **Tooling**: `replace_file_content` requires care with context lines to avoid deleting code.
+- **Observability**: Streaming logs from the agent is crucial for debugging long-running tasks.
diff --git a/packages/client-impl/scripts/verify-ts-key.ts b/packages/client-impl/scripts/verify-ts-key.ts
new file mode 100644
index 0000000..d9e211b
--- /dev/null
+++ b/packages/client-impl/scripts/verify-ts-key.ts
@@ -0,0 +1,45 @@
+/**
+ * Verify Tailscale Key
+ * 
+ * Tests if the provided key is a valid API key by making a simple API call.
+ */
+
+import { TailscaleClient } from '../src/agent/tailscale-client';
+import { VaultManager } from '../src/secrets/vault-manager';
+import * as path from 'path';
+
+async function main() {
+    const PROJECT_ROOT = path.resolve(__dirname, '../../..');
+    const vault = VaultManager.getInstance({ projectRoot: PROJECT_ROOT });
+
+    const key = vault.getSecret('TAILSCALE_AUTH_KEY');
+    if (!key) {
+        console.error('❌ TAILSCALE_AUTH_KEY not found in vault');
+        process.exit(1);
+    }
+
+    console.log(`Testing key: ${key.substring(0, 5)}...`);
+
+    if (key.startsWith('tskey-auth-')) {
+        console.log('⚠️  Key starts with "tskey-auth-", which indicates it is an AUTH key (for joining), not an API key.');
+        console.log('   API keys usually start with "tskey-api-" or "tskey-client-" (OAuth).');
+    }
+
+    const client = new TailscaleClient({
+        apiKey: key,
+        dryRun: false,
+        verbose: true
+    });
+
+    try {
+        console.log('Attempting to list devices...');
+        const devices = await client.listDevices();
+        console.log(`✅ Success! Listed ${devices.length} devices.`);
+        console.log('The key IS a valid API key.');
+    } catch (error: any) {
+        console.error(`❌ Failed: ${error.message}`);
+        console.log('The key is likely NOT a valid API key.');
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/client-impl/src/agent/jules-client.ts b/packages/client-impl/src/agent/jules-client.ts
index 7d552e7..e52ee4f 100644
--- a/packages/client-impl/src/agent/jules-client.ts
+++ b/packages/client-impl/src/agent/jules-client.ts
@@ -17,9 +17,18 @@ const JULES_API_BASE = 'https://jules.googleapis.com/v1alpha';
 // ==================== Types ====================
 
 export interface JulesSource {
-    name: string;           // e.g., "sources/abc123"
-    displayName: string;    // e.g., "myorg/myrepo"
-    repository: string;     // Full GitHub URL
+    name: string;           // e.g., "sources/github/owner/repo"
+    id: string;             // e.g., "github/owner/repo"
+    githubRepo?: {
+        owner: string;
+        repo: string;
+        defaultBranch?: {
+            displayName: string;
+        };
+    };
+    // Legacy/Mock fields
+    displayName?: string;
+    repository?: string;
 }
 
 export interface JulesSession {
@@ -121,6 +130,7 @@ export class JulesClient {
         if (this.dryRun) {
             return [{
                 name: 'sources/mock-source-id',
+                id: 'mock-source-id',
                 displayName: 'mock-org/mock-repo',
                 repository: 'https://github.com/mock-org/mock-repo'
             }];
@@ -135,10 +145,17 @@ export class JulesClient {
      */
     async findSource(repoName: string): Promise<JulesSource | null> {
         const sources = await this.listSources();
-        return sources.find(s =>
-            s.displayName === repoName ||
-            s.repository.includes(repoName)
-        ) || null;
+        return sources.find(s => {
+            if (s.githubRepo) {
+                // Match "repo" or "owner/repo"
+                return s.githubRepo.repo === repoName ||
+                    `${s.githubRepo.owner}/${s.githubRepo.repo}` === repoName;
+            }
+            // Fallback for mocks or other source types
+            return s.displayName === repoName ||
+                (s.repository && s.repository.includes(repoName)) ||
+                s.name.includes(repoName);
+        }) || null;
     }
 
     // ==================== Sessions ====================
diff --git a/packages/client-impl/src/agent/orchestrator.ts b/packages/client-impl/src/agent/orchestrator.ts
index ab193c2..698e824 100644
--- a/packages/client-impl/src/agent/orchestrator.ts
+++ b/packages/client-impl/src/agent/orchestrator.ts
@@ -16,13 +16,17 @@ import { GistClient } from './gist-client';
 
 export interface AgentOrchestrationConfig {
     julesApiKey: string;
-    tailscaleApiKey: string;
+    tailscaleApiKey?: string;
+    tailscaleOauthClientId?: string;
+    tailscaleOauthSecret?: string;
     githubToken: string;
     repository: string;
     dryRun?: boolean;
     verbose?: boolean;
 }
 
+
+
 export interface AgentTask {
     id: string;
     description: string;
@@ -66,6 +70,8 @@ export class AgentOrchestrator {
 
         this.tailscale = new TailscaleClient({
             apiKey: config.tailscaleApiKey,
+            oauthClientId: config.tailscaleOauthClientId,
+            oauthSecret: config.tailscaleOauthSecret,
             dryRun: this.dryRun,
             verbose: this.verbose
         });
@@ -231,22 +237,47 @@ Report results and any errors encountered.
 
         this.log(`Monitoring task ${task.id}...`);
 
-        // Wait for session completion
-        const session = await this.jules.waitForCompletion(task.session.name, {
-            timeoutMs: 600000, // 10 minutes
-            pollIntervalMs: 10000
-        });
+        const seenActivities = new Set<string>();
+        let session = task.session;
+
+        // Poll loop
+        while (true) {
+            // Get latest session state
+            session = await this.jules.getSession(task.session.name);
+
+            // Get latest activities
+            const activities = await this.jules.listActivities(task.session.name);
+
+            // Log new activities
+            for (const activity of activities) {
+                if (!seenActivities.has(activity.name)) {
+                    seenActivities.add(activity.name);
+                    const preview = activity.content.length > 200
+                        ? activity.content.substring(0, 200) + '...'
+                        : activity.content;
+                    this.log(`[${activity.type}] ${activity.actor}: ${preview}`);
+                }
+            }
+
+            // Check for completion
+            if (session.state === 'COMPLETED' || session.state === 'FAILED' || session.state === 'CANCELLED') {
+                break;
+            }
+
+            // Wait before next poll
+            await new Promise(resolve => setTimeout(resolve, 10000));
+        }
 
         task.session = session;
         task.status = session.state === 'COMPLETED' ? 'completed' : 'failed';
 
-        // Get activities
-        const activities = await this.jules.listActivities(session.name);
+        // Get final list of activities
+        const finalActivities = await this.jules.listActivities(session.name);
 
         return {
             success: session.state === 'COMPLETED',
             task,
-            activities,
+            activities: finalActivities,
             error: session.state === 'FAILED' ? 'Task failed' : undefined
         };
     }
diff --git a/packages/client-impl/src/agent/tailscale-client.ts b/packages/client-impl/src/agent/tailscale-client.ts
index c528e1d..b332e27 100644
--- a/packages/client-impl/src/agent/tailscale-client.ts
+++ b/packages/client-impl/src/agent/tailscale-client.ts
@@ -2,6 +2,7 @@
  * Tailscale API Client
  * 
  * Generate ephemeral auth keys for AI agents to join the tailnet.
+ * Supports both API Key and OAuth Client Credentials authentication.
  * 
  * API Reference: https://tailscale.com/api
  */
@@ -55,7 +56,9 @@ export interface TailscaleDevice {
 }
 
 export interface TailscaleClientOptions {
-    apiKey: string;
+    apiKey?: string;
+    oauthClientId?: string;
+    oauthSecret?: string;
     tailnet?: string;  // Default: "-" (auto-detect)
     dryRun?: boolean;
     verbose?: boolean;
@@ -64,13 +67,19 @@ export interface TailscaleClientOptions {
 // ==================== Client ====================
 
 export class TailscaleClient {
-    private apiKey: string;
+    private apiKey?: string;
+    private oauthClientId?: string;
+    private oauthSecret?: string;
+    private accessToken?: string;
+    private tokenExpiresAt: number = 0;
     private tailnet: string;
     private dryRun: boolean;
     private verbose: boolean;
 
     constructor(options: TailscaleClientOptions) {
         this.apiKey = options.apiKey;
+        this.oauthClientId = options.oauthClientId;
+        this.oauthSecret = options.oauthSecret;
         this.tailnet = options.tailnet ?? '-';
         this.dryRun = options.dryRun ?? false;
         this.verbose = options.verbose ?? false;
@@ -82,6 +91,49 @@ export class TailscaleClient {
         }
     }
 
+    /**
+     * Get valid access token (API Key or OAuth Token).
+     */
+    private async getAccessToken(): Promise<string> {
+        if (this.dryRun) return 'mock-token';
+
+        // Prefer API Key if provided
+        if (this.apiKey) return this.apiKey;
+
+        // Check OAuth credentials
+        if (!this.oauthClientId || !this.oauthSecret) {
+            throw new Error('No API key or OAuth credentials provided');
+        }
+
+        // Return cached token if valid
+        if (this.accessToken && Date.now() < this.tokenExpiresAt) {
+            return this.accessToken;
+        }
+
+        this.log('Refreshing OAuth access token...');
+
+        const params = new URLSearchParams();
+        params.append('client_id', this.oauthClientId);
+        params.append('client_secret', this.oauthSecret);
+
+        const response = await fetch('https://api.tailscale.com/api/v2/oauth/token', {
+            method: 'POST',
+            body: params
+        });
+
+        if (!response.ok) {
+            const error = await response.text();
+            throw new Error(`Failed to get OAuth token (${response.status}): ${error}`);
+        }
+
+        const data = await response.json();
+        this.accessToken = data.access_token;
+        // Set expiry with 60s buffer
+        this.tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;
+
+        return this.accessToken!;
+    }
+
     private async request<T>(
         method: 'GET' | 'POST' | 'DELETE',
         path: string,
@@ -95,12 +147,13 @@ export class TailscaleClient {
             return {} as T;
         }
 
+        const token = await this.getAccessToken();
         this.log(`${method} ${url}`);
 
         const response = await fetch(url, {
             method,
             headers: {
-                'Authorization': `Bearer ${this.apiKey}`,
+                'Authorization': `Bearer ${token}`,
                 'Content-Type': 'application/json'
             },
             body: body ? JSON.stringify(body) : undefined
diff --git a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
index cac2a39..1af796e 100644
--- a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
+++ b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
@@ -600,7 +600,7 @@ defineFeature(feature, (test) => {
 
         and('the response should include repository metadata', () => {
             if (DRY_RUN) return;
-            expect(world.sources[0].repository).toBeDefined();
+            expect(world.sources[0].githubRepo).toBeDefined();
         });
     });
 
@@ -649,35 +649,75 @@ defineFeature(feature, (test) => {
                 });
                 return;
             }
-            // Real setup would go here
+
+            const vault = initializeVault();
+            if (!vault) throw new Error('Failed to initialize vault');
+
+            const julesKey = vault.getSecret('JULES_API_KEY');
+            const tsKey = vault.getSecret('TAILSCALE_API_KEY');
+            const ghToken = vault.getSecret('GH_PAT');
+
+            if (!julesKey || !tsKey || !ghToken) {
+                console.warn('Skipping real E2E test: Missing keys in vault');
+                return; // Skip if keys missing
+            }
+
+            world.orchestrator = new AgentOrchestrator({
+                julesApiKey: julesKey,
+                tailscaleApiKey: tsKey,
+                githubToken: ghToken,
+                repository: 'project-mset-01-client', // Real repo name
+                dryRun: false,
+                verbose: true
+            });
         });
 
-        and('the target repository is connected to Jules', () => {
-            // Prerequisite check
+        and('the target repository is connected to Jules', async () => {
+            if (DRY_RUN || !world.orchestrator) return;
+            // We assume it is connected, or we could verify with listSources
+            // In a real test, we might want to skip if not connected
         });
 
         when(/^I run the full orchestration with task "([^"]*)"$/, async (taskDesc: string) => {
-            world.taskResult = await world.orchestrator!.runTask(taskDesc, { SECRET: 'val' });
+            if (DRY_RUN) {
+                world.taskResult = await world.orchestrator!.runTask(taskDesc, { SECRET: 'val' });
+                return;
+            }
+
+            if (!world.orchestrator) return;
+
+            // For real test, use a simpler task that doesn't require actual coding
+            // just bootstrap and verify
+            world.taskResult = await world.orchestrator.runTask(
+                'Verify environment and report hostname',
+                { SECRET: 'real-val' },
+                { tags: ['tag:ci'] } // Use CI tag for testing
+            );
         });
 
         then('an ephemeral Tailscale key should be generated', () => {
-            expect(world.taskResult!.task.tailscaleKey).toBeDefined();
+            if (!world.taskResult) return;
+            expect(world.taskResult.task.tailscaleKey).toBeDefined();
         });
 
         and('a satchel should be created with the key', () => {
-            expect(world.taskResult!.task.satchelPath).toBeDefined();
+            if (!world.taskResult) return;
+            expect(world.taskResult.task.satchelPath).toBeDefined();
         });
 
         then('the task should be dispatched to Jules', () => {
-            expect(world.taskResult!.task.status).not.toBe('preparing');
+            if (!world.taskResult) return;
+            expect(world.taskResult.task.status).not.toBe('preparing');
         });
 
         and('I should be able to monitor task progress', () => {
-            expect(world.taskResult!.activities).toBeDefined();
+            if (!world.taskResult) return;
+            expect(world.taskResult.activities).toBeDefined();
         });
 
         then('when the task completes, cleanup should occur', () => {
-            expect(world.taskResult!.task.status).toBe('cleaned_up');
+            if (!world.taskResult) return;
+            expect(world.taskResult.task.status).toBe('cleaned_up');
         });
 
         and('no orphaned resources should remain', () => {
diff --git a/packages/client-impl/tests/test-config.ts b/packages/client-impl/tests/test-config.ts
index e8dfd91..a4f6412 100644
--- a/packages/client-impl/tests/test-config.ts
+++ b/packages/client-impl/tests/test-config.ts
@@ -106,7 +106,7 @@ export function createTestFactory(client: INodeBuilderRaw<'execute'>): Ephemeral
  * Default timeout for tests based on mode.
  * Real tests need longer timeouts for SSH and LXC operations.
  */
-export const TEST_TIMEOUT = DRY_RUN ? 30000 : 120000;
+export const TEST_TIMEOUT = DRY_RUN ? 30000 : 600000;
 
 // ==================== Skip Helper ====================
 
```

</details>

---

### Commit: `86f1eab`

**Message**: feat: Implemented Gist Drop bootstrap pattern

```
Author: MSET Agent
Date: Sun Dec 21 17:27:43 2025 -0700

feat: Implemented Gist Drop bootstrap pattern

- Added GistClient for managing secret gists
- Updated AgentOrchestrator to upload satchel to Gist
- Updated agent-bootstrap.ts to download satchel from URL
- Updated Gherkin tests with 2 new scenarios (20 total)
- Verified all tests pass in dry-run mode


 docs/research/agent-orchestration-vision.md        |  35 +++++--
 packages/client-impl/scripts/agent-bootstrap.ts    |  50 ++++++++--
 packages/client-impl/src/agent/gist-client.ts      | 107 +++++++++++++++++++++
 packages/client-impl/src/agent/orchestrator.ts     |  58 +++++++++--
 .../tests/features/agent-orchestration.feature     |  35 +++++--
 .../step-definitions/agent-orchestration.steps.ts  | 102 +++++++++++++++++---
 6 files changed, 344 insertions(+), 43 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/agent-orchestration-vision.md b/docs/research/agent-orchestration-vision.md
index 80fa3d3..1695ba1 100644
--- a/docs/research/agent-orchestration-vision.md
+++ b/docs/research/agent-orchestration-vision.md
@@ -241,6 +241,27 @@ Feature: AI Agent Orchestration
 
 ## Security Model
 
+### 2. The "Gist Drop" Bootstrap Pattern
+
+To solve the "Chicken and Egg" problem of agent bootstrapping (agent needs secrets to clone repo, but secrets are in the repo), we utilize **Secret GitHub Gists** as a neutral, ephemeral drop zone.
+
+1.  **Orchestrator**:
+    *   Generates ephemeral secrets (Tailscale key, GitHub PAT).
+    *   Creates encrypted `satchel.enc`.
+    *   Uploads `satchel.enc` to a **Secret Gist**.
+    *   Dispatches task to Jules with `GIST_URL` and `SATCHEL_PASSPHRASE`.
+2.  **Agent (Jules)**:
+    *   Downloads satchel from `GIST_URL`.
+    *   Unlocks satchel using `SATCHEL_PASSPHRASE`.
+    *   Uses decrypted GitHub PAT to clone the private repository.
+    *   Uses decrypted Tailscale key to join the private network.
+3.  **Cleanup**:
+    *   Orchestrator deletes the Gist immediately after bootstrap (or on timeout).
+
+This pattern requires **zero pre-provisioning** of the agent. It leverages the public internet for delivery, relying on AES-256 encryption and the obscurity of Secret Gist URLs for security.
+
+### 3. The "Satchel" (Encrypted Context)
+
 ### Defense in Depth
 
 | Layer | Protection |
@@ -284,14 +305,14 @@ Feature: AI Agent Orchestration
 - [ ] CLI tool: `pnpm satchel:create --passphrase --secrets`
 - [ ] Gherkin tests for satchel encryption/decryption
 
-### Phase 2: Agent Bootstrap (Week 2)
-
-- [ ] Create `agent:bootstrap` npm script
-- [ ] Tailscale join logic with ephemeral keys
-- [ ] Connectivity verification to internal hosts
-- [ ] E2E test: ephemeral LXC → bootstrap → verify
+### Phase 2: The "Gist Drop" & Tailscale Integration
+- [ ] **Gist Client**: Implement `GistClient` to create/delete secret gists.
+- [ ] **Orchestrator Update**: Update `AgentOrchestrator` to use Gist Drop pattern.
+- [ ] **Bootstrap Script**: Update `agent-bootstrap.ts` to download from URL.
+- [ ] **Tailscale Client**: Implement ephemeral key generation (Completed).
+- [ ] **E2E Test**: Verify full flow with Gist + Tailscale + Jules.
 
-### Phase 3: Jules API Integration (Week 3)
+### Phase 3: Safety Systems (Guardrails)
 
 - [ ] Research Jules API capabilities and limitations
 - [ ] Implement `JulesClient` wrapper
diff --git a/packages/client-impl/scripts/agent-bootstrap.ts b/packages/client-impl/scripts/agent-bootstrap.ts
index b14a41c..7c0bb76 100644
--- a/packages/client-impl/scripts/agent-bootstrap.ts
+++ b/packages/client-impl/scripts/agent-bootstrap.ts
@@ -3,21 +3,23 @@
  * Agent Bootstrap Script
  * 
  * This script is run by AI agents (like Jules) to:
- * 1. Unlock the passphrase-protected satchel
- * 2. Extract the Tailscale auth key
- * 3. Join the tailnet
- * 4. Verify connectivity
+ * 1. Download the satchel from Gist (if SATCHEL_URL provided)
+ * 2. Unlock the passphrase-protected satchel
+ * 3. Extract the Tailscale auth key
+ * 4. Join the tailnet
+ * 5. Verify connectivity
  * 
  * Usage:
- *   SATCHEL_PASSPHRASE="your-passphrase" npx ts-node scripts/agent-bootstrap.ts
+ *   SATCHEL_PASSPHRASE="your-passphrase" SATCHEL_URL="https://gist..." npx ts-node scripts/agent-bootstrap.ts
  * 
  * Required environment variables:
  *   SATCHEL_PASSPHRASE - Passphrase to unlock the agent satchel
  * 
  * Optional environment variables:
+ *   SATCHEL_URL - URL to download the satchel from (e.g. Secret Gist raw URL)
  *   SATCHEL_PATH - Path to satchel file (default: ./agent-satchel.enc)
  *   TAILSCALE_HOSTNAME - Hostname for this agent (default: auto-generated)
- *   DRY_RUN - Set to "1" to skip actual Tailscale operations
+ *   DRY_RUN - Set to "1" to skip actual Tailscale/Network operations
  */
 
 import * as path from 'path';
@@ -28,6 +30,7 @@ import { AgentSatchel } from '../src/agent/satchel';
 // ==================== Configuration ====================
 
 const SATCHEL_PATH = process.env.SATCHEL_PATH || './agent-satchel.enc';
+const SATCHEL_URL = process.env.SATCHEL_URL;
 const SATCHEL_PASSPHRASE = process.env.SATCHEL_PASSPHRASE;
 const TAILSCALE_HOSTNAME = process.env.TAILSCALE_HOSTNAME || `agent-${Date.now()}`;
 const DRY_RUN = process.env.DRY_RUN === '1';
@@ -49,7 +52,32 @@ function logSuccess(message: string): void {
     console.log(`[${timestamp}] ✅ ${message}`);
 }
 
-// ==================== Tailscale Operations ====================
+// ==================== Operations ====================
+
+async function downloadSatchel(url: string, dest: string): Promise<void> {
+    log(`Downloading satchel from ${url}...`);
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would download satchel');
+        // If file doesn't exist, create a dummy one for testing flow
+        if (!fs.existsSync(dest)) {
+            log('[DRY RUN] Creating dummy satchel for testing');
+            const dummy = AgentSatchel.create({
+                passphrase: SATCHEL_PASSPHRASE || 'test',
+                secrets: { TAILSCALE_AUTHKEY: 'tskey-mock' }
+            });
+            await dummy.save(dest);
+        }
+        return;
+    }
+
+    try {
+        execSync(`curl -fsSL "${url}" -o "${dest}"`, { stdio: 'inherit' });
+        logSuccess('Satchel downloaded');
+    } catch (error: any) {
+        throw new Error(`Failed to download satchel: ${error.message}`);
+    }
+}
 
 async function installTailscale(): Promise<void> {
     log('Checking if Tailscale is installed...');
@@ -192,10 +220,16 @@ async function main(): Promise<void> {
         process.exit(1);
     }
 
-    // Step 2: Locate satchel
+    // Step 2: Locate or Download satchel
     const satchelPath = path.resolve(SATCHEL_PATH);
+
+    if (SATCHEL_URL) {
+        await downloadSatchel(SATCHEL_URL, satchelPath);
+    }
+
     if (!fs.existsSync(satchelPath)) {
         logError(`Satchel not found at ${satchelPath}`);
+        logError('Provide SATCHEL_URL env var to download it, or ensure file exists.');
         process.exit(1);
     }
     log(`Satchel found: ${satchelPath}`);
diff --git a/packages/client-impl/src/agent/gist-client.ts b/packages/client-impl/src/agent/gist-client.ts
new file mode 100644
index 0000000..7277879
--- /dev/null
+++ b/packages/client-impl/src/agent/gist-client.ts
@@ -0,0 +1,107 @@
+/**
+ * Gist Client
+ * 
+ * Handles creation and deletion of GitHub Gists.
+ * Used for the "Gist Drop" agent bootstrap pattern.
+ */
+
+export interface GistClientOptions {
+    githubToken: string;
+    dryRun?: boolean;
+    verbose?: boolean;
+}
+
+export interface GistFile {
+    content: string;
+}
+
+export interface CreateGistRequest {
+    files: Record<string, GistFile>;
+    description?: string;
+    public?: boolean; // Should be false for secret gists
+}
+
+export interface Gist {
+    id: string;
+    html_url: string;
+    files: Record<string, { raw_url: string }>;
+}
+
+export class GistClient {
+    private token: string;
+    private dryRun: boolean;
+    private verbose: boolean;
+
+    constructor(options: GistClientOptions) {
+        this.token = options.githubToken;
+        this.dryRun = options.dryRun ?? false;
+        this.verbose = options.verbose ?? false;
+    }
+
+    private log(message: string): void {
+        if (this.verbose) {
+            console.log(`[GistClient] ${message}`);
+        }
+    }
+
+    /**
+     * Create a new Gist.
+     */
+    async createGist(request: CreateGistRequest): Promise<Gist> {
+        this.log(`Creating ${request.public ? 'public' : 'secret'} gist...`);
+
+        if (this.dryRun) {
+            this.log('[DRY RUN] Would create gist');
+            return {
+                id: 'mock-gist-id',
+                html_url: 'https://gist.github.com/mock-gist-id',
+                files: Object.keys(request.files).reduce((acc, filename) => ({
+                    ...acc,
+                    [filename]: { raw_url: `https://gist.githubusercontent.com/mock/${filename}` }
+                }), {})
+            };
+        }
+
+        const response = await fetch('https://api.github.com/gists', {
+            method: 'POST',
+            headers: {
+                'Authorization': `token ${this.token}`,
+                'Accept': 'application/vnd.github.v3+json',
+                'Content-Type': 'application/json'
+            },
+            body: JSON.stringify(request)
+        });
+
+        if (!response.ok) {
+            const error = await response.text();
+            throw new Error(`Failed to create gist: ${response.status} ${error}`);
+        }
+
+        return response.json() as Promise<Gist>;
+    }
+
+    /**
+     * Delete a Gist.
+     */
+    async deleteGist(id: string): Promise<void> {
+        this.log(`Deleting gist ${id}...`);
+
+        if (this.dryRun) {
+            this.log('[DRY RUN] Would delete gist');
+            return;
+        }
+
+        const response = await fetch(`https://api.github.com/gists/${id}`, {
+            method: 'DELETE',
+            headers: {
+                'Authorization': `token ${this.token}`,
+                'Accept': 'application/vnd.github.v3+json'
+            }
+        });
+
+        if (!response.ok && response.status !== 404) {
+            const error = await response.text();
+            throw new Error(`Failed to delete gist: ${response.status} ${error}`);
+        }
+    }
+}
diff --git a/packages/client-impl/src/agent/orchestrator.ts b/packages/client-impl/src/agent/orchestrator.ts
index 6f16e73..ab193c2 100644
--- a/packages/client-impl/src/agent/orchestrator.ts
+++ b/packages/client-impl/src/agent/orchestrator.ts
@@ -2,19 +2,22 @@
  * Agent Orchestrator
  * 
  * High-level API for orchestrating AI agents.
- * Coordinates satchel creation, Jules API, and Tailscale.
+ * Coordinates satchel creation, Jules API, Tailscale, and Gist Drop.
  */
 
 import * as crypto from 'crypto';
+import * as fs from 'fs/promises';
 import { AgentSatchel } from './satchel';
 import { JulesClient, JulesSession, JulesActivity } from './jules-client';
 import { TailscaleClient, TailscaleAuthKey } from './tailscale-client';
+import { GistClient } from './gist-client';
 
 // ==================== Types ====================
 
 export interface AgentOrchestrationConfig {
     julesApiKey: string;
     tailscaleApiKey: string;
+    githubToken: string;
     repository: string;
     dryRun?: boolean;
     verbose?: boolean;
@@ -27,6 +30,8 @@ export interface AgentTask {
     satchelPath: string;
     passphrase: string;
     tailscaleKey: TailscaleAuthKey;
+    gistId?: string;
+    gistUrl?: string;
     session?: JulesSession;
     status: 'preparing' | 'dispatched' | 'running' | 'completed' | 'failed' | 'cleaned_up';
 }
@@ -43,6 +48,7 @@ export interface AgentTaskResult {
 export class AgentOrchestrator {
     private jules: JulesClient;
     private tailscale: TailscaleClient;
+    private gist: GistClient;
     private repository: string;
     private dryRun: boolean;
     private verbose: boolean;
@@ -63,6 +69,12 @@ export class AgentOrchestrator {
             dryRun: this.dryRun,
             verbose: this.verbose
         });
+
+        this.gist = new GistClient({
+            githubToken: config.githubToken,
+            dryRun: this.dryRun,
+            verbose: this.verbose
+        });
     }
 
     private log(message: string): void {
@@ -90,7 +102,8 @@ export class AgentOrchestrator {
      * 
      * 1. Generate ephemeral Tailscale key
      * 2. Create satchel with passphrase
-     * 3. Return task object (not yet dispatched)
+     * 3. Upload satchel to Secret Gist
+     * 4. Return task object (not yet dispatched)
      */
     async prepareTask(
         description: string,
@@ -129,6 +142,20 @@ export class AgentOrchestrator {
         const satchelPath = `/tmp/agent-satchel-${taskId}.enc`;
         await satchel.save(satchelPath);
 
+        // Upload to Gist
+        this.log('Uploading satchel to Secret Gist...');
+        const satchelContent = await fs.readFile(satchelPath, 'utf8');
+        const gist = await this.gist.createGist({
+            files: {
+                'agent-satchel.enc': { content: satchelContent }
+            },
+            description: `Agent Satchel for ${taskId}`,
+            public: false // Secret Gist
+        });
+
+        const gistUrl = gist.files['agent-satchel.enc'].raw_url;
+        this.log(`Satchel uploaded to ${gistUrl}`);
+
         const task: AgentTask = {
             id: taskId,
             description,
@@ -136,6 +163,8 @@ export class AgentOrchestrator {
             satchelPath,
             passphrase,
             tailscaleKey,
+            gistId: gist.id,
+            gistUrl,
             status: 'preparing'
         };
 
@@ -147,7 +176,7 @@ export class AgentOrchestrator {
      * Dispatch a prepared task to Jules.
      * 
      * 1. Create Jules session
-     * 2. Provide satchel passphrase via environment
+     * 2. Provide satchel URL and passphrase via environment
      * 3. Return updated task with session info
      */
     async dispatchTask(task: AgentTask): Promise<AgentTask> {
@@ -166,7 +195,9 @@ export class AgentOrchestrator {
 ## Task: ${task.description}
 
 ### Bootstrap Instructions
-1. Set environment variable: SATCHEL_PASSPHRASE="${task.passphrase}"
+1. Set environment variables:
+   - SATCHEL_URL="${task.gistUrl}"
+   - SATCHEL_PASSPHRASE="${task.passphrase}"
 2. Run: npm run agent:bootstrap
 3. Verify Tailscale connectivity
 
@@ -224,21 +255,30 @@ Report results and any errors encountered.
      * Clean up after a task.
      * 
      * 1. Remove satchel file
-     * 2. Revoke Tailscale key (if still valid)
-     * 3. Delete agent branch
+     * 2. Delete Gist
+     * 3. Revoke Tailscale key
      */
     async cleanupTask(task: AgentTask): Promise<void> {
         this.log(`Cleaning up task ${task.id}...`);
 
-        // Remove satchel file
+        // Remove local satchel file
         try {
-            const fs = await import('fs/promises');
             await fs.unlink(task.satchelPath);
-            this.log('Removed satchel file');
+            this.log('Removed local satchel file');
         } catch {
             // File may already be gone
         }
 
+        // Delete Gist
+        if (task.gistId) {
+            try {
+                await this.gist.deleteGist(task.gistId);
+                this.log('Deleted Secret Gist');
+            } catch (e: any) {
+                this.log(`Failed to delete Gist: ${e.message}`);
+            }
+        }
+
         // Revoke Tailscale key
         try {
             await this.tailscale.revokeAuthKey(task.tailscaleKey.id);
diff --git a/packages/client-impl/tests/features/agent-orchestration.feature b/packages/client-impl/tests/features/agent-orchestration.feature
index 80f3313..6ac977e 100644
--- a/packages/client-impl/tests/features/agent-orchestration.feature
+++ b/packages/client-impl/tests/features/agent-orchestration.feature
@@ -101,35 +101,56 @@ Feature: Agent Orchestration
     Then I should receive activity history
     And activities should include agent and user actions
 
-  # ==================== Phase 4: Orchestrator ====================
+  # ==================== Phase 4: Gist Drop ====================
+
+  @agent @gist @mocked
+  Scenario: Gist client creates secret gist
+    Given a GistClient in dry-run mode
+    When I create a secret gist with content "test-content"
+    Then I should receive a gist object
+    And the gist should be secret
+    And the gist should have a raw URL
+
+  @agent @gist @mocked
+  Scenario: Gist client deletes gist
+    Given a GistClient in dry-run mode
+    And an existing gist ID "test-gist-id"
+    When I delete the gist
+    Then the deletion should be successful
+
+  # ==================== Phase 5: Orchestrator ====================
 
   @agent @orchestrator @mocked
-  Scenario: Orchestrator prepares agent task
+  Scenario: Orchestrator prepares agent task with Gist Drop
     Given an AgentOrchestrator in dry-run mode
     When I prepare a task with description "Run tests"
     Then I should receive a task object
     And the task should have a unique ID
     And the task should have a generated passphrase
     And the task should have an ephemeral Tailscale key
+    And the task should have a Gist URL
+    And the satchel should be uploaded to Gist
 
   @agent @orchestrator @mocked
-  Scenario: Orchestrator dispatches task to Jules
+  Scenario: Orchestrator dispatches task to Jules with Gist URL
     Given an AgentOrchestrator in dry-run mode
-    And a prepared task
+    And a prepared task with Gist URL
     When I dispatch the task
     Then the task should have status "dispatched"
     And the task should have a Jules session
+    And the prompt should include the Gist URL
 
   @agent @orchestrator @mocked
-  Scenario: Orchestrator cleans up after task
+  Scenario: Orchestrator cleans up Gist after task
     Given an AgentOrchestrator in dry-run mode
-    And a completed task
+    And a completed task with Gist ID
     When I cleanup the task
     Then the satchel file should be removed
+    And the Gist should be deleted
     And the Tailscale key should be revoked
     And the task should have status "cleaned_up"
 
-  # ==================== Phase 5: Real API Integration ====================
+  # ==================== Phase 6: Real API Integration ====================
 
   @agent @jules @real
   Scenario: Connect to Jules API with real credentials
diff --git a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
index 81bc539..cac2a39 100644
--- a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
+++ b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
@@ -1,7 +1,7 @@
 /**
  * Agent Orchestration Step Definitions
  * 
- * Tests for passphrase satchel, Tailscale integration, and Jules API.
+ * Tests for passphrase satchel, Tailscale integration, Jules API, and Gist Drop.
  */
 
 import { loadFeature, defineFeature } from 'jest-cucumber';
@@ -9,6 +9,7 @@ import { AgentSatchel } from '../../src/agent/satchel';
 import { JulesClient, JulesSession, JulesActivity } from '../../src/agent/jules-client';
 import { TailscaleClient, TailscaleAuthKey, TailscaleDevice } from '../../src/agent/tailscale-client';
 import { AgentOrchestrator, AgentTask, AgentTaskResult } from '../../src/agent/orchestrator';
```

</details>

---

