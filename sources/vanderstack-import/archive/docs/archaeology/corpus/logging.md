# Archaeology Review: logging

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `logging` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/logging-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: logging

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
5. **Focus on your domain**: Only analyze patterns relevant to `logging`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `logging`

```
996a5c5 archaeology: complete all 93 corpus documents (29MB)
e2fbbc7 archaeology: add batch 2 corpus documents (10 more tags)
2d77a7d archaeology: add self-contained corpus documents for agent fleet
9a7273f archaeology: separate agent vs orchestrator concerns
f1aa6f2 archaeology: add distributed agent fleet infrastructure
695488c archaeology: add comprehensive semantic labeling categories (90 tags)
9af3b0d archaeology(P1): executor layer deep dive complete
4efcdb9 archaeology(F2-F3): research docs and grants verified complete
b25a09f archaeology: thematic reorganization of research groups
37ac210 archaeology: methodology update + A3 re-assessment
aff9d4b archaeology(A4-A5): CRITICAL GAP - Gherkin implementation ~98% missing
26a1b57 archaeology(A3): complete Phase A3 - Agent Foundation preserved
407834c archaeology(A2): complete Phase A2, recover testing-ethos.md
bf8bdff archaeology(A1.4): verify original philosophy preserved
27063ef archaeology(A1.3): assess ephemeral testing & provider patterns
a5ebfe8 archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine
421c7ab archaeology(A1.1): recover Chainability & Secret Encapsulation tenets
aee72ef feat(topology): add abstract network requirements support
88ebb47 feat(dx): agent-first DX improvements for topology tracking
cc6313a feat(provider-long-running): add pre-flight topology validation to transferFile
67fb575 feat(provider-tailscale): add waitForPeer and topology emission
56a372c refactor: clean break migration - remove legacy topology system
44472af docs: add provider topology emission to FEATURE_INVENTORY
99b8a81 feat: add topology emission to Proxmox and Terraform providers
2c1fc79 feat: add runtime topology tracking to FluentChainBuilder (Phase 3)
78f0bd2 feat: add topology provider contract and debug utilities (Phase 2)
0fbdb4c feat: add dynamic topology type accumulation (Phase 1)
0695b0c docs: update network topology documentation with implementation status
ff784a7 feat: add compile-time topology example
c89c0c9 feat: add compile-time topology safety (Phase B+C)
```

---

## Commit Details

### Commit: `996a5c5`

**Message**: archaeology: complete all 93 corpus documents (29MB)

```
Author: Shadow Runner
Date: Tue Jan 6 13:30:36 2026 -0700

archaeology: complete all 93 corpus documents (29MB)

Full corpus for distributed agent fleet archaeology:

Group 1: Foundation (7) - philosophy, documentation, contracts-interfaces, etc.
Group 2: Security (7) - authorization, authentication, secrets-management, etc.
Group 3: Execution (8) - execution-engine, middleware-pipeline, handler-registry, etc.
Group 4: Observability (5) - logging, error-handling, diagnostics-debugging, etc.
Group 5: Networking (5) - ssh-transport, vpn-mesh, multi-hop-execution, etc.
Group 6: Providers (29) - all provider-* tags plus patterns
Group 7: Testing (7) - bdd-dsl, test-infrastructure, step-definitions, etc.
Group 8: Agent (6) - jules-api, agent-orchestrator, satchel-pattern, etc.
Group 9: Client (5) - fluent-api, context-spawning, extension-system, etc.
Group 10: Engineering (8) - refactoring, build-release, checkpoint-commit, etc.
Cross-Cutting (6) - breaking-change, case-study, session-handoff, etc.

Each document is self-contained with:
- Agent instructions and output location
- All matching commits with metadata
- Full diffs in expandable sections

Ready for 1:1 agent-to-corpus assignment.


 docs/archaeology/corpus/agent-bootstrap.md         |  1633 +++
 docs/archaeology/corpus/agent-tailscale-api.md     |   575 +
 docs/archaeology/corpus/audit-compliance.md        |  9161 ++++++++++++++
 docs/archaeology/corpus/authentication.md          |   532 +
 docs/archaeology/corpus/breaking-change.md         |  4637 +++++++
 docs/archaeology/corpus/build-release.md           |  4991 ++++++++
 docs/archaeology/corpus/case-study.md              |  9687 +++++++++++++++
 docs/archaeology/corpus/chain-builder-evolution.md |  1074 ++
 docs/archaeology/corpus/chain-steps.md             |  4631 +++++++
 docs/archaeology/corpus/checkpoint-commit.md       |  8295 +++++++++++++
 docs/archaeology/corpus/client-exports.md          |  3242 +++++
 docs/archaeology/corpus/concurrency-streaming.md   |  5167 ++++++++
 docs/archaeology/corpus/context-spawning.md        |   576 +
 docs/archaeology/corpus/contracts-interfaces.md    |  2284 ++++
 docs/archaeology/corpus/define-provider-pattern.md |   584 +
 docs/archaeology/corpus/dependencies.md            |    84 +
 docs/archaeology/corpus/deprecation.md             |   570 +
 docs/archaeology/corpus/developer-experience.md    |  4805 ++++++++
 docs/archaeology/corpus/diagnostics-debugging.md   |  3007 +++++
 docs/archaeology/corpus/documentation-migration.md |  1716 +++
 docs/archaeology/corpus/documentation.md           | 10004 ++++++++++++++++
 docs/archaeology/corpus/error-handling.md          |  4736 ++++++++
 docs/archaeology/corpus/extension-system.md        |   825 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/corpus/agent-bootstrap.md b/docs/archaeology/corpus/agent-bootstrap.md
new file mode 100644
index 0000000..bb79c30
--- /dev/null
+++ b/docs/archaeology/corpus/agent-bootstrap.md
@@ -0,0 +1,1633 @@
+# Corpus: agent-bootstrap
+
+> **Purpose**: Self-contained document for agent review (no git commands needed)
+> **Generated**: 2026-01-06
+> **Tag**: `agent-bootstrap`
+
+---
+
+## Instructions for Reviewing Agent
+
+You are reviewing the **`agent-bootstrap`** domain. Your task:
+
+1. Read through ALL commits below
+2. Study the file contents and diffs
+3. Compare historical patterns against current implementation
+4. Produce a gap analysis following the template in `agent-fleet-instructions.md`
+
+**OUTPUT**: Save your analysis to `docs/archaeology/gaps/agent-bootstrap-gap-analysis.md`
+
+---
+
+## Commits in This Domain
+
+```
+d1cfddf feat(provider-gistdrop): Add Gist Drop Bootstrap Provider
+a413ed3 checkpoint: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming
+86f1eab feat: Implemented Gist Drop bootstrap pattern
+```
+
+---
+
+## Commit Details
+
+### Commit: `d1cfddf`
+
+**Message**: feat(provider-gistdrop): Add Gist Drop Bootstrap Provider
+
+```
+Author: Shadow Runner
+Date: Sat Jan 3 13:09:53 2026 -0700
+
+feat(provider-gistdrop): Add Gist Drop Bootstrap Provider
+
+Phase 1 of Secrets Bootstrap case study:
+
+**New Provider: @mset/provider-gistdrop**
+- prepare(): Creates encrypted satchel, uploads to GitHub Gist
+- deploy(): Full automation with K8s exec + SSH chain support
+- cleanup(): Deletes Gist after successful bootstrap
+- Customizable passphraseEnvVar (default: PASSPHRASE)
+
+**Scripts & Examples**
+- scripts/gist-drop-prepare.ts: Standalone orchestrator
+- scripts/gist-drop-receive.ts: Bootstrap receiver (runs in pod)
+- examples/gistdrop-full-automation.ts: End-to-end case study demo
+- examples/generate-bootstrap-oneliner.ts: One-liner generator
+- examples/inject-bootstrap.ts: SSH chain test
+
+**Case Study Documentation**
+- packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
+- Documents DX friction: package imports, vault loading, key naming
+- Includes GistDropProvider usage examples
+
+**Security Model**
+- AES-256-GCM encryption with scrypt key derivation
+- Secret GitHub Gist (not indexed)
+- Out-of-band passphrase delivery
+- Ephemeral: Gist deleted after use
+
+
+ examples/generate-bootstrap-oneliner.ts            | 215 ++++++++++
+ examples/gistdrop-full-automation.ts               | 110 ++++++
+ examples/inject-bootstrap.ts                       |  87 +++++
+ examples/test-bootstrap-delivery.ts                |  92 +++++
+ .../implementation-journey-secrets-bootstrap.md    | 409 +++++++++++++++++++
+ packages/providers/provider-gistdrop/package.json  |  32 ++
+ packages/providers/provider-gistdrop/src/index.ts  |  22 ++
+ .../providers/provider-gistdrop/src/provider.ts    | 435 +++++++++++++++++++++
+ packages/providers/provider-gistdrop/tsconfig.json |  12 +
+ pnpm-lock.yaml                                     | 155 ++++++--
+ scripts/bootstrap.sh                               | 117 ++++++
+ scripts/gist-drop-prepare.ts                       | 169 ++++++++
+ scripts/gist-drop-receive.ts                       | 171 ++++++++
+ 13 files changed, 1983 insertions(+), 43 deletions(-)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/examples/generate-bootstrap-oneliner.ts b/examples/generate-bootstrap-oneliner.ts
+new file mode 100644
+index 0000000..ef22f76
+--- /dev/null
++++ b/examples/generate-bootstrap-oneliner.ts
+@@ -0,0 +1,215 @@
++#!/usr/bin/env npx tsx
++/**
++ * Generate Bootstrap One-Liner
++ * 
++ * Uses GistDropProvider to create a satchel and bootstrap script,
++ * then outputs the one-liner command.
++ * 
++ * Usage: pnpm tsx examples/generate-bootstrap-oneliner.ts
++ */
++
++import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
++import { Satchel } from '../packages/providers/provider-satchel/dist/satchel.js';
++import { randomBytes } from 'crypto';
++
++const BOOTSTRAP_SECRETS = ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'];
++const REPO = 'vanderstack/project-mset-01-client';
++const CLONE_PATH = '/root/project-mset-01-client';
++
++async function main() {
++    console.log('🔐 Generate Bootstrap One-Liner\n');
++    console.log('═'.repeat(60));
++
++    // Load vault
++    const vault = new VaultSecretProvider({ verbose: false });
++
++    const ghPat = (await vault.resolve('GH_PAT'))?.value;
++    if (!ghPat) {
++        console.error('❌ GH_PAT not found in vault');
++        process.exit(1);
++    }
++
++    // Collect secrets
++    const secretsMap: Record<string, string> = {};
++    for (const key of BOOTSTRAP_SECRETS) {
++        const res = await vault.resolve(key);
++        if (res?.value) secretsMap[key] = res.value;
++    }
++
++    // Generate passphrase
++    const passphrase = randomBytes(24).toString('base64');
++
++    // Create satchel
++    const satchel = await Satchel.create(passphrase, secretsMap);
++    const encryptedB64 = satchel.export().toString('base64');
++
++    // Generate bootstrap script
++    const bootstrapScript = generateBootstrapScript();
++
++    // Create gist
++    console.log('\n📤 Creating Gist...');
++    const response = await fetch('https://api.github.com/gists', {
++        method: 'POST',
++        headers: {
++            'Authorization': `Bearer ${ghPat}`,
++            'Accept': 'application/vnd.github+json',
++            'X-GitHub-Api-Version': '2022-11-28',
++            'Content-Type': 'application/json',
++        },
++        body: JSON.stringify({
++            description: `[MSET] Agent Bootstrap - ${new Date().toISOString()}`,
++            public: false,
++            files: {
++                'satchel.enc': { content: encryptedB64 },
++                'bootstrap.sh': { content: bootstrapScript },
++            },
++        }),
++    });
++
++    if (!response.ok) {
++        console.error(`❌ Failed to create gist: ${response.status}`);
++        process.exit(1);
++    }
++
++    const gist = await response.json() as {
++        id: string;
++        html_url: string;
++        files: Record<string, { raw_url: string }>;
++    };
++
++    const bootstrapUrl = gist.files['bootstrap.sh']?.raw_url;
++    const satchelUrl = gist.files['satchel.enc']?.raw_url;
++
++    // Update bootstrap script with satchel URL
++    await fetch(`https://api.github.com/gists/${gist.id}`, {
++        method: 'PATCH',
++        headers: {
++            'Authorization': `Bearer ${ghPat}`,
++            'Accept': 'application/vnd.github+json',
++            'X-GitHub-Api-Version': '2022-11-28',
++            'Content-Type': 'application/json',
++        },
++        body: JSON.stringify({
++            files: {
++                'bootstrap.sh': { content: generateBootstrapScript(satchelUrl) },
++            },
++        }),
++    });
++
++    // Get updated URL
++    const updatedGist = await fetch(`https://api.github.com/gists/${gist.id}`, {
++        headers: { 'Authorization': `Bearer ${ghPat}`, 'Accept': 'application/vnd.github+json' },
++    }).then(r => r.json()) as typeof gist;
++
++    const finalUrl = updatedGist.files['bootstrap.sh']?.raw_url;
++
++    console.log(`   ✅ Gist: ${gist.id}`);
++
++    // Output the one-liner
++    console.log('\n' + '═'.repeat(60));
++    console.log('✅ ONE-LINER READY');
++    console.log('═'.repeat(60));
++
++    console.log('\n📋 STEP 1: Set the passphrase (do this FIRST in the target):');
++    console.log(`\nexport PASSPHRASE="${passphrase}"\n`);
++
++    console.log('\n📋 STEP 2: Run the bootstrap (all-in-one):');
++    console.log(`\ncurl -sL '${finalUrl}' | bash\n`);
++
++    console.log('\n📋 COMBINED (if passphrase already set as $PASSPHRASE):');
++    console.log(`\ncurl -sL '${finalUrl}' | bash\n`);
++
++    console.log('\n🧹 CLEANUP (after successful bootstrap):');
++    console.log(`curl -X DELETE -H "Authorization: Bearer \\$GH_PAT" https://api.github.com/gists/${gist.id}`);
++
++    console.log('\n📖 View Gist:', gist.html_url);
++}
++
++function generateBootstrapScript(satchelUrl = 'SATCHEL_URL_PLACEHOLDER'): string {
++    return `#!/bin/bash
++# MSET 01 Client Bootstrap
++# Generated by generate-bootstrap-oneliner.ts
++# Requires: PASSPHRASE environment variable
++
++set -e
++
++SATCHEL_URL="${satchelUrl}"
++CLONE_PATH="${CLONE_PATH}"
++REPO="${REPO}"
++
++echo "🔓 MSET 01 Client Bootstrap"
++echo "════════════════════════════════════════════════════════════"
++
++if [ -z "$PASSPHRASE" ]; then
++    echo "❌ Error: PASSPHRASE not set. Run: export PASSPHRASE=\\"your-passphrase\\""
++    exit 1
++fi
++
++echo ""
++echo "📥 Downloading and decrypting satchel..."
++
++SECRETS=$(curl -sL "$SATCHEL_URL" | node -e '
++const crypto = require("crypto");
++let data = "";
++process.stdin.on("data", chunk => data += chunk);
++process.stdin.on("end", () => {
++    const buffer = Buffer.from(data.trim(), "base64");
++    const key = crypto.scryptSync(process.env.PASSPHRASE, "mset-agent-satchel", 32);
++    const iv = buffer.subarray(0, 16);
++    const authTag = buffer.subarray(16, 32);
++    const encrypted = buffer.subarray(32);
++    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
++    decipher.setAuthTag(authTag);
++    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
++    const secrets = JSON.parse(decrypted.toString());
++    for (const [k, v] of Object.entries(secrets)) {
++        console.log(\`export \${k}="\${String(v).replace(/"/g, "\\\\\\"")}"\\n\`);
++    }
++});
++')
++
++if [ -z "$SECRETS" ]; then
++    echo "❌ Failed to decrypt. Check passphrase."
++    exit 1
++fi
++
++eval "$SECRETS"
++echo "   ✅ Satchel decrypted"
++
++echo ""
++echo "📦 Cloning repository..."
++if [ -d "$CLONE_PATH/.git" ]; then
++    cd "$CLONE_PATH" && git pull
++else
++    git clone "https://\${GH_PAT}@github.com/$REPO.git" "$CLONE_PATH"
++fi
++echo "   ✅ Repo ready"
++
++if [ -n "$FLEET_SSH_PRIVATE_KEY" ]; then
++    echo ""
++    echo "🔑 Installing SSH key..."
++    mkdir -p ~/.ssh
++    echo "$FLEET_SSH_PRIVATE_KEY" > ~/.ssh/id_ed25519
++    chmod 600 ~/.ssh/id_ed25519
++    echo "   ✅ SSH key installed"
++fi
++
++echo ""
++echo "📦 Installing dependencies..."
++cd "$CLONE_PATH"
++if command -v pnpm &> /dev/null; then
++    pnpm install 2>/dev/null
++elif command -v npm &> /dev/null; then
++    npm install
++fi
++echo "   ✅ Done"
++
++echo ""
++echo "════════════════════════════════════════════════════════════"
++echo "✅ BOOTSTRAP COMPLETE"
++echo "════════════════════════════════════════════════════════════"
++echo "📍 01 Client: $CLONE_PATH"
++`;
++}
++
++main().catch(console.error);
+diff --git a/examples/gistdrop-full-automation.ts b/examples/gistdrop-full-automation.ts
+new file mode 100644
+index 0000000..bd79287
+--- /dev/null
++++ b/examples/gistdrop-full-automation.ts
+@@ -0,0 +1,110 @@
++#!/usr/bin/env npx tsx
++/**
++ * Full Automation: Gist Drop Bootstrap to K3s Antigravity Pod
++ * 
++ * This demonstrates the complete Gist Drop pattern for the case study:
++ * 1. Creates encrypted satchel with GH_PAT and SSH key
++ * 2. Uploads to secret GitHub Gist  
++ * 3. Executes bootstrap in K3s pod via SSH chain
++ * 4. Cleans up the gist afterward
++ * 
++ * Usage: pnpm tsx examples/gistdrop-full-automation.ts
++ */
++
++import { mset } from '@mset/client';
++import { VaultSecretProvider } from '@mset/secrets';
++import path from 'node:path';
++import { fileURLToPath } from 'node:url';
++
++const __dirname = path.dirname(fileURLToPath(import.meta.url));
++const projectRoot = path.resolve(__dirname, '..');
++
++async function main() {
++    console.log('🚀 Gist Drop Full Automation\n');
++    console.log('═'.repeat(60));
++    console.log('Case Study: Secrets Bootstrap to K3s Antigravity Pod');
++    console.log('═'.repeat(60));
++
++    // Load vault for configuration
++    const vault = new VaultSecretProvider({ projectRoot });
++    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
++    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
++
++    if (!jb || !th) {
++        console.error('❌ Missing PROXMOX_HOST_1 or PROXMOX_HOST_2');
++        process.exit(1);
++    }
++
++    console.log(`\n📡 SSH Chain: local → ${jb} → ${th} → CT200 → K3s Pod`);
++
++    // Create SSH chain executor
++    const runHost = async (cmd: string) => {
++        return mset({ projectRoot })
++            .vault()
++            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
++            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
++            .exec(cmd);
++    };
++
++    // Step 1: Get pod name
++    console.log('\n🔍 Step 1: Finding Antigravity pod...');
++    const podResult = await runHost('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name');
++    if (!podResult.stdout?.trim()) {
++        console.error('❌ No pods found');
++        process.exit(1);
++    }
++    const podName = podResult.stdout.trim().split('\n')[0].replace('pod/', '');
++    console.log(`   ✅ Found: ${podName}`);
++
++    // Step 2: Import and use GistDropProvider
++    console.log('\n📦 Step 2: Loading GistDropProvider...');
++    const { GistDropProvider } = await import('../packages/providers/provider-gistdrop/dist/index.js');
++
++    // Create a simple context-less API
++    const gistDrop = GistDropProvider.createReal({} as any);
++
++    // Step 3: Deploy!
++    console.log('\n🚀 Step 3: Deploying via Gist Drop...');
++
++    const result = await gistDrop.deploy({
++        secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
++        podName,
++        namespace: 'antigravity',
++        description: '[MSET Case Study] Full Automation Demo',
++        executor: async (k8sCmd: string) => {
++            // Run via SSH chain: pct exec 200 -- <k8s command>
++            const fullCmd = `pct exec 200 -- ${k8sCmd}`;
++            console.log(`   Executing: ${fullCmd.substring(0, 80)}...`);
++            const res = await runHost(fullCmd);
++            return {
++                stdout: res.stdout ?? '',
++                stderr: res.stderr,
++                exitCode: res.exitCode,
++            };
++        },
++    });
++
++    // Step 4: Report results
++    console.log('\n' + '═'.repeat(60));
++    if (result.success) {
++        console.log('✅ BOOTSTRAP SUCCESSFUL!');
++        console.log('═'.repeat(60));
++        console.log('\n📝 Output:');
++        console.log(result.output);
++
++        // Cleanup gist
++        console.log('\n🧹 Cleaning up gist...');
++        await gistDrop.cleanup(result.gistId);
++        console.log(`   ✅ Deleted gist: ${result.gistId}`);
++    } else {
++        console.log('❌ BOOTSTRAP FAILED');
++        console.log('═'.repeat(60));
++        console.log('\n📝 Error:', result.error);
++        console.log('\n📝 Output:', result.output);
++        console.log('\n⚠️  Gist NOT deleted for debugging:', result.gistUrl);
++    }
++
++    console.log('\n📖 Case Study Complete!');
++}
++
++main().catch(console.error);
+diff --git a/examples/inject-bootstrap.ts b/examples/inject-bootstrap.ts
+new file mode 100644
+index 0000000..3ae5832
+--- /dev/null
++++ b/examples/inject-bootstrap.ts
+@@ -0,0 +1,87 @@
++#!/usr/bin/env npx tsx
++/**
++ * Inject Boot Credentials into K3s Antigravity Pod
++ * 
++ * Uses proven SSH chain pattern: vault() -> ssh(PROXMOX_HOST_1) -> ssh(PROXMOX_HOST_2) -> pct exec 200
++ */
++import { mset } from '@mset/client';
++import { VaultSecretProvider } from '@mset/secrets';
++import path from 'node:path';
++import { fileURLToPath } from 'node:url';
++
++const __dirname = path.dirname(fileURLToPath(import.meta.url));
++const projectRoot = path.resolve(__dirname, '..');
++
++const GIST_URL = process.env.GIST_URL;
++const PASSPHRASE = process.env.PASSPHRASE;
++
++async function main() {
++    console.log('🚀 Bootstrap Delivery to K3s Antigravity\n');
++    console.log('═'.repeat(60));
++
++    if (!GIST_URL || !PASSPHRASE) {
++        console.error('Usage: GIST_URL="..." PASSPHRASE="..." pnpm tsx examples/inject-bootstrap.ts');
++        process.exit(1);
++    }
++
++    const vault = new VaultSecretProvider({ projectRoot });
++    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
++    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
++
++    if (!jb || !th) {
++        console.error('❌ Missing PROXMOX_HOST_1 or PROXMOX_HOST_2 in vault');
++        process.exit(1);
++    }
++
++    console.log(`\n📡 SSH chain: local → ${jb} → ${th} → CT200`);
++
++    const runHost = async (cmd: string) => {
++        return mset({ projectRoot })
++            .vault()
++            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
++            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
++            .exec(cmd);
++    };
++
++    // Step 1: Get pod name
++    console.log('\n1️⃣  Getting Antigravity pod...');
++    const podResult = await runHost('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name');
++    console.log('   Raw output:', JSON.stringify(podResult.stdout));
++
++    if (!podResult.stdout?.trim()) {
++        console.error('   ❌ No pods found or empty response');
++        console.error('   stderr:', podResult.stderr);
++        process.exit(1);
++    }
++
++    const podName = podResult.stdout.trim().split('\n')[0];
++    console.log(`   ✅ Pod: ${podName}`);
++
++    // Step 2: Test satchel download
++    console.log('\n2️⃣  Testing satchel download...');
```

</details>

---

### Commit: `e2fbbc7`

**Message**: archaeology: add batch 2 corpus documents (10 more tags)

```
Author: Shadow Runner
Date: Tue Jan 6 13:22:47 2026 -0700

archaeology: add batch 2 corpus documents (10 more tags)

Batch 2 provider-focused corpus documents:
- provider-ansible.md (376K)
- provider-terraform.md (79K)
- provider-kubernetes.md (619K) - largest, many K8s commits
- provider-docker-compose.md (75K)
- provider-fs.md (32K)
- provider-ssh.md (45K)
- provider-satchel.md (30K)
- provider-gist.md (183K)
- provider-gistdrop.md (96K)
- satchel-pattern.md (58K)

Updated generate-tag-corpus.sh with batch2 command.
Total corpus: 20 documents, ~4.5MB


 docs/archaeology/corpus/provider-ansible.md        | 4794 ++++++++++
 docs/archaeology/corpus/provider-docker-compose.md | 2297 +++++
 docs/archaeology/corpus/provider-fs.md             | 1132 +++
 docs/archaeology/corpus/provider-gist.md           | 5334 +++++++++++
 docs/archaeology/corpus/provider-gistdrop.md       | 2771 ++++++
 docs/archaeology/corpus/provider-kubernetes.md     | 9272 ++++++++++++++++++++
 docs/archaeology/corpus/provider-satchel.md        | 1140 +++
 docs/archaeology/corpus/provider-ssh.md            | 1386 +++
 docs/archaeology/corpus/provider-terraform.md      | 2538 ++++++
 docs/archaeology/corpus/satchel-pattern.md         | 2026 +++++
 scripts/generate-tag-corpus.sh                     |   67 +-
 11 files changed, 32751 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/corpus/provider-ansible.md b/docs/archaeology/corpus/provider-ansible.md
new file mode 100644
index 0000000..edf253f
--- /dev/null
+++ b/docs/archaeology/corpus/provider-ansible.md
@@ -0,0 +1,4794 @@
+# Corpus: provider-ansible
+
+> **Purpose**: Self-contained document for agent review (no git commands needed)
+> **Generated**: 2026-01-06
+> **Tag**: `provider-ansible`
+
+---
+
+## Instructions for Reviewing Agent
+
+You are reviewing the **`provider-ansible`** domain. Your task:
+
+1. Read through ALL commits below
+2. Study the file contents and diffs
+3. Compare historical patterns against current implementation
+4. Produce a gap analysis following the template in `agent-fleet-instructions.md`
+
+**OUTPUT**: Save your analysis to `docs/archaeology/gaps/provider-ansible-gap-analysis.md`
+
+---
+
+## Commits in This Domain
+
+```
+44472af docs: add provider topology emission to FEATURE_INVENTORY
+6fbb28d docs: add Phase 3 features to FEATURE_INVENTORY
+d33fc0a docs: update design doc and feature inventory for Phase 1-2
+8cb5c46 docs: add Right Tool for the Job analysis and update Feature Inventory
+690161e docs: update FEATURE_INVENTORY with extensibility and completed features
+f5b3254 docs: update FEATURE_INVENTORY and add result-utils tests
+e2499ed docs: comprehensive feature inventory update from case studies
+eece479 docs: update FEATURE_INVENTORY with features from case studies
+bd3b3e8 docs: add comprehensive feature inventory
+9a7e568 docs(provider-ansible): add comprehensive configuration management guide
+4f06fc8 feat: Create core platform feature inventory
+b92027a feat(provider-ansible): Add @mset/provider-ansible package
+472938e feat(experiments): add Ansible provider module
+7a38211 feat(runbooks): add Ansible provider step definitions
+55a2ae2 Checkpoint: Ansible, Orchestration, and AI Agent tests
+```
+
+---
+
+## Commit Details
+
+### Commit: `44472af`
+
+**Message**: docs: add provider topology emission to FEATURE_INVENTORY
+
+```
+Author: Shadow Runner
+Date: Mon Jan 5 16:05:20 2026 -0700
+
+docs: add provider topology emission to FEATURE_INVENTORY
+
+
+ docs/FEATURE_INVENTORY.md | 2 ++
+ 1 file changed, 2 insertions(+)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
+index 07894da..889b27d 100644
+--- a/docs/FEATURE_INVENTORY.md
++++ b/docs/FEATURE_INVENTORY.md
+@@ -458,6 +458,8 @@ Features implemented during implementation journey case studies:
+ | Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
+ | `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
+ | `inspectTopology()` | ✅ | Formatted debug output for console logging |
++| Proxmox `pct.create` topology | ✅ | Returns topologyEmission with nodeId/platform/parent |
++| Terraform `getTopologyFromState()` | ✅ | Parses state to extract topology (proxmox, AWS, GCP, Azure) |
+ 
+ ### Infrastructure Assets Created
+ | Asset | Location | Purpose |
+```
+
+</details>
+
+---
+
+### Commit: `6fbb28d`
+
+**Message**: docs: add Phase 3 features to FEATURE_INVENTORY
+
+```
+Author: Shadow Runner
+Date: Mon Jan 5 15:55:33 2026 -0700
+
+docs: add Phase 3 features to FEATURE_INVENTORY
+
+- Add runtime topology tracking, getRuntimeTopology(), inspectTopology()
+- Update Network Topology journey section with 3 new features
+
+
+ docs/FEATURE_INVENTORY.md | 3 +++
+ 1 file changed, 3 insertions(+)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
+index ed79afa..07894da 100644
+--- a/docs/FEATURE_INVENTORY.md
++++ b/docs/FEATURE_INVENTORY.md
+@@ -455,6 +455,9 @@ Features implemented during implementation journey case studies:
+ | `ITopologyProvider` | ✅ | Provider contract for topology emission |
+ | `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
+ | 12 type-level tests | ✅ | Validates topology accumulation |
++| Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
++| `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
++| `inspectTopology()` | ✅ | Formatted debug output for console logging |
+ 
+ ### Infrastructure Assets Created
+ | Asset | Location | Purpose |
+```
+
+</details>
+
+---
+
+### Commit: `d33fc0a`
+
+**Message**: docs: update design doc and feature inventory for Phase 1-2
+
+```
+Author: Shadow Runner
+Date: Mon Jan 5 15:49:17 2026 -0700
+
+docs: update design doc and feature inventory for Phase 1-2
+
+- Update 17-network-topology-reachability-design.md with Phase 1-2 commits
+- Add Debugging Experience section with formatTopology() examples
+- Update @mset/topology section in FEATURE_INVENTORY with new features
+- Add Network Topology Type Safety Journey section
+- Document 16 new features across topology/debug/provider-contract
+
+
+ docs/FEATURE_INVENTORY.md                          | 33 ++++++++++++++++--
+ .../17-network-topology-reachability-design.md     | 40 +++++++++++++++++++---
+ 2 files changed, 67 insertions(+), 6 deletions(-)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
+index 9b7b633..ed79afa 100644
+--- a/docs/FEATURE_INVENTORY.md
++++ b/docs/FEATURE_INVENTORY.md
+@@ -65,13 +65,29 @@ The primitives that everything builds upon.
+ **Connects To**: context (SecretsExtension), grants (SecGrant)
+ 
+ ### `@mset/topology`
+-**Purpose**: Infrastructure as directed graph
++**Purpose**: Infrastructure as directed graph with dynamic type accumulation
+ **Key Features**:
+ - `createTopologyGraph()` - Graph factory
+ - `graph.addNode()`, `graph.addEdge()` - Define topology
+ - `graph.findPath()` - BFS pathfinding
+ - `TopologyGraph` - Graph interface
+-**Connects To**: executor (routing), middleware-topology (automatic routing)
++- **Dynamic Topology State (NEW)**:
++  - `TopologyState`, `EmptyTopology` - Type-level topology representation
++  - `AddHost`, `AddNode`, `MarkUnavailable` - Type-level transforms
++  - `HasHost`, `IsAvailable`, `HasEdge` - Type-level queries
++  - `LxcNodeId`, `DockerNodeId` - Node ID template types
++- **Debugging Utilities (NEW)**:
++  - `formatTopology()` - Human-readable state output
++  - `serializeTopology()` - JSON for audit logs
++  - `validateTransfer()` - Pre-flight validation with suggestions
++- **Provider Contract (NEW)**:
++  - `ITopologyProvider` - Interface for topology-emitting providers
++  - `TopologyEmission`, `TopologyTransform` - Primitives
++  - `addHostTransform()`, `addNodeTransform()` - Transform factories
++- **Error Types (NEW)**:
++  - `DirectSSH_NotAvailable` - Descriptive type for compile errors
++  - `Host_Unknown`, `Host_Unavailable` - Status error types
++**Connects To**: executor (routing), middleware-topology (automatic routing), client-fluent (type accumulation), contrib (provider contract)
+ 
+ ### `@mset/audit`
+ **Purpose**: Observability and audit trails
+@@ -427,6 +443,19 @@ Features implemented during implementation journey case studies:
+ | Terraform infrastructure (`infra/`) | ✅ | K3s-ready LXC Terraform module with `lxc.mount.auto` config |
+ | Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages (`.husky/pre-commit`) |
+ 
++### From Network Topology Type Safety Journey
++| Feature | Status | Description |
++|---------|--------|-------------|
++| `TopologyState`, `EmptyTopology` | ✅ | Type-level topology representation |
++| `AddHost`, `AddNode`, `MarkUnavailable` | ✅ | Type-level state transforms |
++| `TypedSshChain`, `TypedLxcChain`, `TypedDockerChain` | ✅ | Type-accumulating chain interfaces |
++| `formatTopology()` | ✅ | Human-readable topology debug output |
++| `serializeTopology()` | ✅ | JSON serialization for audit logs |
++| `validateTransfer()` | ✅ | Pre-flight validation with suggestions |
++| `ITopologyProvider` | ✅ | Provider contract for topology emission |
++| `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
++| 12 type-level tests | ✅ | Validates topology accumulation |
++
+ ### Infrastructure Assets Created
+ | Asset | Location | Purpose |
+ |-------|----------|---------|
+diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
+index fdb62ec..63429fc 100644
+--- a/docs/research/17-network-topology-reachability-design.md
++++ b/docs/research/17-network-topology-reachability-design.md
+@@ -10,7 +10,7 @@
+ 
+ ## Implementation Status
+ 
+-> **Last Updated**: 2026-01-05 13:45 UTC
++> **Last Updated**: 2026-01-05 22:46 UTC
+ 
+ ### Completed (Committed)
+ 
+@@ -26,21 +26,53 @@
+ | **Type Schema** | `c89c0c9` | `@mset/topology` | `TopologySchema`, `HostSchema`, network type utilities |
+ | **TypedChainBuilder** | `c89c0c9` | `@mset/client-fluent` | `typedMset<T>()`, compile-time validation |
+ | **Example** | `ff784a7` | `examples/` | `topology-compile-time-example.ts` |
++| **Dynamic Topology State** | `0fbdb4c` | `@mset/topology` | `TopologyState`, `AddHost`, `AddNode`, type-level transforms |
++| **Typed Chain Interfaces** | `0fbdb4c` | `@mset/client-fluent` | `TypedSshChain`, `TypedLxcChain`, type-accumulating interfaces |
++| **Type-Level Tests** | `0fbdb4c` | `@mset/topology` | 12 tests validating topology accumulation |
++| **Provider Contract** | `78f0bd2` | `@mset/topology` | `ITopologyProvider`, `TopologyEmission`, transform primitives |
++| **Debug Utilities** | `78f0bd2` | `@mset/topology` | `formatTopology()`, `serializeTopology()`, `validateTransfer()` |
++| **Descriptive Error Types** | `78f0bd2` | `@mset/topology` | `DirectSSH_NotAvailable`, `Host_Unknown`, `Host_Unavailable` |
++
++### Debugging Experience
++
++Debugging topology issues is now straightforward:
++
++```typescript
++// Inspect accumulated topology at any point
++console.log(formatTopology(chain.getRuntimeTopology()));
++// Output:
++// Topology State:
++//   currentHost: proxmox-2:lxc:100
++//   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
++//   hosts: 3 known
++//   edges: 3 proven connections
++
++// Pre-flight validation with helpful suggestions
++const validation = validateTransfer(state, 'dest', 'rsync');
++if (!validation.valid) {
++    console.log(validation.reason);       // "No direct SSH between..."
++    console.log(validation.suggestions);  // ["Use method: 'http'", ...]
++}
++
++// Serialize for audit logs
++const snapshot = serializeTopology(state);  // JSON-serializable
++```
+ 
+ ### Remaining Work
+ 
+ | Phase | Package | Description |
+ |-------|---------|-------------|
++| **Reference Implementations** | `@mset/client-fluent` | Wire ssh/pct/docker to emit topology state |
+ | **Executor Integration** | `@mset/executor` | Add `topology` to `ExecutorOptions`, pre-flight checks |
+ | **Provider Requirements** | Various | Providers declare `netGrant` requirements |
+-| **Full Migration** | `examples/`, runbooks | Convert existing code to `typedMset<T>()` |
+-| **Tests** | Various | Type-level tests, integration tests |
+-| **Docs** | `docs/` | Migration guide, API reference |
++| **Terraform Provider** | `@mset/provider-terraform` | Emit topology from terraform state |
++| **Tests** | Various | Integration tests for topology accumulation |
+ 
+ ### Build Status
+ 
+ ```
+ ✅ All 55 packages build successfully
++✅ 30 tests pass (12 new type-level tests)
+ ✅ Pre-commit hooks pass
+ ```
+ 
+```
+
+</details>
+
+---
+
+### Commit: `8cb5c46`
+
+**Message**: docs: add Right Tool for the Job analysis and update Feature Inventory
+
+```
+Author: Shadow Runner
+Date: Mon Jan 5 10:29:05 2026 -0700
+
+docs: add Right Tool for the Job analysis and update Feature Inventory
+
+- Create research/right-tool-for-the-job-analysis.md with:
+  - Core Principle 1: No Silent Failures (non-negotiable)
+  - Core Principle 2: Error-as-Guidance (suggest right tools)
+  - Core Principle 3: Orchestrate, Don't Reinvent
+  - Friction point classification (wrong tool vs fix needed)
+  - SSH2 integration roadmap
+  - Industry best practices reference
+
+- Update FEATURE_INVENTORY.md with:
+  - Core Architectural Principles section
+  - Prioritized roadmap (P0 silent failures, P1 tool integration, P2 DX)
+  - Architecture gaps classified by resolution type
+  - Updated related documentation links
+
+Based on Antigravity Zero-to-One case study analysis.
+
+
+ docs/FEATURE_INVENTORY.md                        | 130 +++++---
+ docs/research/right-tool-for-the-job-analysis.md | 375 +++++++++++++++++++++++
+ 2 files changed, 470 insertions(+), 35 deletions(-)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
+index 52da11a..9b7b633 100644
+--- a/docs/FEATURE_INVENTORY.md
++++ b/docs/FEATURE_INVENTORY.md
+@@ -341,6 +341,46 @@ Utilities for extending the system.
+ 
+ ---
+ 
++## Core Architectural Principles
++
++> **Established 2026-01-05** from Antigravity Zero-to-One case study analysis. See [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) for full details.
++
++### 🚨 Principle 1: No Silent Failures (Non-Negotiable)
++
++**Silent failures are categorically unacceptable.** Every command failure MUST surface with:
++1. Clear indication that failure occurred (never exit 0 with empty output when command failed)
++2. Actionable diagnostics explaining what went wrong
++3. Suggestions for resolution when patterns are detectable
++
++**Required metadata in execution results:**
++- `failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown'`
++- `wasTimeout: boolean`
++- `suggestions?: string[]` — when failure detected
++
++### 🎯 Principle 2: Error-as-Guidance
++
++**Every detectable error pattern is an opportunity to teach the right approach.**
++
++| Detected Pattern | Suggested Action |
++|------------------|------------------|
++| SSH timeout during large transfer | Recommend `RsyncProvider` |
++| SSH timeout during long command | Recommend `AnsibleProvider` with async |
++| `pct exec` background killed | Recommend SSH to container or systemd |
++| curl not found | Recommend `chain.ensureCommands(['curl'])` |
++
++### 🏗️ Principle 3: Orchestrate, Don't Reinvent
++
++**The 01 client's value is type-safe orchestration of industry tools, not replacement.**
++
++| For This Task | Use This Tool | 01 Client's Role |
++|---------------|---------------|------------------|
++| Large file transfer | rsync | Wrap via `RsyncProvider` |
++| Long-running async | Ansible | Wrap via `AnsibleProvider` |
++| Infrastructure provisioning | Terraform | Wrap via `TerraformProvider` |
++| Short commands | SSH | ✅ Direct execution (our strength) |
++
++---
++
+ ## Recently Implemented (From Case Studies)
+ 
+ Features implemented during implementation journey case studies:
+@@ -412,40 +452,59 @@ Features implemented during implementation journey case studies:
+ 
+ ## Roadmap Items
+ 
++### 🔴 P0: Eliminate Silent Failures (IMMEDIATE)
++
++| Item | Description | Status |
++|------|-------------|--------|
++| **Fix `.pct()` exit 255** | Fluent method broken in multi-hop | 📋 Debugging required |
++| **Timeout detection** | Distinguish timeout from auth/command failure | 📋 Planned |
++| **Add `failureType` to results** | `'timeout' \| 'auth' \| 'connection' \| 'command'` | 📋 Planned |
++| **Timeout configuration** | `exec(cmd, { timeout: 600000 })` | 📋 Planned |
++| **Error-as-guidance patterns** | Suggest right tool when detecting failure patterns | 📋 Planned |
++
++### 🟡 P1: Tool Integration (SHORT-TERM)
++
++| Item | Description | Status |
++|------|-------------|--------|
++| **RsyncProvider** | Large file transfer with resume, delta, progress | 📋 Planned |
++| **Enhanced AnsibleProvider** | async/poll support for long-running tasks | 📋 Planned |
++| **SSH2 foundation** | Evaluate ssh2 package for timeout, SFTP, PTY | 💡 Research |
++
++### 🟢 P2: DX Improvements (MEDIUM-TERM)
++
++| Item | Description | Status |
++|------|-------------|--------|
++| Screen/tmux session mode | Persistent sessions for long operations | 💡 Proposed |
++| Multi-hop Streaming | Streaming through SSH/LXC chains | 📋 Planned |
++| CommunityScriptProvider | Per-script prompt manifests | 📋 Design ready |
++| Multi-Grant Provider Support | `defineProvider().requires()` for mixed types | 💡 Proposed |
++
+ ### On Hold
+-- **Batteries-Included Experience** - Auto-resolution, lazy grants, observability (see `batteries-included-experience.md`)
+-
+-### Planned  
+-- **Retry Intelligence** - Smart retry with transient/permanent error detection
+-- **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
+-- **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
+-
+-### Proposed
+-- **Vault Preflight** - Pre-execution secret validation
+-- **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
+-- **Connection Health Monitor** - Track host reachability
+-- **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
+-- **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
+-- **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
+-- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
+-
+-### Recently Completed (From Gap Analysis P0)
++- **Batteries-Included Experience** - Auto-resolution, lazy grants (see `batteries-included-experience.md`)
++
++### Recently Completed (2026-01-03 through 2026-01-05)
+ | Feature | Status | Description |
+ |---------|--------|-------------|
+-| `writeFile()` | ✅ | Remote file creation via base64 encoding |
+-| `readFile()` | ✅ | Remote file reading via base64 encoding |
+-| `waitFor()` | ✅ | Condition polling with timeout and predicate support |
++| `writeFile()`, `readFile()` | ✅ | Remote file I/O via base64 |
++| `waitFor()` | ✅ | Condition polling with timeout |
+ | `session()` | ✅ | Persistent cwd/env across exec calls |
+-| `parseResult()` | ✅ | Result parsing utilities (json, lines, table) |
+-| `ERROR_PATTERNS` | ✅ | 14 SSH/K3s/Proxmox error patterns |
+-
+-### Architecture Gaps Identified
+-| Gap | Description | Source |
+-|-----|-------------|--------|
+-| **Multi-Grant Providers** | `defineProvider()` can't require multiple grant types | DX-004 |
+-| **SSH Streaming Multi-Hop** | Fluent API streaming only works locally | DX-002 |
+-| **File Persistence Across SSH** | Temp files don't persist between `exec()` calls | K3s Phase 6 |
+-| **Silent Command Failures** | Some commands return exit 0 but fail silently | K3s Discovery 31 |
++| `logs()`, `diagnosticSnapshot()` | ✅ | System diagnostics |
++| `hasCommands()` | ✅ | Utility detection |
++| `rebootAndWait()` | ✅ | Reboot with auto-reconnect |
++| `service().status/restart` | ✅ | Systemctl helper |
++| `pct.create/destroy/resize` | ✅ | Proxmox LXC operations |
++| 24 error patterns | ✅ | SSH/K3s/Proxmox diagnostics |
++
++### Architecture Gaps Identified (From Case Studies)
++| Gap | Classification | Resolution |
++|-----|----------------|------------|
++| **`.pct()` exit 255** | Fix Needed | Debug root cause |
++| **SSH timeout not configurable** | Fix Needed | Add to ExecOptions |
++| **Large file transfer** | Wrong Tool | Use rsync |
++| **Long-running commands** | Wrong Tool | Use Ansible async |
++| **Cross-host relay** | Wrong Tool | Use rsync over ProxyJump |
++| **Silent failures** | Fix Needed | Detection + surfacing |
++| **Multi-Grant Providers** | Fix Needed | Extend `defineProvider()` |
+ 
+ ---
+ 
+@@ -476,14 +535,15 @@ Features implemented during implementation journey case studies:
+ 
+ | Document | Purpose |
+ |----------|---------|
+-| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line case study of K3s deployment |
+-| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing feature implementation |
+-| [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
++| [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) | **Core principles**: No Silent Failures, Error-as-Guidance, Orchestrate Don't Reinvent |
++| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
++| [`case-study-antigravity-zero-to-one.md`](../packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md) | Antigravity deployment friction catalog |
++| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line K3s deployment case study |
++| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing implementation |
+ | [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
+ | [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
+-| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
+ | [`known-issues.md`](./troubleshooting/known-issues.md) | Quick reference for common errors and solutions |
+ 
+ ---
+ 
+-*Last Updated: 2026-01-02*
++*Last Updated: 2026-01-05*
+diff --git a/docs/research/right-tool-for-the-job-analysis.md b/docs/research/right-tool-for-the-job-analysis.md
+new file mode 100644
+index 0000000..da0430d
+--- /dev/null
++++ b/docs/research/right-tool-for-the-job-analysis.md
+@@ -0,0 +1,375 @@
++# Right Tool for the Job: 01 Client Architecture Analysis
++
++> **Purpose**: Analyze friction points from real-world case studies to determine which issues require fixes within the 01 client versus which require using industry-standard tools. Establishes foundational principles for silent failure elimination and error-as-guidance.
++
++**Date**: 2026-01-05  
++**Source**: Antigravity Zero-to-One Case Study, K3s Homelab Implementation Journey
++
```

</details>

---

### Commit: `2d77a7d`

**Message**: archaeology: add self-contained corpus documents for agent fleet

```
Author: Shadow Runner
Date: Tue Jan 6 12:59:59 2026 -0700

archaeology: add self-contained corpus documents for agent fleet

Pivoted approach: agents have shallow clones, can't run git commands.
Created self-contained markdown files with embedded git history.

Generated 10 priority tag corpus documents (2.8MB total):
- jules-api.md (58K) - 3 commits with full diffs
- agent-orchestrator.md (168K)
- bdd-dsl.md (362K)
- secrets-management.md (351K)
- execution-engine.md (363K)
- provider-proxmox.md (376K)
- provider-tailscale.md (138K)
- topology-routing.md (373K)
- authorization.md (339K)
- fluent-api.md (313K)

Each file contains:
- Agent instructions and output location
- Complete commit list
- Full commit details (author, date, message, stats)
- Expandable diffs (collapsible <details> sections)

Added scripts/generate-tag-corpus.sh for generating additional tags.


 docs/archaeology/corpus/agent-orchestrator.md |  4935 +++++++++++
 docs/archaeology/corpus/authorization.md      |  9393 ++++++++++++++++++++
 docs/archaeology/corpus/bdd-dsl.md            |  9177 +++++++++++++++++++
 docs/archaeology/corpus/execution-engine.md   | 10251 ++++++++++++++++++++++
 docs/archaeology/corpus/fluent-api.md         |  9180 +++++++++++++++++++
 docs/archaeology/corpus/jules-api.md          |  1640 ++++
 docs/archaeology/corpus/provider-proxmox.md   | 10623 ++++++++++++++++++++++
 docs/archaeology/corpus/provider-tailscale.md |  4094 +++++++++
 docs/archaeology/corpus/secrets-management.md | 10198 ++++++++++++++++++++++
 docs/archaeology/corpus/topology-routing.md   | 11151 ++++++++++++++++++++++++
 scripts/generate-tag-corpus.sh                |   151 +
 11 files changed, 80793 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/corpus/agent-orchestrator.md b/docs/archaeology/corpus/agent-orchestrator.md
new file mode 100644
index 0000000..840fbc7
--- /dev/null
+++ b/docs/archaeology/corpus/agent-orchestrator.md
@@ -0,0 +1,4935 @@
+# Corpus: agent-orchestrator
+
+> **Purpose**: Self-contained document for agent review (no git commands needed)
+> **Generated**: 2026-01-06
+> **Tag**: `agent-orchestrator`
+
+---
+
+## Instructions for Reviewing Agent
+
+You are reviewing the **`agent-orchestrator`** domain. Your task:
+
+1. Read through ALL commits below
+2. Study the file contents and diffs
+3. Compare historical patterns against current implementation
+4. Produce a gap analysis following the template in `agent-fleet-instructions.md`
+
+**OUTPUT**: Save your analysis to `docs/archaeology/gaps/agent-orchestrator-gap-analysis.md`
+
+---
+
+## Commits in This Domain
+
+```
+9a7273f archaeology: separate agent vs orchestrator concerns
+fd748a7 feat: add Zero to One orchestration runbook package
+f6a8241 docs(provider-kubernetes): add comprehensive kubectl orchestration guide
+f427a8b docs(provider-docker-compose): add comprehensive container orchestration guide
+55a2ae2 Checkpoint: Ansible, Orchestration, and AI Agent tests
+b839ff8 feat: Extend Gherkin test suite with infrastructure orchestration scenarios
+33e37fe feat: Extended agent orchestration Gherkin tests
+d07d327 feat: Agent bootstrap and orchestration scripts
+83815b5 checkpoint: Agent orchestration TDD foundation
+7068dd4 docs: update tutorial 05 - orchestrate, don't replace
+```
+
+---
+
+## Commit Details
+
+### Commit: `9a7273f`
+
+**Message**: archaeology: separate agent vs orchestrator concerns
+
+```
+Author: Shadow Runner
+Date: Tue Jan 6 12:45:32 2026 -0700
+
+archaeology: separate agent vs orchestrator concerns
+
+Created orchestrator-playbook.md with:
+- Phase 1: Agent dispatch and assignment
+- Phase 2: Monitoring agent progress
+- Phase 3: Consolidation of gap analyses
+- Phase 4: Architectural decisions (RECOVER/REDESIGN/DOCUMENT/DEFER)
+- Phase 5: Remediation tracking
+
+Updated agent-fleet-instructions.md:
+- Removed consolidation section
+- Added Scope Boundary section clarifying agent responsibilities end
+  after producing their gap analysis
+- Points to orchestrator-playbook.md for consolidation activities
+
+Clear separation of concerns prevents agent confusion.
+
+
+ docs/archaeology/agent-fleet-instructions.md |  26 ++--
+ docs/archaeology/orchestrator-playbook.md    | 206 +++++++++++++++++++++++++++
+ 2 files changed, 217 insertions(+), 15 deletions(-)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/docs/archaeology/agent-fleet-instructions.md b/docs/archaeology/agent-fleet-instructions.md
+index 7df23ab..0b4e4c1 100644
+--- a/docs/archaeology/agent-fleet-instructions.md
++++ b/docs/archaeology/agent-fleet-instructions.md
+@@ -226,21 +226,17 @@ Preserved: N patterns
+ Missing: M patterns (with extraction commands)
+ ```
+ 
+----
+-
+-## Consolidation Phase
+-
+-After all agents complete their domain reviews:
+-
+-1. **Merge all gap analyses** into master inventory
+-2. **Deduplicate** patterns that appear in multiple domains
+-3. **Dependency sort** - foundational gaps first
+-4. **Effort estimate** per gap (S/M/L)
+-5. **Architectural decision** per gap:
+-   - **RECOVER**: Extract and adapt historical code
+-   - **REDESIGN**: Build new implementation informed by historical
+-   - **DOCUMENT**: Mark as intentionally removed with rationale
+-   - **DEFER**: Not needed for current phase
++## Scope Boundary
++
++> ⚠️ **Your responsibility ends after producing your gap analysis.**
++> 
++> The following activities are **NOT your responsibility**:
++> - Consolidating multiple gap analyses
++> - Making architectural decisions (RECOVER/REDESIGN/DOCUMENT)
++> - Assigning remediation work
++> - Tracking cross-agent progress
++>
++> These are handled by the **Orchestrator** - see `orchestrator-playbook.md`
+ 
+ ---
+ 
+diff --git a/docs/archaeology/orchestrator-playbook.md b/docs/archaeology/orchestrator-playbook.md
+new file mode 100644
+index 0000000..d85bcac
+--- /dev/null
++++ b/docs/archaeology/orchestrator-playbook.md
+@@ -0,0 +1,206 @@
++# Archaeology Orchestrator Playbook
++
++> **Audience**: Orchestrator/Coordinator responsible for managing the distributed agent fleet
++> **NOT for individual agents** - agents should reference `agent-fleet-instructions.md`
++
++---
++
++## Overview
++
++This document contains orchestrator-level responsibilities that individual agents should NOT attempt:
++
++1. Agent assignment and dispatch
++2. Cross-agent dependency management
++3. Gap analysis consolidation
++4. Architectural decision-making
++5. Remediation prioritization
++
++---
++
++## Phase 1: Agent Dispatch
++
++### 1.1 Tag Assignment
++
++Assign tags to agents using the suggested assignments in `tag-index.md`:
++
++| Agent | Tags | Priority |
++|-------|------|----------|
++| Foundation-1 | philosophy, contracts-interfaces, type-state-pattern | P0 |
++| Foundation-2 | authorization, grant-introspection | P0 |
++| Execution-1 | execution-engine, handler-registry, middleware-pipeline | P0 |
++| Execution-2 | concurrency-streaming, chain-steps | P0 |
++| Secrets | secrets-management, satchel-pattern, gist-drop | P0 |
++| Topology | topology-routing, multi-hop-execution, network-security | P0 |
++| Agent-Gap | jules-api, agent-orchestrator, agent-tailscale-api | P1 |
++| BDD-Gap | bdd-dsl, step-definitions, phase-model, testing-ethos | P1 |
++| Provider-Infra | provider-proxmox, provider-kubernetes, provider-docker-compose | P2 |
++| Provider-IaC | provider-ansible, provider-terraform | P2 |
++| Provider-Net | provider-ssh, provider-tailscale | P2 |
++| Provider-Util | provider-fs, provider-shell, provider-system | P2 |
++| Provider-Agent | provider-satchel, provider-gist, provider-gistdrop | P2 |
++| Client | fluent-api, context-spawning, extension-system, client-exports | P0 |
++| Observability | logging, observability, diagnostics-debugging | P3 |
++| Engineering | refactoring, build-release, legacy-removal | P3 |
++
++### 1.2 Dispatch Order
++
++1. **P0 agents first** - wait for completion before P1
++2. **P1 agents second** - known gaps need P0 foundation context
++3. **P2 agents in parallel** - provider domains are independent
++4. **P3 agents last** - less critical
++
++### 1.3 Agent Context Package
++
++Each agent receives:
++```yaml
++assignment:
++  tag: provider-proxmox
++  priority: P2
++  depends_on: [define-provider-pattern, execution-engine]
++  
++context:
++  instructions: docs/archaeology/agent-fleet-instructions.md
++  index: docs/archaeology/tag-index.md
++  categories: docs/archaeology/semantic-labeling-categories.md
++  
++output:
++  location: docs/archaeology/gaps/provider-proxmox-gap-analysis.md
++  commit_prefix: "archaeology(provider-proxmox):"
++```
++
++---
++
++## Phase 2: Monitoring
++
++### 2.1 Track Completion
++
++| Agent | Status | Gap Analysis | Missing Count | Critical |
++|-------|--------|--------------|---------------|----------|
++| Foundation-1 | ⏳ In Progress | - | - | - |
++| Execution-1 | ✅ Complete | [link] | 2 | 0 |
++
++### 2.2 Handle Dependencies
++
++When an agent reports a cross-domain dependency:
++1. Note in dependency tracker
++2. Notify affected agent if still in progress
++3. Schedule cross-reference review in consolidation
++
++---
++
++## Phase 3: Consolidation
++
++### 3.1 Collect All Gap Analyses
++
++```bash
++ls docs/archaeology/gaps/*-gap-analysis.md
++```
++
++### 3.2 Build Master Inventory
++
++Create `docs/archaeology/master-gap-inventory.md`:
++
++```markdown
++# Master Gap Inventory
++
++## Critical Gaps (Severity: CRITICAL)
++| Gap | Domain | Lines | Source | Status |
++|-----|--------|-------|--------|--------|
++| JulesClient | jules-api | 341 | 82439cc | NOT STARTED |
++
++## Major Gaps (Severity: HIGH)
++...
++
++## Minor Gaps (Severity: LOW)
++...
++```
++
++### 3.3 Deduplicate
++
++Patterns appearing in multiple domain analyses:
++- Identify canonical location
++- Note which domains share the pattern
++- Assign single remediation owner
++
++### 3.4 Dependency Sort
++
++Order gaps so foundational ones are remediated first:
++1. `execution-engine` gaps before `provider-*` gaps
++2. `authorization` gaps before `secrets-management` gaps
++3. etc.
++
++### 3.5 Effort Estimation
++
++| Size | Definition | Examples |
++|------|------------|----------|
++| **S** | < 100 lines, drop-in recovery | Missing utility function |
++| **M** | 100-500 lines, needs adaptation | Provider needs interface update |
++| **L** | > 500 lines, significant rework | JulesClient + dependencies |
++| **XL** | Multi-package, architectural | Agent orchestration layer |
++
++---
++
++## Phase 4: Architectural Decisions
++
++For each gap, decide disposition:
++
++| Decision | When to Use | Example |
++|----------|-------------|---------|
++| **RECOVER** | Code is battle-tested, directly applicable | SAFE_COMMAND_PATTERNS |
++| **REDESIGN** | Concept valid, implementation outdated | Executor middleware pattern |
++| **DOCUMENT** | Intentionally removed, capture rationale | Legacy jest-cucumber |
++| **DEFER** | Not needed for current phase | Cloud provider integrations |
++
++### 4.1 Decision Template
++
++```markdown
++## Gap: [Name]
++
++**Decision**: RECOVER | REDESIGN | DOCUMENT | DEFER
++
++**Rationale**: 
++[Why this decision was made]
++
++**Historical Source**:
++git show 82439cc:packages/client-impl/src/agent/jules-client.ts
++
++**Recovery/Redesign Plan**:
++1. Extract historical code
++2. Adapt to current interfaces
++3. Add tests
++4. Integrate with existing providers
++
++**Owner**: [Assigned developer]
++**Target Version**: [Release milestone]
++```
++
++---
++
++## Phase 5: Remediation Tracking
++
++### 5.1 Create Remediation Issues
++
++For each gap with RECOVER or REDESIGN decision:
++- Create tracking issue/ticket
++- Link to gap analysis
++- Assign owner
++- Set milestone
++
++### 5.2 Track Progress
++
++| Gap | Decision | Owner | Status | PR |
++|-----|----------|-------|--------|-----|
++| JulesClient | RECOVER | - | NOT STARTED | - |
++| TailscaleAPI | RECOVER | - | NOT STARTED | - |
++| Gherkin Scenarios | REDESIGN | - | NOT STARTED | - |
++
++---
++
++## Artifacts Produced
++
++| Artifact | Location | Purpose |
++|----------|----------|---------|
++| Individual gap analyses | `docs/archaeology/gaps/*.md` | Per-domain findings |
++| Master inventory | `docs/archaeology/master-gap-inventory.md` | Consolidated view |
++| Decision log | `docs/archaeology/gap-decisions.md` | Architectural choices |
++| Remediation tracker | `docs/archaeology/remediation-tracker.md` | Progress tracking |
+```
+
+</details>
+
+---
+
+### Commit: `fd748a7`
+
+**Message**: feat: add Zero to One orchestration runbook package
+
+```
+Author: Shadow Runner
+Date: Sat Jan 3 18:13:34 2026 -0700
+
+feat: add Zero to One orchestration runbook package
+
+- New package: @mset/runbook-zero-to-one
+- Trace mode for validation without execution
+- Execute mode with approval gates between phases
+- 6 phases: nuke, bootstrap, infra, k3s, workloads, teardown
+- CLI with --mode trace/execute and --gates options
+- Generates execution plan in markdown
+
+Also:
+- Added packages/runbooks/* to pnpm workspace
+
+
+ packages/runbooks/zero-to-one/README.md            |  95 +++++++
+ packages/runbooks/zero-to-one/package.json         |  33 +++
+ packages/runbooks/zero-to-one/src/cli.ts           |  74 +++++
+ packages/runbooks/zero-to-one/src/index.ts         |  27 ++
+ .../runbooks/zero-to-one/src/phases/phase0-nuke.ts |  41 +++
+ .../zero-to-one/src/phases/phase1-bootstrap.ts     |  69 +++++
+ .../zero-to-one/src/phases/phase2-infra.ts         |  51 ++++
+ .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 128 +++++++++
+ .../zero-to-one/src/phases/phase4-workloads.ts     |  62 +++++
+ .../zero-to-one/src/phases/phase5-teardown.ts      |  55 ++++
+ packages/runbooks/zero-to-one/src/runner.ts        | 310 +++++++++++++++++++++
+ packages/runbooks/zero-to-one/src/types.ts         | 149 ++++++++++
+ packages/runbooks/zero-to-one/tsconfig.json        |  29 ++
+ pnpm-lock.yaml                                     |  31 +++
+ pnpm-workspace.yaml                                |   1 +
+ 15 files changed, 1155 insertions(+)
+```
+
+<details>
+<summary>View Diff (click to expand)</summary>
+
+```diff
+diff --git a/packages/runbooks/zero-to-one/README.md b/packages/runbooks/zero-to-one/README.md
+new file mode 100644
+index 0000000..d825342
+--- /dev/null
++++ b/packages/runbooks/zero-to-one/README.md
+@@ -0,0 +1,95 @@
++# @mset/runbook-zero-to-one
++
++> **Zero to One Homelab orchestration runbook**
++
++Deploy a K3s cluster from bare Proxmox hosts using only the 01 client.
++
++## Quick Start
++
++```typescript
++import { zerotoone } from '@mset/runbook-zero-to-one';
++
++// Trace mode - validate without execution
++await zerotoone({ mode: 'trace' });
++
++// Execute with approval gates between phases
++await zerotoone({ mode: 'execute', pauseAtGates: true });
++```
++
++## CLI Usage
++
++```bash
++# Trace mode (default)
++pnpm trace
++
++# Execute mode
++pnpm execute
++
++# With options
++npx tsx src/cli.ts --mode trace --export-plan plan.md --verbose
++```
++
++## Options
++
++| Option | Type | Default | Description |
++|--------|------|---------|-------------|
++| `mode` | `'trace' \| 'execute'` | `'trace'` | Execution mode |
++| `pauseAtGates` | `boolean` | `false` | Pause for approval between phases |
++| `exportPlan` | `string` | - | Path to write execution plan |
++| `skipNuke` | `boolean` | `false` | Skip destruction of existing containers |
++| `skipBootstrap` | `boolean` | `false` | Skip bootstrap creation |
++| `verbose` | `boolean` | `false` | Enable verbose output |
++
++## Phases
++
++| Phase | Description |
++|-------|-------------|
++| Phase 0 | Nuke existing K3s containers on P2/P3/P4 |
++| Phase 1 | Create privileged Docker LXC (bootstrap) |
++| Phase 2 | Install Terraform, kubectl, Helm via apk |
++| Phase 3 | Deploy K3s cluster (server + agents) |
++| Phase 4 | Deploy Tailscale Operator, Sealed Secrets |
++| Phase 5 | Teardown bootstrap container |
++
++## Architecture
++
++```
++01 Client (on P1)
++    │
++    └─► SSH to Proxmox hosts (P2, P3, P4)
++         │
++         ├─► Phase 1: Create Docker LXC (CT 100)
++         │        └─► Phase 2: Install tools
++         │
++         ├─► Phase 3: Create K3s LXCs (CT 200, 201, 202)
++         │        └─► Install K3s server + agents
++         │
++         ├─► Phase 4: Deploy workloads
++         │
++         └─► Phase 5: Destroy bootstrap (CT 100)
++```
++
++## Trace Mode Output
++
++In trace mode, commands are logged but not executed:
++
++```
++[TRACE] proxmox-1 → proxmox-2 $ pct create 100 ...
++[TRACE] proxmox-1 → proxmox-2 $ pct exec 100 -- apk add terraform
++...
++```
++
++## Execute Mode Output
++
++In execute mode, commands are run with real-time output:
++
++```
++[EXEC] proxmox-1 → proxmox-2 $ pct create 100 ...
++Container created: 100 (192.168.1.100)
++```
++
++## Requirements
++
++- Vault secrets: `PROXMOX_HOST_1`, `PROXMOX_HOST_2`, etc.
++- SSH key: `FLEET_SSH_PRIVATE_KEY`
++- Proxmox templates available on hosts
+diff --git a/packages/runbooks/zero-to-one/package.json b/packages/runbooks/zero-to-one/package.json
+new file mode 100644
+index 0000000..bf4aa83
+--- /dev/null
++++ b/packages/runbooks/zero-to-one/package.json
+@@ -0,0 +1,33 @@
++{
++    "name": "@mset/runbook-zero-to-one",
++    "version": "0.1.0",
++    "description": "Zero to One Homelab orchestration runbook - from bare Proxmox to K3s cluster",
++    "type": "module",
++    "main": "./dist/index.js",
++    "types": "./dist/index.d.ts",
++    "exports": {
++        ".": {
++            "import": "./dist/index.js",
++            "types": "./dist/index.d.ts"
++        }
++    },
++    "scripts": {
```

</details>

---

### Commit: `9a7273f`

**Message**: archaeology: separate agent vs orchestrator concerns

```
Author: Shadow Runner
Date: Tue Jan 6 12:45:32 2026 -0700

archaeology: separate agent vs orchestrator concerns

Created orchestrator-playbook.md with:
- Phase 1: Agent dispatch and assignment
- Phase 2: Monitoring agent progress
- Phase 3: Consolidation of gap analyses
- Phase 4: Architectural decisions (RECOVER/REDESIGN/DOCUMENT/DEFER)
- Phase 5: Remediation tracking

Updated agent-fleet-instructions.md:
- Removed consolidation section
- Added Scope Boundary section clarifying agent responsibilities end
  after producing their gap analysis
- Points to orchestrator-playbook.md for consolidation activities

Clear separation of concerns prevents agent confusion.


 docs/archaeology/agent-fleet-instructions.md |  26 ++--
 docs/archaeology/orchestrator-playbook.md    | 206 +++++++++++++++++++++++++++
 2 files changed, 217 insertions(+), 15 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/agent-fleet-instructions.md b/docs/archaeology/agent-fleet-instructions.md
index 7df23ab..0b4e4c1 100644
--- a/docs/archaeology/agent-fleet-instructions.md
+++ b/docs/archaeology/agent-fleet-instructions.md
@@ -226,21 +226,17 @@ Preserved: N patterns
 Missing: M patterns (with extraction commands)
 ```
 
----
-
-## Consolidation Phase
-
-After all agents complete their domain reviews:
-
-1. **Merge all gap analyses** into master inventory
-2. **Deduplicate** patterns that appear in multiple domains
-3. **Dependency sort** - foundational gaps first
-4. **Effort estimate** per gap (S/M/L)
-5. **Architectural decision** per gap:
-   - **RECOVER**: Extract and adapt historical code
-   - **REDESIGN**: Build new implementation informed by historical
-   - **DOCUMENT**: Mark as intentionally removed with rationale
-   - **DEFER**: Not needed for current phase
+## Scope Boundary
+
+> ⚠️ **Your responsibility ends after producing your gap analysis.**
+> 
+> The following activities are **NOT your responsibility**:
+> - Consolidating multiple gap analyses
+> - Making architectural decisions (RECOVER/REDESIGN/DOCUMENT)
+> - Assigning remediation work
+> - Tracking cross-agent progress
+>
+> These are handled by the **Orchestrator** - see `orchestrator-playbook.md`
 
 ---
 
diff --git a/docs/archaeology/orchestrator-playbook.md b/docs/archaeology/orchestrator-playbook.md
new file mode 100644
index 0000000..d85bcac
--- /dev/null
+++ b/docs/archaeology/orchestrator-playbook.md
@@ -0,0 +1,206 @@
+# Archaeology Orchestrator Playbook
+
+> **Audience**: Orchestrator/Coordinator responsible for managing the distributed agent fleet
+> **NOT for individual agents** - agents should reference `agent-fleet-instructions.md`
+
+---
+
+## Overview
+
+This document contains orchestrator-level responsibilities that individual agents should NOT attempt:
+
+1. Agent assignment and dispatch
+2. Cross-agent dependency management
+3. Gap analysis consolidation
+4. Architectural decision-making
+5. Remediation prioritization
+
+---
+
+## Phase 1: Agent Dispatch
+
+### 1.1 Tag Assignment
+
+Assign tags to agents using the suggested assignments in `tag-index.md`:
+
+| Agent | Tags | Priority |
+|-------|------|----------|
+| Foundation-1 | philosophy, contracts-interfaces, type-state-pattern | P0 |
+| Foundation-2 | authorization, grant-introspection | P0 |
+| Execution-1 | execution-engine, handler-registry, middleware-pipeline | P0 |
+| Execution-2 | concurrency-streaming, chain-steps | P0 |
+| Secrets | secrets-management, satchel-pattern, gist-drop | P0 |
+| Topology | topology-routing, multi-hop-execution, network-security | P0 |
+| Agent-Gap | jules-api, agent-orchestrator, agent-tailscale-api | P1 |
+| BDD-Gap | bdd-dsl, step-definitions, phase-model, testing-ethos | P1 |
+| Provider-Infra | provider-proxmox, provider-kubernetes, provider-docker-compose | P2 |
+| Provider-IaC | provider-ansible, provider-terraform | P2 |
+| Provider-Net | provider-ssh, provider-tailscale | P2 |
+| Provider-Util | provider-fs, provider-shell, provider-system | P2 |
+| Provider-Agent | provider-satchel, provider-gist, provider-gistdrop | P2 |
+| Client | fluent-api, context-spawning, extension-system, client-exports | P0 |
+| Observability | logging, observability, diagnostics-debugging | P3 |
+| Engineering | refactoring, build-release, legacy-removal | P3 |
+
+### 1.2 Dispatch Order
+
+1. **P0 agents first** - wait for completion before P1
+2. **P1 agents second** - known gaps need P0 foundation context
+3. **P2 agents in parallel** - provider domains are independent
+4. **P3 agents last** - less critical
+
+### 1.3 Agent Context Package
+
+Each agent receives:
+```yaml
+assignment:
+  tag: provider-proxmox
+  priority: P2
+  depends_on: [define-provider-pattern, execution-engine]
+  
+context:
+  instructions: docs/archaeology/agent-fleet-instructions.md
+  index: docs/archaeology/tag-index.md
+  categories: docs/archaeology/semantic-labeling-categories.md
+  
+output:
+  location: docs/archaeology/gaps/provider-proxmox-gap-analysis.md
+  commit_prefix: "archaeology(provider-proxmox):"
+```
+
+---
+
+## Phase 2: Monitoring
+
+### 2.1 Track Completion
+
+| Agent | Status | Gap Analysis | Missing Count | Critical |
+|-------|--------|--------------|---------------|----------|
+| Foundation-1 | ⏳ In Progress | - | - | - |
+| Execution-1 | ✅ Complete | [link] | 2 | 0 |
+
+### 2.2 Handle Dependencies
+
+When an agent reports a cross-domain dependency:
+1. Note in dependency tracker
+2. Notify affected agent if still in progress
+3. Schedule cross-reference review in consolidation
+
+---
+
+## Phase 3: Consolidation
+
+### 3.1 Collect All Gap Analyses
+
+```bash
+ls docs/archaeology/gaps/*-gap-analysis.md
+```
+
+### 3.2 Build Master Inventory
+
+Create `docs/archaeology/master-gap-inventory.md`:
+
+```markdown
+# Master Gap Inventory
+
+## Critical Gaps (Severity: CRITICAL)
+| Gap | Domain | Lines | Source | Status |
+|-----|--------|-------|--------|--------|
+| JulesClient | jules-api | 341 | 82439cc | NOT STARTED |
+
+## Major Gaps (Severity: HIGH)
+...
+
+## Minor Gaps (Severity: LOW)
+...
+```
+
+### 3.3 Deduplicate
+
+Patterns appearing in multiple domain analyses:
+- Identify canonical location
+- Note which domains share the pattern
+- Assign single remediation owner
+
+### 3.4 Dependency Sort
+
+Order gaps so foundational ones are remediated first:
+1. `execution-engine` gaps before `provider-*` gaps
+2. `authorization` gaps before `secrets-management` gaps
+3. etc.
+
+### 3.5 Effort Estimation
+
+| Size | Definition | Examples |
+|------|------------|----------|
+| **S** | < 100 lines, drop-in recovery | Missing utility function |
+| **M** | 100-500 lines, needs adaptation | Provider needs interface update |
+| **L** | > 500 lines, significant rework | JulesClient + dependencies |
+| **XL** | Multi-package, architectural | Agent orchestration layer |
+
+---
+
+## Phase 4: Architectural Decisions
+
+For each gap, decide disposition:
+
+| Decision | When to Use | Example |
+|----------|-------------|---------|
+| **RECOVER** | Code is battle-tested, directly applicable | SAFE_COMMAND_PATTERNS |
+| **REDESIGN** | Concept valid, implementation outdated | Executor middleware pattern |
+| **DOCUMENT** | Intentionally removed, capture rationale | Legacy jest-cucumber |
+| **DEFER** | Not needed for current phase | Cloud provider integrations |
+
+### 4.1 Decision Template
+
+```markdown
+## Gap: [Name]
+
+**Decision**: RECOVER | REDESIGN | DOCUMENT | DEFER
+
+**Rationale**: 
+[Why this decision was made]
+
+**Historical Source**:
+git show 82439cc:packages/client-impl/src/agent/jules-client.ts
+
+**Recovery/Redesign Plan**:
+1. Extract historical code
+2. Adapt to current interfaces
+3. Add tests
+4. Integrate with existing providers
+
+**Owner**: [Assigned developer]
+**Target Version**: [Release milestone]
+```
+
+---
+
+## Phase 5: Remediation Tracking
+
+### 5.1 Create Remediation Issues
+
+For each gap with RECOVER or REDESIGN decision:
+- Create tracking issue/ticket
+- Link to gap analysis
+- Assign owner
+- Set milestone
+
+### 5.2 Track Progress
+
+| Gap | Decision | Owner | Status | PR |
+|-----|----------|-------|--------|-----|
+| JulesClient | RECOVER | - | NOT STARTED | - |
+| TailscaleAPI | RECOVER | - | NOT STARTED | - |
+| Gherkin Scenarios | REDESIGN | - | NOT STARTED | - |
+
+---
+
+## Artifacts Produced
+
+| Artifact | Location | Purpose |
+|----------|----------|---------|
+| Individual gap analyses | `docs/archaeology/gaps/*.md` | Per-domain findings |
+| Master inventory | `docs/archaeology/master-gap-inventory.md` | Consolidated view |
+| Decision log | `docs/archaeology/gap-decisions.md` | Architectural choices |
+| Remediation tracker | `docs/archaeology/remediation-tracker.md` | Progress tracking |
```

</details>

---

### Commit: `f1aa6f2`

**Message**: archaeology: add distributed agent fleet infrastructure

```
Author: Shadow Runner
Date: Tue Jan 6 12:39:13 2026 -0700

archaeology: add distributed agent fleet infrastructure

Three key documents for distributed line-by-line archaeology:

1. agent-fleet-instructions.md
   - Two-Tier Review methodology (Philosophy vs Implementation)
   - Gap Analysis Template with standard sections
   - Priority levels (P0-P3) and review order
   - Cross-reference protocol for dependencies
   - Quality checklist for completion

2. tag-index.md
   - 35+ semantic tags with commit/file mappings
   - Priority and dependencies per tag
   - Keywords for additional commit discovery
   - Historical vs current file paths
   - Suggested agent assignments by domain

3. semantic-labeling-categories.md (previously committed)
   - 90 total semantic tags across 10 groups
   - 26 provider-specific domains

Ready for distributed agent fleet deployment.


 docs/archaeology/agent-fleet-instructions.md | 258 +++++++++++
 docs/archaeology/tag-index.md                | 640 +++++++++++++++++++++++++++
 2 files changed, 898 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/agent-fleet-instructions.md b/docs/archaeology/agent-fleet-instructions.md
new file mode 100644
index 0000000..7df23ab
--- /dev/null
+++ b/docs/archaeology/agent-fleet-instructions.md
@@ -0,0 +1,258 @@
+# Distributed Archaeology Agent Fleet Instructions
+
+> **Purpose**: Standard operating procedures for distributed line-by-line repository archaeology.
+> **Version**: 1.0
+> **Created**: 2026-01-06
+
+---
+
+## Mission Statement
+
+Each agent in the fleet is responsible for performing a **deep, line-by-line comparison** of historical code against current implementation for their assigned semantic domain. The goal is to identify:
+
+1. **Preserved Patterns**: Code that exists in both historical and current (may have evolved)
+2. **Missing Patterns**: Historical code that was not carried forward
+3. **New Patterns**: Current code without historical precedent
+4. **Evolved Patterns**: Historical concepts that transformed into different implementations
+
+---
+
+## Methodology: Two-Tier Review
+
+### Tier 1: Philosophy & Documentation
+- **Target**: Docs, tenets, principles, architectural manifestos
+- **Approach**: Best-effort matching of concepts to current documentation
+- **Question**: Does the *idea* exist in current docs?
+
+### Tier 2: Implementation & Code
+- **Target**: Source code, APIs, patterns, error handling
+- **Approach**: **LINE-BY-LINE** comparison required
+- **Questions**:
+  - Does the *exact pattern* exist?
+  - Are error handling strategies preserved?
+  - Are edge cases handled the same way?
+  - Is this battle-tested code or proof-of-concept?
+
+---
+
+## Agent Workflow
+
+### Step 1: Receive Assignment
+You will receive:
+- **Tag name** (e.g., `provider-proxmox`, `secrets-management`)
+- **Priority level** (P0-P3)
+- **Dependencies** (tags that should be reviewed first)
+- **Commit list** (hashes and messages)
+- **File list** (historical and current paths)
+
+### Step 2: Gather Context
+```bash
+# View historical file at a specific commit
+git show <commit>:<path/to/file>
+
+# Compare two commits
+git diff <old-commit> <new-commit> -- <path>
+
+# View file at deletion point (before 23a508f)
+git show 23a508f^:<path/to/deleted/file>
+```
+
+### Step 3: Line-by-Line Comparison
+For each historical file in your domain:
+
+1. **Extract historical implementation**
+   ```bash
+   git show <commit>:<path> > /tmp/historical.ts
+   ```
+
+2. **Locate current equivalent** (may have moved/renamed)
+   ```bash
+   grep -r "ClassOrFunctionName" packages/
+   ```
+
+3. **Compare line-by-line**
+   - Check function signatures
+   - Check error handling patterns
+   - Check edge case handling
+   - Check configuration options
+   - Check retry/fallback logic
+
+### Step 4: Document Findings
+Use the **Gap Analysis Template** (see below).
+
+---
+
+## Gap Analysis Template
+
+```markdown
+# Gap Analysis: [tag-name]
+
+## Domain Summary
+- **Tag**: [tag-name]
+- **Priority**: [P0-P3]
+- **Reviewer**: [Agent ID]
+- **Date**: [YYYY-MM-DD]
+- **Dependencies**: [list of dependent tags]
+
+---
+
+## Commits Reviewed
+| Hash | Message | Branch |
+|------|---------|--------|
+| abc1234 | feat: ... | main-backup |
+
+---
+
+## Files Compared
+
+### Historical Files
+| Path | Commit | Lines | Status |
+|------|--------|-------|--------|
+| packages/client-impl/src/x.ts | 82439cc | 341 | DELETED at 23a508f |
+
+### Current Files
+| Path | Lines | Status |
+|------|-------|--------|
+| packages/providers/provider-x/src/x.ts | 280 | EXISTS |
+
+---
+
+## Patterns Preserved ✅
+| Pattern | Historical Source | Current Location | Notes |
+|---------|-------------------|------------------|-------|
+| SAFE_COMMAND_PATTERNS | d48648b:production-guard.ts | executor/src/real/middleware/prod-commands.ts | Identical 27 patterns |
+
+---
+
+## Patterns Missing 🔴
+| Pattern | Historical Source | Lines | Severity | Extraction Command |
+|---------|-------------------|-------|----------|-------------------|
+| JulesClient | 82439cc:agent/jules-client.ts | 341 | CRITICAL | `git show 82439cc:packages/client-impl/src/agent/jules-client.ts` |
+
+---
+
+## Patterns Evolved 🔄
+| Historical Pattern | Current Pattern | Notes |
+|--------------------|-----------------|-------|
+| ProductionGuardExecutor class | withProdCommands() middleware | Intentional migration to functional style |
+
+---
+
+## New Patterns (No Historical Precedent) 🆕
+| Pattern | Location | Lines | Notes |
+|---------|----------|-------|-------|
+| Handler Registry | executor/src/handler-registry.ts | 150 | New extensibility pattern |
+
+---
+
+## Recommendations
+1. **[CRITICAL]** Recover JulesClient - required for agent orchestration
+2. **[MEDIUM]** Consider migrating X pattern to current architecture
+3. **[LOW]** Document historical context for Y
+
+---
+
+## Extraction Commands
+```bash
+# To recover missing patterns, run:
+git show 82439cc:packages/client-impl/src/agent/jules-client.ts > recovered/jules-client.ts
+```
+```
+
+---
+
+## Priority Levels
+
+| Priority | Description | Examples | Review Order |
+|----------|-------------|----------|--------------|
+| **P0** | Foundation - everything depends on this | philosophy, contracts-interfaces, authorization, execution-engine | FIRST |
+| **P1** | Known gaps - already identified as missing | jules-api, agent-orchestrator, bdd-dsl | SECOND |
+| **P2** | Provider domains - can be parallel | provider-proxmox, provider-ssh, provider-tailscale | THIRD |
+| **P3** | Observability/DX - less critical for function | logging, diagnostics-debugging, developer-experience | LAST |
+
+---
+
+## Key Git Commands
+
+```bash
+# View all commits for a specific domain keyword
+git log main-backup main --oneline --all | grep -i "<keyword>"
+
+# View deleted files (before 23a508f)
+git show 23a508f^:packages/client-impl/src/
+
+# List all files in a historical commit
+git ls-tree -r --name-only <commit>
+
+# Extract a file from history
+git show <commit>:<path> > recovered/<filename>
+
+# View file at specific line range
+git show <commit>:<path> | sed -n '<start>,<end>p'
+
+# Find when a file was deleted
+git log --diff-filter=D -- <path>
+
+# Find when a pattern was introduced
+git log -S "<pattern>" --oneline
+```
+
+---
+
+## Cross-Reference Protocol
+
+When your domain depends on or affects another domain:
+
+1. **Document the dependency** in your gap analysis
+2. **Note any shared patterns** that span domains
+3. **Flag conflicts** if your findings contradict another domain's
+4. **Link to related tags** for consolidation phase
+
+---
+
+## Output Location
+
+Save your gap analysis to:
+```
+docs/archaeology/gaps/[tag-name]-gap-analysis.md
+```
+
+Commit with message:
+```
+archaeology([tag-name]): deep dive gap analysis
+
+Reviewed X commits, Y files
+Preserved: N patterns
+Missing: M patterns (with extraction commands)
+```
+
+---
+
+## Consolidation Phase
+
+After all agents complete their domain reviews:
+
+1. **Merge all gap analyses** into master inventory
+2. **Deduplicate** patterns that appear in multiple domains
+3. **Dependency sort** - foundational gaps first
+4. **Effort estimate** per gap (S/M/L)
+5. **Architectural decision** per gap:
+   - **RECOVER**: Extract and adapt historical code
+   - **REDESIGN**: Build new implementation informed by historical
+   - **DOCUMENT**: Mark as intentionally removed with rationale
+   - **DEFER**: Not needed for current phase
+
+---
+
+## Quality Checklist
+
+Before marking your domain complete:
+
+- [ ] Reviewed ALL commits in my assignment
+- [ ] Compared ALL historical files against current
+- [ ] Documented ALL preserved patterns with locations
+- [ ] Documented ALL missing patterns with extraction commands
+- [ ] Noted ALL evolved patterns with rationale
+- [ ] Flagged ALL cross-domain dependencies
+- [ ] Saved gap analysis to correct location
+- [ ] Committed with proper message format
diff --git a/docs/archaeology/tag-index.md b/docs/archaeology/tag-index.md
new file mode 100644
index 0000000..09f344a
--- /dev/null
+++ b/docs/archaeology/tag-index.md
@@ -0,0 +1,640 @@
+# Semantic Tag Index: Tags → Commits → Files
+
+> **Purpose**: Machine-parseable mapping of semantic tags to their associated commits and files
+> **Version**: 1.0
+> **Generated**: 2026-01-06
+> **Total Tags**: 90 | **Total Commits**: 417
+
+---
+
+## Index Structure
+
+Each tag includes:
+- **priority**: P0-P3 (P0 = foundational, must review first)
+- **dependencies**: Tags that should be reviewed before this one
+- **keywords**: Search patterns for commit messages
+- **commits**: List of relevant commits with branch
+- **files**: Historical and current file paths
+
+---
+
+## Tag Index
+
+### philosophy
+```yaml
+priority: P0
+dependencies: []
+keywords: [philosophy, ethos, "pit of success", manifesto, principle, tenet]
+commits:
+  - { hash: 9a25177, branch: main-backup, msg: "docs: add philosophy documentation and 5 tutorials" }
+  - { hash: 4ee9875, branch: main-backup, msg: "docs: improve type safety pattern - eliminate runtime footgun" }
+  - { hash: 9df5027, branch: main, msg: "docs: Migrate pit_of_success.md to docs/philosophy/" }
+  - { hash: 4cd07fb, branch: main, msg: "docs: enhance ethos visibility with 11 pillars" }
+files:
+  historical:
+    - path: packages/client-impl/docs/pit_of_success.md
+      commit: 23a508f^
+    - path: packages/client-impl/docs/tutorials/
+      commit: 23a508f^
+  current:
+    - docs/philosophy/pit_of_success.md
+    - docs/philosophy/eliminate-runtime-footgun.md
+```
+
+### authorization
+```yaml
+priority: P0
+dependencies: [contracts-interfaces]
+keywords: [grant, capgrant, secgrant, platgrant, topogrant, capability, authorization]
+commits:
+  - { hash: eebf178, branch: main, msg: "feat(grants): implement capability type system" }
+  - { hash: 22a715e, branch: main-backup, msg: "feat: Phase 0 - Add unified Grant type system" }
+  - { hash: 08090ba, branch: main-backup, msg: "feat(grants,context): Add topology and grant introspection" }
+files:
+  historical:
+    - path: packages/client-impl/src/grants/
+      commit: 23a508f^
+  current:
+    - packages/core/grants/src/
+    - packages/core/grants-info/src/
+```
+
+### execution-engine
+```yaml
+priority: P0
+dependencies: [authorization]
+keywords: [executor, execution, realexecutor, mockexecutor, traceexecutor, dryrun]
+commits:
+  - { hash: d48648b, branch: main-backup, msg: "feat: add @mset/client-impl core with NodeBuilder and executors" }
+  - { hash: 52437de, branch: main, msg: "feat(executor): implement execution engine" }
+  - { hash: 4a0ccb0, branch: main-backup, msg: "feat: Phase 1 - Add TraceExecutor, MockerExecutor" }
+  - { hash: c017ee6, branch: main, msg: "feat(executor): implement handler registry" }
+files:
+  historical:
+    - path: packages/client-impl/src/execution/
+      commit: d48648b
+  current:
+    - packages/core/executor/src/
+```
+
+### secrets-management
+```yaml
+priority: P0
+dependencies: [authorization]
+keywords: [secret, vault, satchel, encrypt, mset.key, masterkey]
+commits:
+  - { hash: 545564f, branch: main-backup, msg: "feat: add secret management with Vault integration" }
+  - { hash: 0fd8516, branch: main, msg: "feat(secrets): add secret resolution chain" }
+  - { hash: c25b9da, branch: main-backup, msg: "feat: Add @mset/secrets core package" }
+  - { hash: 024486c, branch: main-backup, msg: "feat: Add SatchelSecretProvider" }
+files:
+  historical:
+    - path: packages/client-impl/src/secrets/
+      commit: 545564f
+  current:
+    - packages/core/secrets/src/
+    - packages/providers/provider-satchel/src/
+```
+
+### jules-api
+```yaml
+priority: P1
+dependencies: [execution-engine, secrets-management]
+keywords: [jules, julesclient, julessession, julesapi]
+commits:
+  - { hash: 82439cc, branch: main-backup, msg: "feat: Jules API and Tailscale API clients" }
+  - { hash: 9c4427c, branch: main-backup, msg: "checkpoint: Jules API investigation" }
+files:
+  historical:
+    - path: packages/client-impl/src/agent/jules-client.ts
+      commit: 82439cc
+      lines: 341
+      status: DELETED_100_PERCENT_MISSING
+  current: []
+```
+
+### agent-orchestrator
+```yaml
+priority: P1
+dependencies: [jules-api, agent-tailscale-api]
+keywords: [orchestrat, agentbootstrap, preparetask, dispatchtask, monitortask]
+commits:
+  - { hash: d07d327, branch: main-backup, msg: "feat: Agent bootstrap and orchestration scripts" }
+  - { hash: 33e37fe, branch: main-backup, msg: "feat: Extended agent orchestration Gherkin tests" }
+  - { hash: a413ed3, branch: main-backup, msg: "checkpoint: Gist Drop, Tailscale OAuth, Jules Streaming" }
+files:
+  historical:
+    - path: packages/client-impl/src/agent/
+      commit: d07d327
+    - path: packages/client-impl/scripts/
+      commit: d07d327
+  current:
+    - packages/providers/provider-gistdrop/src/  # partial
+```
+
+### bdd-dsl
+```yaml
+priority: P1
+dependencies: [philosophy, execution-engine]
+keywords: [gherkin, cucumber, definegiven, definewhen, definethen, runbook, feature, scenario]
+commits:
+  - { hash: 648c917, branch: main-backup, msg: "feat(runbooks): typed Gherkin runbook architecture" }
+  - { hash: 7affce9, branch: main-backup, msg: "feat(runbooks): Phase 4 - pre-flight validation" }
+  - { hash: bc52aab, branch: main, msg: "feat: Gherkin runbook foundation" }
+files:
+  historical:
+    - path: packages/client-impl/src/runbook/
+      commit: 23a508f^
+    - path: packages/client-impl/features/
+      commit: 23a508f^
+  current:
+    - packages/client/runbook/src/
+    - packages/client/runbook/features/  # only 1 scenario remaining
+```
+
+### provider-proxmox
+```yaml
+priority: P2
+dependencies: [define-provider-pattern, execution-engine]
+keywords: [proxmox, pct, qm, vmid, lxc, container]
+commits:
+  - { hash: 4c63af0, branch: main-backup, msg: "feat: add typed providers for Tailscale, Proxmox" }
+  - { hash: e0be8f4, branch: main, msg: "feat: Add @mset/provider-proxmox" }
+  - { hash: 63efa21, branch: main, msg: "feat(provider-proxmox): add ensureTemplate" }
+  - { hash: eb12c94, branch: main, msg: "feat(provider-proxmox): add pct.create/destroy/resize" }
+files:
+  historical:
+    - path: packages/client-impl/src/providers/proxmox/
+      commit: 23a508f^
+  current:
+    - packages/providers/provider-proxmox/src/
+```
+
+### provider-tailscale
+```yaml
+priority: P2
+dependencies: [define-provider-pattern, vpn-mesh]
+keywords: [tailscale, tsapi, authkey, mesh, tailnet]
+commits:
+  - { hash: 82439cc, branch: main-backup, msg: "feat: Jules API and Tailscale API clients" }
+  - { hash: d40efc6, branch: main-backup, msg: "feat(provider-tailscale): Implement complete provider" }
+  - { hash: 27c0ad6, branch: main-backup, msg: "feat: Phase 3 - Add unified providers for Tailscale" }
+files:
+  historical:
+    - path: packages/client-impl/src/agent/tailscale-client.ts
+      commit: 82439cc
+      lines: 180
+      status: API_LEVEL_MISSING
+  current:
+    - packages/providers/provider-tailscale/src/  # CLI-level only
+```
+
+### provider-ssh
+```yaml
+priority: P2
+dependencies: [define-provider-pattern, ssh-transport]
+keywords: [ssh, sshstep, sshchain, proxycommand, jumphop]
+commits:
+  - { hash: f77b5da, branch: main-backup, msg: "feat(provider-ssh): Add context spawning for multi-hop" }
+  - { hash: 863cad7, branch: main, msg: "feat(provider-ssh): add interactive mode" }
+  - { hash: a15cc74, branch: main, msg: "feat(provider-ssh): add execStream" }
+files:
+  historical:
+    - path: packages/client-impl/src/execution/real-executor.ts
+      commit: d48648b
+  current:
+    - packages/providers/provider-ssh/src/
+```
+
+### provider-ansible
+```yaml
+priority: P2
+dependencies: [define-provider-pattern]
+keywords: [ansible, playbook, inventory]
+commits:
+  - { hash: 7a38211, branch: main-backup, msg: "feat(runbooks): add Ansible provider step definitions" }
+  - { hash: 472938e, branch: main-backup, msg: "feat(experiments): add Ansible provider module" }
+  - { hash: b92027a, branch: main-backup, msg: "feat(provider-ansible): Add @mset/provider-ansible" }
+files:
+  historical:
+    - path: packages/client-impl/src/providers/ansible/
+      commit: 23a508f^
+  current:
+    - packages/providers/provider-ansible/src/
+```
+
+### provider-terraform
+```yaml
+priority: P2
+dependencies: [define-provider-pattern]
+keywords: [terraform, tfplan, tfapply, tfstate]
```

</details>

---

### Commit: `695488c`

**Message**: archaeology: add comprehensive semantic labeling categories (90 tags)

```
Author: Shadow Runner
Date: Tue Jan 6 12:27:34 2026 -0700

archaeology: add comprehensive semantic labeling categories (90 tags)

Categories for distributed agent fleet archaeology:

Foundation & Philosophy: 7 tags
Security & Grants: 7 tags
Execution & Orchestration: 8 tags
Observability: 5 tags
Networking: 5 tags
Provider Ecosystem: 26 tags (one per provider)
Testing & BDD: 7 tags
Agent Orchestration: 6 tags
Fluent API & Client: 5 tags
Engineering: 8 tags
Cross-Cutting: 6 tags

Includes agent distribution strategy by group assignment.
26 provider-specific domains: proxmox, ansible, terraform, ssh,
tailscale, kubernetes, docker-compose, fs, etc.


 docs/archaeology/semantic-labeling-categories.md | 269 +++++++++++++++++++++++
 1 file changed, 269 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/semantic-labeling-categories.md b/docs/archaeology/semantic-labeling-categories.md
new file mode 100644
index 0000000..654cb7d
--- /dev/null
+++ b/docs/archaeology/semantic-labeling-categories.md
@@ -0,0 +1,269 @@
+# Semantic Labeling Categories for MSET Archaeology
+
+> **Purpose**: Comprehensive tagging taxonomy for distributed agent fleet archaeology.
+> Each commit receives 3-5 tags for semantic labeling.
+
+---
+
+## Quick Reference: All Tags (90 total)
+
+| Group | Count | Tags |
+|-------|-------|------|
+| Foundation | 7 | philosophy, documentation, contracts-interfaces, developer-experience, progressive-enhancement, type-state-pattern, research-documents |
+| Security | 7 | authorization, authentication, secrets-management, audit-compliance, safety-rails, tenancy-isolation, grant-introspection |
+| Execution | 8 | execution-engine, concurrency-streaming, middleware-pipeline, topology-routing, state-management, handler-registry, chain-steps, ssh-key-manager |
+| Observability | 5 | logging, observability, error-handling, diagnostics-debugging, timeout-detection |
+| Networking | 5 | ssh-transport, vpn-mesh, network-security, multi-hop-execution, pty-interactive |
+| Providers | 26 | (see Group 6 below) |
+| Testing | 7 | bdd-dsl, test-infrastructure, integration-testing, unit-testing, step-definitions, phase-model, testing-ethos |
+| Agent | 6 | agent-bootstrap, jules-api, agent-orchestrator, satchel-pattern, gist-drop, agent-tailscale-api |
+| Fluent/Client | 5 | fluent-api, context-spawning, extension-system, client-exports, chain-builder-evolution |
+| Engineering | 8 | refactoring, build-release, dependencies, legacy-removal, checkpoint-commit, monorepo-structure, package-extraction, deprecation |
+| Cross-Cutting | 6 | breaking-change, pit-violation-fix, case-study, session-handoff, schema-migration, documentation-migration |
+
+---
+
+## Group 1: Core Foundation & Philosophy
+
+| Tag | Description |
+|-----|-------------|
+| `philosophy` | Pit of Success, design ethos, architectural manifestos |
+| `documentation` | User-facing guides, API docs, READMEs |
+| `contracts-interfaces` | Core TypeScript interfaces (`IContext`, `INodeBuilder`, `IExecutor`) |
+| `developer-experience` | Fluent API, IntelliSense, error messages, discoverability |
+| `progressive-enhancement` | Graceful degradation, capability-based upgrades |
+| `type-state-pattern` | Branded types, compile-time safety, "make invalid states unrepresentable" |
+| `research-documents` | Architectural decision records, migration plans, retrospectives |
+
+---
+
+## Group 2: Security, Governance & Grants
+
+| Tag | Description |
+|-----|-------------|
+| `authorization` | Grants system (`CapGrant`, `SecGrant`, `PlatGrant`, `TopoGrant`, `StateGrant`, `NetGrant`) |
+| `authentication` | SSH key exchanges, identity verification, OAuth flows |
+| `secrets-management` | Vaults, Satchels, encryption, VaultCrypto, secret resolution chain |
+| `audit-compliance` | Audit trail, state propagation tracking, StateRegistry, pipeline auditing |
+| `safety-rails` | ProductionGuardExecutor, SAFE_COMMAND_PATTERNS, confirmation prompts |
+| `tenancy-isolation` | Prod/Dev separation, context isolation, environment guards |
+| `grant-introspection` | `isCapGrant`, `getTopologyPath`, grant validation helpers |
+
+---
+
+## Group 3: Execution & Orchestration
+
+| Tag | Description |
+|-----|-------------|
+| `execution-engine` | Executor classes, command dispatching, `realExecutor`, `traceExecutor` |
+| `concurrency-streaming` | Async flows, streaming stdout/stderr, `IStreamingExecutor` |
+| `middleware-pipeline` | Composition (`.use()`, `pipeMiddleware`), interceptors, hooks |
+| `topology-routing` | Graph pathfinding, jump hosts, reachability, `TopologyExecutor` |
+| `state-management` | Context object, StateRegistry, branded state types |
+| `handler-registry` | Extensible handlers (`SshExecutionHandler`, `LxcExecutionHandler`, etc.) |
+| `chain-steps` | `SshStep`, `LxcStep`, `DockerStep`, multi-hop command chains |
+| `ssh-key-manager` | Temp key files, ProxyCommand, cleanup, permission management |
+
+---
+
+## Group 4: Observability & Reliability
+
+| Tag | Description |
+|-----|-------------|
+| `logging` | Structured logging, log levels, sink targets |
+| `observability` | Telemetry, metrics, `TraceExecutor`, visibility internals |
+| `error-handling` | Exception management, retry logic, result parsing (`parseResult`, `isSuccess`) |
+| `diagnostics-debugging` | Dry-run, mock mode, verbose flags, `describe()` methods |
+| `timeout-detection` | Failure classification, connection timeouts, command timeouts |
+
+---
+
+## Group 5: Networking & Connectivity
+
+| Tag | Description |
+|-----|-------------|
+| `ssh-transport` | SSH mechanics, transport layers, connection pooling, `execScript()` |
+| `vpn-mesh` | Tailscale integrations, mesh networking, ephemeral auth keys |
+| `network-security` | Firewall rules, port scanning, `NetGrant`, network requirements |
+| `multi-hop-execution` | Jump host chaining, ProxyCommand, 2-hop SSH |
+| `pty-interactive` | PTY support, interactive scripts, expect-like patterns |
+
+---
+
+## Group 6: Provider Ecosystem (26 Specific Domains)
+
+### Infrastructure Providers
+
+| Tag | Package | Description |
+|-----|---------|-------------|
+| `provider-proxmox` | @mset/provider-proxmox | Proxmox VE API, VM lifecycle, node management |
+| `provider-docker-compose` | @mset/provider-docker-compose | Docker Compose orchestration |
+| `provider-kubernetes` | @mset/provider-kubernetes | K8s API, manifests, kubectl |
+| `provider-k3s-lxc-cluster` | @mset/provider-k3s-lxc-cluster | K3s on LXC containers |
+| `provider-helm` | @mset/provider-helm | Helm chart management |
+| `provider-sealed-secrets` | @mset/provider-sealed-secrets | Sealed Secrets for K8s |
+
+### IaC Providers
+
+| Tag | Package | Description |
+|-----|---------|-------------|
+| `provider-ansible` | @mset/provider-ansible | Ansible playbook execution |
+| `provider-terraform` | @mset/provider-terraform | Terraform plan/apply |
+| `provider-community-scripts` | @mset/provider-community-scripts | Community LXC scripts |
+
+### Connectivity Providers
+
+| Tag | Package | Description |
+|-----|---------|-------------|
+| `provider-ssh` | @mset/provider-ssh | SSH connections, multi-hop |
+| `provider-tailscale` | @mset/provider-tailscale | Tailscale VPN mesh |
+
+### Utility Providers
+
+| Tag | Package | Description |
+|-----|---------|-------------|
+| `provider-fs` | @mset/provider-fs | Filesystem operations |
+| `provider-shell` | @mset/provider-shell | Shell command execution |
+| `provider-system` | @mset/provider-system | Host system info, services |
+| `provider-apt` | @mset/provider-apt | APT package management |
+| `provider-json` | @mset/provider-json | JSON parsing utilities |
+| `provider-interactive` | @mset/provider-interactive | Interactive prompts |
+| `provider-long-running` | @mset/provider-long-running | Background processes |
+| `provider-diagnostics` | @mset/provider-diagnostics | System diagnostics |
+| `provider-network-diagnostics` | @mset/provider-network-diagnostics | Network diagnostics |
+
+### Agent & Secrets Providers
+
+| Tag | Package | Description |
+|-----|---------|-------------|
+| `provider-satchel` | @mset/provider-satchel | Encrypted secret containers |
+| `provider-gist` | @mset/provider-gist | GitHub Gist operations |
+| `provider-gistdrop` | @mset/provider-gistdrop | One-liner bootstrap via Gist |
+| `provider-claude` | @mset/provider-claude | Claude AI integration |
+
+### Web & Registry Providers
+
+| Tag | Package | Description |
+|-----|---------|-------------|
+| `provider-caddy` | @mset/provider-caddy | Caddy web server |
+| `provider-registry` | @mset/provider-registry | Provider registry management |
+
+### Cross-Provider Pattern Tags
+
+| Tag | Description |
+|-----|-------------|
+| `define-provider-pattern` | `defineProvider()`, `.requires()`, `.withMock()`, `.withReal()`, `.build()` |
+| `provider-migration` | Provider factory evolution, modular ecosystem patterns |
+| `mock-real-switching` | Mock API implementations, test fixtures, `configureMock()` |
+
+---
+
+## Group 7: Testing, QA & BDD
+
+| Tag | Description |
+|-----|-------------|
+| `bdd-dsl` | Gherkin/Cucumber syntax, `defineGiven/When/Then`, Runbook DSL |
+| `test-infrastructure` | Test harness, mocks, fakes, `MockExecutor` |
+| `integration-testing` | E2E verification, provider workflows |
+| `unit-testing` | Low-level logic verification |
+| `step-definitions` | Feature files, scenarios, step catalog |
+| `phase-model` | `RunbookState<P>`, branded phases, state machine testing |
+| `testing-ethos` | Two-tier testing, composable steps, graceful degradation philosophy |
+
+---
+
+## Group 8: Agent Orchestration
+
+| Tag | Description |
+|-----|-------------|
+| `agent-bootstrap` | Agent onboarding, Gist Drop pattern, ephemeral infrastructure |
+| `jules-api` | JulesClient, session management, AI agent integration |
+| `agent-orchestrator` | Task lifecycle (prepare → dispatch → monitor → cleanup) |
+| `satchel-pattern` | Encrypted secret containers, defense-in-depth, ephemeral delivery |
+| `gist-drop` | One-liner bootstrap, encrypted payloads via GitHub Gist |
+| `agent-tailscale-api` | API-level auth key management (vs CLI-level) |
+
+---
+
+## Group 9: Fluent API & Client
+
+| Tag | Description |
+|-----|-------------|
+| `fluent-api` | ChainBuilder, method chaining, `.ssh()`, `.lxc()`, `.docker()` |
+| `context-spawning` | `@mset/spawn`, cast-free context creation, type-safe context new |
+| `extension-system` | `IContextExtension`, pluggable features, Visitor pattern |
+| `client-exports` | `mset()` entry point, `@mset/contrib` facade, public API surface |
+| `chain-builder-evolution` | NodeBuilder → FluentChainBuilder, builder pattern evolution |
+
+---
+
+## Group 10: Software Engineering & Maintenance
+
+| Tag | Description |
+|-----|-------------|
+| `refactoring` | Code cleanup, file moves, debt reduction |
+| `build-release` | CI pipelines, package publishing, versioning, monorepo tooling |
+| `dependencies` | 3rd party library upgrades, package.json management |
+| `legacy-removal` | Deleting old code, research docs cleanup, old provider removal |
+| `checkpoint-commit` | Pre-migration snapshots, architecture state captures |
+| `monorepo-structure` | `packages/core/`, `packages/providers/`, workspaces |
+| `package-extraction` | Splitting monolithic code into focused packages |
+| `deprecation` | Marking features as deprecated, migration warnings |
+
+---
+
+## Cross-Cutting Concerns
+
+| Tag | Description |
+|-----|-------------|
+| `breaking-change` | Commits that alter public API or require consumer migration |
+| `pit-violation-fix` | Fixes for "footgun" patterns, making dangerous things harder |
+| `case-study` | Implementation journey documentation, friction capture |
+| `session-handoff` | Context jumpstart docs, session continuity between agents |
+| `schema-migration` | Database/storage format changes, vault format evolution |
+| `documentation-migration` | Moving docs between locations, archive cleanup |
+
+---
+
+## Usage Examples
+
+```
+commit abc1234: feat(executor): add PTY support for interactive scripts
+Tags: [execution-engine, pty-interactive, developer-experience, provider-ssh]
+```
+
+```
+commit def5678: feat: Add SatchelSecretProvider to bridge encrypted satchels
+Tags: [secrets-management, satchel-pattern, provider-satchel, define-provider-pattern]
+```
+
+```
+commit 789abcd: feat(provider-proxmox): add LXC container lifecycle
+Tags: [provider-proxmox, containerization, virtualization, integration-testing]
+```
+
+---
+
+## Agent Distribution Strategy
+
+For distributed review, assign agents by **group**:
+
+| Agent | Groups | Tag Prefixes |
+|-------|--------|--------------|
+| Foundation Agent | 1, 2 | philosophy, authorization, secrets |
+| Execution Agent | 3, 4 | execution, concurrency, logging |
+| Network Agent | 5 | ssh, vpn, network |
+| Provider Agent(s) | 6 | provider-* (may need sub-division) |
+| Testing Agent | 7 | bdd, test, step |
+| Agent Agent | 8 | agent, jules, satchel |
+| Client Agent | 9 | fluent, context, extension |
+| Maintenance Agent | 10 | refactoring, build, legacy |
+
+---
+
+## Version History
+
+| Date | Version | Changes |
+|------|---------|---------|
+| 2026-01-06 | 1.0 | Initial 70 categories |
+| 2026-01-06 | 2.0 | Added 26 provider-specific tags, cross-cutting concerns |
```

</details>

---

### Commit: `9af3b0d`

**Message**: archaeology(P1): executor layer deep dive complete

```
Author: Shadow Runner
Date: Tue Jan 6 11:50:07 2026 -0700

archaeology(P1): executor layer deep dive complete

Line-by-line comparison of historical (d48648b) vs current:

PRESERVED PATTERNS:
- ProductionGuardExecutor → withProdCommands() middleware
- TopologyExecutor → TopologyExecutor + withTopology()
- SAFE_COMMAND_PATTERNS (identical 27 patterns)
- Middleware composition patterns

EVOLVED:
- LoggingExecutor moved to pipeline-based audit (intentional)
- RealExecutor enhanced with singleton + class patterns
- Added TraceExecutor, MockExecutor from research docs

NEW CAPABILITIES:
- Handler registry (SSH, LXC, Docker, Tailscale, Local)
- Streaming execution for long-running commands
- SSH Key Manager with temp file cleanup
- Result utilities (parseResult, isSuccess, etc.)
- Secure environment mode

Executor layer is FULLY EVOLVED with 800-line comprehensive README.


 docs/archaeology/thematic-research-groups.md | 38 +++++++++++++++++++++-------
 1 file changed, 29 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/thematic-research-groups.md b/docs/archaeology/thematic-research-groups.md
index b73a6af..79c3095 100644
--- a/docs/archaeology/thematic-research-groups.md
+++ b/docs/archaeology/thematic-research-groups.md
@@ -128,16 +128,36 @@ These domains inform everything else and should be reviewed first.
 
 ## Tier 1: Infrastructure Primitives
 
-### P1: Executor Layer
+### P1: Executor Layer ✓
 **Commits**: ~22 executor-related commits
-**Purpose**: Execution handlers, tracing, streaming, trace vs real mode
-
-| Component | Historical | Current | Gap Status |
-|-----------|------------|---------|------------|
-| `TraceExecutor` | client-impl | `@mset/exec-trace` | [ ] Compare |
-| `RealExecutor` | client-impl | `@mset/executor` | [ ] Compare |
-| Streaming | Existed | Limited | [ ] Assess |
-| Handler chain | Pattern | `@mset/executor` | [ ] Compare |
+**Status**: ✅ FULLY EVOLVED - Comprehensive implementation in `@mset/executor`
+
+**Evolution (Line-by-Line Comparison)**:
+
+| Historical (d48648b) | Current | Status |
+|----------------------|---------|--------|
+| `ProductionGuardExecutor` class | `withProdCommands()` middleware | ✅ Pattern preserved |
+| `TopologyExecutor` class | `TopologyExecutor` + `withTopology()` | ✅ Pattern preserved |
+| `LoggingExecutor` class | Audit via pipeline extension | 🔄 Intentionally moved |
+| `RealExecutor` | `realExecutor` singleton + `RealExecutor` class | ✅ Enhanced |
+| `DryRunExecutor` | `dryRunExecutor` singleton | ✅ Preserved |
+| N/A | `TraceExecutor` | ✅ Added from research docs |
+| N/A | `MockExecutor` | ✅ Added from research docs |
+| N/A | Handler Registry (SSH, LXC, Docker, Tailscale) | ✅ Added |
+| N/A | Streaming execution | ✅ Added |
+| N/A | SSH Key Manager | ✅ Added |
+| N/A | Result utilities (parseResult, isSuccess) | ✅ Added |
+
+**Key Patterns Preserved**:
+- `SAFE_COMMAND_PATTERNS` for production protection (identical 27 patterns)
+- Middleware composition with `composeMiddleware()` / `pipeMiddleware()`
+- Topology-aware routing with automatic jump host insertion
+
+**New Capabilities**:
+- 4 execution modes: real, mock, trace, dry-run
+- Streaming execution for long-running commands
+- Extensible handler registry (add Podman, etc.)
+- Secure environment mode (prevent secret leakage)
 
 ---
 
```

</details>

---

### Commit: `4efcdb9`

**Message**: archaeology(F2-F3): research docs and grants verified complete

```
Author: Shadow Runner
Date: Tue Jan 6 11:37:44 2026 -0700

archaeology(F2-F3): research docs and grants verified complete

F2: Research Documents Corpus
- All 9 research documents already recovered to docs/archaeology/
- Key concepts from execution-model-design.md implemented:
  - TraceExecutor ✓
  - MockExecutor ✓
  - Composable execution model ✓

F3: Grants & Capabilities System
- All 8 grant types implemented in @mset/grants:
  - CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant,
    ResourceGrant, EnvGrant, NetGrant
- Full introspection utilities
- Registry pattern for custom grants

Tier 0 Foundations nearly complete (F1 philosophy pending review).


 docs/archaeology/thematic-research-groups.md | 62 +++++++++++++++-------------
 1 file changed, 34 insertions(+), 28 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/thematic-research-groups.md b/docs/archaeology/thematic-research-groups.md
index 7a4110f..b73a6af 100644
--- a/docs/archaeology/thematic-research-groups.md
+++ b/docs/archaeology/thematic-research-groups.md
@@ -71,41 +71,47 @@ These domains inform everything else and should be reviewed first.
 
 ---
 
-### F2: Research Documents Corpus
-**Source**: 9 deleted research documents at `23a508f^:packages/client-impl/docs/research/`
-**Purpose**: Synthesized architectural thinking that informed design decisions
+### F2: Research Documents Corpus ✓
+**Source**: Already recovered to `docs/archaeology/`
+**Status**: ✅ COMPLETE - Documents already in repository
 
 | Document | Lines | Status |
 |----------|-------|--------|
-| `auditable-state-propagation.md` | TBD | [ ] Extract & review |
-| `code-first-vs-runbook-first.md` | TBD | [ ] Extract & review |
-| `execution-model-design.md` | TBD | [ ] Extract & review |
-| `file-inventory.md` | TBD | [ ] Extract & review |
-| `migration-case-study.md` | TBD | [ ] Extract & review |
-| `progressive-enhancement-case-study.md` | TBD | [ ] Extract & review |
-| `pure-cucumber-migration-retrospective.md` | TBD | [ ] Extract & review |
-| `unified-grants-migration-plan.md` | TBD | [ ] Extract & review |
-| `unified-migration-retrospective.md` | TBD | [ ] Extract & review |
-
-**Extraction Command**:
-```bash
-git show 23a508f^:packages/client-impl/docs/research/
-```
+| `auditable-state-propagation.md` | 1842 | ✅ Recovered |
+| `code-first-vs-runbook-first.md` | 757 | ✅ Recovered |
+| `execution-model-design.md` | 567 | ✅ Recovered |
+| `file-inventory.md` | 514 | ✅ Recovered |
+| `migration-case-study.md` | 882 | ✅ Recovered |
+| `progressive-enhancement-case-study.md` | 940 | ✅ Recovered |
+| `pure-cucumber-migration-retrospective.md` | 95 | ✅ Recovered |
+| `unified-grants-migration-plan.md` | 683 | ✅ Recovered |
+| `unified-migration-retrospective.md` | 169 | ✅ Recovered |
+
+**Implementation Status of Key Concepts**:
+- TraceExecutor → ✅ Implemented in `@mset/executor`
+- MockExecutor → ✅ Implemented in `@mset/executor`
+- Composable execution model → ✅ Implemented
+- StateGrant/Audit trail → ✅ Implemented
 
 ---
 
-### F3: Grants & Capabilities System
+### F3: Grants & Capabilities System ✓
 **Commits**: ~8 grants-related commits
-**Purpose**: The CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant evolution
-
-| Historical | Current | Gap Status |
-|------------|---------|------------|
-| Phase-based grants | Unified grant system | [ ] Compare |
-| `@mset/grants` | `@mset/grants` + `@mset/types` | [ ] Verify coverage |
-
-**Key Questions**:
-- [ ] What grant types existed historically that are missing now?
-- [ ] How did inheritance strategies evolve?
+**Status**: ✅ FULLY IMPLEMENTED in `@mset/grants`
+
+| Grant Type | Factory | Status |
+|------------|---------|--------|
+| `CapGrant<C>` | `capGrant()` | ✅ Implemented |
+| `SecGrant<S>` | `secGrant()` | ✅ Implemented |
+| `PlatGrant<P>` | `platGrant()` | ✅ Implemented |
+| `TopoGrant<T>` | `topoGrant()` | ✅ Implemented |
+| `StateGrant<K>` | `stateGrant()` | ✅ Implemented |
+| `ResourceGrant<R>` | `resourceGrant()` | ✅ Implemented |
+| `EnvGrant<E>` | `envGrant()` | ✅ Implemented |
+| `NetGrant<N>` | `netGrant()` | ✅ Implemented |
+
+**Introspection Utilities**: `isCapGrant`, `getCapValue`, `getTopologyPath`, `isAtLocation`, etc.
+**Registry Pattern**: `registerGrantCategory()` for custom grant types
 
 ---
 
```

</details>

---

### Commit: `b25a09f`

**Message**: archaeology: thematic reorganization of research groups

```
Author: Shadow Runner
Date: Tue Jan 6 11:23:04 2026 -0700

archaeology: thematic reorganization of research groups

Replaced chronological grouping with domain-based organization:

**5 Tiers, 20 Domain Groups:**
- Tier 0: Foundations (Philosophy, Research Docs, Grants, Core Types)
- Tier 1: Primitives (Executor, Secrets, Topology, SSH)
- Tier 2: Providers (defineProvider, Tailscale, Proxmox, Docker, IaC, Gist)
- Tier 3: Testing (Testing Ethos, Gherkin, Runbook DSL)
- Tier 4: Agent (Jules, Agent Bootstrap, AgentOrchestrator)
- Tier 5: Client (Fluent API, @mset/client)

This enables:
- Coherent evolution story per domain
- Deep comparison across all commits for a concept
- Effective remediation planning

Domain heat map analysis:
- provider: 99 commits
- fluent: 34 commits
- topology: 29 commits
- executor: 22 commits
- runbook: 17 commits

Created: docs/archaeology/thematic-research-groups.md


 docs/archaeology/thematic-research-groups.md | 389 +++++++++++++++++++++++++++
 1 file changed, 389 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/thematic-research-groups.md b/docs/archaeology/thematic-research-groups.md
new file mode 100644
index 0000000..7a4110f
--- /dev/null
+++ b/docs/archaeology/thematic-research-groups.md
@@ -0,0 +1,389 @@
+# Thematic Research Groups Checklist
+
+> **Purpose**: Systematic recovery of historical knowledge, organized by domain rather than chronology.
+>
+> **Last Updated**: 2026-01-06
+
+---
+
+## Research Philosophy & Methodology
+
+### Why Thematic Organization?
+
+Chronological grouping fragments domains across multiple groups, making it impossible to:
+- Tell a coherent evolution story for any single concept
+- Do proper deep comparison (need ALL commits for a domain together)
+- Remediate effectively (fixing Jules requires understanding all Jules history)
+
+### Two-Tier Review Methodology
+
+| Tier | Target | Approach |
+|------|--------|----------|
+| **Tier 1: Philosophy** | Docs, tenets, principles | Best-effort matching |
+| **Tier 2: Implementation** | Code, APIs, patterns | Deep LINE-BY-LINE comparison |
+
+### Per-Domain Workflow
+
+```
+For each domain:
+1. GATHER all commits touching this domain (both branches)
+2. ORDER chronologically within the domain
+3. REVIEW with appropriate tier:
+   - Philosophy commits: Check if concepts exist in current docs
+   - Implementation commits: Compare source code line-by-line
+4. DOCUMENT gaps with extraction commands
+5. COMMIT findings with domain reference
+```
+
+---
+
+## Progress Tracking
+
+- **Started**: 2026-01-06
+- **Current Domain**: (pending reorganization)
+- **Completed**: 0/20 domains (0%)
+- **Major Gaps Found**: 3 (from initial chronological review)
+  - Testing Ethos ✓ (recovered)
+  - Gherkin Implementation (~98% missing)
+  - Agent Foundation (JulesClient 100% missing, TailscaleAPI missing)
+
+---
+
+## Tier 0: Foundations (Review First)
+
+These domains inform everything else and should be reviewed first.
+
+### F1: Philosophy & Design Ethos
+**Commits**: ~153 docs-related commits
+**Purpose**: Pit of success, agent-first design, orchestration philosophy
+
+| Source | Type | Review Status |
+|--------|------|---------------|
+| `docs/philosophy/pit_of_success.md` | Current | ✓ Reviewed in A1 |
+| `docs/product_vision.md` | Current | ✓ Reviewed in A1 |
+| `docs/why-01-client.md` | Current | Exists |
+| `docs/research/gherkin-philosophy.md` | Current | Exists |
+| Deleted research docs at `23a508f^` | Historical | [ ] Pending |
+
+**Key Questions**:
+- [ ] Are all founding tenets captured in current docs?
+- [ ] What insights are only in deleted research docs?
+
+---
+
+### F2: Research Documents Corpus
+**Source**: 9 deleted research documents at `23a508f^:packages/client-impl/docs/research/`
+**Purpose**: Synthesized architectural thinking that informed design decisions
+
+| Document | Lines | Status |
+|----------|-------|--------|
+| `auditable-state-propagation.md` | TBD | [ ] Extract & review |
+| `code-first-vs-runbook-first.md` | TBD | [ ] Extract & review |
+| `execution-model-design.md` | TBD | [ ] Extract & review |
+| `file-inventory.md` | TBD | [ ] Extract & review |
+| `migration-case-study.md` | TBD | [ ] Extract & review |
+| `progressive-enhancement-case-study.md` | TBD | [ ] Extract & review |
+| `pure-cucumber-migration-retrospective.md` | TBD | [ ] Extract & review |
+| `unified-grants-migration-plan.md` | TBD | [ ] Extract & review |
+| `unified-migration-retrospective.md` | TBD | [ ] Extract & review |
+
+**Extraction Command**:
+```bash
+git show 23a508f^:packages/client-impl/docs/research/
+```
+
+---
+
+### F3: Grants & Capabilities System
+**Commits**: ~8 grants-related commits
+**Purpose**: The CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant evolution
+
+| Historical | Current | Gap Status |
+|------------|---------|------------|
+| Phase-based grants | Unified grant system | [ ] Compare |
+| `@mset/grants` | `@mset/grants` + `@mset/types` | [ ] Verify coverage |
+
+**Key Questions**:
+- [ ] What grant types existed historically that are missing now?
+- [ ] How did inheritance strategies evolve?
+
+---
+
+### F4: Core Types & Contracts
+**Purpose**: IContext, INodeBuilder, provider contracts, executor contracts
+
+| Contract | Historical Location | Current Location | Status |
+|----------|---------------------|------------------|--------|
+| `IContext` | `client-api/src/contracts/` | `@mset/types` | [ ] Compare |
+| `INodeBuilder` | `client-impl/src/builder/` | `@mset/types` | [ ] Compare |
+| Provider contracts | Various | `@mset/contrib` | [ ] Compare |
+
+---
+
+## Tier 1: Infrastructure Primitives
+
+### P1: Executor Layer
+**Commits**: ~22 executor-related commits
+**Purpose**: Execution handlers, tracing, streaming, trace vs real mode
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| `TraceExecutor` | client-impl | `@mset/exec-trace` | [ ] Compare |
+| `RealExecutor` | client-impl | `@mset/executor` | [ ] Compare |
+| Streaming | Existed | Limited | [ ] Assess |
+| Handler chain | Pattern | `@mset/executor` | [ ] Compare |
+
+---
+
+### P2: Secrets & Satchel
+**Commits**: ~10 secrets-related, ~5 satchel-related
+**Purpose**: VaultManager, satchel encryption, secret chain resolution
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| VaultManager | client-impl | `@mset/secrets` | [ ] Compare |
+| AgentSatchel | client-impl | `@mset/provider-satchel` | [ ] Compare |
+| Secret chain | Pattern | `@mset/secrets` | [ ] Compare |
+
+**Initial Assessment**: AgentSatchel appears preserved in provider-satchel.
+
+---
+
+### P3: Topology & Routing
+**Commits**: ~29 topology-related commits
+**Purpose**: Network topology, reachability, path finding, topology-aware providers
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| TopologyGraph | client-impl | `@mset/topology` | [ ] Compare |
+| Navigator | client-impl | `@mset/topology` | [ ] Compare |
+| NetGrant | Evolved | Current | [ ] Compare |
+
+---
+
+### P4: SSH & Networking
+**Commits**: ~13 ssh-related, ~9 network-related
+**Purpose**: SSH provider, multi-hop chaining, network requirements
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| SSH Provider | client-impl | `@mset/provider-ssh` | [ ] Compare |
+| Multi-hop chaining | Pattern | Current | [ ] Compare |
+| Network requirements | Design | `@mset/topology` | [ ] Compare |
+
+---
+
+## Tier 2: Provider Ecosystem
+
+### V1: Provider Pattern Evolution
+**Commits**: ~99 provider-related commits
+**Purpose**: The defineProvider pattern, mock/real mode, provider composition
+
+| Aspect | Historical | Current | Gap Status |
+|--------|------------|---------|------------|
+| Factory pattern | Experiments | `defineProvider` | [ ] Compare |
+| Mock/Real modes | Experiments | Built-in | [ ] Compare |
+| Modular ecosystem | apt/, tailscale/ modules | Per-package | [ ] Assess pattern loss |
+
+---
+
+### V2: Tailscale Provider
+**Commits**: ~9 tailscale-related commits
+**Purpose**: Tailscale VPN mesh, auth key management, device API
+
+| Component | Historical (82439cc) | Current | Gap Status |
+|-----------|----------------------|---------|------------|
+| CLI operations (status, ssh) | TailscaleClient | `@mset/provider-tailscale` | ✓ Exists |
+| `createAgentAuthKey()` | TailscaleClient API | MISSING | 🔴 GAP |
+| `listDevices()` | TailscaleClient API | MISSING | 🔴 GAP |
+| `revokeAuthKey()` | TailscaleClient API | MISSING | 🔴 GAP |
+| `waitForDevice()` | TailscaleClient API | MISSING | 🔴 GAP |
+
+**Extraction Command**:
+```bash
+git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts
+```
+
+---
+
+### V3: Proxmox/LXC Providers
+**Commits**: ~15 proxmox-related, ~12 lxc-related
+**Purpose**: Proxmox virtualization, LXC container management
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| ProxmoxProvider | client-impl | `@mset/provider-proxmox` | [ ] Compare |
+| LxcProvider | client-impl | `@mset/provider-lxc` | [ ] Compare |
+| EphemeralLxcFactory | client-impl | Current | [ ] Compare |
+
+---
+
+### V4: Container Orchestration (Docker/K8s)
+**Commits**: ~6 container-related (docker, k8s, kubernetes)
+**Purpose**: Docker, Kubernetes, K3s providers
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| DockerProvider | Experiments | `@mset/provider-docker` | [ ] Compare |
+| K3sLxcClusterProvider | Current | `@mset/provider-k3s-lxc-cluster` | [ ] Verify |
+
+---
+
+### V5: IaC Integration (Ansible/Terraform)
+**Commits**: ~5 ansible, ~5 terraform experiments
+**Purpose**: Infrastructure-as-code integration experiments
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| AnsibleProvider | Experiments | `@mset/provider-ansible` | [ ] Compare |
+| TerraformProvider | Experiments | Limited/experimental | [ ] Assess |
+
+---
+
+### V6: Gist & GitHub Integration
+**Commits**: ~12 gist-related
+**Purpose**: Gist drop pattern for agent bootstrap
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| GistClient | client-impl | `@mset/provider-gist` | [ ] Compare |
+| GistDropProvider | Pattern | `@mset/provider-gistdrop` | ✓ Exists |
+
+---
+
+## Tier 3: Testing & Runbooks
+
+### T1: Testing Ethos
+**Commits**: ~6 testing-related
+**Purpose**: Two-tier testing, composable steps, graceful degradation
+
+| Document | Historical | Current | Gap Status |
+|----------|------------|---------|------------|
+| `testing-ethos.md` | Deleted | `docs/guides/testing-ethos.md` | ✓ RECOVERED |
+| Two-tier testing | Pattern | Documented | ✓ Preserved |
+| Composable steps | Pattern | Documented | ✓ Preserved |
+
+---
+
+### T2: Gherkin/Cucumber Paradigm
+**Commits**: ~13 gherkin + ~8 cucumber = ~21 commits
+**Purpose**: BDD paradigm, feature files, step definitions
+
+| Component | Historical Peak | Current | Gap Status |
+|-----------|-----------------|---------|------------|
+| Feature files | 17 files, 120+ scenarios | 2 files, 2 scenarios | 🔴 98% MISSING |
+| Step definitions | 100+ steps | ~15 steps | 🔴 85% MISSING |
+| step-catalog | Existed | Deleted | 🔴 MISSING |
+| guards.ts | Existed | Deleted | 🔴 MISSING |
+
+**Gap Document**: `docs/archaeology/gaps/gherkin-implementation-gap.md`
+
+---
+
+### T3: Runbook DSL (@mset/runbook)
+**Commits**: ~17 runbook-related
+**Purpose**: defineGiven/When/Then, RunbookState, phase transitions
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| `defineGiven/When/Then` | Experiments | `@mset/runbook` | ✓ Exists |
+| `RunbookState<P>` | Experiments | `@mset/runbook` | ✓ Exists |
+| Phase transitions | Pattern | `@mset/runbook` | ✓ Exists |
+| Step catalog generation | Script | MISSING | 🔴 GAP |
+
+---
+
+## Tier 4: Agent Orchestration
+
+### A1: Jules API Client
+**Commits**: ~3 jules-related + related agent commits
+**Purpose**: Google Jules AI agent API integration
+
+| Component | Historical (82439cc) | Current | Gap Status |
+|-----------|----------------------|---------|------------|
+| JulesClient class | 341 lines | MISSING | 🔴 100% MISSING |
+| `listSources()` | Implemented | MISSING | 🔴 GAP |
+| `createSession()` | Implemented | MISSING | 🔴 GAP |
+| `waitForCompletion()` | Implemented | MISSING | 🔴 GAP |
+| `startTask()` | Implemented | MISSING | 🔴 GAP |
+| `approvePlan()` | Implemented | MISSING | 🔴 GAP |
+
+**Gap Document**: `docs/archaeology/gaps/a3-agent-foundation-gap.md`
+
+**Extraction Command**:
+```bash
+git show 82439cc:packages/client-impl/src/agent/jules-client.ts
+```
+
+---
+
+### A2: Agent Bootstrap
+**Commits**: Part of ~12 agent-related commits
+**Purpose**: Ephemeral keys, satchel creation, network join
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| agent-bootstrap.ts | client-impl | Documented only | [ ] Compare |
+| create-satchel.ts | client-impl | Script exists? | [ ] Verify |
+| Ephemeral key flow | Pattern | Documented | [ ] Verify impl |
+
+---
+
+### A3: AgentOrchestrator
+**Commits**: Part of agent-related commits
+**Purpose**: Full E2E agent workflow (prepare → dispatch → monitor → cleanup)
+
+| Component | Historical (d07d327) | Current | Gap Status |
+|-----------|----------------------|---------|------------|
+| `prepareTask()` | Implemented | POC only | 🔴 Not battle-tested |
+| `dispatchTask()` | Implemented | POC only | 🔴 Not battle-tested |
+| `monitorTask()` | Implemented | POC only | 🔴 Not battle-tested |
+| `cleanupTask()` | Implemented | POC only | 🔴 Not battle-tested |
+
+**Depends on**: JulesClient (missing), TailscaleAPI (missing)
+
+---
+
+## Tier 5: Fluent API & Client
+
+### C1: Fluent API Evolution
+**Commits**: ~34 fluent-related
+**Purpose**: ChainBuilder, .use() pattern, fluent composition
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| ChainBuilder | client-impl | `@mset/client-fluent` | [ ] Compare |
+| `.use()` pattern | Evolved | Current | [ ] Compare |
+| Fluent providers | Legacy | Removed | ✓ Intentional |
+
+---
+
+### C2: @mset/client Package
+**Purpose**: Final exported client API
+
+| Export | Status |
+|--------|--------|
+| `mset()` | ✓ Exists |
+| `createContext()` | ✓ Exists |
+| Provider re-exports | ✓ Via @mset/contrib |
+
+---
+
+## Domain Cross-Reference Index
+
+| Commit | Primary Domain | Secondary Domains |
+|--------|----------------|-------------------|
+| (To be generated during review) | | |
+
+---
+
+## Review Log
+
+| Date | Domain | Reviewer | Findings |
+|------|--------|----------|----------|
+| 2026-01-06 | A1-A3 (chrono) | AI | Methodology refined, gaps found |
+| 2026-01-06 | T1 (Testing Ethos) | AI | Recovered testing-ethos.md |
+| 2026-01-06 | T2 (Gherkin) | AI | 98% implementation missing |
+| 2026-01-06 | A1 (Jules) | AI | 100% missing (re-assessed) |
+| 2026-01-06 | V2 (Tailscale) | AI | API operations missing |
+
```

</details>

---

### Commit: `37ac210`

**Message**: archaeology: methodology update + A3 re-assessment

```
Author: Shadow Runner
Date: Tue Jan 6 11:08:21 2026 -0700

archaeology: methodology update + A3 re-assessment

**Methodology Updated:**
- Added Two-Tier Review: philosophy (best-effort) vs implementation (deep comparison)
- Philosophy docs can be matched by concept existence
- Implementation commits require LINE-BY-LINE comparison
- Must check: error handling, edge cases, retry logic, API nuances

**A3 Re-Assessment - CRITICAL GAPS FOUND:**
- JulesClient (341 lines): 100% MISSING from current codebase
  - listSources, createSession, waitForCompletion, startTask all missing
- TailscaleClient API ops: MISSING (current uses CLI not API)
  - createAgentAuthKey, listDevices, revokeAuthKey all missing
- AgentOrchestrator: proof-of-concept only (depends on missing clients)
- Gist Drop: preserved ✓ (provider-gist, provider-gistdrop exist)

Created: docs/archaeology/gaps/a3-agent-foundation-gap.md

This validates the user's concern that superficial 'exists' checks
miss nuanced implementation patterns discovered through trial and error.


 docs/archaeology/gaps/a3-agent-foundation-gap.md | 165 +++++++++++++++++++++++
 docs/archaeology/research-groups-checklist.md    |  98 +++++++++-----
 2 files changed, 228 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/gaps/a3-agent-foundation-gap.md b/docs/archaeology/gaps/a3-agent-foundation-gap.md
new file mode 100644
index 0000000..04e9931
--- /dev/null
+++ b/docs/archaeology/gaps/a3-agent-foundation-gap.md
@@ -0,0 +1,165 @@
+# A3 Agent Foundation - Implementation Gap Assessment
+
+> **Status**: CRITICAL GAP - Battle-tested implementations missing
+>
+> — *Re-assessment after methodology update*
+
+---
+
+## Summary
+
+Group A3 (Agent Foundation) was initially marked as "preserved" based on documentation existing in `agent-bootstrap.md`. Deep comparison reveals that **the actual implementations are missing or proof-of-concept only**.
+
+---
+
+## JulesClient: 100% MISSING
+
+The historical `JulesClient` (commit 82439cc) was a **complete, battle-tested API client**:
+
+### Historical Implementation (341 lines)
+
+| Method | Description | Status |
+|--------|-------------|--------|
+| `listSources()` | List connected GitHub repos | ❌ MISSING |
+| `findSource(repoName)` | Find repo by name | ❌ MISSING |
+| `createSession(request)` | Start coding session | ❌ MISSING |
+| `getSession(sessionName)` | Get session details | ❌ MISSING |
+| `listSessions(sourceId)` | List all sessions | ❌ MISSING |
+| `listActivities(sessionName)` | Get session activities | ❌ MISSING |
+| `sendMessage(sessionName, msg)` | Send message to agent | ❌ MISSING |
+| `approvePlan(sessionName)` | Approve generated plan | ❌ MISSING |
+| `waitForCompletion(sessionName)` | Poll for completion | ❌ MISSING |
+| `startTask(repoName, prompt)` | Complete E2E task flow | ❌ MISSING |
+
+### Key Patterns Missing
+
+```typescript
+// Error handling pattern (from 82439cc)
+if (!response.ok) {
+    const error = await response.text();
+    throw new Error(`Jules API error (${response.status}): ${error}`);
+}
+
+// Dry-run mode (from 82439cc)
+if (this.dryRun) {
+    this.log(`[DRY RUN] ${method} ${url}`);
+    return {} as T;
+}
+
+// Verbose logging pattern
+private log(message: string): void {
+    if (this.verbose) {
+        console.log(`[JulesClient] ${message}`);
+    }
+}
+```
+
+### Extraction Command
+
+```bash
+git show 82439cc:packages/client-impl/src/agent/jules-client.ts > jules-client.ts
+```
+
+---
+
+## TailscaleClient: API-Level Operations MISSING
+
+Current `@mset/provider-tailscale` works at **CLI level** (`tailscale status`, `tailscale ssh`).
+Historical `TailscaleClient` worked at **API level** for agent orchestration.
+
+### Missing API Operations
+
+| Method | Description | Status |
+|--------|-------------|--------|
+| `createAgentAuthKey(options)` | Generate ephemeral auth key | ❌ MISSING |
+| `listAuthKeys()` | List all auth keys | ❌ MISSING |
+| `revokeAuthKey(keyId)` | Revoke auth key | ❌ MISSING |
+| `listDevices()` | List all devices (API) | ❌ MISSING |
+| `findDevicesByTag(tag)` | Find devices by tag | ❌ MISSING |
+| `deleteDevice(deviceId)` | Delete a device | ❌ MISSING |
+| `waitForDevice(hostname)` | Wait for device to join | ❌ MISSING |
+
+### What Current Provider HAS
+
+- `status()` - via `tailscale status --json`
+- `peers()` - parsed from status
+- `ssh(target, cmd)` - via `tailscale ssh`
+- `ping(target)` - via `tailscale ping`
+- `install()` - via package manager
+- `up(options)` - via `tailscale up`
+- `down()` - via `tailscale down`
+- `waitForPeer()` - CLI-based polling
+
+### Critical Insight
+
+You cannot orchestrate AI agents without API-level auth key management. The CLI commands require an already-authenticated machine. The historical implementation used the Tailscale Admin API to:
+1. Generate ephemeral auth keys
+2. Pass them to agents via Gist Drop
+3. Wait for agents to join
+4. Revoke keys after completion
+
+### Extraction Command
+
+```bash
+git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts > tailscale-client.ts
+```
+
+---
+
+## AgentOrchestrator: Proof-of-Concept Only
+
+The historical `AgentOrchestrator` (commit d07d327) had a complete lifecycle:
+
+| Phase | Method | Status |
+|-------|--------|--------|
+| Prepare | `prepareTask()` | ❌ NOT BATTLE-TESTED |
+| Dispatch | `dispatchTask()` | ❌ NOT BATTLE-TESTED |
+| Monitor | `monitorTask()` | ❌ NOT BATTLE-TESTED |
+| Cleanup | `cleanupTask()` | ❌ NOT BATTLE-TESTED |
+| E2E | `runTask()` | ❌ NOT BATTLE-TESTED |
+
+This depends on JulesClient and TailscaleClient API operations which are missing.
+
+### Extraction Command
+
+```bash
+git show d07d327:packages/client-impl/src/agent/orchestrator.ts > orchestrator.ts
+```
+
+---
+
+## Recommendations
+
+### Option 1: Create Jules Provider (Recommended)
+
+Create `@mset/provider-jules` using the battle-tested patterns:
+
+```typescript
+export const JulesProvider = defineProvider('jules')
+    .requires(capGrant('admin'))
+    .requires(secGrant('JULES_API_KEY'))
+    .withMock((): JulesAPI => createMockJulesAPI())
+    .withReal((): JulesAPI => createRealJulesAPI())
+    .build();
+```
+
+### Option 2: Extend TailscaleProvider
+
+Add API-level operations to existing provider for auth key management.
+
+### Option 3: Document as Out-of-Scope
+
+If Jules API integration is not needed for launch, document this explicitly.
+
+---
+
+## Files to Extract
+
+| File | Commit | Lines |
+|------|--------|-------|
+| `jules-client.ts` | 82439cc | 341 |
+| `tailscale-client.ts` | 82439cc | 289 |
+| `orchestrator.ts` | d07d327 | 294 |
+| `satchel.ts` | 83815b5 | 146 |
+
+Total: ~1,070 lines of battle-tested agent orchestration code.
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index 544c7aa..ffbacef 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -13,47 +13,68 @@
 
 *"People don't buy what you do, they buy why you do it."* — Simon Sinek
 
-This research exists because the 01 client has evolved through multiple paradigm shifts, and in each transition, valuable philosophy and functionality may have been lost through drift. As we prepare for public launch and investor presentation, we must ensure that:
+This research exists because the 01 client has evolved through **multiple paradigm shifts**, and in each transition, valuable philosophy AND implementation details have been lost through drift. The history is fragmented—each new greenfield effort rebuilt only parts of what existed before.
 
-1. **The WHY is preserved** — The philosophical differentiators (pit of success, glass box orchestration, agent-first design) that make this project unique
-2. **The WHAT is complete** — Functionality that was introduced should either exist in the current state or be consciously superseded
-3. **Anti-patterns are not reintroduced** — Some approaches were deliberately abandoned; we must remember why
+**What we're recovering:**
 
-### Integrate-As-We-Go Methodology
+1. **Philosophy/WHY** — The differentiators (pit of success, glass box orchestration, agent-first design)
+2. **Implementation nuance** — Battle-tested patterns discovered through trial and error that made things actually work
+3. **Anti-patterns** — Approaches deliberately abandoned; we must remember WHY they failed
 
-We use **real-time integration** rather than batch extraction because:
+> ⚠️ **CRITICAL INSIGHT**: Philosophy documents can be assessed with "best effort" matching. But **implementation commits require deep comparison**—superficial checks like "does JulesClient exist?" miss the nuanced patterns (error handling, retry logic, streaming) that made the historical implementation work. A proof-of-concept and a battle-tested implementation can share the same name but differ dramatically in robustness.
 
-- **Context decays over time** — Extracting 417 commits worth of information before acting leads to cognitive overload and "sloppiness"
-- **Small cycles mirror TDD** — Discover → Integrate → Commit → Verify → Repeat
-- **The WHY is durable** — Philosophical truths can be immediately surfaced into current docs; they don't need "comparison" like functionality does
-- **Integration creates accountability** — Each group ends with a commit, creating a checkpoint
+### Two-Tier Review Methodology
 
-### Per-Group Workflow
+#### Tier 1: Philosophy & Documentation
+- **Approach**: Best-effort matching
+- **Criteria**: Does the concept/quote/principle exist in current docs?
+- **Depth**: Surface-level search is acceptable
+- **Examples**: pit_of_success.md, product_vision.md, design tenets
+
+#### Tier 2: Implementation & Code
+- **Approach**: Deep comparison required
+- **Criteria**: Compare historical implementation patterns against current code
+- **Depth**: Must examine actual source code, not just file existence
+- **Questions to answer**:
+  - What error handling patterns existed?
+  - What edge cases were handled?
+  - What retry/resilience logic was implemented?
+  - What API nuances were discovered through trial and error?
+  - Is the current implementation a proof-of-concept or production-ready?
+
+### Per-Group Workflow (Updated)
 
 ```
 For each research group:
-1. DISCOVER: Read commits, identify philosophy + functionality
-2. CATEGORIZE:
-   - Philosophy/WHY → Integrate immediately into docs/philosophy/ or relevant location
-   - Functionality → Check if exists in current state:
-     - If missing: Add to docs/gaps/ or implement
-     - If superseded: Note in docs/archaeology/ with reasons
-3. COMMIT: Atomic commit referencing group ID
-4. CHECKLIST: Mark group complete with findings summary
+1. CLASSIFY: Is this primarily philosophy/docs or implementation/code?
+
+2. IF PHILOSOPHY:
+   - Search for concepts in current docs
+   - If found: verify coverage is adequate
+   - If missing: integrate into appropriate doc
+   - Mark with findings
+
+3. IF IMPLEMENTATION:
+   - Extract actual source code from historical commit
+   - Compare against current implementation LINE BY LINE
+   - Identify nuanced patterns that are MISSING:
+     - Error handling
+     - Edge cases
+     - Configuration options
+     - API quirks discovered through use
+   - Document in gaps/ with extraction commands
+   - Mark as "POC" vs "Battle-tested" status
+
+4. COMMIT: Atomic commit with findings
 ```
 
-### Handling Deleted Content
-
-When reviewing commits that modified content later deleted at `23a508f`:
+### Why This Depth Matters
 
-1. View the final state before deletion: `git show 23a508f^:<path>`
-2. Extract any enduring philosophy
-3. Document the historical approach if it provides valuable context
-4. Note WHY it was superseded (if known)
+Each paradigm shift abandoned working code:
+- **main-backup paradigm**: client-impl with battle-tested Jules API, Tailscale OAuth, agent orchestration
+- **main rebuild**: Started fresh, reimplemented concepts but not nuance
 
-### Exception: Research Documents Corpus
-
-The 9 research documents deleted at `23a508f` should be reviewed as a corpus at Group A7.2 before continuing, as they represent synthesized architectural thinking that informs commits before and after them.
+Without deep comparison, we mark things as "preserved" when they are actually **proof-of-concepts missing the lessons learned**. The user does not have tribal knowledge of all areas—the methodology must be rigorous enough to surface gaps automatically.
 
 ---
 
@@ -62,7 +83,10 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 - **Started**: 2026-01-06
 - **Current Group**: A6.1
 - **Completed**: 17/127 groups (13.4%)
-- **Major Gaps Found**: 2 (Testing Ethos, Gherkin Implementation)
+- **Major Gaps Found**: 3
+  - Testing Ethos (recovered)
+  - Gherkin Implementation (~98% missing)
+  - Agent Foundation (JulesClient 100% missing, TailscaleAPI missing)
 
 ---
 
@@ -128,24 +152,28 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 
 ### A3: Agent Foundation Phase
 
-#### Group A3.1: Agent TDD Foundation ✓
+> ⚠️ **CRITICAL GAP (RE-ASSESSED)**: See `docs/archaeology/gaps/a3-agent-foundation-gap.md`
+
+#### Group A3.1: Agent TDD Foundation ✓ (RE-ASSESSED)
 - [x] **Commits 19-20** (2 commits)
   - `83815b5` | checkpoint: Agent orchestration TDD foundation
   - `82439cc` | feat: Jules API and Tailscale API clients
-  - **Findings**: AgentSatchel, JulesClient, TailscaleClient patterns preserved in `docs/architecture/agent-bootstrap.md`. agent-orchestration-vision.md archived.
+  - **INITIAL FINDINGS**: Patterns preserved in docs.
+  - **RE-ASSESSMENT**: 🔴 CRITICAL GAP. JulesClient (341 lines) is **100% MISSING** from current codebase. TailscaleClient API-level operations (createAgentAuthKey, listDevices, revokeAuthKey) are **MISSING** - current provider uses CLI not API.
 
-#### Group A3.2: Agent Bootstrap Scripts ✓
+#### Group A3.2: Agent Bootstrap Scripts ✓ (RE-ASSESSED)
 - [x] **Commits 21-22** (2 commits)
   - `d07d327` | feat: Agent bootstrap and orchestration scripts
   - `33e37fe` | feat: Extended agent orchestration Gherkin tests
-  - **Findings**: AgentOrchestrator (prepareTask, dispatchTask, monitorTask, cleanupTask) documented. **Status**: Philosophy preserved.
+  - **INITIAL FINDINGS**: AgentOrchestrator documented.
+  - **RE-ASSESSMENT**: AgentOrchestrator depends on JulesClient/TailscaleAPI which are missing. Current implementation is proof-of-concept only.
 
 #### Group A3.3: Gist Drop Pattern ✓
 - [x] **Commits 23-24** (2 commits)
   - `86f1eab` | feat: Implemented Gist Drop bootstrap pattern
   - `a413ed3` | **checkpoint**: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming
   - **Notes**: Core agent onboarding pattern
-  - **Findings**: Gist Drop pattern fully documented in `docs/architecture/agent-bootstrap.md` with defense-in-depth security model. **Status**: Fully preserved.
+  - **Findings**: Gist Drop pattern documented in `agent-bootstrap.md`. @mset/provider-gist and @mset/provider-gistdrop exist. **Status**: Pattern preserved (implementation exists).
 
 ---
 
```

</details>

---

### Commit: `aff9d4b`

**Message**: archaeology(A4-A5): CRITICAL GAP - Gherkin implementation ~98% missing

```
Author: Shadow Runner
Date: Tue Jan 6 10:52:51 2026 -0700

archaeology(A4-A5): CRITICAL GAP - Gherkin implementation ~98% missing

**Major Gap Discovered:**
- Peak state: 17 feature files, 120+ scenarios, 100+ step definitions
- Current state: 2 feature files, 2 scenarios, ~15 step definitions
- DSL preserved (@mset/runbook) but step library not rebuilt

Created: docs/archaeology/gaps/gherkin-implementation-gap.md

Philosophy is well-documented in gherkin-philosophy.md, but:
- step-catalog docs DELETED
- modular provider ecosystem NOT rebuilt
- 15 feature files DELETED

Groups A4.1-A4.3, A5.1-A5.4 marked complete with gap findings.


 .../archaeology/gaps/gherkin-implementation-gap.md | 124 +++++++++++++++++++++
 docs/archaeology/research-groups-checklist.md      |  44 +++++---
 2 files changed, 152 insertions(+), 16 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/gaps/gherkin-implementation-gap.md b/docs/archaeology/gaps/gherkin-implementation-gap.md
new file mode 100644
index 0000000..a582628
--- /dev/null
+++ b/docs/archaeology/gaps/gherkin-implementation-gap.md
@@ -0,0 +1,124 @@
+# Gherkin Implementation Gap Assessment
+
+> **Status**: CRITICAL GAP - Philosophy documented, implementation ~99% missing
+>
+> — *Assessed during archaeology A4-A5 review*
+
+---
+
+## Peak State (December 21-24, 2025)
+
+From `gherkin-philosophy.md` and commit history:
+
+| Metric | Peak Value |
+|--------|------------|
+| Feature Files | 17 |
+| Total Scenarios | 120+ |
+| Step Definitions | 100+ |
+| Lines of Test Code | ~15,000 |
+
+### Feature Coverage at Peak
+
+| Feature File | Scenarios |
+|--------------|-----------|
+| `agent-orchestration.feature` | 55 |
+| `docker-compose-deployment.feature` | 18 |
+| `docker-deployment.feature` | 14 |
+| `caddy-deployment.feature` | 11 |
+| `orphan-cleanup.feature` | 11 |
+| `end-to-end-stack.feature` | 10 |
+| `ephemeral-lxc.feature` | 9 |
+| `jump-box-ssh.feature` | 7 |
+| `log-streaming.feature` | 6 |
+| `secret-rotation.feature` | 6 |
+| *(7 more)* | ~13 |
+
+---
+
+## Current State
+
+| Metric | Current Value | Gap |
+|--------|---------------|-----|
+| Feature Files | 2 | -15 (88% lost) |
+| Total Scenarios | 2 | -118 (98% lost) |
+| Step Definitions | ~15 | -85 (85% lost) |
+
+### What Exists
+
+- `@mset/runbook` package with DSL: `defineGiven`, `defineWhen`, `defineThen`
+- `RunbookState<P>` branded type system
+- `ssh-chaining.feature` (1 scenario)
+- `ccm.feature` (1 scenario for CCM tooling)
+- Basic step definitions: `common.steps.ts`, `ssh.steps.ts`, `ssh-derived.steps.ts`
+
+### What's Missing
+
+1. **Feature Files** (15 deleted):
+   - `agent-orchestration.feature`
+   - `docker-compose-deployment.feature`
+   - `docker-deployment.feature`
+   - `caddy-deployment.feature`
+   - `orphan-cleanup.feature`
+   - `end-to-end-stack.feature`
+   - `ephemeral-lxc.feature`
+   - `log-streaming.feature`
+   - `secret-rotation.feature`
+   - *(and more)*
+
+2. **Step Catalog**:
+   - `docs/step-catalog/` (deleted)
+   - `generate-step-catalog.ts` script (deleted)
+
+3. **Modular Provider Ecosystem**:
+   - Co-located step definitions per provider (e.g., `apt/steps.ts`, `tailscale/steps.ts`)
+   - Self-contained provider modules with tests
+
+4. **Guards with Stakeholder-Friendly Errors** (`guards.ts`)
+
+---
+
+## Recommendations
+
+### Option 1: Accept the Gap
+The Gherkin paradigm was an experiment. The current TypeScript/Vitest approach is more maintainable.
+
+### Option 2: Selective Recovery
+Recover the most valuable patterns:
+- [ ] Restore `step-catalog` documentation
+- [ ] Restore core feature files as examples
+- [ ] Restore `guards.ts` for stakeholder-friendly errors
+
+### Option 3: Full Recovery
+Extract and modernize the entire Gherkin test suite:
+- [ ] Extract all 17 feature files from `23a508f^`
+- [ ] Adapt step definitions to new provider architecture
+- [ ] Restore modular provider ecosystem
+
+---
+
+## Philosophy Status
+
+| Aspect | Status |
+|--------|--------|
+| Core philosophy | ✅ Documented in `gherkin-philosophy.md` |
+| DSL patterns | ✅ Implemented in `@mset/runbook` |
+| Phase model | ✅ Implemented (`pending`, `authorized`, `escalated`) |
+| Step library | ❌ 85% missing |
+| Feature coverage | ❌ 98% missing |
+| Step catalog docs | ❌ Deleted |
+| Modular ecosystem | ❌ Not rebuilt |
+
+---
+
+## Extraction Commands
+
+```bash
+# View peak Gherkin state
+git show 23a508f^:packages/client-impl/tests/features/ | head -50
+
+# Extract specific feature file
+git show 23a508f^:packages/client-impl/tests/features/agent-orchestration.feature > agent-orchestration.feature
+
+# List all step definitions at peak
+git ls-tree -r --name-only 23a508f^ | grep "steps.ts"
+```
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index 585a375..544c7aa 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,9 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A4.1
-- **Completed**: 10/127 groups (7.9%)
+- **Current Group**: A6.1
+- **Completed**: 17/127 groups (13.4%)
+- **Major Gaps Found**: 2 (Testing Ethos, Gherkin Implementation)
 
 ---
 
@@ -150,51 +151,62 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 
 ### A4: Gherkin Infrastructure Phase
 
-#### Group A4.1: Infrastructure Tests
-- [ ] **Commits 25-26** (2 commits)
+> ⚠️ **CRITICAL GAP**: See `docs/archaeology/gaps/gherkin-implementation-gap.md`
+
+#### Group A4.1: Infrastructure Tests ✓
+- [x] **Commits 25-26** (2 commits)
   - `b839ff8` | feat: Extend Gherkin test suite with infrastructure orchestration scenarios
   - `b2a30a5` | docs: Add session retrospective for Gherkin infrastructure tests
+  - **Findings**: 🔴 MAJOR GAP. Peak had 17 feature files, 120+ scenarios. Current has 2 files, 2 scenarios. Philosophy documented but implementation not rebuilt.
 
-#### Group A4.2: Ansible & AI Checkpoints
-- [ ] **Commits 27-28** (2 commits)
+#### Group A4.2: Ansible & AI Checkpoints ✓
+- [x] **Commits 27-28** (2 commits)
   - `55a2ae2` | **Checkpoint**: Ansible, Orchestration, and AI Agent tests
   - `9c4427c` | **checkpoint**: Jules API investigation & provider-first bootstrap
   - **Notes**: XL commits - key architectural decisions
+  - **Findings**: Gherkin Ansible/AI tests existed but were deleted. DSL preserved in @mset/runbook.
 
-#### Group A4.3: Typed Gherkin Architecture
-- [ ] **Commits 29-32** (4 commits)
+#### Group A4.3: Typed Gherkin Architecture ✓
+- [x] **Commits 29-32** (4 commits)
   - `648c917` | feat(runbooks): typed Gherkin runbook architecture (Phases 1-3)
   - `7affce9` | feat(runbooks): Phase 4 - pre-flight validation
   - `7a38211` | feat(runbooks): add Ansible provider step definitions
   - `4ee9875` | docs: improve type safety pattern - eliminate runtime footgun
   - **Notes**: View deleted step-catalog docs at `23a508f^`
+  - **Findings**: defineGiven/When/Then DSL preserved. step-catalog and 85% of steps are DELETED.
 
 ---
 
 ### A5: Provider Experiments Phase
 
-#### Group A5.1: Experiments Checkpoint
-- [ ] **Commit 33** (1 commit)
+> ⚠️ **NOTE**: Provider experiments evolved into current `defineProvider` pattern
+
+#### Group A5.1: Experiments Checkpoint ✓
+- [x] **Commit 33** (1 commit)
   - `3e73a8f` | **checkpoint**: Gherkin runbook paradigm experiments - modular ecosystem structure
   - **Notes**: XL commit - 50 files, key paradigm shift
+  - **Findings**: Modular provider ecosystem (apt/, tailscale/ co-located steps) was NOT rebuilt. Pattern evolved to `defineProvider`.
 
-#### Group A5.2: Provider Factory Pattern
-- [ ] **Commits 34-35** (2 commits)
+#### Group A5.2: Provider Factory Pattern ✓
+- [x] **Commits 34-35** (2 commits)
   - `24421be` | feat(experiments): implement Type-Safe Provider Factory pattern
   - `4c218be` | feat(experiments): enhance RunbookState with evidence and phase validation
+  - **Findings**: Type-Safe Provider Factory evolved into current defineProvider. Evidence/phase validation preserved in @mset/runbook.
 
-#### Group A5.3: Provider Modules (Ansible, Docker)
-- [ ] **Commits 36-39** (4 commits)
+#### Group A5.3: Provider Modules (Ansible, Docker) ✓
+- [x] **Commits 36-39** (4 commits)
   - `472938e` | feat(experiments): add Ansible provider module
   - `c8f39cf` | feat(experiments): add DockerCompose provider module + remove deprecated
   - `ca68b13` | docs: comprehensive update to gherkin-runbook-paradigm.md
   - `f67b5e1` | feat(experiments): add missing DockerCompose build steps
+  - **Findings**: Provider modules existed but not rebuilt. Current providers use defineProvider without co-located Gherkin steps.
 
-#### Group A5.4: Provider Modules (K8s, Terraform)
-- [ ] **Commits 40-42** (3 commits)
+#### Group A5.4: Provider Modules (K8s, Terraform) ✓
+- [x] **Commits 40-42** (3 commits)
   - `6a2133e` | feat(experiments): add Kubernetes provider module
   - `6a3c3d9` | feat(experiments): add Terraform provider + delete docker-compose from main
   - `1f39608` | **checkpoint**: 7 providers migrated to experiments
+  - **Findings**: K8s/Terraform provider experiments archived. Current architecture uses different approach.
 
 ---
 
```

</details>

---

### Commit: `26a1b57`

**Message**: archaeology(A3): complete Phase A3 - Agent Foundation preserved

```
Author: Shadow Runner
Date: Tue Jan 6 10:45:37 2026 -0700

archaeology(A3): complete Phase A3 - Agent Foundation preserved

Groups completed:
- A3.1: AgentSatchel, JulesClient, TailscaleClient in agent-bootstrap.md
- A3.2: AgentOrchestrator lifecycle documented
- A3.3: Gist Drop pattern with defense-in-depth security model

All agent philosophy preserved in docs/architecture/agent-bootstrap.md
No gaps found in this phase.


 docs/archaeology/research-groups-checklist.md | 19 +++++++++++--------
 1 file changed, 11 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index d99a356..585a375 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A3.1
-- **Completed**: 7/127 groups (5.5%)
+- **Current Group**: A4.1
+- **Completed**: 10/127 groups (7.9%)
 
 ---
 
@@ -127,21 +127,24 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 
 ### A3: Agent Foundation Phase
 
-#### Group A3.1: Agent TDD Foundation
-- [ ] **Commits 19-20** (2 commits)
+#### Group A3.1: Agent TDD Foundation ✓
+- [x] **Commits 19-20** (2 commits)
   - `83815b5` | checkpoint: Agent orchestration TDD foundation
   - `82439cc` | feat: Jules API and Tailscale API clients
+  - **Findings**: AgentSatchel, JulesClient, TailscaleClient patterns preserved in `docs/architecture/agent-bootstrap.md`. agent-orchestration-vision.md archived.
 
-#### Group A3.2: Agent Bootstrap Scripts
-- [ ] **Commits 21-22** (2 commits)
+#### Group A3.2: Agent Bootstrap Scripts ✓
+- [x] **Commits 21-22** (2 commits)
   - `d07d327` | feat: Agent bootstrap and orchestration scripts
   - `33e37fe` | feat: Extended agent orchestration Gherkin tests
+  - **Findings**: AgentOrchestrator (prepareTask, dispatchTask, monitorTask, cleanupTask) documented. **Status**: Philosophy preserved.
 
-#### Group A3.3: Gist Drop Pattern
-- [ ] **Commits 23-24** (2 commits)
+#### Group A3.3: Gist Drop Pattern ✓
+- [x] **Commits 23-24** (2 commits)
   - `86f1eab` | feat: Implemented Gist Drop bootstrap pattern
   - `a413ed3` | **checkpoint**: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming
   - **Notes**: Core agent onboarding pattern
+  - **Findings**: Gist Drop pattern fully documented in `docs/architecture/agent-bootstrap.md` with defense-in-depth security model. **Status**: Fully preserved.
 
 ---
 
```

</details>

---

### Commit: `407834c`

**Message**: archaeology(A2): complete Phase A2, recover testing-ethos.md

```
Author: Shadow Runner
Date: Tue Jan 6 10:40:02 2026 -0700

archaeology(A2): complete Phase A2, recover testing-ethos.md

Groups completed:
- A2.1: 'Orchestrate, don't replace' → 'Leverage, Don't Replace' preserved
- A2.2: Aji escape hatches preserved, code quality refactors assessed
- A2.3: 🔴 GAP FOUND - Recovered testing-ethos.md philosophy:
  - Composable Steps
  - Two-Tier Testing (trace vs real)
  - Graceful Degradation

Created: docs/guides/testing-ethos.md (recovered from commit 59ce49b)


 docs/archaeology/research-groups-checklist.md | 19 ++++---
 docs/guides/testing-ethos.md                  | 73 +++++++++++++++++++++++++++
 2 files changed, 84 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index fa1713b..d99a356 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A2.1
-- **Completed**: 4/127 groups (3.1%)
+- **Current Group**: A3.1
+- **Completed**: 7/127 groups (5.5%)
 
 ---
 
@@ -102,23 +102,26 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 
 ### A2: Refinement Phase
 
-#### Group A2.1: DevOps Setup
-- [ ] **Commits 11-12** (2 commits)
+#### Group A2.1: DevOps Setup ✓
+- [x] **Commits 11-12** (2 commits)
   - `e194cf3` | chore: add lint, prettier, and husky pre-commit hooks
   - `7068dd4` | docs: update tutorial 05 - orchestrate, don't replace
+  - **Findings**: "Orchestrate, don't replace" philosophy already preserved as "Leverage, Don't Replace" in `pit_of_success.md` #11. **Status**: Philosophy preserved.
 
-#### Group A2.2: Code Quality Refactors
-- [ ] **Commits 13-16** (4 commits)
+#### Group A2.2: Code Quality Refactors ✓
+- [x] **Commits 13-16** (4 commits)
   - `da6387e` | refactor: clean up codebase while preserving Aji escape hatches
   - `b6a2106` | refactor: eliminate all 'as any' casts with proper types
   - `cf74834` | refactor: extract NodeBuilder utilities to mixins
   - `80acb10` | chore: polish package metadata and add license
+  - **Findings**: Aji escape hatches preserved in `pit_of_success.md` #5. Code quality refactors (as any elimination, anti-patterns.json, educational-patterns.ts) are implementation artifacts. **Status**: No new philosophy to integrate.
 
-#### Group A2.3: Pre-Migration Checkpoint (IMPORTANT)
-- [ ] **Commits 17-18** (2 commits)
+#### Group A2.3: Pre-Migration Checkpoint (IMPORTANT) ✓
+- [x] **Commits 17-18** (2 commits)
   - `93742a6` | **checkpoint**: pre-migration audit state
   - `59ce49b` | **checkpoint**: Gherkin E2E test suite, philosophy docs, dry-run consolidation
   - **Notes**: XL commits - review thoroughly for architecture state
+  - **Findings**: 🔴 GAP FOUND. `testing-ethos.md` was DELETED - contained Composable Steps, Two-Tier Testing, Graceful Degradation philosophy. Recovered to `docs/guides/testing-ethos.md`. `why-01-client.md` already preserved.
 
 ---
 
diff --git a/docs/guides/testing-ethos.md b/docs/guides/testing-ethos.md
new file mode 100644
index 0000000..34263fe
--- /dev/null
+++ b/docs/guides/testing-ethos.md
@@ -0,0 +1,73 @@
+# Testing Ethos
+
+> **Philosophy**: Tests should be as composable as the code they test.
+>
+> — *Recovered from commit 59ce49b*
+
+The MSET 01 Client's test suite follows the same principles as the library itself: **infinite chainability, type safety, and the pit of success**.
+
+---
+
+## Core Principles
+
+### 1. Composable Steps
+
+Just as `mset()` chains operations (`.ssh().docker().exec()`), test steps should compose naturally:
+
+```gherkin
+# Atomic steps that combine for complex scenarios
+Given I have vault access
+And I connect to "server-1" using vault key "PROXMOX_KEY"
+And I have an ephemeral LXC for testing
+When I deploy the stack
+```
+
+**Each step is a reusable "lego block"** that can be combined in different orders for different scenarios.
+
+### 2. Two-Tier Testing
+
+| Tier | Tag | Speed | Purpose |
+|------|-----|-------|---------|
+| **Trace Mode** | default | Fast (~5s) | CI/CD, rapid iteration |
+| **Real Mode** | `@real` | Slow (~30s+) | Pre-deploy verification |
+
+```typescript
+// Trace mode - no real infrastructure touched
+mset({ trace: true }).ssh('host').exec('cmd');
+
+// Real mode - connects to actual hosts
+mset().ssh('host').exec('cmd');
+```
+
+### 3. Graceful Degradation
+
+Real tests **skip gracefully** when infrastructure or secrets are unavailable:
+
+```typescript
+function canRunRealTests(): boolean {
+    return process.env.FLEET_SSH_PRIVATE_KEY !== undefined;
+}
+
+// In beforeAll:
+if (!canRunRealTests()) {
+    console.log('⏭️ Skipping - vault key not available');
+}
+```
+
+This means:
+- CI runs fast with trace-mode tests
+- Developers with vault access can run full E2E locally
+- No test failures from missing infrastructure
+
+---
+
+## Best Practices
+
+1. **Write trace-mode tests first** — They run in CI without secrets
+2. **Use `@mset/testing`** — Provides `createTestContext()` for isolated test contexts
+3. **Tag real tests** — Use `@real` tag so they can be easily filtered
+4. **Clean up resources** — Use ephemeral factories with automatic cleanup
+
+---
+
+*Part of the [Pit of Success](../philosophy/pit_of_success.md) philosophy.*
```

</details>

---

### Commit: `bf8bdff`

**Message**: archaeology(A1.4): verify original philosophy preserved

```
Author: Shadow Runner
Date: Tue Jan 6 10:35:45 2026 -0700

archaeology(A1.4): verify original philosophy preserved

- Core insight '0→1 is special case of anywhere→anywhere' in product_vision.md
- 5 original tutorials archived (including Drift Remediation)
- Test philosophy 'make the right thing easy' is Pit of Success
- Status: Philosophy already preserved in current docs


 docs/archaeology/research-groups-checklist.md | 9 +++++----
 1 file changed, 5 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index 2ecdad9..fa1713b 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A1.4
-- **Completed**: 3/127 groups (2.4%)
+- **Current Group**: A2.1
+- **Completed**: 4/127 groups (3.1%)
 
 ---
 
@@ -91,11 +91,12 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
   - `a0f2ac0` | feat: add utility modules and remaining source files
   - **Findings**: Ephemeral Testing philosophy ("test on real infrastructure that appears when needed and vanishes when done") already noted as gap in `gaps/verification-report.md`. Typed Provider pattern evolved into current `defineProvider`. State Machine pattern (rollback/resume) not in current architecture. **Status**: Functionality superseded, philosophy documented in archaeology.
 
-#### Group A1.4: Tests & Philosophy
-- [ ] **Commits 9-10** (2 commits)
+#### Group A1.4: Tests & Philosophy ✓
+- [x] **Commits 9-10** (2 commits)
   - `9717c3c` | test: add comprehensive test suite (74 tests)
   - `9a25177` | docs: add philosophy documentation and 5 tutorials
   - **Notes**: First philosophy docs - pit_of_success.md origins
+  - **Findings**: Core insight "The 0→1 problem is just a special case of the anywhere→anywhere problem" already preserved in `product_vision.md`. Original 5 tutorials (including Drift Remediation) archived. Test philosophy "make the right thing easy, the wrong thing hard" is the Pit of Success principle. **Status**: Philosophy preserved in current docs.
 
 ---
 
```

</details>

---

### Commit: `27063ef`

**Message**: archaeology(A1.3): assess ephemeral testing & provider patterns

```
Author: Shadow Runner
Date: Tue Jan 6 10:34:41 2026 -0700

archaeology(A1.3): assess ephemeral testing & provider patterns

- Ephemeral Testing philosophy already tracked as gap
- Typed Provider pattern evolved into defineProvider
- State Machine (rollback/resume) not in current architecture
- Status: Functionality superseded, archaeology documented

No new integrations needed - patterns evolved.


 docs/archaeology/research-groups-checklist.md | 9 +++++----
 1 file changed, 5 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index 5604c83..2ecdad9 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A1.3
-- **Completed**: 2/127 groups (1.6%)
+- **Current Group**: A1.4
+- **Completed**: 3/127 groups (2.4%)
 
 ---
 
@@ -84,11 +84,12 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
   - **Notes**: Core concepts that persist through all paradigms
   - **Findings**: Recovered Secret Satchel Pattern (4 principles) and Living Graph Engine philosophy. Integrated into `docs/guides/secrets-management.md` and `docs/guides/topology-routing.md`.
 
-#### Group A1.3: Testing & Providers Initial
-- [ ] **Commits 6-8** (3 commits)
+#### Group A1.3: Testing & Providers Initial ✓
+- [x] **Commits 6-8** (3 commits)
   - `2d1ade9` | feat: add ephemeral testing and deployment state machine
   - `4c63af0` | feat: add typed providers for Tailscale, Proxmox, and more
   - `a0f2ac0` | feat: add utility modules and remaining source files
+  - **Findings**: Ephemeral Testing philosophy ("test on real infrastructure that appears when needed and vanishes when done") already noted as gap in `gaps/verification-report.md`. Typed Provider pattern evolved into current `defineProvider`. State Machine pattern (rollback/resume) not in current architecture. **Status**: Functionality superseded, philosophy documented in archaeology.
 
 #### Group A1.4: Tests & Philosophy
 - [ ] **Commits 9-10** (2 commits)
```

</details>

---

### Commit: `a5ebfe8`

**Message**: archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine

```
Author: Shadow Runner
Date: Tue Jan 6 10:33:38 2026 -0700

archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine

- Add Secret Satchel Pattern philosophy to secrets-management.md:
  - Declared early, resolved late
  - Scoped per-command for minimum exposure
  - Leave no trace
  - Provenance tracking
- Add Living Graph Engine philosophy to topology-routing.md
- Both include founding quotes with commit references
- Mark Group A1.2 complete in research checklist

Recovered from commits 545564f and 6917f4c


 docs/archaeology/research-groups-checklist.md |  9 +++++----
 docs/guides/secrets-management.md             | 13 +++++++++++++
 docs/guides/topology-routing.md               |  6 ++++++
 3 files changed, 24 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index c919baf..5604c83 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A1.2
-- **Completed**: 1/127 groups (0.8%)
+- **Current Group**: A1.3
+- **Completed**: 2/127 groups (1.6%)
 
 ---
 
@@ -77,11 +77,12 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
   - **Notes**: View final states at `23a508f^` - these packages will be deleted
   - **Findings**: Recovered 2 lost Core Tenets: Chainability + Secret Encapsulation (phantom types). Integrated into `docs/philosophy/pit_of_success.md`.
 
-#### Group A1.2: Secrets & Topology Foundation
-- [ ] **Commits 4-5** (2 commits)
+#### Group A1.2: Secrets & Topology Foundation ✓
+- [x] **Commits 4-5** (2 commits)
   - `545564f` | feat: add secret management with Vault integration
   - `6917f4c` | feat: add topology graph for infrastructure discovery
   - **Notes**: Core concepts that persist through all paradigms
+  - **Findings**: Recovered Secret Satchel Pattern (4 principles) and Living Graph Engine philosophy. Integrated into `docs/guides/secrets-management.md` and `docs/guides/topology-routing.md`.
 
 #### Group A1.3: Testing & Providers Initial
 - [ ] **Commits 6-8** (3 commits)
diff --git a/docs/guides/secrets-management.md b/docs/guides/secrets-management.md
index 03cecab..fe28f89 100644
--- a/docs/guides/secrets-management.md
+++ b/docs/guides/secrets-management.md
@@ -2,6 +2,19 @@
 
 MSET 01 Client uses a **Just-In-Time (JIT)** secret resolution strategy. Secrets are not loaded into environment variables globally; they are resolved only when a specific operation needs them.
 
+## Philosophy
+
+> "Secrets flow where needed, leave no trace, and the system always knows where they came from."
+>
+> — *Founding principle, commit 545564f*
+
+The **Secret Satchel Pattern** embodies four principles:
+
+1. **Declared Early, Resolved Late** — Secrets are specified at chain construction but not fetched until execution time
+2. **Scoped Per-Command** — Minimum exposure; secrets only exist in memory for the duration they're needed
+3. **Leave No Trace** — No secrets in environment variables, no secrets in logs
+4. **Provenance Tracking** — The system records which vault/source provided each secret
+
 ## The 3 Layers of Resolution
 
 When code asks for a secret (e.g., `SSH_KEY`), the system checks sources in this order:
diff --git a/docs/guides/topology-routing.md b/docs/guides/topology-routing.md
index 72f0145..9622ef1 100644
--- a/docs/guides/topology-routing.md
+++ b/docs/guides/topology-routing.md
@@ -2,6 +2,12 @@
 
 MSET 01 Client treats your infrastructure as a **Graph**. Nodes are hosts/containers, and edges are connection methods (SSH, Docker, LXC).
 
+> "The graph knows how to reach any node—operators don't need to remember the path."
+>
+> — *Founding principle, commit 6917f4c*
+
+This is the **Living Graph Engine** philosophy: your infrastructure topology is a first-class citizen, not an afterthought.
+
 ## The Problem: Jump Hosts
 
 Connecting to a deep resource usually requires a chain of commands:
```

</details>

---

### Commit: `421c7ab`

**Message**: archaeology(A1.1): recover Chainability & Secret Encapsulation tenets

```
Author: Shadow Runner
Date: Tue Jan 6 10:30:38 2026 -0700

archaeology(A1.1): recover Chainability & Secret Encapsulation tenets

- Add Chainability as Core Pillar #6 in pit_of_success.md
- Enhance Satchel section with phantom type tracking aspect
- Add archaeology notes referencing founding commit 16e1c8a
- Renumber Glass Box Orchestration to #7
- Mark Group A1.1 complete in research checklist

Recovered from @mset/client-api README (pre-23a508f deletion)


 docs/archaeology/research-groups-checklist.md | 917 ++++++++++++++++++++++++++
 docs/philosophy/pit_of_success.md             |  15 +-
 2 files changed, 931 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
new file mode 100644
index 0000000..c919baf
--- /dev/null
+++ b/docs/archaeology/research-groups-checklist.md
@@ -0,0 +1,917 @@
+# 01 Client Research Groups - Master Checklist
+
+> **Total Groups**: 127
+> **Total Commits**: 417 (132 main-backup + 285 main)
+> **Approach**: Chronological order, grouped by topic/scope coherence
+> **Group Size**: 1-8 commits (average ~3)
+
+---
+
+## Research Philosophy & Methodology
+
+### The WHY Behind This Research
+
+*"People don't buy what you do, they buy why you do it."* — Simon Sinek
+
+This research exists because the 01 client has evolved through multiple paradigm shifts, and in each transition, valuable philosophy and functionality may have been lost through drift. As we prepare for public launch and investor presentation, we must ensure that:
+
+1. **The WHY is preserved** — The philosophical differentiators (pit of success, glass box orchestration, agent-first design) that make this project unique
+2. **The WHAT is complete** — Functionality that was introduced should either exist in the current state or be consciously superseded
+3. **Anti-patterns are not reintroduced** — Some approaches were deliberately abandoned; we must remember why
+
+### Integrate-As-We-Go Methodology
+
+We use **real-time integration** rather than batch extraction because:
+
+- **Context decays over time** — Extracting 417 commits worth of information before acting leads to cognitive overload and "sloppiness"
+- **Small cycles mirror TDD** — Discover → Integrate → Commit → Verify → Repeat
+- **The WHY is durable** — Philosophical truths can be immediately surfaced into current docs; they don't need "comparison" like functionality does
+- **Integration creates accountability** — Each group ends with a commit, creating a checkpoint
+
+### Per-Group Workflow
+
+```
+For each research group:
+1. DISCOVER: Read commits, identify philosophy + functionality
+2. CATEGORIZE:
+   - Philosophy/WHY → Integrate immediately into docs/philosophy/ or relevant location
+   - Functionality → Check if exists in current state:
+     - If missing: Add to docs/gaps/ or implement
+     - If superseded: Note in docs/archaeology/ with reasons
+3. COMMIT: Atomic commit referencing group ID
+4. CHECKLIST: Mark group complete with findings summary
+```
+
+### Handling Deleted Content
+
+When reviewing commits that modified content later deleted at `23a508f`:
+
+1. View the final state before deletion: `git show 23a508f^:<path>`
+2. Extract any enduring philosophy
+3. Document the historical approach if it provides valuable context
+4. Note WHY it was superseded (if known)
+
+### Exception: Research Documents Corpus
+
+The 9 research documents deleted at `23a508f` should be reviewed as a corpus at Group A7.2 before continuing, as they represent synthesized architectural thinking that informs commits before and after them.
+
+---
+
+## Progress Tracking
+
+- **Started**: 2026-01-06
+- **Current Group**: A1.2
+- **Completed**: 1/127 groups (0.8%)
+
+---
+
+## PART A: main-backup Branch (132 commits → 45 groups)
+
+### A1: Foundation Phase
+
+#### Group A1.1: Monorepo Initialization ✓
+- [x] **Commits 1-3** (3 commits)
+  - `dd8ba67` | chore: initialize monorepo structure
+  - `16e1c8a` | feat: add @mset/client-api contracts package
+  - `d48648b` | feat: add @mset/client-impl core with NodeBuilder and executors
+  - **Notes**: View final states at `23a508f^` - these packages will be deleted
+  - **Findings**: Recovered 2 lost Core Tenets: Chainability + Secret Encapsulation (phantom types). Integrated into `docs/philosophy/pit_of_success.md`.
+
+#### Group A1.2: Secrets & Topology Foundation
+- [ ] **Commits 4-5** (2 commits)
+  - `545564f` | feat: add secret management with Vault integration
+  - `6917f4c` | feat: add topology graph for infrastructure discovery
+  - **Notes**: Core concepts that persist through all paradigms
+
+#### Group A1.3: Testing & Providers Initial
+- [ ] **Commits 6-8** (3 commits)
+  - `2d1ade9` | feat: add ephemeral testing and deployment state machine
+  - `4c63af0` | feat: add typed providers for Tailscale, Proxmox, and more
+  - `a0f2ac0` | feat: add utility modules and remaining source files
+
+#### Group A1.4: Tests & Philosophy
+- [ ] **Commits 9-10** (2 commits)
+  - `9717c3c` | test: add comprehensive test suite (74 tests)
+  - `9a25177` | docs: add philosophy documentation and 5 tutorials
+  - **Notes**: First philosophy docs - pit_of_success.md origins
+
+---
+
+### A2: Refinement Phase
+
+#### Group A2.1: DevOps Setup
+- [ ] **Commits 11-12** (2 commits)
+  - `e194cf3` | chore: add lint, prettier, and husky pre-commit hooks
+  - `7068dd4` | docs: update tutorial 05 - orchestrate, don't replace
+
+#### Group A2.2: Code Quality Refactors
+- [ ] **Commits 13-16** (4 commits)
+  - `da6387e` | refactor: clean up codebase while preserving Aji escape hatches
+  - `b6a2106` | refactor: eliminate all 'as any' casts with proper types
+  - `cf74834` | refactor: extract NodeBuilder utilities to mixins
+  - `80acb10` | chore: polish package metadata and add license
+
+#### Group A2.3: Pre-Migration Checkpoint (IMPORTANT)
+- [ ] **Commits 17-18** (2 commits)
+  - `93742a6` | **checkpoint**: pre-migration audit state
+  - `59ce49b` | **checkpoint**: Gherkin E2E test suite, philosophy docs, dry-run consolidation
+  - **Notes**: XL commits - review thoroughly for architecture state
+
+---
+
+### A3: Agent Foundation Phase
+
+#### Group A3.1: Agent TDD Foundation
+- [ ] **Commits 19-20** (2 commits)
+  - `83815b5` | checkpoint: Agent orchestration TDD foundation
+  - `82439cc` | feat: Jules API and Tailscale API clients
+
+#### Group A3.2: Agent Bootstrap Scripts
+- [ ] **Commits 21-22** (2 commits)
+  - `d07d327` | feat: Agent bootstrap and orchestration scripts
+  - `33e37fe` | feat: Extended agent orchestration Gherkin tests
+
+#### Group A3.3: Gist Drop Pattern
+- [ ] **Commits 23-24** (2 commits)
+  - `86f1eab` | feat: Implemented Gist Drop bootstrap pattern
+  - `a413ed3` | **checkpoint**: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming
+  - **Notes**: Core agent onboarding pattern
+
+---
+
+### A4: Gherkin Infrastructure Phase
+
+#### Group A4.1: Infrastructure Tests
+- [ ] **Commits 25-26** (2 commits)
+  - `b839ff8` | feat: Extend Gherkin test suite with infrastructure orchestration scenarios
+  - `b2a30a5` | docs: Add session retrospective for Gherkin infrastructure tests
+
+#### Group A4.2: Ansible & AI Checkpoints
+- [ ] **Commits 27-28** (2 commits)
+  - `55a2ae2` | **Checkpoint**: Ansible, Orchestration, and AI Agent tests
+  - `9c4427c` | **checkpoint**: Jules API investigation & provider-first bootstrap
+  - **Notes**: XL commits - key architectural decisions
+
+#### Group A4.3: Typed Gherkin Architecture
+- [ ] **Commits 29-32** (4 commits)
+  - `648c917` | feat(runbooks): typed Gherkin runbook architecture (Phases 1-3)
+  - `7affce9` | feat(runbooks): Phase 4 - pre-flight validation
+  - `7a38211` | feat(runbooks): add Ansible provider step definitions
+  - `4ee9875` | docs: improve type safety pattern - eliminate runtime footgun
+  - **Notes**: View deleted step-catalog docs at `23a508f^`
+
+---
+
+### A5: Provider Experiments Phase
+
+#### Group A5.1: Experiments Checkpoint
+- [ ] **Commit 33** (1 commit)
+  - `3e73a8f` | **checkpoint**: Gherkin runbook paradigm experiments - modular ecosystem structure
+  - **Notes**: XL commit - 50 files, key paradigm shift
+
+#### Group A5.2: Provider Factory Pattern
+- [ ] **Commits 34-35** (2 commits)
+  - `24421be` | feat(experiments): implement Type-Safe Provider Factory pattern
+  - `4c218be` | feat(experiments): enhance RunbookState with evidence and phase validation
+
+#### Group A5.3: Provider Modules (Ansible, Docker)
+- [ ] **Commits 36-39** (4 commits)
+  - `472938e` | feat(experiments): add Ansible provider module
+  - `c8f39cf` | feat(experiments): add DockerCompose provider module + remove deprecated
+  - `ca68b13` | docs: comprehensive update to gherkin-runbook-paradigm.md
+  - `f67b5e1` | feat(experiments): add missing DockerCompose build steps
+
+#### Group A5.4: Provider Modules (K8s, Terraform)
+- [ ] **Commits 40-42** (3 commits)
+  - `6a2133e` | feat(experiments): add Kubernetes provider module
+  - `6a3c3d9` | feat(experiments): add Terraform provider + delete docker-compose from main
+  - `1f39608` | **checkpoint**: 7 providers migrated to experiments
+
+---
+
+### A6: Provider Consolidation Phase
+
+#### Group A6.1: Provider Migration
+- [ ] **Commits 43-45** (3 commits)
+  - `755274c` | docs: add session retrospective 2025-12-22
+  - `e4fecdb` | feat(providers): migrate remaining providers to defineProvider pattern
+  - `33053e4` | refactor: consolidate experiments/ into main src/
+  - **Notes**: experiments/ → src/ migration
+
+#### Group A6.2: Streaming & Interface Unification
+- [ ] **Commits 46-47** (2 commits)
+  - `b2971ad` | feat(streaming): add execStream support to provider factory
+  - `6c821cf` | refactor: unify provider interfaces - single paradigm
+
+#### Group A6.3: Test Separation & Cleanup
+- [ ] **Commits 48-49** (2 commits)
+  - `9aa2aad` | refactor: separate core and provider tests
+  - `9546992` | chore: cleanup legacy skipRealTests pattern from step definitions
+  - **Notes**: XL commits - major restructuring
+
+---
+
+### A7: Research Documents Phase
+
+#### Group A7.1: Pre-DX Analysis Checkpoint
+- [ ] **Commit 50** (1 commit)
+  - `dbd29b4` | **checkpoint**: pre-developer-experience-analysis
+  - **Notes**: XL - review file-inventory.md, auditable-state-propagation.md
+
+#### Group A7.2: Core Research Documents
+- [ ] **Commits 51-55** (5 commits)
+  - `9145d02` | docs: add code-first vs runbook-first developer experience analysis
+  - `94076e5` | docs: add migration case study - ecosystem model
+  - `e5f6588` | docs: add progressive enhancement case study
+  - `23caccd` | docs: add unified grants migration plan
+  - `08888ed` | **checkpoint**: research documents phase complete
+  - **Notes**: ALL DELETED at 23a508f - view at `23a508f^:packages/client-impl/docs/research/`
+
+---
+
+### A8: Unified Grant Migration Phase
+
+#### Group A8.1: Grant Phases 0-2
+- [ ] **Commits 56-58** (3 commits)
+  - `22a715e` | feat: Phase 0 - Add unified Grant type system and adapter
+  - `4a0ccb0` | feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities
+  - `6876573` | feat: Phase 2 - Add unified provider factory and export new executors
+
+#### Group A8.2: Grant Phases 3-4
+- [ ] **Commits 59-60** (2 commits)
+  - `27c0ad6` | feat: Phase 3 - Add unified providers for Tailscale and Satchel
+  - `65eb2b0` | feat: Phase 4 - Add unified step system with evidence tracking
+
+#### Group A8.3: Cucumber Migration
+- [ ] **Commits 61-64** (4 commits)
+  - `ea881c0` | feat(steps): migrate jest-cucumber bundles to pure Cucumber steps
+  - `b6717c7` | feat(providers): create CaddyProvider and complete jest-cucumber migration
+  - `99b8b9e` | chore: remove jest-cucumber bundles (migrated to pure Cucumber)
+  - `205dd6f` | chore: clean up jest-cucumber remnants
+
+#### Group A8.4: Grant Migration Completion
+- [ ] **Commits 65-67** (3 commits)
+  - `245d9a3` | docs: add unified migration retrospective
+  - `83137bf` | feat(client-impl): Complete unified Grant migration (Phases 0-5)
+  - `f097697` | chore(client-impl): Add deprecation notices to legacy provider patterns
+  - **Notes**: XL - 83137bf is key grant system completion
+
+---
+
+### A9: Pre-Legacy-Removal Phase
+
+#### Group A9.1: Handoff Documentation
+- [ ] **Commits 68-73** (6 commits)
+  - `10675e8` | docs: Add comprehensive remaining work checklist for team handoff
+  - `944988d` | feat(client-impl): Add Caddy unified provider and fix step bundle errors
+  - `4e6c5e3` | docs: Update REMAINING_WORK.md with completed items
+  - `9bf6910` | fix(client-impl): Fix all Cucumber test failures in DRY_RUN mode
+  - `f61fc29` | docs: Mark Cucumber test fixes as complete in REMAINING_WORK.md
+  - `03e9ece` | docs: Add session handoff for 2025-12-24
+
+#### Group A9.2: Final Step Migrations
+- [ ] **Commits 74-75** (2 commits)
+  - `d4b1afd` | feat(client-impl): Migrate all step definitions to unified providers
+  - `8ffd40e` | feat: Add ultra-modular type system foundation (9 packages)
+  - **Notes**: 8ffd40e creates 9 new packages - XL commit
+
+---
+
+### A10: THE LEGACY REMOVAL (CRITICAL)
+
+#### Group A10.1: Pre-Removal Checkpoint
+- [ ] **Commit 76** (1 commit)
+  - `9499ca3` | **checkpoint**: Foundation complete before legacy removal
+  - **Notes**: Last state before deletion - backup reference point
+
+#### Group A10.2: Legacy Package Deletion
+- [ ] **Commit 77** (1 commit)
+  - `23a508f` | **refactor: Remove legacy client-api and client-impl packages**
+  - **Notes**: 379 FILES DELETED - THE transition point. View all deleted content at `23a508f^`
+
+#### Group A10.3: Post-Removal Cleanup
+- [ ] **Commits 78-80** (3 commits)
+  - `22e3289` | chore: Update lockfile after legacy removal
+  - `90a4fe1` | docs: Add context jumpstart and session handoff for 2025-12-25
+  - `42956e7` | docs: add comprehensive git history analysis and migration roadmap
+
+---
+
+### A11: New Provider Packages Phase
+
+#### Group A11.1: Core Provider Packages
+- [ ] **Commits 81-84** (4 commits)
+  - `d40efc6` | feat(provider-tailscale): Implement complete Tailscale provider package
+  - `f77b5da` | feat(provider-ssh): Add context spawning for multi-hop operations
+  - `4182d9e` | feat(spawn): Add @mset/spawn package for cast-free context creation
+  - `33f6a89` | feat(preflight): Add @mset/preflight package for fast validation
+
+#### Group A11.2: Infrastructure Provider Packages
+- [ ] **Commits 85-88** (4 commits)
+  - `b92027a` | feat(provider-ansible): Add @mset/provider-ansible package
+  - `c964fd4` | feat(provider-satchel): Add @mset/provider-satchel for encrypted secrets
+  - `96c6621` | feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)
+  - `08090ba` | feat(grants,context): Add topology and grant introspection
+
+---
+
+### A12: Knowledge Distillation Phase
+
+#### Group A12.1: Legacy Consolidation
+- [ ] **Commits 89-93** (5 commits)
+  - `2539847` | feat: Add legacy consolidation script and first distilled knowledge base
+  - `e0874de` | feat: Distill core_ethos knowledge base
+  - `91f97b3` | feat: Create comprehensive legacy reference catalog
+  - `fe9eba7` | feat: Complete legacy knowledge distillation
+  - `4f06fc8` | feat: Create core platform feature inventory
+  - **Notes**: 2539847 is XL (82K lines) - contains archive
+
+#### Group A12.2: Core Extension Packages
+- [ ] **Commits 94-98** (5 commits)
+  - `c25b9da` | feat: Add @mset/secrets and @mset/topology core packages
+  - `93be95b` | feat: Add production double elevation guard (@mset/prod-guard)
+  - `024486c` | feat: Add SatchelSecretProvider to bridge encrypted satchels
+  - `789a380` | feat: Add @mset/provider-docker-compose
+  - `01ea758` | feat: Add Kubernetes and Terraform providers (P0 complete)
+
+---
+
+### A13: Opt-In Architecture Phase
+
+#### Group A13.1: Architecture Documentation
+- [ ] **Commits 99-102** (4 commits)
+  - `3c70c45` | docs: Add Integration Requirements section (R-INTG-01 through R-INTG-32)
+  - `949b680` | docs: Add core library package audit
+  - `0ddbb89` | docs: Add opt-in architecture design with Visitor/Collaborator patterns
+  - `9f18029` | docs: Add Opt-In Architecture section (R-OPT-* requirements)
+
+#### Group A13.2: Opt-In Refactors
+- [ ] **Commits 103-106** (4 commits)
+  - `5742b34` | refactor: Extract introspection to @mset/grants-info (collaborator pattern)
+  - `112b600` | refactor: Decouple audit from context with Visitor pattern (R-OPT-03)
+  - `f8b2dce` | refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)
+  - `13351e2` | refactor: Add IContextExtension for pluggable features (R-OPT-05)
+
+#### Group A13.3: Extension Implementation
+- [ ] **Commits 107-111** (5 commits)
+  - `48c4863` | docs: Add opt-in architecture walkthrough
+  - `9f10271` | feat: implement extension patterns for prod-guard, secrets, and topology
+  - `f8dac3c` | docs: add getting-started guide and update requirements status
+  - `cf341b0` | docs: update README and CONTRIBUTING for opt-in architecture
+  - `2deb159` | docs: update core documentation for opt-in architecture
+
+---
+
+### A14: Documentation Site Phase
+
+#### Group A14.1: Agent Pit of Success (XL)
+- [ ] **Commit 112** (1 commit)
+  - `235a692` | feat: agent pit of success + layered defaults + incremental builds
+  - **Notes**: XL commit - 107 files, 12K lines
+
+#### Group A14.2: Doc Site Foundation
+- [ ] **Commits 113-117** (5 commits)
+  - `50132e6` | docs: scaffold documentation site + surface area map
+  - `ec03735` | docs: add core content - Getting Started + 4 Core Concepts
+  - `6265cd2` | docs: add architecture section - @mset/client entry + package graph
+  - `5969fe4` | docs: add Layer 0 deep dives - grants and context
+  - `4a23d58` | docs: add Layer 0 deep dives - executor and grants-info
+
+#### Group A14.3: Doc Deep Dives
+- [ ] **Commits 118-122** (5 commits)
+  - `b17b5b6` | docs: add Layer 1 deep dive - execution modes
+  - `d47ebfd` | docs: add Layer 2 deep dives - extensions and audit
+  - `89a3155` | docs: add Feature deep dives - topology and secrets
+  - `a713af2` | docs: add Feature deep dives - ProdGuard and Agent-First
+  - `bf09d5a` | docs: add Contributor Guides
+
+#### Group A14.4: Interactive Docs
+- [ ] **Commits 123-125** (3 commits)
+  - `63609ac` | feat(docs): add Interactive Playground (Simulated)
+  - `92c2c97` | feat(docs): add Package Tour interactive visualization
+  - `c9311c3` | chore(build): enhance build system ergonomics
+
+---
+
+### A15: Fluent API Phase (Final main-backup)
+
+#### Group A15.1: Fluent Package Creation
+- [ ] **Commits 126-128** (3 commits)
+  - `cb86b2b` | feat: add @mset/provider-registry and @mset/client-fluent packages
+  - `6500333` | feat(client-fluent): add registry integration for provider lookup
+  - `dfecb13` | refactor(client-fluent): remediate type safety workarounds
+
+#### Group A15.2: Fluent Documentation & Final State
+- [ ] **Commits 129-132** (4 commits)
+  - `70b3c46` | docs: update tutorials and playground for fluent api
+  - `f1e43da` | docs: finalized fluent api documentation across repository
+  - `82eeace` | feat: foundation strengthening + SecretResolver
+  - `278316b` | docs: session snapshot for foundation strengthening + SecretResolver
+  - **Notes**: Final state of main-backup branch
+
+---
+
+## PART B: main Branch (285 commits → 82 groups)
+
+### B1: Clean Rebuild Foundation
+
+#### Group B1.1: Project Skeleton
+- [ ] **Commits 1-2** (2 commits)
+  - `41b0774` | chore: initialize project skeleton
+  - `c38e83f` | chore: setup linting configuration
+
+#### Group B1.2: Core Type System
+- [ ] **Commits 3-5** (3 commits)
+  - `eebf178` | feat(grants): implement capability type system
+  - `cf6c053` | feat(core): implement execution context and errors
+  - `52437de` | feat(executor): implement execution engine (real, mock, trace, dryrun)
+
+#### Group B1.3: Infrastructure Primitives
+- [ ] **Commits 6-8** (3 commits)
+  - `8c5e2ce` | feat(topology): add graph algorithms for infrastructure mapping
+  - `0fd8516` | feat(secrets): add secret resolution chain
+  - `24f08e4` | feat(providers): implement base providers (spawn, shell)
+
+#### Group B1.4: Ecosystem & Registry
+- [ ] **Commits 9-11** (3 commits)
+  - `1acb585` | feat(ecosystem): implement standard providers and capabilities
+  - `3ba93e7` | feat(registry): implement dynamic provider registry
+  - `05d64c0` | feat(client): implement Fluent API and unwrap capability
+
+#### Group B1.5: Release 1.0
+- [ ] **Commits 12-14** (3 commits)
+  - `4f7ae5b` | chore(scripts): add build and maintenance scripts
+  - `48bd0ab` | docs: implement documentation site
+  - `a4d6c71` | chore: release 1.0 (docs, license, lockfile)
+
+---
+
+### B2: Feature Restoration Phase
+
+#### Group B2.1: Sync from main-backup
+- [ ] **Commits 15-16** (2 commits)
+  - `a4930ad` | feat: sync latest changes from main-backup
+  - `997498a` | audit: comprehensive git history corpus from main-backup
+
+#### Group B2.2: Provider Restoration
+- [ ] **Commits 17-19** (3 commits)
+  - `e0be8f4` | feat: Add @mset/provider-core and @mset/provider-proxmox
+  - `aa311d1` | feat: Add audit evidence capture and 4 new providers
+  - `35f7b61` | feat: Complete Phases 5-7 of feature restoration
+
+#### Group B2.3: Type System Improvements
+- [ ] **Commits 20-23** (4 commits)
+  - `c094a83` | refactor: Type system improvements
+  - `e93b26a` | feat: Add SafeEnvVar type for secure environment handling
+  - `469c6ef` | feat: Add getExecutor() to IContext for type-safe executor access
+  - `59d7b11` | refactor: Decouple context from executor
+
+#### Group B2.4: Client Core
+- [ ] **Commits 24-26** (3 commits)
+  - `cb6732e` | feat: Create @mset/client-core minimal package
+  - `1ae0fe4` | refactor: Remove unused exec-real dependency from provider-shell
+  - `0b09f69` | perf: Switch pre-commit to incremental testing
+
+---
+
+### B3: Gherkin Runbook Development
+
+#### Group B3.1: Runbook Foundation
+- [ ] **Commits 27-29** (3 commits)
+  - `bc52aab` | feat: Gherkin runbook foundation with end-to-end PoC
+  - `550b2a5` | refactor: Improve Gherkin DX with organized steps and docs
+  - `37cede7` | feat: Add derivedStep builder for metadata-driven step definitions
+
+#### Group B3.2: Runbook Organization
+- [ ] **Commits 30-36** (7 commits)
+  - `16f12b4` | docs: Clean up documentation for coherent Theo Demo story
+  - `d104292` | docs: Consolidate documentation and update README
+  - `a168ac3` | refactor: Move cucumber.js to packages/runbook
+  - `57918a0` | chore: Add webtop-manager.html to archive folder
+  - `0deea4c` | feat: Restore Gherkin runbook functionality
+  - `0128046` | refactor: Move Gherkin features to package level
+  - `63fc9fa` | refactor: Complete Gherkin move to packages/runbook
+
```

</details>

---

### Commit: `aee72ef`

**Message**: feat(topology): add abstract network requirements support

```
Author: Shadow Runner
Date: Mon Jan 5 19:56:12 2026 -0700

feat(topology): add abstract network requirements support

## RuntimeEdge with Network Field
- Changed edges from tuples [from, to] to objects { from, to, network? }
- Network is optional string for user-defined labels (lan, tailnet, etc.)

## Updated Functions
- runtimeAddHost() now accepts optional network parameter
- runtimeAddNode() now accepts optional network parameter
- RuntimeHostState now includes networks[] array

## New Accessors
- getNetworks(topology): Get all unique networks in topology
- hasNetwork(topology, name): Check if topology includes network

## Updated Accessors
- getEdges(topology): Now returns { from, to, network? }[]
- getHosts(topology): Now includes networks field
- formatTopology(): Shows networks in output
- serializeTopology(): Includes network in edges

## Breaking Change Note
- Edges are now objects, not tuples
- Existing code using edge[0]/edge[1] must change to edge.from/edge.to


 packages/core/topology/src/index.ts          |   3 +
 packages/core/topology/src/topology-debug.ts | 125 +++++++++++++++++++++++----
 2 files changed, 110 insertions(+), 18 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/topology/src/index.ts b/packages/core/topology/src/index.ts
index 9ab0cef..f7f30a8 100644
--- a/packages/core/topology/src/index.ts
+++ b/packages/core/topology/src/index.ts
@@ -104,6 +104,7 @@ export type {
 export type {
     RuntimeTopologyState,
     RuntimeHostState,
+    RuntimeEdge,
     TopologyStateSnapshot,
     TopologyValidation,
     DirectSSH_NotAvailable,
@@ -124,6 +125,8 @@ export {
     getHosts,
     getPath,
     compactTopology,
+    getNetworks,
+    hasNetwork,
 } from './topology-debug.js';
 
 // Topology Provider Contract
diff --git a/packages/core/topology/src/topology-debug.ts b/packages/core/topology/src/topology-debug.ts
index ee3ac20..23e6a6d 100644
--- a/packages/core/topology/src/topology-debug.ts
+++ b/packages/core/topology/src/topology-debug.ts
@@ -32,17 +32,28 @@ import type { TopologyState, EmptyTopology } from './topology-state.js';
  */
 export interface RuntimeTopologyState {
     readonly hosts: Map<string, RuntimeHostState>;
-    readonly edges: Array<[string, string]>;
+    readonly edges: RuntimeEdge[];
     readonly path: string[];
     readonly currentHost: string;
     readonly currentPlatform: string;
 }
 
+/**
+ * Runtime edge with optional network label.
+ * Network is user-defined (e.g., 'lan', 'tailnet', 'docker-bridge').
+ */
+export interface RuntimeEdge {
+    readonly from: string;
+    readonly to: string;
+    readonly network?: string;
+}
+
 export interface RuntimeHostState {
     readonly platform: string;
     readonly parent?: string;
     readonly available: boolean;
     readonly metadata?: Record<string, unknown>;
+    readonly networks?: string[];  // Networks this host belongs to
 }
 
 /**
@@ -60,21 +71,31 @@ export function createEmptyRuntimeTopology(): RuntimeTopologyState {
 
 /**
  * Add a host to runtime topology state.
+ * @param network - Optional network label (e.g., 'lan', 'tailnet', 'docker-bridge')
  */
 export function runtimeAddHost(
     state: RuntimeTopologyState,
     hostId: string,
-    platform: string = 'linux'
+    platform: string = 'linux',
+    network?: string
 ): RuntimeTopologyState {
     const newHosts = new Map(state.hosts);
+    const hostNetworks = network ? [network] : [];
     newHosts.set(hostId, {
         platform,
         available: true,
+        networks: hostNetworks,
     });
 
+    const newEdge: RuntimeEdge = {
+        from: state.currentHost,
+        to: hostId,
+        ...(network ? { network } : {}),
+    };
+
     return {
         hosts: newHosts,
-        edges: [...state.edges, [state.currentHost, hostId]],
+        edges: [...state.edges, newEdge],
         path: [...state.path, hostId],
         currentHost: hostId,
         currentPlatform: platform,
@@ -83,22 +104,32 @@ export function runtimeAddHost(
 
 /**
  * Add a child node to runtime topology state.
+ * @param network - Optional network label (e.g., 'docker-bridge', 'k8s-pod')
  */
 export function runtimeAddNode(
     state: RuntimeTopologyState,
     nodeId: string,
-    platform: string = 'linux'
+    platform: string = 'linux',
+    network?: string
 ): RuntimeTopologyState {
     const newHosts = new Map(state.hosts);
+    const nodeNetworks = network ? [network] : [];
     newHosts.set(nodeId, {
         platform,
         parent: state.currentHost,
         available: true,
+        networks: nodeNetworks,
     });
 
+    const newEdge: RuntimeEdge = {
+        from: state.currentHost,
+        to: nodeId,
+        ...(network ? { network } : {}),
+    };
+
     return {
         hosts: newHosts,
-        edges: [...state.edges, [state.currentHost, nodeId]],
+        edges: [...state.edges, newEdge],
         path: [...state.path, nodeId],
         currentHost: nodeId,
         currentPlatform: platform,
@@ -126,13 +157,15 @@ export function formatTopology(state: RuntimeTopologyState): string {
         for (const [id, info] of state.hosts) {
             const parent = info.parent ? ` (child of ${info.parent})` : '';
             const avail = info.available ? '' : ' [UNAVAILABLE]';
-            lines.push(`    - ${id}: ${info.platform}${parent}${avail}`);
+            const nets = info.networks?.length ? ` [${info.networks.join(', ')}]` : '';
+            lines.push(`    - ${id}: ${info.platform}${parent}${avail}${nets}`);
         }
     }
 
     lines.push(`  edges: ${state.edges.length} proven connections`);
-    for (const [from, to] of state.edges) {
-        lines.push(`    - ${from} → ${to}`);
+    for (const edge of state.edges) {
+        const net = edge.network ? ` (${edge.network})` : '';
+        lines.push(`    - ${edge.from} → ${edge.to}${net}`);
     }
 
     return lines.join('\n');
@@ -148,6 +181,7 @@ export function formatTopology(state: RuntimeTopologyState): string {
 export interface TopologyEdge {
     from: string;
     to: string;
+    network?: string;
 }
 
 /**
@@ -158,21 +192,26 @@ export interface TopologyHost {
     platform: string;
     parent?: string;
     available: boolean;
+    networks?: string[];
 }
 
 /**
- * Get edges as an array of objects (more ergonomic than tuples).
+ * Get edges as an array of objects.
  * 
  * @example
  * ```typescript
  * const edges = getEdges(topology);
- * for (const { from, to } of edges) {
- *     console.log(`${from} → ${to}`);
+ * for (const { from, to, network } of edges) {
+ *     console.log(`${from} → ${to}${network ? ` (${network})` : ''}`);
  * }
  * ```
  */
 export function getEdges(state: RuntimeTopologyState): TopologyEdge[] {
-    return state.edges.map(([from, to]) => ({ from, to }));
+    return state.edges.map(edge => ({
+        from: edge.from,
+        to: edge.to,
+        ...(edge.network ? { network: edge.network } : {}),
+    }));
 }
 
 /**
@@ -181,8 +220,8 @@ export function getEdges(state: RuntimeTopologyState): TopologyEdge[] {
  * @example
  * ```typescript
  * const hosts = getHosts(topology);
- * for (const { id, platform } of hosts) {
- *     console.log(`${id}: ${platform}`);
+ * for (const { id, platform, networks } of hosts) {
+ *     console.log(`${id}: ${platform} [${networks?.join(', ') || 'no network'}]`);
  * }
  * ```
  */
@@ -192,6 +231,7 @@ export function getHosts(state: RuntimeTopologyState): TopologyHost[] {
         platform: info.platform,
         parent: info.parent,
         available: info.available,
+        networks: info.networks,
     }));
 }
 
@@ -215,6 +255,50 @@ export function compactTopology(state: RuntimeTopologyState): string {
     return state.path.join(' → ');
 }
 
+/**
+ * Get all unique networks in the topology.
+ * 
+ * @example
+ * ```typescript
+ * const networks = getNetworks(topology);
+ * // ['lan', 'tailnet', 'docker-bridge']
+ * ```
+ */
+export function getNetworks(state: RuntimeTopologyState): string[] {
+    const networkSet = new Set<string>();
+
+    // Collect networks from hosts
+    for (const [, info] of state.hosts) {
+        for (const net of info.networks || []) {
+            networkSet.add(net);
+        }
+    }
+
+    // Collect networks from edges
+    for (const edge of state.edges) {
+        if (edge.network) {
+            networkSet.add(edge.network);
+        }
+    }
+
+    return Array.from(networkSet);
+}
+
+/**
+ * Check if topology includes a specific network.
+ * 
+ * @example
+ * ```typescript
+ * if (hasNetwork(topology, 'tailnet')) {
+ *     // Execute Tailscale-specific operations
+ * }
+ * ```
+ */
+export function hasNetwork(state: RuntimeTopologyState, network: string): boolean {
+    return state.edges.some(e => e.network === network) ||
+        Array.from(state.hosts.values()).some(h => h.networks?.includes(network));
+}
+
 /**
  * Serialize topology state to JSON for audit logs.
  */
@@ -231,10 +315,15 @@ export function serializeTopology(state: RuntimeTopologyState): TopologyStateSna
                     platform: info.platform,
                     parent: info.parent,
                     available: info.available,
+                    networks: info.networks,
                 },
             ])
         ),
-        edges: state.edges.map(([from, to]) => ({ from, to })),
+        edges: state.edges.map(edge => ({
+            from: edge.from,
+            to: edge.to,
+            ...(edge.network ? { network: edge.network } : {}),
+        })),
     };
 }
 
@@ -286,9 +375,9 @@ export function validateTransfer(
 
     // Check if there's a proven edge
     const hasEdge = state.edges.some(
-        ([from, to]) =>
-            (from === source && to === destination) ||
-            (from === destination && to === source)
+        edge =>
+            (edge.from === source && edge.to === destination) ||
+            (edge.from === destination && edge.to === source)
     );
 
     // For SSH-based methods, we need to know about the destination
```

</details>

---

### Commit: `88ebb47`

**Message**: feat(dx): agent-first DX improvements for topology tracking

```
Author: Shadow Runner
Date: Mon Jan 5 19:38:14 2026 -0700

feat(dx): agent-first DX improvements for topology tracking

## SSH Quiet Mode
- Add verbosity option to CommandBuildOptions (quiet|normal|debug)
- Default to quiet (no -v flag) for clean output
- MSET_DEBUG_SSH=true env var for debugging

## Type-Safe Topology Accessors
- Add getEdges(), getHosts(), getPath(), compactTopology() functions
- Return objects instead of raw tuples/Maps for ergonomic access
- Export TopologyEdge and TopologyHost types

## Topology Breadcrumb in ExecutorResult
- Add topologyPath field showing path traversed
- Populated on both success and failure for diagnostics
- Format: "local → host1 → host2"

## Documentation
- Add docs/research/18-abstract-network-requirements-design.md
- Update topology README with Runtime Topology Accessors section

## Example Scripts
- topology-aware-transfer.ts demonstrating topology tracking
- import-all-nodes-nohup.ts for timeout-safe image import
- quick-deploy-statefulset.ts for K3s StatefulSet deployment
- test-topology-tracking.ts for verifying topology fix


 .../18-abstract-network-requirements-design.md     | 145 ++++++
 examples/import-all-nodes-nohup.ts                 | 124 +++++
 examples/nuke-pave-remediated.ts                   | 571 +++++++++++++++++++++
 examples/quick-deploy-statefulset.ts               | 186 +++++++
 examples/test-topology-tracking.ts                 |  56 ++
 examples/topology-aware-transfer.ts                | 270 ++++++++++
 packages/core/executor/src/real/executor.ts        |  11 +-
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  31 +-
 packages/core/executor/src/ssh/types.ts            |  14 +
 packages/core/executor/src/types.ts                |   8 +
 packages/core/topology/README.md                   |  55 ++
 packages/core/topology/src/index.ts                |   6 +
 packages/core/topology/src/topology-debug.ts       |  77 +++
 13 files changed, 1550 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/18-abstract-network-requirements-design.md b/docs/research/18-abstract-network-requirements-design.md
new file mode 100644
index 0000000..3f450f6
--- /dev/null
+++ b/docs/research/18-abstract-network-requirements-design.md
@@ -0,0 +1,145 @@
+# Network Requirement Type Constraints Design
+
+> **RFC Status**: Draft  
+> **Created**: 2026-01-05  
+> **Author**: Agent (via nuke-pave remediation journey)
+
+## Core Principle: Abstract Named Networks
+
+Networks are **arbitrary string identifiers**, not hardcoded concepts. The type system tracks which networks hosts belong to without privileging any specific technology.
+
+```typescript
+// All of these are valid - no Tailscale bias
+requiresNetwork<'tailnet'>()        // Tailscale VPN
+requiresNetwork<'docker-bridge'>()  // Docker internal network
+requiresNetwork<'k8s-pod'>()        // K8s pod network
+requiresNetwork<'vlan-42'>()        // Enterprise VLAN
+requiresNetwork<'wireguard-mesh'>() // WireGuard
+requiresNetwork<'lan'>()            // Physical LAN
+```
+
+## Design Goals
+
+1. **Technology agnostic** - No built-in knowledge of Tailscale, Docker, etc.
+2. **User-defined networks** - Operators define their topology's networks
+3. **Compile-time validation** - Type errors for unreachable networks
+4. **Runtime fallback** - Helpful errors for dynamic cases
+
+---
+
+## Network Emission Pattern
+
+Providers emit network membership when creating edges/nodes:
+
+```typescript
+// SSH provider - declares LAN network
+ssh('host', { network: 'lan' })
+
+// Tailscale provider - declares tailnet network  
+tailscale.up({ network: 'tailnet' })
+
+// Docker provider - declares container network
+docker.create({ network: 'my-bridge' })
+
+// K3s provider - declares pod network
+k3s.deploy({ network: 'k8s-pod' })
+```
+
+## Topology Edge with Network
+
+```typescript
+interface TopologyEdge {
+    from: string;
+    to: string;
+    network: string;  // User-defined network name
+    cost?: number;    // Optional for routing decisions
+}
+```
+
+## Type-Level Constraint
+
+```typescript
+type HasNetwork<T extends RuntimeTopologyState, N extends string> =
+    T['edges'] extends Array<{ network: N }> ? true : false;
+
+// Validates at compile time that path includes network
+chain
+    .ssh('jump-box', { network: 'lan' })
+    .tailscale.up({ network: 'tailnet' })
+    .requiresNetwork<'tailnet'>()  // ✓ Compiles
+    .exec('tailscale status')
+
+chain
+    .ssh('jump-box', { network: 'lan' })
+    .requiresNetwork<'tailnet'>()  // ✗ Type error: 'tailnet' not in path
+```
+
+## Runtime Assertion
+
+For dynamic cases where types aren't sufficient:
+
+```typescript
+assertNetwork(network: string): void {
+    const hasNetwork = getEdges(this.topology)
+        .some(e => e.network === network);
+    
+    if (!hasNetwork) {
+        throw new TopologyRequirementError(
+            `Operation requires '${network}' network.\n` +
+            `Current path: ${compactTopology(this.topology)}\n` +
+            `Available networks: ${this.getNetworks().join(', ')}`
+        );
+    }
+}
+```
+
+---
+
+## Example: Multi-Network Topology
+
+```typescript
+const topology = {
+    hosts: {
+        'jump-box':    { networks: ['lan'] },
+        'server-2':   { networks: ['lan', 'tailnet'] },
+        'k3s-server':  { networks: ['tailnet', 'k8s-pod'] },
+        'nginx-pod':   { networks: ['k8s-pod'] },
+    }
+};
+
+// Valid: reaches k8s-pod network via tailnet
+chain
+    .ssh('jump-box', { network: 'lan' })
+    .ssh('server-2', { network: 'lan' })
+    .tailscale.join({ network: 'tailnet' })
+    .k8s.exec('nginx-pod', { network: 'k8s-pod' })
+    .requiresNetwork<'k8s-pod'>()  // ✓
+```
+
+---
+
+## Implementation Steps
+
+1. Add optional `network?: string` to `SshOptions`, `LxcOptions`, etc.
+2. Thread network through topology edge emission
+3. Add `requiresNetwork<N>()` to FluentChainBuilder interface
+4. Add `assertNetwork()` runtime method
+5. Update providers (Tailscale, Docker, K3s) to emit their networks
+
+## Non-Goals
+
+- No hardcoded list of network types
+- No special treatment for any VPN product
+- No routing/reachability inference (leave to user/operator)
+
+---
+
+## Related Documents
+
+- [Network Topology Reachability Design](./17-network-topology-reachability-design.md)
+- [Topology Package README](../../packages/core/topology/README.md)
+
+---
+
+*Status: Design document for future implementation*  
+*Principle: Networks are user-defined labels, not product names*
diff --git a/examples/import-all-nodes-nohup.ts b/examples/import-all-nodes-nohup.ts
new file mode 100644
index 0000000..1f0de3f
--- /dev/null
+++ b/examples/import-all-nodes-nohup.ts
@@ -0,0 +1,124 @@
+#!/usr/bin/env npx tsx
+/**
+ * Import image to all 3 K3s nodes using nohup to avoid SSH timeout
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
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Import Image to All K3s Nodes (Nohup Pattern)                        ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const nodes = [
+        { host: p2!, vmid: 200, name: 'k3s-server-1', tarPath: '/tmp/antigravity-alpha4.tar' },
+        { host: p3!, vmid: 201, name: 'k3s-agent-1', tarPath: '/tmp/antigravity.tar' },
+        { host: p4!, vmid: 202, name: 'k3s-agent-2', tarPath: '/tmp/antigravity.tar' },
+    ];
+
+    const runHost = async (host: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    // Step 1: Check what tar files exist
+    console.log('=== Step 1: Check tar files on each host ===\n');
+    for (const node of nodes) {
+        const check = await runHost(node.host, `ls -lh /tmp/antigravity*.tar 2>/dev/null || echo "NO_TAR"`);
+        console.log(`${node.name}: ${check.stdout?.trim() || 'no tar files'}`);
+    }
+
+    // Step 2: Copy tar from P2 to P3 and P4 via P1 HTTP server if needed
+    console.log('\n=== Step 2: Ensure tar on all hosts ===\n');
+
+    // Start HTTP server on P2 where we know the tar exists
+    console.log('Starting HTTP server on P2...');
+    await runHost(p2!, 'pkill -f "python3 -m http.server 8855" 2>/dev/null || true');
+    await runHost(p2!, 'cd /tmp && nohup python3 -m http.server 8855 > /tmp/http.log 2>&1 &');
+    await new Promise(r => setTimeout(r, 2000));
+
+    // Get P2 IP
+    const p2ip = await runHost(p2!, 'hostname -I | awk \'{print $1}\'');
+    const p2IpAddr = p2ip.stdout?.trim();
+    console.log(`P2 IP: ${p2IpAddr}`);
+
+    // Download on P3 and P4
+    for (const h of [{ host: p3!, name: 'P3' }, { host: p4!, name: 'P4' }]) {
+        console.log(`Downloading to ${h.name}...`);
+        await runHost(h.host, `curl -s -o /tmp/antigravity-alpha4.tar http://${p2IpAddr}:8855/antigravity-alpha4.tar`);
+        const ls = await runHost(h.host, 'ls -lh /tmp/antigravity-alpha4.tar');
+        console.log(`  ${ls.stdout?.trim()}`);
+    }
+
+    // Stop HTTP server
+    await runHost(p2!, 'pkill -f "python3 -m http.server 8855" 2>/dev/null || true');
+
+    // Step 3: Push tar files into containers and start import with nohup
+    console.log('\n=== Step 3: Push and import (nohup) ===\n');
+
+    for (const node of nodes) {
+        console.log(`${node.name}: Pushing tar...`);
+        await runHost(node.host, `pct push ${node.vmid} /tmp/antigravity-alpha4.tar /tmp/antigravity-alpha4.tar 2>&1`);
+
+        console.log(`${node.name}: Starting import with nohup...`);
+        await runHost(node.host, `pct exec ${node.vmid} -- bash -c "nohup /usr/local/bin/k3s ctr images import /tmp/antigravity-alpha4.tar > /tmp/import.log 2>&1 &"`);
+    }
+
+    // Step 4: Wait and poll for completion
+    console.log('\n=== Step 4: Waiting for imports (polling every 30s) ===\n');
+    for (let i = 0; i < 10; i++) {
+        await new Promise(r => setTimeout(r, 30000));
+        let allDone = true;
+
+        for (const node of nodes) {
+            const check = await runHost(node.host, `pct exec ${node.vmid} -- bash -c "pgrep -f 'ctr images import' || echo DONE"`);
+            const isDone = check.stdout?.includes('DONE');
+            console.log(`  ${node.name}: ${isDone ? '✅ Done' : '⏳ Running'}`);
+            if (!isDone) allDone = false;
+        }
+
+        if (allDone) {
+            console.log('\nAll imports complete!');
+            break;
+        }
+        console.log(`  (${(i + 1) * 30}s elapsed)\n`);
+    }
+
+    // Step 5: Verify image present
+    console.log('\n=== Step 5: Verify images ===');
+    for (const node of nodes) {
+        const verify = await runHost(node.host, `pct exec ${node.vmid} -- /usr/local/bin/k3s ctr images list | grep antigravity || echo "NOT_FOUND"`);
+        console.log(`${node.name}: ${verify.stdout?.includes('antigravity') ? '✅ Image present' : '❌ NOT FOUND'}`);
+    }
+
+    // Step 6: Delete pods to force re-pull
+    console.log('\n=== Step 6: Restart pods ===');
+    await runHost(p2!, 'pct exec 200 -- /usr/local/bin/k3s kubectl delete pod -n antigravity --all');
+    console.log('Waiting 30s...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Step 7: Check final status
+    console.log('\n=== Step 7: Final pod status ===');
+    const pods = await runHost(p2!, 'pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o wide');
+    console.log(pods.stdout);
+
+    if (pods.stdout?.includes('Running') && !pods.stdout?.includes('ErrImageNeverPull')) {
+        console.log('\n🎉🎉🎉 SUCCESS! ALL PODS RUNNING! 🎉🎉🎉');
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/nuke-pave-remediated.ts b/examples/nuke-pave-remediated.ts
new file mode 100644
index 0000000..9f00a88
--- /dev/null
+++ b/examples/nuke-pave-remediated.ts
@@ -0,0 +1,571 @@
+#!/usr/bin/env npx tsx
+/**
+ * Remediated Nuke and Pave: Antigravity 3-Instance Deployment
+ * 
+ * This script uses the new topology features to prevent the ErrImageNeverPull
+ * failure that blocked the previous deployment attempt.
+ * 
+ * Key improvements:
+ * 1. Install curl before K3s (prevents silent install failure)
+ * 2. Wait for ALL nodes Ready before StatefulSet (prevents PVC affinity lock)
+ * 3. Distribute image to ALL nodes before deployment (prevents ErrImageNeverPull)
+ * 4. Use nohup + polling for long operations (prevents SSH timeout)
+ * 
+ * Run with: pnpm tsx examples/nuke-pave-remediated.ts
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
+// ============================================================================
+// Configuration
+// ============================================================================
+
+const NODES = {
+    server: { host: 'PROXMOX_HOST_2', vmid: 200, hostname: 'k3s-server-1', role: 'server' },
+    agent1: { host: 'PROXMOX_HOST_3', vmid: 201, hostname: 'k3s-agent-1', role: 'agent' },
+    agent2: { host: 'PROXMOX_HOST_4', vmid: 202, hostname: 'k3s-agent-2', role: 'agent' },
+} as const;
+
+const LXC_CONFIG = {
+    cores: 2,
+    memory: 4096,
+    disk: 20,  // Increased for image storage
+    storage: 'local-lvm',
+    template: 'local:vztmpl/ubuntu-22.04-standard_22.04-1_amd64.tar.zst',
+};
+
+const LXC_EXTRA_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cgroup.devices.allow: a',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: "proc:rw sys:rw"',
+];
+
+// ============================================================================
+// Helper Functions
+// ============================================================================
+
+type ExecResult = { exitCode: number; stdout?: string; stderr?: string };
+
+async function sleep(ms: number): Promise<void> {
+    return new Promise(r => setTimeout(r, ms));
+}
+
+class NukeAndPave {
+    private vault: VaultSecretProvider;
+    private hosts: Record<string, string> = {};
+    private jumpBox: string = '';
+
+    constructor() {
+        this.vault = new VaultSecretProvider({ projectRoot });
+    }
+
+    async init() {
+        console.log('🔐 Loading vault secrets...');
+        this.jumpBox = (await this.vault.resolve('PROXMOX_HOST_1'))?.value || '';
+        this.hosts['PROXMOX_HOST_2'] = (await this.vault.resolve('PROXMOX_HOST_2'))?.value || '';
+        this.hosts['PROXMOX_HOST_3'] = (await this.vault.resolve('PROXMOX_HOST_3'))?.value || '';
+        this.hosts['PROXMOX_HOST_4'] = (await this.vault.resolve('PROXMOX_HOST_4'))?.value || '';
+
+        if (!this.jumpBox || !Object.values(this.hosts).every(h => h)) {
+            throw new Error('Missing required vault secrets (PROXMOX_HOST_1-4)');
+        }
+        console.log('   ✅ All hosts resolved');
+    }
+
+    async runOnHost(hostKey: string, cmd: string): Promise<ExecResult> {
+        const host = this.hosts[hostKey];
+        if (!host) throw new Error(`Unknown host key: ${hostKey}`);
+
+        return mset({ projectRoot })
+            .vault()
+            .ssh(this.jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    }
+
+    async runInContainer(hostKey: string, vmid: number, cmd: string): Promise<ExecResult> {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return this.runOnHost(hostKey, `pct exec ${vmid} -- bash -c "${escaped}"`);
+    }
+
+    async runOnP1CT100(cmd: string): Promise<ExecResult> {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return mset({ projectRoot })
+            .vault()
+            .ssh(this.jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec 100 -- bash -c "${escaped}"`);
+    }
+
+    // ========================================================================
+    // Phase 1: Nuke
+    // ========================================================================
+
+    async phase1Nuke() {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║   PHASE 1: NUKE - Destroying existing containers                        ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+        for (const [name, node] of Object.entries(NODES)) {
+            console.log(`   Destroying ${name} (${node.hostname})...`);
+            const exists = await this.runOnHost(node.host, `pct status ${node.vmid} 2>&1 || echo "NOT_EXISTS"`);
+            if (!exists.stdout?.includes('NOT_EXISTS')) {
+                await this.runOnHost(node.host, `pct stop ${node.vmid} --force 2>/dev/null || true`);
+                await sleep(3000);
+                await this.runOnHost(node.host, `pct destroy ${node.vmid} --force`);
+                console.log(`   ✅ ${node.hostname} destroyed`);
+            } else {
+                console.log(`   (${node.hostname} doesn't exist)`);
+            }
+        }
+    }
+
+    // ========================================================================
+    // Phase 2: Pave - Create LXC Containers
+    // ========================================================================
+
+    async phase2Pave() {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║   PHASE 2: PAVE - Creating LXC containers                               ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+        for (const [name, node] of Object.entries(NODES)) {
+            console.log(`\n   📦 Creating ${name}: ${node.hostname} on ${node.host}...`);
+
+            const createCmd = [
+                `pct create ${node.vmid} ${LXC_CONFIG.template}`,
+                `--hostname ${node.hostname}`,
+                `--cores ${LXC_CONFIG.cores}`,
+                `--memory ${LXC_CONFIG.memory}`,
+                '--swap 0',
+                `--rootfs ${LXC_CONFIG.storage}:${LXC_CONFIG.disk}`,
+                '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+                '--nameserver 8.8.8.8',
+                '--unprivileged 0',
+                '--features nesting=1,fuse=1,mknod=1,keyctl=1',
+                '--onboot 1',
+            ].join(' ');
+
+            await this.runOnHost(node.host, createCmd);
+            console.log(`      ✅ Created`);
+
+            // Apply LXC config
+            const configPath = `/etc/pve/lxc/${node.vmid}.conf`;
+            for (const line of LXC_EXTRA_CONFIG) {
+                await this.runOnHost(node.host, `echo '${line}' >> ${configPath}`);
+            }
+            console.log(`      ✅ LXC config applied`);
+
+            // Start container
+            await this.runOnHost(node.host, `pct start ${node.vmid}`);
+            console.log(`      ⏳ Starting, waiting 20s for network...`);
+            await sleep(20000);
+
+            // Apply prerequisites
+            await this.runInContainer(node.host, node.vmid, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+            await this.runInContainer(node.host, node.vmid, 'mount --make-rshared /');
+            console.log(`      ✅ kmsg + rshared applied`);
+
+            // Install curl and iptables (CRITICAL: prevents silent K3s failure)
+            console.log(`      📦 Installing prerequisites (curl, iptables)...`);
+            await this.runInContainer(node.host, node.vmid, 'apt-get update -qq');
+            await this.runInContainer(node.host, node.vmid, 'apt-get install -y curl iptables ca-certificates 2>&1 | tail -2');
+            console.log(`      ✅ Prerequisites installed`);
+        }
+    }
+
+    // ========================================================================
+    // Phase 3: Install K3s
+    // ========================================================================
+
+    async phase3K3s() {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║   PHASE 3: INSTALL K3S                                                  ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+        // Install server first
+        const server = NODES.server;
+        console.log(`\n   🌐 Installing K3s SERVER on ${server.hostname}...`);
+
+        const serverInstall = `curl -sfL https://get.k3s.io | sh -s - server \\
+            --disable traefik \\
+            --write-kubeconfig-mode=644 \\
+            --kubelet-arg="feature-gates=KubeletInUserNamespace=true" 2>&1 | tail -10`;
+
+        await this.runInContainer(server.host, server.vmid, serverInstall);
+        console.log('      ⏳ Waiting 45s for server to stabilize...');
+        await sleep(45000);
+
+        // Get join token and server IP
+        const tokenResult = await this.runInContainer(server.host, server.vmid, 'cat /var/lib/rancher/k3s/server/node-token');
+        const token = tokenResult.stdout?.trim();
+
+        const ipResult = await this.runInContainer(server.host, server.vmid, 'hostname -I');
+        const serverIp = ipResult.stdout?.trim().split(' ')[0];
+
+        if (!token || !serverIp) {
+            throw new Error('Failed to get K3s token or server IP');
```

</details>

---

### Commit: `cc6313a`

**Message**: feat(provider-long-running): add pre-flight topology validation to transferFile

```
Author: Shadow Runner
Date: Mon Jan 5 16:59:36 2026 -0700

feat(provider-long-running): add pre-flight topology validation to transferFile

- Add optional topology parameter to TransferFileOptions
- Call validateTransfer() before transfer if topology provided
- Return helpful error with suggestions on validation failure
- Add @mset/topology dependency

Usage:
  const result = await transferFile(execSrc, execDest, {
    source: '/tmp/file.tar',
    destHost: 'k3s-server-1',
    destPath: '/tmp/file.tar',
    topology: chain.getRuntimeTopology(),  // Pre-flight check
  });

55 packages build successfully.


 .../providers/provider-long-running/package.json   |  3 +-
 .../provider-long-running/src/file-transfer.ts     | 39 ++++++++++++++++++++++
 pnpm-lock.yaml                                     |  3 ++
 3 files changed, 44 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-long-running/package.json b/packages/providers/provider-long-running/package.json
index bf767a6..0d58024 100644
--- a/packages/providers/provider-long-running/package.json
+++ b/packages/providers/provider-long-running/package.json
@@ -17,7 +17,8 @@
         "typecheck": "tsc --noEmit"
     },
     "dependencies": {
-        "@mset/executor": "workspace:*"
+        "@mset/executor": "workspace:*",
+        "@mset/topology": "workspace:*"
     },
     "devDependencies": {
         "tsup": "^8.0.0",
diff --git a/packages/providers/provider-long-running/src/file-transfer.ts b/packages/providers/provider-long-running/src/file-transfer.ts
index 39161d8..b6d5810 100644
--- a/packages/providers/provider-long-running/src/file-transfer.ts
+++ b/packages/providers/provider-long-running/src/file-transfer.ts
@@ -16,6 +16,8 @@
  */
 
 import type { ExecutorResult } from '@mset/executor';
+import type { RuntimeTopologyState } from '@mset/topology';
+import { validateTransfer } from '@mset/topology';
 import { executeLongRunning } from './long-running-exec.js';
 
 /**
@@ -53,6 +55,19 @@ export interface TransferFileOptions {
 
     /** Callback for progress updates */
     onProgress?: (transferred: number, total: number) => void;
+
+    /**
+     * Runtime topology for pre-flight validation.
+     * If provided, validateTransfer() is called before transfer.
+     */
+    topology?: RuntimeTopologyState;
+
+    /**
+     * Whether to throw on pre-flight validation failure.
+     * Default: true (throws TopologyValidationError)
+     * Set to false to just log warning and continue.
+     */
+    validateBeforeTransfer?: boolean;
 }
 
 /**
@@ -496,6 +511,30 @@ export async function transferFile(
     options: TransferFileOptions
 ): Promise<TransferResult> {
     const method = options.method || 'auto';
+    const shouldValidate = options.validateBeforeTransfer !== false;
+
+    // Pre-flight validation if topology is provided
+    if (options.topology && shouldValidate) {
+        const validation = validateTransfer(
+            options.topology,
+            options.destHost,
+            method === 'auto' ? 'rsync' : method
+        );
+
+        if (!validation.valid) {
+            const suggestions = validation.suggestions.length > 0
+                ? ` Suggestions: ${validation.suggestions.join('; ')}`
+                : '';
+
+            return {
+                ok: false,
+                bytesTransferred: 0,
+                elapsedMs: 0,
+                error: `Pre-flight validation failed: ${validation.reason}${suggestions}`,
+                method,
+            };
+        }
+    }
 
     // Explicit method selection
     if (method === 'rsync') {
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 0bb61ac..242ef35 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -832,6 +832,9 @@ importers:
       '@mset/executor':
         specifier: workspace:*
         version: link:../../core/executor
+      '@mset/topology':
+        specifier: workspace:*
+        version: link:../../core/topology
     devDependencies:
       tsup:
         specifier: ^8.0.0
```

</details>

---

### Commit: `67fb575`

**Message**: feat(provider-tailscale): add waitForPeer and topology emission

```
Author: Shadow Runner
Date: Mon Jan 5 16:53:48 2026 -0700

feat(provider-tailscale): add waitForPeer and topology emission

- Add waitForPeer() with polling (60s timeout, 2s interval)
- Add topologyEmission to up() result for topology tracking
- Add WaitForPeerOptions and TailnetTopologyEmission types

Usage:
  const ts = ctx.use(TailscaleProvider);
  await ts.up({ authKey: key });
  await ts.waitForPeer('k3s-server-1');  // Now safe to transfer

55 packages build successfully.


 packages/providers/provider-tailscale/src/index.ts |  2 +
 .../providers/provider-tailscale/src/provider.ts   | 86 +++++++++++++++++++++-
 packages/providers/provider-tailscale/src/types.ts | 48 ++++++++++++
 3 files changed, 134 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-tailscale/src/index.ts b/packages/providers/provider-tailscale/src/index.ts
index b0e7692..4bbdae6 100644
--- a/packages/providers/provider-tailscale/src/index.ts
+++ b/packages/providers/provider-tailscale/src/index.ts
@@ -45,6 +45,8 @@ export type {
     TailscaleSshOptions,
     TailscaleUpOptions,
     TailscaleOperationResult,
+    WaitForPeerOptions,
+    TailnetTopologyEmission,
 } from './types.js';
 
 export {
diff --git a/packages/providers/provider-tailscale/src/provider.ts b/packages/providers/provider-tailscale/src/provider.ts
index 128ca45..7218816 100644
--- a/packages/providers/provider-tailscale/src/provider.ts
+++ b/packages/providers/provider-tailscale/src/provider.ts
@@ -8,7 +8,7 @@
 import { defineProvider } from '@mset/contrib';
 import { capGrant, platGrant, secGrant } from '@mset/contrib';
 import { localExec } from '@mset/provider-core';
-import type { TailscaleAPI, TailscaleStatus, TailscalePeer, TailscaleSshResult, TailscaleSshOptions, TailscaleUpOptions, TailscaleOperationResult } from './types.js';
+import type { TailscaleAPI, TailscaleStatus, TailscalePeer, TailscaleSshResult, TailscaleSshOptions, TailscaleUpOptions, TailscaleOperationResult, WaitForPeerOptions } from './types.js';
 import { createMockStatus, createMockSshResult, createMockPingResult, mockPeers } from './mock-data.js';
 
 
@@ -157,11 +157,35 @@ function createRealAPI(): TailscaleAPI {
             }
 
             const result = await localExec('tailscale', { args });
+
+            // Get status to populate topology emission
+            let topologyEmission;
+            if (result.exitCode === 0) {
+                try {
+                    const status = await this.status();
+                    topologyEmission = {
+                        nodeId: options?.hostname || status.hostname,
+                        network: 'tailnet' as const,
+                        status: 'online' as const,
+                        ip: status.tailscaleIp,
+                        tailnet: status.tailnetName,
+                    };
+                } catch {
+                    // Status check failed, emit pending
+                    topologyEmission = {
+                        nodeId: options?.hostname || 'unknown',
+                        network: 'tailnet' as const,
+                        status: 'pending' as const,
+                    };
+                }
+            }
+
             return {
                 success: result.exitCode === 0,
                 exitCode: result.exitCode,
                 stdout: result.stdout,
                 stderr: result.stderr,
+                topologyEmission,
             };
         },
 
@@ -174,6 +198,28 @@ function createRealAPI(): TailscaleAPI {
                 stderr: result.stderr,
             };
         },
+
+        async waitForPeer(
+            hostname: string,
+            options?: WaitForPeerOptions
+        ): Promise<TailscalePeer> {
+            const timeoutMs = options?.timeoutMs ?? 60000;
+            const intervalMs = options?.intervalMs ?? 2000;
+            const startTime = Date.now();
+
+            while (Date.now() - startTime < timeoutMs) {
+                const peer = await this.findPeer(hostname);
+                if (peer && peer.online) {
+                    return peer;
+                }
+                await new Promise(resolve => setTimeout(resolve, intervalMs));
+            }
+
+            throw new Error(
+                `Timeout waiting for peer '${hostname}' to join tailnet after ${timeoutMs}ms. ` +
+                `Ensure the node has run 'tailscale up' and is connected.`
+            );
+        },
     };
 }
 
@@ -211,12 +257,48 @@ function createMockAPI(): TailscaleAPI {
         },
 
         async up(options?: TailscaleUpOptions): Promise<TailscaleOperationResult> {
-            return { success: true, exitCode: 0, stdout: `[MOCK] Tailscale up${options?.hostname ? ` as ${options.hostname}` : ''}`, stderr: '' };
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: `[MOCK] Tailscale up${options?.hostname ? ` as ${options.hostname}` : ''}`,
+                stderr: '',
+                topologyEmission: {
+                    nodeId: options?.hostname || 'mock-node',
+                    network: 'tailnet',
+                    status: 'online',
+                    ip: '100.64.0.1',
+                    tailnet: 'mock.ts.net',
+                },
+            };
         },
 
         async down(): Promise<TailscaleOperationResult> {
             return { success: true, exitCode: 0, stdout: '[MOCK] Tailscale down', stderr: '' };
         },
+
+        async waitForPeer(
+            hostname: string,
+            _options?: WaitForPeerOptions
+        ): Promise<TailscalePeer> {
+            // Mock immediately returns a found peer
+            const peer = mockPeers.find(p =>
+                p.hostname.toLowerCase() === hostname.toLowerCase() ||
+                p.hostname.toLowerCase().startsWith(hostname.toLowerCase())
+            );
+            if (peer) {
+                return peer;
+            }
+            // Return a mock peer for unknown hosts
+            return {
+                hostname,
+                tailscaleIp: '100.64.0.99',
+                online: true,
+                os: 'linux',
+                tags: [],
+                lastSeen: new Date().toISOString(),
+                self: false,
+            };
+        },
     };
 }
 
diff --git a/packages/providers/provider-tailscale/src/types.ts b/packages/providers/provider-tailscale/src/types.ts
index 629913f..49a4149 100644
--- a/packages/providers/provider-tailscale/src/types.ts
+++ b/packages/providers/provider-tailscale/src/types.ts
@@ -146,6 +146,35 @@ export interface TailscaleOperationResult {
     exitCode: number;
     stdout: string;
     stderr: string;
+    /** Topology emission when joining network */
+    topologyEmission?: TailnetTopologyEmission;
+}
+
+/**
+ * Topology emission when a node joins the tailnet.
+ * Enables topology tracking for pre-flight transfer validation.
+ */
+export interface TailnetTopologyEmission {
+    /** Node identifier (hostname or Tailscale IP) */
+    nodeId: string;
+    /** Network type */
+    network: 'tailnet';
+    /** Node status */
+    status: 'online' | 'pending';
+    /** Tailscale IP (100.x.x.x) */
+    ip?: string;
+    /** Tailnet name */
+    tailnet?: string;
+}
+
+/**
+ * Options for waitForPeer
+ */
+export interface WaitForPeerOptions {
+    /** Timeout in milliseconds (default: 60000) */
+    timeoutMs?: number;
+    /** Polling interval in milliseconds (default: 2000) */
+    intervalMs?: number;
 }
 
 /**
@@ -196,4 +225,23 @@ export interface TailscaleAPI {
      * Bring Tailscale down (disconnect)
      */
     down(): Promise<TailscaleOperationResult>;
+
+    /**
+     * Wait for a peer to appear on the tailnet.
+     * Polls until the peer is found or timeout is reached.
+     * 
+     * @param hostname - Hostname to wait for
+     * @param options - Timeout and polling options
+     * @returns The peer once found
+     * @throws Error if timeout is reached
+     * 
+     * @example
+     * // After tailscale up on a new node
+     * await ts.waitForPeer('k3s-server-1', { timeoutMs: 30000 });
+     * // Now safe to transfer files to k3s-server-1
+     */
+    waitForPeer(
+        hostname: string,
+        options?: WaitForPeerOptions
+    ): Promise<TailscalePeer>;
 }
```

</details>

---

### Commit: `56a372c`

**Message**: refactor: clean break migration - remove legacy topology system

```
Author: Shadow Runner
Date: Mon Jan 5 16:23:47 2026 -0700

refactor: clean break migration - remove legacy topology system

BREAKING CHANGE: Removes typedMset<T>() and TypedChainBuilder

Removed files (18.1KB saved):
- typed-chain.ts - Legacy static TopologySchema approach
- typed-mset.ts - Legacy entry point

Added to ChainThenable interface:
- getRuntimeTopology(): RuntimeTopologyState
- inspectTopology(): string

Migration path:
  # Before
  await typedMset<MyTopology>().ssh('host').exec('cmd');

  # After
  const chain = mset().ssh('host');
  console.log(chain.inspectTopology());  // Debug topology
  await chain.exec('cmd');

Unified exports from typed-chain-interfaces.ts:
- TypedChainThenable, TypedSshChain, TypedLxcChain, etc.

61 tests pass, 55 packages build.


 packages/client/client-fluent/src/chain-builder.ts |  31 ++
 packages/client/client-fluent/src/index.ts         |  16 +-
 .../client-fluent/src/typed-chain-interfaces.ts    |   7 +
 packages/client/client-fluent/src/typed-chain.ts   | 228 --------------
 packages/client/client-fluent/src/typed-mset.ts    | 331 ---------------------
 5 files changed, 41 insertions(+), 572 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 883061a..7417a1c 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -502,6 +502,37 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      */
     getHistory(): readonly MsetTraceRecord[];
 
+    /**
+     * Get the current runtime topology state.
+     * 
+     * Returns the accumulated topology discovered through chain operations.
+     * Useful for debugging and pre-flight validation.
+     * 
+     * @returns RuntimeTopologyState with hosts, edges, path
+     * 
+     * @example
+     * const chain = mset().ssh('server-1').pct(100);
+     * const state = chain.getRuntimeTopology();
+     * console.log(state.currentHost);  // "proxmox-1:lxc:100"
+     * console.log(state.path);         // ['local', 'server-1', 'proxmox-1:lxc:100']
+     */
+    getRuntimeTopology(): RuntimeTopologyState;
+
+    /**
+     * Get formatted topology state as a string.
+     * Convenience method for debugging.
+     * 
+     * @example
+     * const chain = mset().ssh('p1').ssh('p2');
+     * console.log(chain.inspectTopology());
+     * // Topology State:
+     * //   currentHost: p2
+     * //   path: local → p1 → p2
+     * //   hosts: 2 known
+     * //   edges: 2 proven connections
+     */
+    inspectTopology(): string;
+
 }
 
 /**
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index ea2c6f6..8ca58bd 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -76,21 +76,10 @@ export type {
 export { createProviderProxy, detectConflicts } from './use-providers.js';
 
 // =============================================================================
-// Typed Chain Builder (Compile-Time Topology Safety)
+// Typed Chain Builder (Unified Topology-Aware Interfaces)
 // =============================================================================
 
-export { typedMset } from './typed-mset.js';
-export type { TypedMsetOptions } from './typed-mset.js';
-export type {
-    TypedChainBuilder,
-    TypedTransferOptions,
-    TypedTransferResult,
-    TypedTransferThenable,
-    AvailableTransferMethods,
-} from './typed-chain.js';
-
-// Dynamic Topology State Chain Interfaces
-// (Type-accumulating chain - types flow through operations invisibly)
+// Unified Typed Chain Interfaces - type-accumulating chain with topology tracking
 export type {
     TypedChainThenable,
     TypedPromotableChain,
@@ -103,3 +92,4 @@ export type {
     CurrentHostOf,
     CurrentPlatformOf,
 } from './typed-chain-interfaces.js';
+
diff --git a/packages/client/client-fluent/src/typed-chain-interfaces.ts b/packages/client/client-fluent/src/typed-chain-interfaces.ts
index f14e9a5..deda0d8 100644
--- a/packages/client/client-fluent/src/typed-chain-interfaces.ts
+++ b/packages/client/client-fluent/src/typed-chain-interfaces.ts
@@ -24,6 +24,7 @@ import type {
     AddNode,
     LxcNodeId,
     DockerNodeId,
+    RuntimeTopologyState,
 } from '@mset/topology';
 import type {
     ChainExecResult,
@@ -51,6 +52,12 @@ export interface TypedChainThenable<T extends TopologyState> extends PromiseLike
 
     /** Get the execution history for debugging */
     getHistory(): readonly MsetTraceRecord[];
+
+    /** Get the current runtime topology state */
+    getRuntimeTopology(): RuntimeTopologyState;
+
+    /** Get formatted topology state as a string */
+    inspectTopology(): string;
 }
 
 /**
diff --git a/packages/client/client-fluent/src/typed-chain.ts b/packages/client/client-fluent/src/typed-chain.ts
deleted file mode 100644
index dc244d1..0000000
--- a/packages/client/client-fluent/src/typed-chain.ts
+++ /dev/null
@@ -1,228 +0,0 @@
-/**
- * TypedChainBuilder - Compile-Time Topology-Aware Chain Builder
- *
- * This interface extends the standard chain builder with topology awareness,
- * enabling compile-time validation of network operations.
- *
- * The chain carries three type parameters:
- * - T: The topology schema (hosts and networks)
- * - Host: The current host position in the topology
- * - G: Accumulated grants
- *
- * @example
- * ```typescript
- * interface MyTopology extends TopologySchema {
- *     hosts: {
- *         'server-1': { networks: ['tailnet'] };
- *         'server-2': { networks: ['tailnet'] };
- *     };
- *     networks: {
- *         'tailnet': { type: 'tailscale' };
- *     };
- * }
- *
- * // This compiles
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({ dest: 'server-2', method: 'http' });
- *
- * // This is a COMPILE ERROR
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({ dest: 'server-2', method: 'rsync' });
- *     //                             ^^^^^^^^^^^^^^^^
- *     //                             Error: 'rsync' not assignable to 'http' | 'auto'
- * ```
- */
-
-import type { Grant } from '@mset/grants';
-import type {
-    TopologySchema,
-    DefaultTopology,
-    HostIds,
-    ValidTransferMethod,
-    TransferMethodType,
-} from '@mset/topology';
-import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord } from './chain-builder.js';
-
-// =============================================================================
-// Typed Transfer Options
-// =============================================================================
-
-/**
- * Options for typed transfer operation.
- * The method is constrained by network capabilities.
- */
-export interface TypedTransferOptions<
-    T extends TopologySchema,
-    Source extends HostIds<T> | 'local',
-    Dest extends HostIds<T>,
-    M extends TransferMethodType = 'auto'
-> {
-    /** Source file path on current host */
-    source: string;
-
-    /** Destination host (must be in topology) */
-    dest: Dest;
-
-    /** Destination file path */
-    destPath: string;
-
-    /**
-     * Transfer method.
-     * 'rsync' and 'scp' are ONLY available if directSSH is true.
-     * 'http' and 'auto' are always available.
-     */
-    method?: ValidTransferMethod<T, Source, Dest, M>;
-
-    /** Timeout in milliseconds */
-    timeoutMs?: number;
-}
-
-/**
- * Result of transfer - only available if method is valid.
- */
-export interface TypedTransferResult {
-    ok: boolean;
-    bytesTransferred: number;
-    elapsedMs: number;
-    method: TransferMethodType;
-    error?: string;
-}
-
-// =============================================================================
-// Typed Chain Builder Interface
-// =============================================================================
-
-/**
- * A thenable that resolves to transfer result.
- */
-export interface TypedTransferThenable extends PromiseLike<TypedTransferResult> {
-    /** Block until transfer completes */
-    then<TResult1 = TypedTransferResult, TResult2 = never>(
-        onfulfilled?: ((value: TypedTransferResult) => TResult1 | PromiseLike<TResult1>) | undefined | null,
-        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
-    ): PromiseLike<TResult1 | TResult2>;
-}
-
-/**
- * TypedChainBuilder - Chain builder with compile-time topology awareness.
- *
- * @template T - The topology schema
- * @template Host - Current host position ('local' initially, then specific hosts)
- * @template G - Accumulated grants
- */
-export interface TypedChainBuilder<
-    T extends TopologySchema = DefaultTopology,
-    Host extends HostIds<T> | 'local' = 'local',
-    G extends Grant = never
-> extends PromiseLike<ChainContext> {
-
-    // =========================================================================
-    // Navigation Methods (Update Host Type Parameter)
-    // =========================================================================
-
-    /**
-     * SSH to a host in the topology.
-     * Updates the Host type parameter to track position.
-     */
-    ssh<H extends HostIds<T> & string>(
-        host: H,
-        options?: { user?: string; keySecret?: string }
-    ): TypedChainBuilder<T, H, G>;
-
-    /**
-     * Enter an LXC container.
-     */
-    pct(
-        vmid: number,
-        options?: Record<string, unknown>
-    ): TypedChainBuilder<T, Host, G>;
-
-    /**
-     * Enter a Docker container.
-     */
-    docker(
-        container: string,
-        options?: { runtime?: 'docker' | 'podman' }
-    ): TypedChainBuilder<T, Host, G>;
-
-    // =========================================================================
-    // Execution Methods
-    // =========================================================================
-
-    /**
-     * Execute a command at current position.
-     */
-    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;
-
-    // =========================================================================
-    // Transfer Methods (Topology-Constrained)
-    // =========================================================================
-
-    /**
-     * Transfer a file to another host.
-     *
-     * The `method` option is type-constrained:
-     * - 'rsync' and 'scp' require directSSH between hosts
-     * - 'http' and 'auto' are always available
-     *
-     * If you specify 'rsync' on a network without directSSH,
-     * you get a compile-time error.
-     */
-    transfer<
-        Dest extends HostIds<T> & string,
-        M extends TransferMethodType = 'auto'
-    >(
-        options: TypedTransferOptions<T, Host, Dest, M>
-    ): ValidTransferMethod<T, Host, Dest, M> extends never
-        ? never  // COMPILE ERROR: Method not available
-        : TypedTransferThenable;
-
-    // =========================================================================
-    // Utility Methods
-    // =========================================================================
-
-    /**
-     * Get the topology schema.
-     */
-    getTopology(): T;
-
-    /**
-     * Get current host position.
-     */
-    getCurrentHost(): Host;
-
-    /**
-     * Get execution history.
-     */
-    getHistory(): readonly MsetTraceRecord[];
-
-    // =========================================================================
-    // Thenable Interface
-    // =========================================================================
-
-    then<TResult1 = ChainContext, TResult2 = never>(
-        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | undefined | null,
-        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
-    ): PromiseLike<TResult1 | TResult2>;
-}
-
-// =============================================================================
-// Available Methods Type Helper
-// =============================================================================
-
-/**
- * Get the transfer methods available between two hosts.
- * Useful for documentation and runtime checks.
- */
-export type AvailableTransferMethods<
-    T extends TopologySchema,
-    Source extends HostIds<T> | 'local',
-    Dest extends HostIds<T>
-> = {
-    rsync: ValidTransferMethod<T, Source, Dest, 'rsync'> extends never ? false : true;
-    scp: ValidTransferMethod<T, Source, Dest, 'scp'> extends never ? false : true;
-    http: true;  // Always available
-    auto: true;  // Always available
-};
diff --git a/packages/client/client-fluent/src/typed-mset.ts b/packages/client/client-fluent/src/typed-mset.ts
deleted file mode 100644
index 73386f8..0000000
--- a/packages/client/client-fluent/src/typed-mset.ts
+++ /dev/null
@@ -1,331 +0,0 @@
-/**
- * typedMset - Topology-Aware Entry Point
- *
- * This is the typed version of mset() that provides compile-time
- * validation of network operations based on your topology schema.
- *
- * @example
- * ```typescript
- * // 1. Define your topology
- * interface MyTopology extends TopologySchema {
- *     hosts: {
- *         'server-1': { networks: ['home-tailnet'] };
- *         'server-2': { networks: ['home-tailnet'] };
- *         'office-server': { networks: ['office-lan'] };
- *     };
- *     networks: {
- *         'home-tailnet': { type: 'tailscale' };
- *         'office-lan': { type: 'lan' };
- *     };
- * }
- *
- * // 2. Use typedMset with your topology
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({
- *         dest: 'server-2',
- *         source: '/tmp/file',
- *         destPath: '/tmp/file',
- *         method: 'http',  // OK: http works on Tailscale
- *     });
- *
- * // 3. Compile error if method unavailable
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({
- *         dest: 'server-2',
- *         method: 'rsync',  // ERROR: Tailscale doesn't have directSSH
- *     });
- * ```
- */
-
-import type { Grant } from '@mset/grants';
-import type {
-    TopologySchema,
-    DefaultTopology,
-    HostIds,
-    ValidTransferMethod,
-    TransferMethodType,
-    buildReachabilityGraph,
-    NetworkTopologyConfig,
-    ReachabilityGraph,
-} from '@mset/topology';
-import type {
-    TypedChainBuilder,
-    TypedTransferOptions,
-    TypedTransferResult,
-} from './typed-chain.js';
-import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord, MsetOptions } from './chain-builder.js';
-
-// =============================================================================
-// TypedMset Options
-// =============================================================================
-
-/**
- * Options for typedMset entry point.
- */
-export interface TypedMsetOptions<T extends TopologySchema = DefaultTopology> extends MsetOptions {
-    /**
-     * Runtime topology configuration for reachability checks.
-     * This is used at runtime to validate connectivity.
-     */
-    topologyConfig?: NetworkTopologyConfig;
-}
-
-// =============================================================================
-// TypedFluentChainBuilder Implementation
-// =============================================================================
-
-/**
- * Implementation of TypedChainBuilder.
- * Wraps FluentChainBuilder and adds compile-time topology checks.
- */
-class TypedFluentChainBuilderImpl<
-    T extends TopologySchema,
-    Host extends HostIds<T> | 'local',
-    G extends Grant
-> implements TypedChainBuilder<T, Host, G> {
-    private readonly _topology: T;
-    private readonly _currentHost: Host;
-    private readonly _options: TypedMsetOptions<T>;
-    private readonly _reachability: ReachabilityGraph | null;
-    private readonly _traceRecords: MsetTraceRecord[];
-
-    // Placeholder chain - in reality this would wrap FluentChainBuilder
-    private readonly _chain: unknown[];
-
-    constructor(
-        topology: T,
-        currentHost: Host,
-        options: TypedMsetOptions<T>,
-        reachability: ReachabilityGraph | null,
-        chain: unknown[] = [],
-        traceRecords: MsetTraceRecord[] = []
-    ) {
-        this._topology = topology;
-        this._currentHost = currentHost;
-        this._options = options;
-        this._reachability = reachability;
-        this._chain = chain;
-        this._traceRecords = traceRecords;
-    }
-
-    // =========================================================================
-    // Navigation Methods
-    // =========================================================================
-
-    ssh<H extends HostIds<T> & string>(
-        host: H,
-        _options?: { user?: string; keySecret?: string }
-    ): TypedChainBuilder<T, H, G> {
-        this._traceRecords.push({
-            operation: 'ssh.connect',
-            providerName: 'ssh',
-            method: 'ssh',
-            args: [host, _options],
-            timestamp: Date.now(),
-        });
-
-        return new TypedFluentChainBuilderImpl<T, H, G>(
-            this._topology,
-            host,
-            this._options,
-            this._reachability,
-            [...this._chain, { type: 'ssh', host }],
-            this._traceRecords
-        );
-    }
-
-    pct(
-        vmid: number,
-        options?: Record<string, unknown>
-    ): TypedChainBuilder<T, Host, G> {
-        this._traceRecords.push({
-            operation: 'pct.enter',
-            providerName: 'pct',
-            method: 'pct',
-            args: [vmid, options],
-            timestamp: Date.now(),
-        });
-
-        return new TypedFluentChainBuilderImpl<T, Host, G>(
-            this._topology,
-            this._currentHost,
-            this._options,
-            this._reachability,
-            [...this._chain, { type: 'pct', vmid }],
-            this._traceRecords
-        );
-    }
-
```

</details>

---

### Commit: `44472af`

**Message**: docs: add provider topology emission to FEATURE_INVENTORY

```
Author: Shadow Runner
Date: Mon Jan 5 16:05:20 2026 -0700

docs: add provider topology emission to FEATURE_INVENTORY


 docs/FEATURE_INVENTORY.md | 2 ++
 1 file changed, 2 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 07894da..889b27d 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -458,6 +458,8 @@ Features implemented during implementation journey case studies:
 | Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
 | `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
 | `inspectTopology()` | ✅ | Formatted debug output for console logging |
+| Proxmox `pct.create` topology | ✅ | Returns topologyEmission with nodeId/platform/parent |
+| Terraform `getTopologyFromState()` | ✅ | Parses state to extract topology (proxmox, AWS, GCP, Azure) |
 
 ### Infrastructure Assets Created
 | Asset | Location | Purpose |
```

</details>

---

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

### Commit: `2c1fc79`

**Message**: feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

```
Author: Shadow Runner
Date: Mon Jan 5 15:53:52 2026 -0700

feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

- Add runtimeTopology property to FluentChainBuilder
- Update ssh() to track host + edge via runtimeAddHost()
- Update pct() to track child node via runtimeAddNode()
- Update docker() to track child node via runtimeAddNode()
- Add getRuntimeTopology() method to get current state
- Add inspectTopology() method for formatted debug output

Debugging is now straightforward:
const chain = mset().ssh('p1').ssh('p2').pct(100);
console.log(chain.inspectTopology());
// Topology State:
//   currentHost: p2:lxc:100
//   path: local → p1 → p2 → p2:lxc:100
//   hosts: 3 known
//   edges: 3 proven connections

All 61 tests pass.


 packages/client/client-fluent/src/chain-builder.ts | 66 ++++++++++++++++++++--
 1 file changed, 62 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index c7d5ad4..883061a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -22,6 +22,13 @@ import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
 import { enrichError } from '@mset/middleware-errors';
 import { AgentDiagnosticError } from '@mset/agent-errors';
+import {
+    type RuntimeTopologyState,
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+} from '@mset/topology';
 import {
     type ChainProviderFactory,
     type ChainExecutor,
@@ -874,6 +881,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly traceRecords: MsetTraceRecord[];
     /** Session state for persistent cwd/env */
     private readonly sessionState: SessionOptions;
+    /** Runtime topology state for debugging and validation */
+    private readonly runtimeTopology: RuntimeTopologyState;
 
     constructor(
         steps: ChainStep[] = [],
@@ -883,7 +892,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         traceRecords: MsetTraceRecord[] = [],
         context?: IContext<Grant>,
         secretProvider?: ISecretProvider | null,
-        sessionState?: SessionOptions
+        sessionState?: SessionOptions,
+        runtimeTopology?: RuntimeTopologyState
     ) {
         this.steps = steps;
         this.options = options;
@@ -894,6 +904,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.context = context ?? createContext() as IContext<Grant>;
         this.secretProvider = secretProvider ?? null;
         this.sessionState = sessionState ?? {};
+        // Initialize or reuse runtime topology tracking
+        this.runtimeTopology = runtimeTopology ?? createEmptyRuntimeTopology();
     }
 
     /**
@@ -1225,6 +1237,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
+
+        // Update runtime topology: add host with edge from current position
+        const updatedTopology = runtimeAddHost(this.runtimeTopology, host, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1232,7 +1248,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1243,11 +1261,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.recordTrace('lxc', 'pct', [vmid, options]);
 
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:lxc:${vmid}`;
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1255,7 +1278,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1267,11 +1292,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:docker:${container}`;
         const step: DockerStep = {
             type: 'docker',
             target: container,
             options: { container, runtime, mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1279,10 +1309,38 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
+    /**
+     * Get the current runtime topology state.
+     * 
+     * Useful for debugging and pre-flight validation.
+     * 
+     * @example
+     * ```typescript
+     * const chain = mset().ssh('p1').ssh('p2').pct(100);
+     * console.log(formatTopology(chain.getRuntimeTopology()));
+     * // Topology State:
+     * //   currentHost: p2:lxc:100
+     * //   path: local → p1 → p2 → p2:lxc:100
+     * ```
+     */
+    getRuntimeTopology(): RuntimeTopologyState {
+        return this.runtimeTopology;
+    }
+
+    /**
+     * Get formatted topology state as a string.
+     * Convenience method for debugging.
+     */
+    inspectTopology(): string {
+        return formatTopology(this.runtimeTopology);
+    }
+
     /**
      * Resolve all secrets needed by the chain from the vault.
      * 
```

</details>

---

### Commit: `78f0bd2`

**Message**: feat: add topology provider contract and debug utilities (Phase 2)

```
Author: Shadow Runner
Date: Mon Jan 5 15:40:42 2026 -0700

feat: add topology provider contract and debug utilities (Phase 2)

- Add topology-debug.ts: runtime topology state, formatTopology(),
  serializeTopology(), validateTransfer() pre-flight check
- Add topology-provider.ts: ITopologyProvider interface,
  TopologyEmission, TopologyDestruction, transform primitives
- Add descriptive error types: DirectSSH_NotAvailable, Host_Unknown,
  Host_Unavailable for better TypeScript error hints
- Export all new APIs from @mset/topology
- Add @mset/topology dependency to @mset/contrib
- Re-export topology provider APIs from @mset/contrib facade

Runtime utilities mirror compile-time types for dual-layer safety:
- Compile-time: type errors prevent invalid operations
- Runtime: pre-flight validation with helpful diagnostics


 packages/contrib/contrib/package.json           |   3 +-
 packages/contrib/contrib/src/index.ts           |  37 +++
 packages/core/topology/src/index.ts             |  35 +++
 packages/core/topology/src/topology-debug.ts    | 293 ++++++++++++++++++++++++
 packages/core/topology/src/topology-provider.ts | 168 ++++++++++++++
 pnpm-lock.yaml                                  |   3 +
 6 files changed, 538 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/package.json b/packages/contrib/contrib/package.json
index 2c65b68..4253b37 100644
--- a/packages/contrib/contrib/package.json
+++ b/packages/contrib/contrib/package.json
@@ -25,7 +25,8 @@
         "@mset/context": "workspace:*",
         "@mset/executor": "workspace:*",
         "@mset/types": "workspace:*",
-        "@mset/provider-core": "workspace:*"
+        "@mset/provider-core": "workspace:*",
+        "@mset/topology": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/contrib/contrib/src/index.ts b/packages/contrib/contrib/src/index.ts
index 4e4de62..fe58d96 100644
--- a/packages/contrib/contrib/src/index.ts
+++ b/packages/contrib/contrib/src/index.ts
@@ -149,3 +149,40 @@ export {
     TailscaleExecutionHandler,
     LocalExecutionHandler,
 } from '@mset/executor';
+
+// =============================================================================
+// Topology Provider Contract (from @mset/topology)
+// For providers that modify infrastructure topology.
+// =============================================================================
+
+export type {
+    // Provider interface
+    TopologyEmission,
+    TopologyDestruction,
+    ITopologyProvider,
+    TopologyProviderOptions,
+    TopologyTransform,
+    // Runtime topology state
+    RuntimeTopologyState,
+    RuntimeHostState,
+    TopologyStateSnapshot,
+    TopologyValidation,
+    // Descriptive error types
+    DirectSSH_NotAvailable,
+    Host_Unknown,
+    Host_Unavailable,
+} from '@mset/topology';
+
+export {
+    // Transform primitives
+    addHostTransform,
+    addNodeTransform,
+    destroyTransform,
+    // Runtime utilities
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+    serializeTopology,
+    validateTransfer,
+} from '@mset/topology';
diff --git a/packages/core/topology/src/index.ts b/packages/core/topology/src/index.ts
index 097a8ff..81b2ce5 100644
--- a/packages/core/topology/src/index.ts
+++ b/packages/core/topology/src/index.ts
@@ -99,3 +99,38 @@ export type {
     LxcNodeId,
     DockerNodeId,
 } from './topology-state.js';
+
+// Topology Debugging & Runtime Utilities
+export type {
+    RuntimeTopologyState,
+    RuntimeHostState,
+    TopologyStateSnapshot,
+    TopologyValidation,
+    DirectSSH_NotAvailable,
+    Host_Unknown,
+    Host_Unavailable,
+} from './topology-debug.js';
+
+export {
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+    serializeTopology,
+    validateTransfer,
+} from './topology-debug.js';
+
+// Topology Provider Contract
+export type {
+    TopologyEmission,
+    TopologyDestruction,
+    ITopologyProvider,
+    TopologyProviderOptions,
+    TopologyTransform,
+} from './topology-provider.js';
+
+export {
+    addHostTransform,
+    addNodeTransform,
+    destroyTransform,
+} from './topology-provider.js';
diff --git a/packages/core/topology/src/topology-debug.ts b/packages/core/topology/src/topology-debug.ts
new file mode 100644
index 0000000..59bd8e9
--- /dev/null
+++ b/packages/core/topology/src/topology-debug.ts
@@ -0,0 +1,293 @@
+/**
+ * Topology Debugging Utilities
+ *
+ * Runtime utilities for inspecting and debugging topology state.
+ * These complement compile-time type safety with rich runtime diagnostics.
+ *
+ * @example
+ * ```typescript
+ * // During development, inspect accumulated topology
+ * const chain = mset().ssh('p1').ssh('p2').pct(100);
+ * console.log(inspectTopology(chain));
+ *
+ * // Output:
+ * // Topology State:
+ * //   currentHost: proxmox-2:lxc:100
+ * //   currentPlatform: linux
+ * //   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
+ * //   hosts: 3 known (proxmox-1, proxmox-2, proxmox-2:lxc:100)
+ * //   edges: 3 proven connections
+ * ```
+ */
+
+import type { TopologyState, EmptyTopology } from './topology-state.js';
+
+// =============================================================================
+// Runtime Topology State
+// =============================================================================
+
+/**
+ * Runtime representation of topology state.
+ * Mirrors the compile-time TopologyState but with actual values.
+ */
+export interface RuntimeTopologyState {
+    readonly hosts: Map<string, RuntimeHostState>;
+    readonly edges: Array<[string, string]>;
+    readonly path: string[];
+    readonly currentHost: string;
+    readonly currentPlatform: string;
+}
+
+export interface RuntimeHostState {
+    readonly platform: string;
+    readonly parent?: string;
+    readonly available: boolean;
+    readonly metadata?: Record<string, unknown>;
+}
+
+/**
+ * Create an empty runtime topology state.
+ */
+export function createEmptyRuntimeTopology(): RuntimeTopologyState {
+    return {
+        hosts: new Map(),
+        edges: [],
+        path: ['local'],
+        currentHost: 'local',
+        currentPlatform: 'unknown',
+    };
+}
+
+/**
+ * Add a host to runtime topology state.
+ */
+export function runtimeAddHost(
+    state: RuntimeTopologyState,
+    hostId: string,
+    platform: string = 'linux'
+): RuntimeTopologyState {
+    const newHosts = new Map(state.hosts);
+    newHosts.set(hostId, {
+        platform,
+        available: true,
+    });
+
+    return {
+        hosts: newHosts,
+        edges: [...state.edges, [state.currentHost, hostId]],
+        path: [...state.path, hostId],
+        currentHost: hostId,
+        currentPlatform: platform,
+    };
+}
+
+/**
+ * Add a child node to runtime topology state.
+ */
+export function runtimeAddNode(
+    state: RuntimeTopologyState,
+    nodeId: string,
+    platform: string = 'linux'
+): RuntimeTopologyState {
+    const newHosts = new Map(state.hosts);
+    newHosts.set(nodeId, {
+        platform,
+        parent: state.currentHost,
+        available: true,
+    });
+
+    return {
+        hosts: newHosts,
+        edges: [...state.edges, [state.currentHost, nodeId]],
+        path: [...state.path, nodeId],
+        currentHost: nodeId,
+        currentPlatform: platform,
+    };
+}
+
+// =============================================================================
+// Topology Inspection
+// =============================================================================
+
+/**
+ * Format topology state as a human-readable string.
+ * Useful for debugging and logging.
+ */
+export function formatTopology(state: RuntimeTopologyState): string {
+    const lines: string[] = [];
+
+    lines.push('Topology State:');
+    lines.push(`  currentHost: ${state.currentHost}`);
+    lines.push(`  currentPlatform: ${state.currentPlatform}`);
+    lines.push(`  path: ${state.path.join(' → ')}`);
+    lines.push(`  hosts: ${state.hosts.size} known`);
+
+    if (state.hosts.size > 0) {
+        for (const [id, info] of state.hosts) {
+            const parent = info.parent ? ` (child of ${info.parent})` : '';
+            const avail = info.available ? '' : ' [UNAVAILABLE]';
+            lines.push(`    - ${id}: ${info.platform}${parent}${avail}`);
+        }
+    }
+
+    lines.push(`  edges: ${state.edges.length} proven connections`);
+    for (const [from, to] of state.edges) {
+        lines.push(`    - ${from} → ${to}`);
+    }
+
+    return lines.join('\n');
+}
+
+/**
+ * Serialize topology state to JSON for audit logs.
+ */
+export function serializeTopology(state: RuntimeTopologyState): TopologyStateSnapshot {
+    return {
+        timestamp: new Date().toISOString(),
+        currentHost: state.currentHost,
+        currentPlatform: state.currentPlatform,
+        path: [...state.path],
+        hosts: Object.fromEntries(
+            Array.from(state.hosts.entries()).map(([id, info]) => [
+                id,
+                {
+                    platform: info.platform,
+                    parent: info.parent,
+                    available: info.available,
+                },
+            ])
+        ),
+        edges: state.edges.map(([from, to]) => ({ from, to })),
+    };
+}
+
+/**
+ * Serialized snapshot of topology state for audit logs.
+ */
+export interface TopologyStateSnapshot {
+    readonly timestamp: string;
+    readonly currentHost: string;
+    readonly currentPlatform: string;
+    readonly path: string[];
+    readonly hosts: Record<string, {
+        platform: string;
+        parent?: string;
+        available: boolean;
+    }>;
+    readonly edges: Array<{ from: string; to: string }>;
+}
+
+// =============================================================================
+// Pre-Flight Validation
+// =============================================================================
+
+/**
+ * Validation result with diagnostics.
+ */
+export interface TopologyValidation {
+    readonly valid: boolean;
+    readonly operation: string;
+    readonly source: string;
+    readonly destination: string;
+    readonly reason?: string;
+    readonly suggestions: string[];
+}
+
+/**
+ * Validate a transfer operation at runtime.
+ * Provides helpful diagnostics when operation would fail.
+ */
+export function validateTransfer(
+    state: RuntimeTopologyState,
+    destination: string,
+    method: 'rsync' | 'scp' | 'http' | 'auto'
+): TopologyValidation {
+    const source = state.currentHost;
+
+    // Check if destination is known
+    const destHost = state.hosts.get(destination);
+
+    // Check if there's a proven edge
+    const hasEdge = state.edges.some(
+        ([from, to]) =>
+            (from === source && to === destination) ||
+            (from === destination && to === source)
+    );
+
+    // For SSH-based methods, we need to know about the destination
+    if (method === 'rsync' || method === 'scp') {
+        if (!destHost) {
+            return {
+                valid: false,
+                operation: `transfer (${method})`,
+                source,
+                destination,
+                reason: `Destination '${destination}' is not in known topology`,
+                suggestions: [
+                    `Use method: 'auto' to let the system choose`,
+                    `SSH to '${destination}' first to establish connectivity`,
+                    `If host is external, consider using http transfer`,
+                ],
+            };
+        }
+
+        if (!hasEdge && !destHost.parent) {
+            return {
+                valid: false,
+                operation: `transfer (${method})`,
+                source,
+                destination,
+                reason: `No proven connection between '${source}' and '${destination}'`,
+                suggestions: [
+                    `Use method: 'http' for hosts without direct SSH`,
+                    `Use method: 'auto' to let the system choose`,
+                    `Establish SSH connection to prove connectivity`,
+                ],
+            };
+        }
+    }
+
+    return {
+        valid: true,
+        operation: `transfer (${method})`,
+        source,
+        destination,
+        suggestions: [],
+    };
+}
+
+// =============================================================================
+// Descriptive Error Types (for better TypeScript errors)
+// =============================================================================
+
+/**
+ * These branded types embed error context in the type name.
+ * When TypeScript shows an error, the type name hints at the cause.
+ */
+
+declare const __topologyError: unique symbol;
+
+/**
+ * Error type indicating direct SSH is not available.
+ * Type name appears in error messages, hinting at the issue.
+ */
+export type DirectSSH_NotAvailable<Source extends string, Dest extends string> = {
+    readonly [__topologyError]: `Cannot use rsync/scp: no direct SSH from '${Source}' to '${Dest}'`;
+    readonly suggestion: 'Use method: "http" or "auto" instead';
+};
+
+/**
+ * Error type indicating a host is unknown.
+ */
+export type Host_Unknown<H extends string> = {
+    readonly [__topologyError]: `Host '${H}' is not in the topology`;
+    readonly suggestion: 'SSH to this host first to add it to topology';
+};
+
+/**
+ * Error type indicating a host is unavailable (destroyed).
+ */
+export type Host_Unavailable<H extends string> = {
+    readonly [__topologyError]: `Host '${H}' was destroyed and is no longer available`;
+    readonly suggestion: 'Re-provision the host or target a different destination';
+};
diff --git a/packages/core/topology/src/topology-provider.ts b/packages/core/topology/src/topology-provider.ts
new file mode 100644
index 0000000..4dfa9b3
--- /dev/null
+++ b/packages/core/topology/src/topology-provider.ts
@@ -0,0 +1,168 @@
+/**
+ * Topology Provider Contract
+ *
+ * Defines how providers participate in topology accumulation.
+ * Providers use this interface to emit topology changes through
+ * core primitives (grants, nodes) rather than provider-specific types.
+ *
+ * @example
+ * ```typescript
+ * class ProxmoxProvider implements ITopologyProvider {
+ *     createLxc(config: LxcConfig): TopologyEmission {
+ *         // Create the LXC at runtime
+ *         await this.runPct('create', config.vmid, ...);
+ *
+ *         // Emit topology change using primitives
+ *         return {
+ *             nodeId: `${this.host}:lxc:${config.vmid}`,
+ *             platform: 'linux',
+ *             grants: [topoGrant(`lxc:${config.vmid}`), platGrant('linux')],
+ *         };
+ *     }
+ * }
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+
+// =============================================================================
+// Topology Emission Interface
+// =============================================================================
+
+/**
+ * Result of a provider operation that modifies topology.
+ * Uses only core primitives - no provider-specific types.
+ */
+export interface TopologyEmission {
+    /**
+     * The node ID for the created/modified resource.
+     * Format: `parent:type:identifier` (e.g., 'proxmox-1:lxc:100')
+     */
+    readonly nodeId: string;
+
+    /**
+     * Platform of the resource (for PlatGrant).
+     * @default 'linux'
+     */
+    readonly platform?: string;
+
+    /**
+     * Parent host if this is a child node.
+     */
+    readonly parent?: string;
+
+    /**
+     * Grants to add to the context.
+     * Should include topoGrant, platGrant, and any capabilities.
+     */
+    readonly grants: readonly Grant[];
+
+    /**
+     * Optional metadata for the node.
+     */
+    readonly metadata?: Record<string, unknown>;
+}
+
+/**
+ * Result of a provider operation that destroys topology resources.
+ */
+export interface TopologyDestruction {
+    /**
+     * Node IDs that were destroyed.
+     */
+    readonly destroyedNodeIds: readonly string[];
+
+    /**
+     * Whether the destruction was successful.
+     */
+    readonly success: boolean;
+}
+
+// =============================================================================
+// Provider Interface
+// =============================================================================
+
+/**
+ * Interface for providers that participate in topology accumulation.
+ *
+ * Providers implement this to declare that their operations can modify
+ * the runtime topology. The type system uses this information to update
+ * compile-time topology state.
+ *
+ * CRITICAL: Providers emit primitives (grants, node IDs), NOT provider-specific types.
+ */
```

</details>

---

### Commit: `0fbdb4c`

**Message**: feat: add dynamic topology type accumulation (Phase 1)

```
Author: Shadow Runner
Date: Mon Jan 5 15:25:13 2026 -0700

feat: add dynamic topology type accumulation (Phase 1)

- Add TopologyState, EmptyTopology, HostState types to @mset/topology
- Add type transformations: AddHost, AddNode, MarkUnavailable
- Add type queries: HasHost, IsAvailable, HasEdge, HostPlatform
- Add LxcNodeId, DockerNodeId template literal types
- Add TypedChainInterfaces: TypedRootChain, TypedVaultChain,
  TypedSshChain, TypedLxcChain, TypedDockerChain
- Add 12 type-level tests for topology accumulation
- Exports from @mset/topology and @mset/client-fluent
- Full 55-package build verified, 30 tests pass

This enables type accumulation through fluent chain operations:
mset().ssh('host-a').pct(100) now carries topology in types.


 packages/client/client-fluent/src/index.ts         |  15 ++
 .../client-fluent/src/typed-chain-interfaces.ts    | 202 +++++++++++++++++
 packages/core/topology/src/index.ts                |  19 ++
 packages/core/topology/src/topology-state.ts       | 238 +++++++++++++++++++++
 .../core/topology/tests/topology-state.test.ts     | 163 ++++++++++++++
 5 files changed, 637 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index af02a61..ea2c6f6 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -88,3 +88,18 @@ export type {
     TypedTransferThenable,
     AvailableTransferMethods,
 } from './typed-chain.js';
+
+// Dynamic Topology State Chain Interfaces
+// (Type-accumulating chain - types flow through operations invisibly)
+export type {
+    TypedChainThenable,
+    TypedPromotableChain,
+    TypedSshChain,
+    TypedLxcChain,
+    TypedDockerChain,
+    TypedVaultChain,
+    TypedRootChain,
+    TopologyOf,
+    CurrentHostOf,
+    CurrentPlatformOf,
+} from './typed-chain-interfaces.js';
diff --git a/packages/client/client-fluent/src/typed-chain-interfaces.ts b/packages/client/client-fluent/src/typed-chain-interfaces.ts
new file mode 100644
index 0000000..f14e9a5
--- /dev/null
+++ b/packages/client/client-fluent/src/typed-chain-interfaces.ts
@@ -0,0 +1,202 @@
+/**
+ * Typed Chain Interfaces - Type-Accumulating Chain Builder
+ *
+ * These interfaces extend the base chain builder interfaces to carry
+ * TopologyState through the fluent chain, enabling compile-time
+ * validation of network operations.
+ *
+ * @example
+ * ```typescript
+ * // Types accumulate invisibly as operations happen
+ * const chain = mset()     // TypedChain<EmptyTopology>
+ *     .ssh('server-1')    // TypedChain<AddHost<..., 'server-1', 'linux'>>
+ *     .pct(100);           // TypedChain<AddNode<..., 'proxmox-1:lxc:100', 'linux'>>
+ *
+ * // User doesn't see any of this - they just write:
+ * await mset().ssh('host').exec('uptime');
+ * ```
+ */
+
+import type {
+    TopologyState,
+    EmptyTopology,
+    AddHost,
+    AddNode,
+    LxcNodeId,
+    DockerNodeId,
+} from '@mset/topology';
+import type {
+    ChainExecResult,
+    ExecOptions,
+    ChainContext,
+    MsetTraceRecord,
+    SshOptions,
+    LxcOptions,
+    DockerOptions,
+    SessionOptions,
+} from './chain-builder.js';
+import type { ExecutionMode } from '@mset/executor';
+
+// =============================================================================
+// Typed Chain Builder Interfaces
+// =============================================================================
+
+/**
+ * Base interface for typed chain builders.
+ * Extends ChainThenable with topology-aware exec.
+ */
+export interface TypedChainThenable<T extends TopologyState> extends PromiseLike<ChainContext> {
+    /** Execute a command at the current chain position */
+    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;
+
+    /** Get the execution history for debugging */
+    getHistory(): readonly MsetTraceRecord[];
+}
+
+/**
+ * Typed promotable chain builder.
+ * Supports mode changes while preserving topology state.
+ */
+export interface TypedPromotableChain<
+    T extends TopologyState,
+    Self extends TypedPromotableChain<T, Self>
+> extends TypedChainThenable<T> {
+    /** Set mode to 'real' for all subsequent steps */
+    promoteToReal(): Self;
+    /** Set mode to 'mock' for all subsequent steps */
+    promoteToMock(): Self;
+    /** Set mode for all subsequent steps */
+    promoteTo(mode: ExecutionMode): Self;
+    /** Set session options for persistent cwd/env */
+    session(options: SessionOptions): Self;
+}
+
+/**
+ * Typed SSH chain builder.
+ * After SSH connection, allows entering LXC/Docker containers.
+ *
+ * @template T - Current topology state
+ * @template H - Current host ID
+ */
+export interface TypedSshChain<
+    T extends TopologyState,
+    H extends string
+> extends TypedPromotableChain<T, TypedSshChain<T, H>> {
+    /**
+     * Enter an LXC container via pct exec.
+     * Adds a child node to topology.
+     */
+    pct<V extends number>(
+        vmid: V,
+        options?: LxcOptions
+    ): TypedLxcChain<AddNode<T, LxcNodeId<H, V>, 'linux'>, LxcNodeId<H, V>>;
+
+    /**
+     * Enter a Docker container.
+     * Adds a child node to topology.
+     */
+    docker<C extends string>(
+        container: C,
+        options?: DockerOptions
+    ): TypedDockerChain<AddNode<T, DockerNodeId<H, C>, 'linux'>, DockerNodeId<H, C>>;
+
+    /**
+     * SSH to another host.
+     * Adds an edge proving connectivity.
+     */
+    ssh<NewHost extends string>(
+        host: NewHost,
+        options?: SshOptions & { platform?: string }
+    ): TypedSshChain<AddHost<T, NewHost, 'linux'>, NewHost>;
+}
+
+/**
+ * Typed LXC chain builder.
+ * After entering LXC, can enter Docker containers.
+ */
+export interface TypedLxcChain<
+    T extends TopologyState,
+    N extends string
+> extends TypedPromotableChain<T, TypedLxcChain<T, N>> {
+    /**
+     * Enter a Docker container within the LXC.
+     */
+    docker<C extends string>(
+        container: C,
+        options?: DockerOptions
+    ): TypedDockerChain<AddNode<T, DockerNodeId<N, C>, 'linux'>, DockerNodeId<N, C>>;
+}
+
+/**
+ * Typed Docker chain builder.
+ * Terminal - can only exec commands.
+ */
+export interface TypedDockerChain<
+    T extends TopologyState,
+    N extends string
+> extends TypedPromotableChain<T, TypedDockerChain<T, N>> {
+    // No additional navigation methods from Docker
+}
+
+/**
+ * Typed Vault chain builder.
+ * After vault() loads secrets, allows SSH connections.
+ */
+export interface TypedVaultChain<T extends TopologyState>
+    extends TypedPromotableChain<T, TypedVaultChain<T>> {
+    /**
+     * Connect to a remote host via SSH.
+     * Adds the host to topology with default platform 'linux'.
+     */
+    ssh<H extends string>(
+        host: H,
+        options?: SshOptions & { platform?: string }
+    ): TypedSshChain<AddHost<T, H, 'linux'>, H>;
+
+    /**
+     * Get a secret value from the vault.
+     */
+    getSecret<K extends string>(key: K): Promise<string>;
+}
+
+/**
+ * Typed Root chain builder.
+ * Entry point from mset() with initial empty topology.
+ */
+export interface TypedRootChain<T extends TopologyState = EmptyTopology>
+    extends TypedPromotableChain<T, TypedRootChain<T>> {
+    /**
+     * Load secrets from a vault file.
+     */
+    vault(vaultPath?: string): TypedVaultChain<T>;
+
+    /**
+     * Connect to a remote host via SSH.
+     */
+    ssh<H extends string>(
+        host: H,
+        options?: SshOptions & { platform?: string }
+    ): TypedSshChain<AddHost<T, H, 'linux'>, H>;
+}
+
+// =============================================================================
+// Type Utilities for Accessing Topology State
+// =============================================================================
+
+/**
+ * Extract the topology state from a typed chain.
+ */
+export type TopologyOf<Chain extends TypedChainThenable<TopologyState>> =
+    Chain extends TypedChainThenable<infer T> ? T : never;
+
+/**
+ * Extract the current host from a typed chain.
+ */
+export type CurrentHostOf<Chain extends TypedChainThenable<TopologyState>> =
+    TopologyOf<Chain>['currentHost'];
+
+/**
+ * Extract the current platform from a typed chain.
+ */
+export type CurrentPlatformOf<Chain extends TypedChainThenable<TopologyState>> =
+    TopologyOf<Chain>['currentPlatform'];
diff --git a/packages/core/topology/src/index.ts b/packages/core/topology/src/index.ts
index e69b1a0..097a8ff 100644
--- a/packages/core/topology/src/index.ts
+++ b/packages/core/topology/src/index.ts
@@ -80,3 +80,22 @@ export type {
     ValidTransferMethod,
     RecommendedTransferMethod,
 } from './network-types.js';
+
+// Dynamic Topology State (for type-accumulating chain)
+export type {
+    TopologyState,
+    EmptyTopology,
+    HostState,
+    AddHost,
+    AddNode,
+    MarkUnavailable,
+    HasHost,
+    IsAvailable,
+    HasEdge,
+    HostPlatform,
+    KnownHosts,
+    RequireAvailable,
+    RequireKnownOrNew,
+    LxcNodeId,
+    DockerNodeId,
+} from './topology-state.js';
diff --git a/packages/core/topology/src/topology-state.ts b/packages/core/topology/src/topology-state.ts
new file mode 100644
index 0000000..8efc67c
--- /dev/null
+++ b/packages/core/topology/src/topology-state.ts
@@ -0,0 +1,238 @@
+/**
+ * Topology State - Dynamic Type Accumulation
+ *
+ * This module defines the type-level representation of infrastructure topology
+ * that accumulates through fluent API operations.
+ *
+ * @example
+ * ```typescript
+ * // Types accumulate as operations happen (invisible to user)
+ * const chain = mset()     // TopologyState = EmptyTopology
+ *     .ssh('server-1')    // TopologyState now includes 'server-1'
+ *     .ssh('server-2')    // TopologyState now includes path through both
+ *     .pct(100);           // TopologyState now includes 'proxmox-2:lxc:100'
+ *
+ * // User just writes this - types work in the background
+ * await mset().ssh('host').exec('uptime');
+ * ```
+ */
+
+// =============================================================================
+// Core State Types
+// =============================================================================
+
+/**
+ * Represents a known host in the topology.
+ */
+export interface HostState {
+    /** Platform of the host (e.g., 'linux', 'freebsd', 'windows') */
+    readonly platform: string;
+    /** Parent host if created by/on another host */
+    readonly parent?: string;
+    /** Whether the host is currently available (false after destruction) */
+    readonly available: boolean;
+}
+
+/**
+ * Compile-time representation of known infrastructure topology.
+ * This accumulates through operations and enables type-safe validation.
+ */
+export interface TopologyState {
+    /** Known hosts and their properties */
+    readonly hosts: Readonly<Record<string, HostState>>;
+
+    /**
+     * Proven connectivity edges.
+     * Each tuple [A, B] means "we successfully connected from A to B".
+     */
+    readonly edges: ReadonlyArray<readonly [string, string]>;
+
+    /** Current path from origin to position */
+    readonly path: ReadonlyArray<string>;
+
+    /** Current host ID (where we are now) */
+    readonly currentHost: string;
+
+    /** Current platform (for PlatGrant inference) */
+    readonly currentPlatform: string;
+}
+
+/**
+ * The initial topology state before any operations.
+ * Used as the default type parameter for FluentChainBuilder.
+ */
+export interface EmptyTopology extends TopologyState {
+    readonly hosts: {};
+    readonly edges: readonly [];
+    readonly path: readonly ['local'];
+    readonly currentHost: 'local';
+    readonly currentPlatform: 'unknown';
+}
+
+// =============================================================================
+// Type-Level State Transformations
+// =============================================================================
+
+/**
+ * Add a host to the topology state.
+ * Called when SSH connects to a new host.
+ *
+ * @template T - Current topology state
+ * @template H - Host ID being added
+ * @template Platform - Platform of the host (default: 'linux')
+ */
+export type AddHost<
+    T extends TopologyState,
+    H extends string,
+    Platform extends string = 'linux'
+> = {
+    readonly hosts: T['hosts'] & {
+        readonly [K in H]: {
+            readonly platform: Platform;
+            readonly available: true;
+        };
+    };
+    readonly edges: readonly [...T['edges'], readonly [T['currentHost'], H]];
+    readonly path: readonly [...T['path'], H];
+    readonly currentHost: H;
+    readonly currentPlatform: Platform;
+};
+
+/**
+ * Add a child node to the topology state.
+ * Called when entering LXC, Docker container, etc.
+ *
+ * @template T - Current topology state
+ * @template NodeId - Full node ID (e.g., 'proxmox-1:lxc:100')
+ * @template Platform - Platform of the node (default: 'linux')
+ */
+export type AddNode<
+    T extends TopologyState,
+    NodeId extends string,
+    Platform extends string = 'linux'
+> = {
+    readonly hosts: T['hosts'] & {
+        readonly [K in NodeId]: {
+            readonly platform: Platform;
+            readonly parent: T['currentHost'];
+            readonly available: true;
+        };
+    };
+    readonly edges: readonly [...T['edges'], readonly [T['currentHost'], NodeId]];
+    readonly path: readonly [...T['path'], NodeId];
+    readonly currentHost: NodeId;
+    readonly currentPlatform: Platform;
+};
+
+/**
+ * Mark a host as unavailable (after destruction).
+ * Does NOT remove from topology - enables immutable history.
+ *
+ * @template T - Current topology state
+ * @template H - Host ID to mark unavailable
+ */
+export type MarkUnavailable<
+    T extends TopologyState,
+    H extends keyof T['hosts']
+> = {
+    readonly hosts: {
+        readonly [K in keyof T['hosts']]: K extends H
+        ? Omit<T['hosts'][K], 'available'> & { readonly available: false }
+        : T['hosts'][K];
+    };
+    readonly edges: T['edges'];
+    readonly path: T['path'];
+    readonly currentHost: T['currentHost'];
+    readonly currentPlatform: T['currentPlatform'];
+};
+
+// =============================================================================
+// Type-Level Queries
+// =============================================================================
+
+/**
+ * Check if a host exists in the topology.
+ */
+export type HasHost<
+    T extends TopologyState,
+    H extends string
+> = H extends keyof T['hosts'] ? true : false;
+
+/**
+ * Check if a host is available (not destroyed).
+ */
+export type IsAvailable<
+    T extends TopologyState,
+    H extends string
+> = H extends keyof T['hosts']
+    ? T['hosts'][H]['available'] extends true
+    ? true
+    : false
+    : false;
+
+/**
+ * Check if two hosts have a proven connection edge.
+ * Returns true if we've successfully connected from A to B.
+ */
+export type HasEdge<
+    T extends TopologyState,
+    A extends string,
+    B extends string
+> = readonly [A, B] extends T['edges'][number] ? true : false;
+
+/**
+ * Get the platform of a host.
+ */
+export type HostPlatform<
+    T extends TopologyState,
+    H extends string
+> = H extends keyof T['hosts']
+    ? T['hosts'][H]['platform']
+    : 'unknown';
+
+/**
+ * Get all known host IDs from the topology.
+ */
+export type KnownHosts<T extends TopologyState> = keyof T['hosts'];
+
+// =============================================================================
+// Validation Types
+// =============================================================================
+
+/**
+ * Require a host to be available before targeting it.
+ * Returns H if available, never if not (causing compile error).
+ */
+export type RequireAvailable<
+    T extends TopologyState,
+    H extends string
+> = IsAvailable<T, H> extends true ? H : never;
+
+/**
+ * Require a host to exist in the topology.
+ * Returns H if known, or allows any string (for discovery).
+ */
+export type RequireKnownOrNew<
+    T extends TopologyState,
+    H extends string
+> = H extends keyof T['hosts'] ? H : H;  // Always allow - SSH discovers new hosts
+
+// =============================================================================
+// Utility: Create Node IDs
+// =============================================================================
+
+/**
+ * Generate a node ID for an LXC container.
+ */
+export type LxcNodeId<
+    Parent extends string,
+    Vmid extends number
+> = `${Parent}:lxc:${Vmid}`;
+
+/**
+ * Generate a node ID for a Docker container.
+ */
+export type DockerNodeId<
+    Parent extends string,
```

</details>

---

### Commit: `0695b0c`

**Message**: docs: update network topology documentation with implementation status

```
Author: Shadow Runner
Date: Mon Jan 5 13:45:14 2026 -0700

docs: update network topology documentation with implementation status

Updated 17-network-topology-reachability-design.md:
- Changed status from 'Design Proposal' to 'Partially Implemented'
- Added Implementation Status section with commit references
- Listed completed phases (A, B, C) and remaining work (D, E, F, G)
- Added build status verification

Documentation now accurately reflects:
- What has been implemented (commits 98423c2, 6ad325a, c89c0c9, ff784a7)
- What remains (executor integration, provider requirements, migration, tests)
- Build verification (55 packages)


 .../17-network-topology-reachability-design.md     | 40 +++++++++++++++++++++-
 1 file changed, 39 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
index d2e55c6..fdb62ec 100644
--- a/docs/research/17-network-topology-reachability-design.md
+++ b/docs/research/17-network-topology-reachability-design.md
@@ -3,11 +3,49 @@
 > **Making Invalid States Unrepresentable: Extending the Grant System to Network Semantics**
 
 **Date**: 2026-01-05  
-**Status**: Design Proposal  
+**Status**: Partially Implemented  
 **Authors**: Derived from Silent Failures Remediation Case Study
 
 ---
 
+## Implementation Status
+
+> **Last Updated**: 2026-01-05 13:45 UTC
+
+### Completed (Committed)
+
+| Phase | Commit | Package | Description |
+|-------|--------|---------|-------------|
+| **Foundation** | `98423c2` | `@mset/types` | `NetworkTypes`, `NetworkCapabilityRegistry` interfaces |
+| **NetGrant** | `98423c2` | `@mset/grants` | `NetGrant<N>` type, `netGrant()` factory, introspection |
+| **Reachability** | `98423c2` | `@mset/topology` | `ReachabilityGraph`, `buildReachabilityGraph()` |
+| **Connectivity** | `6ad325a` | `@mset/provider-long-running` | `checkTransferConnectivity()` |
+| **Error Patterns** | `6ad325a` | `@mset/middleware-errors` | `SSH_DIRECT_UNREACHABLE` |
+| **Tailscale Example** | `6ad325a` | `@mset/provider-tailscale` | Module augmentation example |
+| **Contrib Exports** | `98423c2` | `@mset/contrib` | Re-exports for provider authors |
+| **Type Schema** | `c89c0c9` | `@mset/topology` | `TopologySchema`, `HostSchema`, network type utilities |
+| **TypedChainBuilder** | `c89c0c9` | `@mset/client-fluent` | `typedMset<T>()`, compile-time validation |
+| **Example** | `ff784a7` | `examples/` | `topology-compile-time-example.ts` |
+
+### Remaining Work
+
+| Phase | Package | Description |
+|-------|---------|-------------|
+| **Executor Integration** | `@mset/executor` | Add `topology` to `ExecutorOptions`, pre-flight checks |
+| **Provider Requirements** | Various | Providers declare `netGrant` requirements |
+| **Full Migration** | `examples/`, runbooks | Convert existing code to `typedMset<T>()` |
+| **Tests** | Various | Type-level tests, integration tests |
+| **Docs** | `docs/` | Migration guide, API reference |
+
+### Build Status
+
+```
+✅ All 55 packages build successfully
+✅ Pre-commit hooks pass
+```
+
+---
+
 ## Executive Summary
 
 During case study re-runs following P0/P1 silent failure remediation, we discovered a critical architectural gap: **the type system does not prevent operations that are logically impossible due to network topology**. Specifically, rsync/SCP transfers between hosts that cannot directly reach each other were silently failing.
```

</details>

---

### Commit: `ff784a7`

**Message**: feat: add compile-time topology example

```
Author: Shadow Runner
Date: Mon Jan 5 13:34:05 2026 -0700

feat: add compile-time topology example

Added examples/topology-compile-time-example.ts demonstrating:
- TopologySchema definition with hosts and networks
- Tailscale network augmentation import
- Valid operations (http on Tailscale, rsync on LAN)
- Commented invalid operations showing compile errors
- Type-level computation explanations

Updated task.md with Phase 10 progress.


 examples/topology-compile-time-example.ts | 191 ++++++++++++++++++++++++++++++
 1 file changed, 191 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/topology-compile-time-example.ts b/examples/topology-compile-time-example.ts
new file mode 100644
index 0000000..98f9547
--- /dev/null
+++ b/examples/topology-compile-time-example.ts
@@ -0,0 +1,191 @@
+/**
+ * Topology Compile-Time Safety Example
+ *
+ * This example demonstrates how the type system prevents invalid
+ * network operations at compile time.
+ *
+ * Run: npx tsx examples/topology-compile-time-example.ts
+ */
+
+import { typedMset } from '@mset/client-fluent';
+import type { TopologySchema } from '@mset/topology';
+
+// Import Tailscale provider to register the 'tailscale' network type
+// This adds 'tailscale' to NetworkTypes via module augmentation
+import '@mset/provider-tailscale';
+
+// =============================================================================
+// 1. Define Your Topology
+// =============================================================================
+
+/**
+ * Example topology representing a home lab with:
+ * - Proxmox hosts connected via Tailscale (directSSH: false)
+ * - Office servers connected via LAN (directSSH: true)
+ */
+interface MyHomeLabTopology extends TopologySchema {
+    hosts: {
+        // Proxmox hosts on Tailscale - NO direct SSH
+        'server-1': { networks: readonly ['home-tailnet'] };
+        'server-2': { networks: readonly ['home-tailnet'] };
+        'server-3': { networks: readonly ['home-tailnet'] };
+
+        // Office servers on LAN - HAVE direct SSH
+        'office-server-1': { networks: readonly ['office-lan'] };
+        'office-server-2': { networks: readonly ['office-lan'] };
+    };
+    networks: {
+        // Tailscale may use DERP relay - not reliable for large transfers
+        'home-tailnet': { type: 'tailscale' };
+
+        // LAN has full direct connectivity
+        'office-lan': { type: 'lan' };
+    };
+}
+
+// =============================================================================
+// 2. Valid Operations (Compile Successfully)
+// =============================================================================
+
+async function validOperations() {
+    console.log('=== Valid Operations ===\n');
+
+    // HTTP transfer on Tailscale - WORKS
+    // Tailscale supports directTCP, so HTTP transfers are reliable
+    console.log('1. HTTP transfer on Tailscale (OK)');
+    await typedMset<MyHomeLabTopology>()
+        .ssh('server-1')
+        .transfer({
+            dest: 'server-2',
+            source: '/tmp/file.tar',
+            destPath: '/tmp/file.tar',
+            method: 'http',  // ✅ Compiles - HTTP works on Tailscale
+        });
+
+    // Auto transfer on Tailscale - WORKS
+    // System picks appropriate method based on capabilities
+    console.log('2. Auto transfer on Tailscale (OK)');
+    await typedMset<MyHomeLabTopology>()
+        .ssh('server-1')
+        .transfer({
+            dest: 'server-2',
+            source: '/tmp/file.tar',
+            destPath: '/tmp/file.tar',
+            method: 'auto',  // ✅ Compiles - auto always available
+        });
+
+    // rsync on LAN - WORKS
+    // LAN has directSSH: true
+    console.log('3. rsync on LAN (OK)');
+    await typedMset<MyHomeLabTopology>()
+        .ssh('office-server-1')
+        .transfer({
+            dest: 'office-server-2',
+            source: '/tmp/file.tar',
+            destPath: '/tmp/file.tar',
+            method: 'rsync',  // ✅ Compiles - LAN has directSSH
+        });
+
+    console.log('\n✅ All valid operations would compile and run successfully!\n');
+}
+
+// =============================================================================
+// 3. Invalid Operations (Compile Errors)
+// =============================================================================
+
+/*
+ * UNCOMMENT THE CODE BELOW TO SEE COMPILE-TIME ERRORS
+ *
+ * These operations are INVALID because:
+ * - Tailscale has directSSH: false
+ * - rsync and scp require directSSH: true
+ *
+ * The type system prevents these at compile time!
+ */
+
+// async function invalidOperations() {
+//     // ❌ COMPILE ERROR: rsync on Tailscale
+//     // Type error: Argument of type '"rsync"' is not assignable to parameter of type 'never'
+//     await typedMset<MyHomeLabTopology>()
+//         .ssh('server-1')
+//         .transfer({
+//             dest: 'server-2',
+//             source: '/tmp/file.tar',
+//             destPath: '/tmp/file.tar',
+//             method: 'rsync',  // ❌ ERROR: 'rsync' requires directSSH
+//         });
+
+//     // ❌ COMPILE ERROR: scp on Tailscale
+//     await typedMset<MyHomeLabTopology>()
+//         .ssh('server-2')
+//         .transfer({
+//             dest: 'server-3',
+//             source: '/tmp/file.tar',
+//             destPath: '/tmp/file.tar',
+//             method: 'scp',  // ❌ ERROR: 'scp' requires directSSH
+//         });
+// }
+
+// =============================================================================
+// 4. Type-Level Verification
+// =============================================================================
+
+/**
+ * These type aliases demonstrate the compile-time computation:
+ */
+import type { CanDirectSSH, ValidTransferMethod, NetworkBetween } from '@mset/topology';
+
+// Network between proxmox hosts is 'tailscale'
+type NetworkP1P2 = NetworkBetween<MyHomeLabTopology, 'server-1', 'server-2'>;
+// Result: 'tailscale'
+
+// Can proxmox hosts SSH directly? NO
+type CanP1P2SSH = CanDirectSSH<MyHomeLabTopology, 'server-1', 'server-2'>;
+// Result: false
+
+// Is rsync valid between proxmox hosts? NO (becomes 'never')
+type RsyncValid = ValidTransferMethod<MyHomeLabTopology, 'server-1', 'server-2', 'rsync'>;
+// Result: never
+
+// Is http valid between proxmox hosts? YES
+type HttpValid = ValidTransferMethod<MyHomeLabTopology, 'server-1', 'server-2', 'http'>;
+// Result: 'http'
+
+// Can office servers SSH directly? YES
+type CanOfficeSsh = CanDirectSSH<MyHomeLabTopology, 'office-server-1', 'office-server-2'>;
+// Result: true
+
+// Is rsync valid between office servers? YES
+type OfficeRsyncValid = ValidTransferMethod<MyHomeLabTopology, 'office-server-1', 'office-server-2', 'rsync'>;
+// Result: 'rsync'
+
+// =============================================================================
+// Main
+// =============================================================================
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║         Topology Compile-Time Safety Demonstration            ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    console.log('This example shows how typedMset<T>() provides compile-time');
+    console.log('validation of network operations based on your topology.\n');
+
+    console.log('Key insight:');
+    console.log('  - Tailscale network has directSSH: false');
+    console.log('  - rsync/scp require directSSH: true');
+    console.log('  - Attempting rsync on Tailscale = COMPILE ERROR\n');
+
+    await validOperations();
+
+    console.log('Try uncommenting the invalidOperations() function to see');
+    console.log('compile errors for rsync on Tailscale networks.\n');
+
+    console.log('Type-level computations:');
+    console.log('  NetworkBetween<Topology, "server-1", "server-2"> = tailscale');
+    console.log('  CanDirectSSH<Topology, "server-1", "server-2"> = false');
+    console.log('  ValidTransferMethod<..., "rsync"> = never (BLOCKED!)');
+    console.log('  ValidTransferMethod<..., "http"> = "http" (OK)');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `c89c0c9`

**Message**: feat: add compile-time topology safety (Phase B+C)

```
Author: Shadow Runner
Date: Mon Jan 5 13:30:20 2026 -0700

feat: add compile-time topology safety (Phase B+C)

Phase B: Type-Level Schema (@mset/topology)
- Added schema.ts (TopologySchema, HostSchema, NetworkSchema)
- Added network-types.ts (SharedNetworks, CanDirectSSH, ValidTransferMethod)
- Type-level computation of network capabilities between hosts

Phase C: TypedChainBuilder (@mset/client-fluent)
- Added typed-chain.ts (TypedChainBuilder interface)
- Added typed-mset.ts (typedMset<T>() entry point)
- Transfer methods constrained by network capabilities
- 'rsync'/'scp' require directSSH=true at compile time
- 'http'/'auto' always available

typedMset<MyTopology>() enables:
- Compile-time validation of transfer methods
- Host position tracked as type parameter
- Network between hosts computed from topology schema
- Invalid operations become 'never' type = compile error


 packages/client/client-fluent/src/index.ts       |  30 +-
 packages/client/client-fluent/src/typed-chain.ts | 228 ++++++++++++++++
 packages/client/client-fluent/src/typed-mset.ts  | 331 +++++++++++++++++++++++
 packages/core/topology/src/index.ts              |  31 ++-
 packages/core/topology/src/network-types.ts      | 206 ++++++++++++++
 packages/core/topology/src/schema.ts             |  81 ++++++
 6 files changed, 901 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index a54c370..af02a61 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -1,20 +1,28 @@
 /**
  * @mset/client-fluent - Public API
- * 
+ *
  * DX-focused fluent API for infrastructure workflows.
  * Use this for quick prototyping and troubleshooting.
- * 
+ *
  * @example
  * import { mset, unwrap } from '@mset/client-fluent';
- * 
+ *
  * // Quick prototyping with trace enabled
  * const result = await mset({ trace: true })
  *     .vault()
  *     .ssh('gateway', { keySecret: 'SSH_KEY' })
  *     .exec('uptime');
- * 
+ *
  * // Generate explicit code for production
  * console.log(unwrap(result));
+ *
+ * @example
+ * // Compile-time topology safety
+ * import { typedMset } from '@mset/client-fluent';
+ *
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({ dest: 'server-2', method: 'http' });
  */
 
 export {
@@ -66,3 +74,17 @@ export type {
     UseProviderOptions,
 } from './use-providers.js';
 export { createProviderProxy, detectConflicts } from './use-providers.js';
+
+// =============================================================================
+// Typed Chain Builder (Compile-Time Topology Safety)
+// =============================================================================
+
+export { typedMset } from './typed-mset.js';
+export type { TypedMsetOptions } from './typed-mset.js';
+export type {
+    TypedChainBuilder,
+    TypedTransferOptions,
+    TypedTransferResult,
+    TypedTransferThenable,
+    AvailableTransferMethods,
+} from './typed-chain.js';
diff --git a/packages/client/client-fluent/src/typed-chain.ts b/packages/client/client-fluent/src/typed-chain.ts
new file mode 100644
index 0000000..dc244d1
--- /dev/null
+++ b/packages/client/client-fluent/src/typed-chain.ts
@@ -0,0 +1,228 @@
+/**
+ * TypedChainBuilder - Compile-Time Topology-Aware Chain Builder
+ *
+ * This interface extends the standard chain builder with topology awareness,
+ * enabling compile-time validation of network operations.
+ *
+ * The chain carries three type parameters:
+ * - T: The topology schema (hosts and networks)
+ * - Host: The current host position in the topology
+ * - G: Accumulated grants
+ *
+ * @example
+ * ```typescript
+ * interface MyTopology extends TopologySchema {
+ *     hosts: {
+ *         'server-1': { networks: ['tailnet'] };
+ *         'server-2': { networks: ['tailnet'] };
+ *     };
+ *     networks: {
+ *         'tailnet': { type: 'tailscale' };
+ *     };
+ * }
+ *
+ * // This compiles
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({ dest: 'server-2', method: 'http' });
+ *
+ * // This is a COMPILE ERROR
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({ dest: 'server-2', method: 'rsync' });
+ *     //                             ^^^^^^^^^^^^^^^^
+ *     //                             Error: 'rsync' not assignable to 'http' | 'auto'
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+import type {
+    TopologySchema,
+    DefaultTopology,
+    HostIds,
+    ValidTransferMethod,
+    TransferMethodType,
+} from '@mset/topology';
+import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord } from './chain-builder.js';
+
+// =============================================================================
+// Typed Transfer Options
+// =============================================================================
+
+/**
+ * Options for typed transfer operation.
+ * The method is constrained by network capabilities.
+ */
+export interface TypedTransferOptions<
+    T extends TopologySchema,
+    Source extends HostIds<T> | 'local',
+    Dest extends HostIds<T>,
+    M extends TransferMethodType = 'auto'
+> {
+    /** Source file path on current host */
+    source: string;
+
+    /** Destination host (must be in topology) */
+    dest: Dest;
+
+    /** Destination file path */
+    destPath: string;
+
+    /**
+     * Transfer method.
+     * 'rsync' and 'scp' are ONLY available if directSSH is true.
+     * 'http' and 'auto' are always available.
+     */
+    method?: ValidTransferMethod<T, Source, Dest, M>;
+
+    /** Timeout in milliseconds */
+    timeoutMs?: number;
+}
+
+/**
+ * Result of transfer - only available if method is valid.
+ */
+export interface TypedTransferResult {
+    ok: boolean;
+    bytesTransferred: number;
+    elapsedMs: number;
+    method: TransferMethodType;
+    error?: string;
+}
+
+// =============================================================================
+// Typed Chain Builder Interface
+// =============================================================================
+
+/**
+ * A thenable that resolves to transfer result.
+ */
+export interface TypedTransferThenable extends PromiseLike<TypedTransferResult> {
+    /** Block until transfer completes */
+    then<TResult1 = TypedTransferResult, TResult2 = never>(
+        onfulfilled?: ((value: TypedTransferResult) => TResult1 | PromiseLike<TResult1>) | undefined | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
+    ): PromiseLike<TResult1 | TResult2>;
+}
+
+/**
+ * TypedChainBuilder - Chain builder with compile-time topology awareness.
+ *
+ * @template T - The topology schema
+ * @template Host - Current host position ('local' initially, then specific hosts)
+ * @template G - Accumulated grants
+ */
+export interface TypedChainBuilder<
+    T extends TopologySchema = DefaultTopology,
+    Host extends HostIds<T> | 'local' = 'local',
+    G extends Grant = never
+> extends PromiseLike<ChainContext> {
+
+    // =========================================================================
+    // Navigation Methods (Update Host Type Parameter)
+    // =========================================================================
+
+    /**
+     * SSH to a host in the topology.
+     * Updates the Host type parameter to track position.
+     */
+    ssh<H extends HostIds<T> & string>(
+        host: H,
+        options?: { user?: string; keySecret?: string }
+    ): TypedChainBuilder<T, H, G>;
+
+    /**
+     * Enter an LXC container.
+     */
+    pct(
+        vmid: number,
+        options?: Record<string, unknown>
+    ): TypedChainBuilder<T, Host, G>;
+
+    /**
+     * Enter a Docker container.
+     */
+    docker(
+        container: string,
+        options?: { runtime?: 'docker' | 'podman' }
+    ): TypedChainBuilder<T, Host, G>;
+
+    // =========================================================================
+    // Execution Methods
+    // =========================================================================
+
+    /**
+     * Execute a command at current position.
+     */
+    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;
+
+    // =========================================================================
+    // Transfer Methods (Topology-Constrained)
+    // =========================================================================
+
+    /**
+     * Transfer a file to another host.
+     *
+     * The `method` option is type-constrained:
+     * - 'rsync' and 'scp' require directSSH between hosts
+     * - 'http' and 'auto' are always available
+     *
+     * If you specify 'rsync' on a network without directSSH,
+     * you get a compile-time error.
+     */
+    transfer<
+        Dest extends HostIds<T> & string,
+        M extends TransferMethodType = 'auto'
+    >(
+        options: TypedTransferOptions<T, Host, Dest, M>
+    ): ValidTransferMethod<T, Host, Dest, M> extends never
+        ? never  // COMPILE ERROR: Method not available
+        : TypedTransferThenable;
+
+    // =========================================================================
+    // Utility Methods
+    // =========================================================================
+
+    /**
+     * Get the topology schema.
+     */
+    getTopology(): T;
+
+    /**
+     * Get current host position.
+     */
+    getCurrentHost(): Host;
+
+    /**
+     * Get execution history.
+     */
+    getHistory(): readonly MsetTraceRecord[];
+
+    // =========================================================================
+    // Thenable Interface
+    // =========================================================================
+
+    then<TResult1 = ChainContext, TResult2 = never>(
+        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | undefined | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
+    ): PromiseLike<TResult1 | TResult2>;
+}
+
+// =============================================================================
+// Available Methods Type Helper
+// =============================================================================
+
+/**
+ * Get the transfer methods available between two hosts.
+ * Useful for documentation and runtime checks.
+ */
+export type AvailableTransferMethods<
+    T extends TopologySchema,
+    Source extends HostIds<T> | 'local',
+    Dest extends HostIds<T>
+> = {
+    rsync: ValidTransferMethod<T, Source, Dest, 'rsync'> extends never ? false : true;
+    scp: ValidTransferMethod<T, Source, Dest, 'scp'> extends never ? false : true;
+    http: true;  // Always available
+    auto: true;  // Always available
+};
diff --git a/packages/client/client-fluent/src/typed-mset.ts b/packages/client/client-fluent/src/typed-mset.ts
new file mode 100644
index 0000000..73386f8
--- /dev/null
+++ b/packages/client/client-fluent/src/typed-mset.ts
@@ -0,0 +1,331 @@
+/**
+ * typedMset - Topology-Aware Entry Point
+ *
+ * This is the typed version of mset() that provides compile-time
+ * validation of network operations based on your topology schema.
+ *
+ * @example
+ * ```typescript
+ * // 1. Define your topology
+ * interface MyTopology extends TopologySchema {
+ *     hosts: {
+ *         'server-1': { networks: ['home-tailnet'] };
+ *         'server-2': { networks: ['home-tailnet'] };
+ *         'office-server': { networks: ['office-lan'] };
+ *     };
+ *     networks: {
+ *         'home-tailnet': { type: 'tailscale' };
+ *         'office-lan': { type: 'lan' };
+ *     };
+ * }
+ *
+ * // 2. Use typedMset with your topology
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({
+ *         dest: 'server-2',
+ *         source: '/tmp/file',
+ *         destPath: '/tmp/file',
+ *         method: 'http',  // OK: http works on Tailscale
+ *     });
+ *
+ * // 3. Compile error if method unavailable
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({
+ *         dest: 'server-2',
+ *         method: 'rsync',  // ERROR: Tailscale doesn't have directSSH
+ *     });
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+import type {
+    TopologySchema,
+    DefaultTopology,
+    HostIds,
+    ValidTransferMethod,
+    TransferMethodType,
+    buildReachabilityGraph,
+    NetworkTopologyConfig,
+    ReachabilityGraph,
+} from '@mset/topology';
+import type {
+    TypedChainBuilder,
+    TypedTransferOptions,
+    TypedTransferResult,
+} from './typed-chain.js';
+import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord, MsetOptions } from './chain-builder.js';
+
+// =============================================================================
+// TypedMset Options
+// =============================================================================
+
+/**
+ * Options for typedMset entry point.
+ */
+export interface TypedMsetOptions<T extends TopologySchema = DefaultTopology> extends MsetOptions {
+    /**
+     * Runtime topology configuration for reachability checks.
+     * This is used at runtime to validate connectivity.
+     */
+    topologyConfig?: NetworkTopologyConfig;
+}
+
+// =============================================================================
+// TypedFluentChainBuilder Implementation
+// =============================================================================
+
+/**
+ * Implementation of TypedChainBuilder.
+ * Wraps FluentChainBuilder and adds compile-time topology checks.
+ */
+class TypedFluentChainBuilderImpl<
+    T extends TopologySchema,
+    Host extends HostIds<T> | 'local',
+    G extends Grant
+> implements TypedChainBuilder<T, Host, G> {
+    private readonly _topology: T;
+    private readonly _currentHost: Host;
+    private readonly _options: TypedMsetOptions<T>;
+    private readonly _reachability: ReachabilityGraph | null;
+    private readonly _traceRecords: MsetTraceRecord[];
+
+    // Placeholder chain - in reality this would wrap FluentChainBuilder
+    private readonly _chain: unknown[];
+
+    constructor(
+        topology: T,
+        currentHost: Host,
+        options: TypedMsetOptions<T>,
+        reachability: ReachabilityGraph | null,
+        chain: unknown[] = [],
+        traceRecords: MsetTraceRecord[] = []
+    ) {
+        this._topology = topology;
+        this._currentHost = currentHost;
+        this._options = options;
+        this._reachability = reachability;
+        this._chain = chain;
+        this._traceRecords = traceRecords;
+    }
+
+    // =========================================================================
+    // Navigation Methods
+    // =========================================================================
+
+    ssh<H extends HostIds<T> & string>(
+        host: H,
+        _options?: { user?: string; keySecret?: string }
+    ): TypedChainBuilder<T, H, G> {
+        this._traceRecords.push({
+            operation: 'ssh.connect',
+            providerName: 'ssh',
+            method: 'ssh',
+            args: [host, _options],
+            timestamp: Date.now(),
+        });
+
+        return new TypedFluentChainBuilderImpl<T, H, G>(
+            this._topology,
+            host,
+            this._options,
+            this._reachability,
+            [...this._chain, { type: 'ssh', host }],
+            this._traceRecords
+        );
+    }
+
+    pct(
+        vmid: number,
+        options?: Record<string, unknown>
+    ): TypedChainBuilder<T, Host, G> {
+        this._traceRecords.push({
+            operation: 'pct.enter',
+            providerName: 'pct',
+            method: 'pct',
+            args: [vmid, options],
+            timestamp: Date.now(),
+        });
+
+        return new TypedFluentChainBuilderImpl<T, Host, G>(
+            this._topology,
+            this._currentHost,
+            this._options,
+            this._reachability,
+            [...this._chain, { type: 'pct', vmid }],
+            this._traceRecords
+        );
+    }
+
+    docker(
+        container: string,
+        options?: { runtime?: 'docker' | 'podman' }
+    ): TypedChainBuilder<T, Host, G> {
+        this._traceRecords.push({
+            operation: 'docker.enter',
+            providerName: 'docker',
+            method: 'docker',
+            args: [container, options],
+            timestamp: Date.now(),
+        });
+
+        return new TypedFluentChainBuilderImpl<T, Host, G>(
+            this._topology,
+            this._currentHost,
+            this._options,
+            this._reachability,
+            [...this._chain, { type: 'docker', container }],
+            this._traceRecords
+        );
+    }
+
+    // =========================================================================
+    // Execution
+    // =========================================================================
+
+    async exec(command: string, _options?: ExecOptions): Promise<ChainExecResult> {
+        this._traceRecords.push({
+            operation: 'exec.run',
+            providerName: 'exec',
+            method: 'exec',
+            args: [command, _options],
+            timestamp: Date.now(),
+        });
+
+        // In full implementation, this would call the real executor
+        // For now, return a placeholder
+        throw new Error('TypedChainBuilder.exec() not yet fully implemented - use mset() for now');
+    }
+
+    // =========================================================================
+    // Transfer (Topology-Constrained)
+    // =========================================================================
+
+    transfer<
```

</details>

---

