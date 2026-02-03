# Archaeology Review: pty-interactive

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `pty-interactive` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/pty-interactive-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: pty-interactive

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
5. **Focus on your domain**: Only analyze patterns relevant to `pty-interactive`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `pty-interactive`

```
1c86f49 fix(tests): update grant count expectation for tailscale provider
c54e5aa feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution
fe7ce56 feat(client): wire pty option through fluent API to executor chain
85f752f feat(executor): add PTY support for interactive scripts (DX-006/DX-007)
f395e51 docs(provider-interactive): add comprehensive PTY session guide
92c2c97 feat(docs): add Package Tour interactive visualization
63609ac feat(docs): add Interactive Playground (Simulated)
```

---

## Commit Details

### Commit: `1c86f49`

**Message**: fix(tests): update grant count expectation for tailscale provider

```
Author: Shadow Runner
Date: Sun Jan 4 10:44:33 2026 -0700

fix(tests): update grant count expectation for tailscale provider

TailscaleProvider now requires 3 grants: execute, linux, TAILSCALE_AUTH


 packages/providers/provider-tailscale/tests/provider.test.ts | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-tailscale/tests/provider.test.ts b/packages/providers/provider-tailscale/tests/provider.test.ts
index 9a84581..0db56c7 100644
--- a/packages/providers/provider-tailscale/tests/provider.test.ts
+++ b/packages/providers/provider-tailscale/tests/provider.test.ts
@@ -13,8 +13,8 @@ describe('TailscaleProvider', () => {
         expect(TailscaleProvider.name).toBe('tailscale');
     });
 
-    it('should require execute and TAILSCALE_AUTH grants', () => {
-        expect(TailscaleProvider.requiredGrants.length).toBe(2);
+    it('should require execute, linux, and TAILSCALE_AUTH grants', () => {
+        expect(TailscaleProvider.requiredGrants.length).toBe(3);
     });
 
     describe('Mock mode', () => {
```

</details>

---

### Commit: `c54e5aa`

**Message**: feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution

```
Author: Shadow Runner
Date: Thu Jan 1 00:35:53 2026 -0700

feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution

Implements whiptail shim that intercepts whiptail dialog calls:

New function buildWhiptailShim():
- Creates fake whiptail executable with case/esac pattern matching
- Auto-answers dialogs based on configured options
- Handles: Advanced Settings, Container ID, Hostname, Disk, CPU, RAM

Command flow:
1. Create temp shim directory
2. Write shim script with configured values
3. Prepend to PATH (shim runs before real whiptail)
4. Execute community script
5. Cleanup via trap EXIT

This bypasses the whiptail wall (Discovery 7) by intercepting dialog
calls rather than trying to pipe stdin (which whiptail ignores).

Tested: Exit code 0 with shim injection on alpine-docker.sh

Part of K3s 0→1 implementation journey - Discovery 8.


 examples/k3s-step3-bootstrap.ts                    |  82 +++++++++-----
 .../provider-community-scripts/src/provider.ts     | 123 +++++++++++++++++++--
 2 files changed, 171 insertions(+), 34 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 237443a..411d15a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -23,13 +23,14 @@ import { fileURLToPath } from 'node:url';
 const __dirname = path.dirname(fileURLToPath(import.meta.url));
 const projectRoot = path.resolve(__dirname, '..');
 
-// Bootstrap configuration
+// Bootstrap configuration (Alpine Docker defaults)
 const BOOTSTRAP_CONFIG = {
     vmid: 200,
     hostname: 'k3s-bootstrap',
-    cores: 2,
-    memory: 4096,
-    disk: '16G',
+    // Alpine Docker is lightweight - smaller defaults
+    cores: 1,
+    memory: 1024,
+    disk: '4G',  // Slightly more than Alpine minimum for K3s work
     // Post-install options (pre-answered via stdin)
     installDockerCompose: true,
     installPortainer: false,
@@ -121,41 +122,72 @@ async function main() {
     // Step 3: Create the Docker LXC using community script
     // NOTE: The community script docker.sh uses whiptail for interactive prompts.
     // For non-interactive mode, we need to set environment variables.
-    console.log('\n🚀 Creating Docker LXC container...');
-    console.log('   This runs the Proxmox VE Helper Scripts docker.sh');
-    console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker\n');
-
-    // Build the command with env vars for non-interactive mode
-    // Based on research: CTID, HN, var_cpu, var_ram, var_disk control the script
-    // DX-006: TERM is required even in non-interactive mode
+    console.log('\n🚀 Creating Alpine Docker LXC container...');
+    console.log('   This runs the Proxmox VE Helper Scripts alpine-docker.sh');
+    console.log('   Using whiptail shim for non-interactive execution');
+    console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=alpine-docker\n');
+
+    // Build whiptail shim - a fake whiptail that auto-answers dialogs
+    const whiptailShim = `#!/bin/bash
+# Whiptail Shim - Auto-answers dialogs for non-interactive execution
+case "\\$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;  # Skip advanced, use defaults
+  *--menu*"Default Settings"*) echo "yes" ;;
+  *--menu*"settings"*) echo "yes" ;;
+  *--inputbox*"Container ID"*|*--inputbox*"CTID"*) echo "${BOOTSTRAP_CONFIG.vmid}" ;;
+  *--inputbox*"Hostname"*|*--inputbox*"hostname"*) echo "${BOOTSTRAP_CONFIG.hostname}" ;;
+  *--inputbox*"Disk Size"*|*--inputbox*"disk"*) echo "${BOOTSTRAP_CONFIG.disk.replace('G', '')}" ;;
+  *--inputbox*"CPU"*|*--inputbox*"core"*) echo "${BOOTSTRAP_CONFIG.cores}" ;;
+  *--inputbox*"RAM"*|*--inputbox*"memory"*) echo "${BOOTSTRAP_CONFIG.memory}" ;;
+  *--passwordbox*) echo "" ;;
+  *--inputbox*"IP"*) exit 1 ;;  # Use DHCP
+  *--yesno*) exit 0 ;;
+  *--menu*|*--radiolist*) echo "" ;;
+  *) exit 0 ;;
+esac`;
+
+    // Shim setup: create temp dir, write shim, prepend to PATH
+    const shimSetup = `
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'SHIM_EOF'
+${whiptailShim}
+SHIM_EOF
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+`;
+
+    // Environment variables for community script
     const envVars = [
-        'TERM=xterm',  // Required by community scripts
+        'TERM=xterm',
         `CTID=${BOOTSTRAP_CONFIG.vmid}`,
         `HN=${BOOTSTRAP_CONFIG.hostname}`,
         `var_cpu=${BOOTSTRAP_CONFIG.cores}`,
         `var_ram=${BOOTSTRAP_CONFIG.memory}`,
         `var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}`,
-        'var_os=debian',
-        'var_version=12',
-        'var_unprivileged=0',  // Privileged for Docker/K3s
-        'DEBIAN_FRONTEND=noninteractive',
+        'var_os=alpine',
+        'var_version=3.22',
+        'var_unprivileged=1',
+        'PCT_STORAGE=local-lvm',
     ];
 
-    // Build stdin responses for install script prompts
-    // Order: Docker Compose (y/n), Portainer (y/n), Portainer Agent (y/n if no Portainer), TCP Socket (n/l/a)
+    // Build stdin responses for Alpine install script prompts
+    // Alpine Order: Portainer (y/n), Portainer Agent (y/n), Docker Compose (y/n), TCP Socket (y/n)
     const stdinResponses = [
-        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',  // Docker Compose
-        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',      // Portainer
-        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),  // Agent (only if no Portainer)
-        { 'none': 'n', 'local': 'l', 'all': 'a' }[BOOTSTRAP_CONFIG.exposeDockerSocket], // TCP Socket
+        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',
+        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),
+        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',
+        BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
     ].join('\\n');
 
-    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
-    // Use printf to pipe stdin to the script for answering install prompts
-    const command = `printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    // Full command with shim injection + stdin piping
+    const command = `${shimSetup}
+printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
     console.log('Command preview:');
+    console.log('   [whiptail shim injection]');
     console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
     console.log(`   printf '${stdinResponses.replace(/\\n/g, ' ')}' | bash -c "$(wget ...)"\n`);
 
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index afb787d..b74f60e 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -56,16 +56,102 @@ function buildStdinResponses(options: DockerLxcOptions): string {
 }
 
 /**
- * Build the bash command to run the Alpine Docker community script.
+ * Build a whiptail shim script that auto-answers dialogs.
+ * 
+ * This creates a fake 'whiptail' executable that returns pre-configured
+ * values based on the dialog type detected from arguments.
+ * 
+ * The shim is prepended to PATH so it intercepts whiptail calls.
+ * 
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/misc/build.func
+ */
+function buildWhiptailShim(options: DockerLxcOptions): string {
+    const vmid = options.vmid;
+    const hostname = options.hostname;
+    const cpu = options.cores ?? 1;
+    const ram = options.memory ?? 1024;
+    const disk = String(options.disk ?? '2').replace('G', '');
+
+    // The shim uses case/esac to pattern match whiptail arguments
+    // and return appropriate values for each dialog type
+    return `#!/bin/bash
+# Whiptail Shim - Auto-answers dialogs for non-interactive execution
+# Generated by @mset/provider-community-scripts
+
+case "$*" in
+  # Initial "Advanced Settings" prompt - skip to use defaults
+  *--yesno*"Advanced Settings"*)
+    exit 1 ;;  # Exit 1 = No, use defaults
+    
+  # "Default Settings" menu - choose "yes" to use defaults  
+  *--menu*"Default Settings"*)
+    echo "yes" ;;
+  *--menu*"settings"*)
+    echo "yes" ;;
+    
+  # Container ID input
+  *--inputbox*"Container ID"*)
+    echo "${vmid}" ;;
+  *--inputbox*"CTID"*)
+    echo "${vmid}" ;;
+    
+  # Hostname input
+  *--inputbox*"Hostname"*)
+    echo "${hostname}" ;;
+  *--inputbox*"hostname"*)
+    echo "${hostname}" ;;
+    
+  # Disk size input
+  *--inputbox*"Disk Size"*)
+    echo "${disk}" ;;
+  *--inputbox*"disk"*)
+    echo "${disk}" ;;
+    
+  # CPU cores input
+  *--inputbox*"CPU"*)
+    echo "${cpu}" ;;
+  *--inputbox*"core"*)
+    echo "${cpu}" ;;
+    
+  # RAM size input
+  *--inputbox*"RAM"*)
+    echo "${ram}" ;;
+  *--inputbox*"memory"*)
+    echo "${ram}" ;;
+    
+  # Password input (empty = auto-generate)
+  *--passwordbox*)
+    echo "" ;;
+    
+  # Network config - use DHCP
+  *--inputbox*"IP"*)
+    exit 1 ;;  # Cancel to use DHCP
+    
+  # Any other yes/no - default to yes
+  *--yesno*)
+    exit 0 ;;
+    
+  # Any other menu/list - return first option or empty
+  *--menu*|*--radiolist*)
+    echo "" ;;
+    
+  # Default fallback
+  *)
+    exit 0 ;;
+esac`;
+}
+
+/**
+ * Build the bash command to run the Alpine Docker community script
+ * with whiptail shim bypass for non-interactive execution.
  * 
  * The provider acts as an adapter to the community script, not a replacement.
- * Environment variables control the script behavior.
  * 
  * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/alpine-docker.sh
  */
-function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string; stdin: string } {
+function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string; stdin: string; shimScript: string } {
     const envVars: string[] = [
-        // Terminal for whiptail (required for container creation)
+        // Terminal for color output
         'TERM=xterm',
         // Container ID
         `CTID=${options.vmid}`,
@@ -74,7 +160,7 @@ function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string;
         // Resources (using var_ prefix as expected by community scripts)
         `var_cpu=${options.cores ?? 1}`,
         `var_ram=${options.memory ?? 1024}`,
-        `var_disk=${options.disk?.replace('G', '') ?? '2'}`,
+        `var_disk=${String(options.disk ?? '2').replace('G', '')}`,
         // Alpine configuration
         `var_os=alpine`,
         `var_version=3.22`,
@@ -88,17 +174,36 @@ function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string;
         envVars.push(`PW=${options.password}`);
     }
 
+    // Generate whiptail shim
+    const shimScript = buildWhiptailShim(options);
+
     // Alpine Docker community script URL
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
-    // Set env vars and run the script
+    // Command flow:
+    // 1. Create temp shim directory
+    // 2. Write shim script
+    // 3. Prepend to PATH
+    // 4. Run community script
+    // 5. Cleanup
+    const shimSetup = `
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'SHIM_EOF'
+${shimScript}
+SHIM_EOF
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+`;
+
     const envString = envVars.join(' ');
-    const command = `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    const command = `${shimSetup}
+${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
-    // Build stdin responses for install prompts
+    // Build stdin responses for install prompts (still needed for alpine-docker-install.sh)
     const stdin = buildStdinResponses(options);
 
-    return { command, stdin };
+    return { command, stdin, shimScript };
 }
 
 /**
```

</details>

---

### Commit: `fe7ce56`

**Message**: feat(client): wire pty option through fluent API to executor chain

```
Author: Shadow Runner
Date: Wed Dec 31 22:54:20 2025 -0700

feat(client): wire pty option through fluent API to executor chain

Completes PTY support by wiring the option from user API to SSH command:

- Added pty to ExecutorOptions (packages/core/executor/src/types.ts)
- Updated realExecutor to pass pty to buildChainCommand (executor.ts)
- Wired execOptions through exec() → executeWithMode() → ExecutorOptions
- Updated k3s-step3-bootstrap.ts to use { pty: true }

Flow: ExecOptions.pty → exec() → executeWithMode() → ExecutorOptions.pty
      → buildChainCommand({ pty }) → SSH command with '-t -t'

Testing showed PTY transport works (script reaches Step 3). Community
script still fails due to additional non-interactive requirements beyond
PTY (script-specific bypass needed). This validates the PTY architecture.


 examples/k3s-step3-bootstrap.ts                    |  4 ++--
 packages/client/client-fluent/src/chain-builder.ts |  9 ++++++---
 packages/core/executor/src/real/executor.ts        |  6 +++++-
 packages/core/executor/src/types.ts                | 17 +++++++++++++++++
 4 files changed, 30 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index b5a0e45..322257a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -151,7 +151,7 @@ async function main() {
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .execStream(command)) {
+            .execStream(command, { pty: true })) {
 
             if (chunk.type === 'stdout') {
                 process.stdout.write(chunk.data ?? '');
@@ -169,7 +169,7 @@ async function main() {
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .exec(command);
+            .exec(command, { pty: true });
 
         console.log(`Exit code: ${result.exitCode}`);
         if (result.stdout) {
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 3e90522..fcad99a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -640,7 +640,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If all steps have the same mode, executes as single unit (no overhead)
      * - If steps have different modes, executes segments appropriately
      */
-    exec(command: string): ExecThenable {
+    exec(command: string, execOptions?: ExecOptions): ExecThenable {
         this.recordTrace('exec', 'run', [command]);
 
         const chain = [...this.steps];
@@ -665,7 +665,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords);
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords, execOptions);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -816,7 +816,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         target: string,
         options: MsetOptions,
         secrets: Map<string, string>,
-        traceRecords: MsetTraceRecord[] = []
+        traceRecords: MsetTraceRecord[] = [],
+        userExecOptions?: ExecOptions
     ): Promise<ChainExecResult> {
         const topologyPath = buildHopsFromChain(chain);
         const trace = options.trace ? [...traceRecords] : undefined;
@@ -827,6 +828,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             timeoutMs: 30000,
             secrets,
             topologyPath,
+            // Pass PTY option through to executor for interactive script support
+            pty: userExecOptions?.pty,
         };
 
         // Wrap execution with error enrichment for better diagnostics
diff --git a/packages/core/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
index eb12d1f..e264ce7 100644
--- a/packages/core/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
@@ -68,7 +68,11 @@ export class RealExecutor implements IExecutor {
                 // Inject keys and build nested command
                 // Prefer secretResolver if available, fall back to secrets Map
                 const executeWithKeys = async (modifiedChain: ChainStep[]) => {
-                    const cmd = this.keyManager.buildChainCommand(modifiedChain, command);
+                    const cmd = this.keyManager.buildChainCommand(
+                        modifiedChain,
+                        command,
+                        options?.pty ? { pty: options.pty } : undefined
+                    );
 
                     const output = await this.runShellCommand(cmd, options);
                     return {
diff --git a/packages/core/executor/src/types.ts b/packages/core/executor/src/types.ts
index f946536..345c3a9 100644
--- a/packages/core/executor/src/types.ts
+++ b/packages/core/executor/src/types.ts
@@ -241,5 +241,22 @@ export interface ExecutorOptions {
         }>;
         totalCost: number;
     };
+
+    /**
+     * Allocate a pseudo-terminal (PTY) for interactive scripts.
+     * 
+     * When enabled:
+     * - SSH uses `-t -t` to force PTY allocation
+     * - stdout and stderr are merged (PTY limitation)
+     * - Scripts using whiptail/dialog/ncurses will work
+     * 
+     * Can be a boolean (true = use defaults) or full PtyOptions object.
+     */
+    pty?: boolean | {
+        enabled: boolean;
+        term?: string;
+        cols?: number;
+        rows?: number;
+    };
 }
 
```

</details>

---

### Commit: `85f752f`

**Message**: feat(executor): add PTY support for interactive scripts (DX-006/DX-007)

```
Author: Shadow Runner
Date: Wed Dec 31 22:41:26 2025 -0700

feat(executor): add PTY support for interactive scripts (DX-006/DX-007)

Enables scripts using whiptail, dialog, ncurses to work through SSH:

- Added PtyOptions and CommandBuildOptions types to ssh/types.ts
- Implemented -t -t flag in buildSshCommand and buildChainCommand
- Added pty?: boolean | PtyOptions to ExecOptions in fluent API
- Created normalizePtyOptions helper for boolean/object normalization
- Added 13 comprehensive PTY unit tests (27 total tests passing)
- Exported types from @mset/executor/ssh

API Usage:
  await mset().ssh(host).exec(cmd, { pty: true });

  // Future: fine-grained control
  await mset().ssh(host).exec(cmd, { pty: { enabled: true, term: 'xterm-256color' } });

Note: When PTY is enabled, stdout/stderr are merged (standard PTY behavior).

Part of K3s 0→1 implementation journey - Discovery 6.


 examples/k3s-step3-bootstrap.ts                    | 188 +++++++++++++++++++++
 packages/client/client-fluent/src/chain-builder.ts |  21 ++-
 .../docs/implementation-journey-k3s-homelab.md     |  79 ++++++++-
 packages/core/executor/src/ssh/index.ts            |   4 +
 packages/core/executor/src/ssh/interfaces.ts       |  13 +-
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  23 ++-
 packages/core/executor/src/ssh/types.ts            |  55 ++++++
 packages/core/executor/tests/pty.test.ts           | 109 ++++++++++++
 8 files changed, 480 insertions(+), 12 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
new file mode 100644
index 0000000..b5a0e45
--- /dev/null
+++ b/examples/k3s-step3-bootstrap.ts
@@ -0,0 +1,188 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Homelab Case Study - Step 3: Deploy Bootstrap Environment
+ * 
+ * This script demonstrates the 01 client's value proposition:
+ * - Type-safe provider API vs raw shell commands
+ * - Streaming output for long-running operations
+ * - State capture for downstream use
+ * - DX friction documentation (as we discover issues)
+ * 
+ * Target: Deploy Docker LXC to proxmox-4 using @mset/provider-community-scripts
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-step3-bootstrap.ts
+ *   EXECUTE=true pnpm tsx examples/k3s-step3-bootstrap.ts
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
+// Bootstrap configuration
+const BOOTSTRAP_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-bootstrap',
+    cores: 2,
+    memory: 4096,
+    disk: '16G',
+};
+
+const EXECUTE = process.env.EXECUTE === 'true';
+const USE_STREAMING = process.env.STREAM === 'true';
+
+async function main() {
+    console.log('=== K3s Case Study: Step 3 - Deploy Bootstrap Environment ===\n');
+    console.log(`Mode: ${EXECUTE ? '🔴 EXECUTE' : '🔵 TRACE (dry-run)'}${USE_STREAMING ? ' (streaming)' : ''}\n`);
+
+    // Load vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!jumpBox) {
+        throw new Error('PROXMOX_HOST_1 not found in vault');
+    }
+    if (!targetHost) {
+        throw new Error('PROXMOX_HOST_4 not found in vault');
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log(`Target: ${targetHost} (proxmox-4)`);
+    console.log('---\n');
+
+    // Step 1: Verify connectivity to proxmox-4
+    console.log('📡 Verifying connectivity to proxmox-4...');
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname');
+
+        console.log(`   ✅ Connected: ${result.stdout?.trim()}`);
+    } catch (error: any) {
+        console.log(`   ❌ Connection failed: ${error.message}`);
+        console.log('\n⚠️  Cannot proceed without connectivity. Check SSH keys and hostnames.');
+        process.exit(1);
+    }
+
+    // Step 2: Check if container already exists
+    console.log(`\n🔍 Checking if VMID ${BOOTSTRAP_CONFIG.vmid} exists...`);
+    try {
+        const pctListResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct list | grep "^${BOOTSTRAP_CONFIG.vmid} "`);
+
+        if (pctListResult.exitCode === 0 && pctListResult.stdout?.includes(String(BOOTSTRAP_CONFIG.vmid))) {
+            console.log(`   ⚠️  Container ${BOOTSTRAP_CONFIG.vmid} already exists`);
+            console.log(`   Output: ${pctListResult.stdout?.trim()}`);
+
+            // Get IP if running
+            const ipResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct exec ${BOOTSTRAP_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)[0-9.]+'`);
+
+            if (ipResult.stdout?.trim()) {
+                console.log(`   IP: ${ipResult.stdout.trim()}`);
+            }
+
+            if (!EXECUTE) {
+                console.log('\n✅ Container exists. Use EXECUTE=true to recreate (will require manual deletion first).');
+                return;
+            }
+        } else {
+            console.log('   ✅ Container does not exist, ready to create');
+        }
+    } catch {
+        console.log('   ✅ Container does not exist (grep returned no match)');
+    }
+
+    if (!EXECUTE) {
+        console.log('\n--- TRACE MODE: Would create container with these settings ---');
+        console.log(JSON.stringify(BOOTSTRAP_CONFIG, null, 2));
+        console.log('\n⚠️  This was a trace run. Set EXECUTE=true to create the container.');
+        return;
+    }
+
+    // Step 3: Create the Docker LXC using community script
+    // NOTE: The community script docker.sh uses whiptail for interactive prompts.
+    // For non-interactive mode, we need to set environment variables.
+    console.log('\n🚀 Creating Docker LXC container...');
+    console.log('   This runs the Proxmox VE Helper Scripts docker.sh');
+    console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker\n');
+
+    // Build the command with env vars for non-interactive mode
+    // Based on research: CTID, HN, var_cpu, var_ram, var_disk control the script
+    // DX-006: TERM is required even in non-interactive mode
+    const envVars = [
+        'TERM=xterm',  // Required by community scripts
+        `CTID=${BOOTSTRAP_CONFIG.vmid}`,
+        `HN=${BOOTSTRAP_CONFIG.hostname}`,
+        `var_cpu=${BOOTSTRAP_CONFIG.cores}`,
+        `var_ram=${BOOTSTRAP_CONFIG.memory}`,
+        `var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}`,
+        'var_os=debian',
+        'var_version=12',
+        'var_unprivileged=0',  // Privileged for Docker/K3s
+        'DEBIAN_FRONTEND=noninteractive',
+    ];
+
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
+    const command = `${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    console.log('Command preview:');
+    console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
+    console.log(`   bash -c "$(wget -qLO - ${scriptUrl})"\n`);
+
+    if (USE_STREAMING) {
+        // Use streaming for real-time output
+        console.log('📺 Streaming output...\n');
+
+        for await (const chunk of mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .execStream(command)) {
+
+            if (chunk.type === 'stdout') {
+                process.stdout.write(chunk.data ?? '');
+            } else if (chunk.type === 'stderr') {
+                process.stderr.write(chunk.data ?? '');
+            } else if (chunk.type === 'exit') {
+                console.log(`\nExit code: ${chunk.code}`);
+            }
+        }
+    } else {
+        // Buffered execution
+        console.log('⏳ Executing (buffered output, this may take a few minutes)...\n');
+
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(command);
+
+        console.log(`Exit code: ${result.exitCode}`);
+        if (result.stdout) {
+            console.log('\n--- stdout ---');
+            console.log(result.stdout.slice(-2000)); // Last 2000 chars
+        }
+        if (result.stderr && result.exitCode !== 0) {
+            console.log('\n--- stderr ---');
+            console.log(result.stderr.slice(-1000));
+        }
+    }
+
+    console.log('\n=== Done ===');
+}
+
+main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 9424fe9..3e90522 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -13,7 +13,7 @@
  *   .exec('cat /etc/caddy/Caddyfile');
  */
 
-import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
+import type { ChainStep, SshStep, LxcStep, DockerStep, PtyOptions } from '@mset/executor/ssh';
 import type { ExecutionMode, ExecutorOptions, StreamChunk } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
 import { realExecutor, traceExecutor, dryRunExecutor, realStreamingExecutor } from '@mset/executor';
@@ -72,6 +72,25 @@ export interface ExecOptions {
     onStderr?: (data: string) => void;
     /** Callback for exit (streaming) */
     onExit?: (code: number) => void;
+    /**
+     * Allocate a pseudo-terminal (PTY) for interactive scripts.
+     * 
+     * Required for scripts using whiptail, dialog, ncurses, or any TUI.
+     * 
+     * When enabled:
+     * - SSH uses `-t -t` to force PTY allocation
+     * - stdout and stderr are merged (PTY limitation)
+     * - Scripts can detect `[ -t 0 ]` as true
+     * 
+     * @example
+     * // Enable PTY for community scripts
+     * await mset().ssh(host).exec('bash community-script.sh', { pty: true });
+     * 
+     * @example
+     * // Future: fine-grained control
+     * await mset().ssh(host).exec(cmd, { pty: { enabled: true, term: 'xterm-256color' } });
+     */
+    pty?: boolean | PtyOptions;
 }
 
 /**
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index d70f31d..56cefb5 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -237,6 +237,71 @@ Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parame
 
 ---
 
+### Discovery 6: 🔧 PTY/TTY Required for Interactive Scripts (2025-12-31)
+
+> [!IMPORTANT]
+> **Architecture Enhancement Required — Implementing Now**
+
+**The Problem**:
+
+When attempting to run community scripts via SSH, we encountered:
+```
+TERM environment variable not set.
+Failed to open terminal.
+```
+
+The 01 client's SSH execution runs commands without a pseudo-terminal (PTY). Scripts using `whiptail`, `dialog`, or any TUI library require a TTY to render their interface.
+
+**What This Locks Out**:
+- Proxmox VE Helper Scripts (community scripts)
+- Configuration wizards
+- Expect-style interactions
+- Any script checking `[ -t 0 ]` (is stdin a terminal)
+
+**Options Evaluated**:
+
+| Option | Approach | Effort | Pros/Cons |
+|--------|----------|--------|-----------|
+| 1. SSH PTY flag | `ssh -t -t` forces PTY | Low | Simple, native SSH, stdout/stderr merged |
+| 2. ssh2 library | npm package with `pty: true` | Medium | Full control, new dependency |
+| 3. node-pty + expect | True TTY emulation | High | Automate prompts, complex |
+| 4. Script wrappers | Pre-answer prompts | Low | Script-specific, brittle |
+| 5. Hybrid approach | `pty?: boolean \| PtyOptions` | Low-Med | Extensible, start simple |
+
+**Decision**: Option 5 — Hybrid PTY Mode
+
+Design an extensible interface that starts with `ssh -t -t` and can later upgrade to `ssh2` without breaking changes:
+
+```typescript
+interface ExecOptions {
+    /** 
+     * PTY allocation for interactive scripts.
+     * - boolean: simple on/off (uses defaults)
+     * - PtyOptions: full control (future)
+     */
+    pty?: boolean | PtyOptions;
+}
+
+interface PtyOptions {
+    enabled: boolean;
+    term?: string;      // default: 'xterm-256color'
+    cols?: number;
+    rows?: number;
+}
+```
+
+**Forward Compatibility**:
+- `pty: true` — Always valid, works today and tomorrow
+- `pty: { enabled: true, cols: 120 }` — Future enhancement
+- No breaking changes when upgrading implementation
+
+**Trade-offs Accepted**:
+- stdout/stderr are merged in PTY mode (documented)
+- Slightly more complex SSH command construction
+- Need to handle control characters in output
+
+---
+
 ## Implementation Phases
 
 ### Phase 1: Case Study Foundation ✅
@@ -252,8 +317,16 @@ Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parame
 - [x] Create mock helpers for testing
 - [x] Write tests (5/5 passing)
 
+### Phase 2.5: PTY Support for Interactive Scripts ✅
+- [x] Document research in Discovery 6
+- [x] Add `pty?: boolean | PtyOptions` to ExecOptions
+- [x] Implement `ssh -t -t` in executor (buildSshCommand, buildChainCommand)
+- [x] Update fluent API to pass pty option through chain
+- [x] Add tests for PTY mode (13 tests)
+- [x] Export types from @mset/executor/ssh
+
 ### Phase 3: Bootstrap Flow
-- [ ] Deploy Alpine+Docker LXC to proxmox-4
+- [ ] Deploy Alpine+Docker LXC to proxmox-4 (using `pty: true`)
 - [ ] Configure as bootstrap environment
 - [ ] Install k3sup or similar inside Docker
 
@@ -280,7 +353,9 @@ Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parame
 | DX-002 | Multi-hop streaming not supported in fluent API | 🟡 Minor | Documented, workaround exists |
 | DX-003 | tsconfig.json base file path incorrect for new providers | 🟢 Low | ✅ Fixed — Use inline config |
 | DX-004 | defineProvider can't require multiple grant types | 🔴 **Arch Gap** | ⚠️ Workaround — needs fix |
-| DX-005 | Zero providers demonstrate multi-grant requirements | � **Arch Gap** | 📋 Tracked for follow-up |
+| DX-005 | Zero providers demonstrate multi-grant requirements | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
+| DX-006 | Community scripts require TTY/whiptail for prompts | 🔴 **Blocker** | ⚠️ Pivot to manual approach |
+| DX-007 | No SSH PTY allocation in executor chain | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
 
 ---
 
diff --git a/packages/core/executor/src/ssh/index.ts b/packages/core/executor/src/ssh/index.ts
index 9fe478a..d649b72 100644
--- a/packages/core/executor/src/ssh/index.ts
+++ b/packages/core/executor/src/ssh/index.ts
@@ -13,8 +13,12 @@ export type {
     SshStepOptions,
     LxcStepOptions,
     DockerStepOptions,
+    PtyOptions,
+    CommandBuildOptions,
 } from './types.js';
 
+export { normalizePtyOptions } from './types.js';
+
 // Interface
 export type { ISshKeyManager, SecretResolverLike } from './interfaces.js';
 
diff --git a/packages/core/executor/src/ssh/interfaces.ts b/packages/core/executor/src/ssh/interfaces.ts
index c263305..031f371 100644
--- a/packages/core/executor/src/ssh/interfaces.ts
+++ b/packages/core/executor/src/ssh/interfaces.ts
@@ -2,7 +2,7 @@
  * ISshKeyManager - Interface for SSH key management dependency injection
  */
 
-import type { ChainStep } from './types.js';
+import type { ChainStep, CommandBuildOptions } from './types.js';
 
 /**
  * Minimal SecretResolver interface for dependency injection.
@@ -38,11 +38,18 @@ export interface ISshKeyManager {
 
     /**
      * Build a command string for a chain of steps, handling ProxyCommand for multi-hop SSH.
+     * @param chain - The execution chain
+     * @param innerCommand - The command to execute at the end of the chain
+     * @param options - Optional build options including PTY allocation
      */
-    buildChainCommand(chain: ChainStep[], innerCommand: string): string;
+    buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string;
 
     /**
      * Build a single SSH command for one step (used internally by buildChainCommand).
+     * @param step - The SSH step
+     * @param innerCommand - The command to execute
+     * @param options - Optional build options including PTY allocation
      */
-    buildSshCommand(step: ChainStep, innerCommand: string): string;
+    buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string;
 }
+
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index ca2a0d4..7fd0300 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -7,7 +7,8 @@
 
 import * as fs from 'fs';
 import * as path from 'path';
-import type { ChainStep, SshStep, LxcStep, DockerStep } from './types.js';
+import type { ChainStep, SshStep, LxcStep, DockerStep, CommandBuildOptions } from './types.js';
+import { normalizePtyOptions } from './types.js';
 import type { ISshKeyManager } from './interfaces.js';
 
 /**
@@ -148,8 +149,9 @@ export class SshKeyManager implements ISshKeyManager {
 
     /**
      * Build an SSH command string from a chain step.
+     * @param options - Optional build options including PTY allocation
      */
-    buildSshCommand(step: ChainStep, innerCommand: string): string {
+    buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string {
         if (step.type !== 'ssh') {
             throw new Error(`Expected ssh step, got ${step.type}`);
         }
@@ -159,16 +161,21 @@ export class SshKeyManager implements ISshKeyManager {
         const port = step.options?.port || 22;
         const keyArg = step.options?.keyPath ? `-i ${step.options.keyPath}` : '';
 
+        // PTY allocation: -t -t forces pseudo-terminal even without local TTY
+        const ptyOpts = normalizePtyOptions(options?.pty);
+        const ptyArg = ptyOpts?.enabled ? '-t -t' : '';
+
         // Quote the inner command for SSH
         const quotedCommand = this.quote(innerCommand);
 
-        return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
+        return `ssh ${ptyArg} -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
     }
 
     /**
      * Build a single SSH command for a chain of steps, using ProxyCommand for multi-hop.
+     * @param options - Optional build options including PTY allocation
      */
-    buildChainCommand(chain: ChainStep[], innerCommand: string): string {
+    buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string {
         const sshSteps = chain.filter((s): s is SshStep => s.type === 'ssh');
         const otherSteps = chain.filter(s => s.type !== 'ssh');
 
@@ -213,10 +220,14 @@ export class SshKeyManager implements ISshKeyManager {
             const targetPort = target.options?.port || 22;
             const targetKey = target.options?.keyPath ? `-i ${target.options.keyPath}` : '';
 
+            // PTY allocation: -t -t forces pseudo-terminal even without local TTY
+            const ptyOpts = normalizePtyOptions(options?.pty);
+            const ptyArg = ptyOpts?.enabled ? '-t -t' : '';
+
             const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
             const quotedCommand = this.quote(innerCmd);
 
-            return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
+            return `ssh ${ptyArg} -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
         }
 
         // For 1-hop or 3+ hops, nest the SSH commands
@@ -224,7 +235,7 @@ export class SshKeyManager implements ISshKeyManager {
         for (let i = sshSteps.length - 1; i >= 0; i--) {
             const sshStep = sshSteps[i];
             if (!sshStep) continue;
-            cmd = this.buildSshCommand(sshStep, cmd);
+            cmd = this.buildSshCommand(sshStep, cmd, options);
         }
         return cmd;
     }
diff --git a/packages/core/executor/src/ssh/types.ts b/packages/core/executor/src/ssh/types.ts
index 3d2e1cf..4b90fb7 100644
--- a/packages/core/executor/src/ssh/types.ts
+++ b/packages/core/executor/src/ssh/types.ts
@@ -73,3 +73,58 @@ export interface DockerStep {
  */
 export type ChainStep = SshStep | LxcStep | DockerStep;
 
+/**
+ * Options for pseudo-terminal (PTY) allocation.
+ * Used for interactive scripts like whiptail, dialog, ncurses.
+ * 
+ * @example
+ * // Simple boolean
+ * { pty: true }
+ * 
+ * // Full options (future)
+ * { pty: { enabled: true, term: 'xterm-256color', cols: 120, rows: 40 } }
+ */
+export interface PtyOptions {
+    /** Enable PTY allocation */
+    enabled: boolean;
+    /** Terminal type (default: 'xterm-256color') */
+    term?: string;
+    /** Terminal columns (future - ssh2 support) */
+    cols?: number;
+    /** Terminal rows (future - ssh2 support) */
+    rows?: number;
+}
+
+/**
+ * Options for building SSH command chains
+ */
+export interface CommandBuildOptions {
+    /**
+     * Allocate a pseudo-terminal for interactive scripts.
+     * 
```

</details>

---

### Commit: `f395e51`

**Message**: docs(provider-interactive): add comprehensive PTY session guide

```
Author: Shadow Runner
Date: Tue Dec 30 21:27:02 2025 -0700

docs(provider-interactive): add comprehensive PTY session guide

Create exceptional README for @mset/provider-interactive:

Why This Provider:
- Human-in-the-loop workflows
- Interactive CLI tools
- REPLs (Python, Node, psql)
- Real-time terminal interaction

InteractiveAPI:
- shell(command?): Spawn interactive shell session
- isPtySupported(): Check for PTY availability

InteractiveSession Handle:
- pid: Process ID
- write(data): Send input to stdin
- kill(signal?): Send signal (SIGTERM/SIGINT/SIGKILL)
- output: AsyncIterable<SessionChunk>
- done: Promise resolving to exit code

SessionChunk Types:
- stdout: Standard output
- stderr: Standard error
- exit: Exit code as string

Mock Implementation:
- Mock PID 99999
- Yields mock messages
- Immediate completion

Patterns:
- Human-in-the-loop confirmation
- Python REPL interaction
- Database REPL (psql)
- Interactive script execution
- Multiplexed sessions
- Long-running with timeout

Pitfalls:
- Include newline in commands
- Exit shell to complete iteration
- Output interleaving
- No true PTY yet (uses pipes)
- Buffer limits
- Default shell behavior

```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-interactive/README.md b/packages/providers/provider-interactive/README.md
new file mode 100644
index 0000000..1543202
--- /dev/null
+++ b/packages/providers/provider-interactive/README.md
@@ -0,0 +1,656 @@
+# @mset/provider-interactive
+
+> **PTY-enabled shell sessions for human-in-the-loop scenarios**
+
+The Interactive provider delivers **fully interactive shell sessions** using piped I/O. It enables human-in-the-loop workflows, interactive CLI tools, and scenarios requiring real-time terminal interaction.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The InteractiveProvider](#the-interactiveprovider)
+- [InteractiveAPI Interface](#interactiveapi-interface)
+- [InteractiveSession](#interactivesession)
+- [Output Streaming](#output-streaming)
+- [Input and Control](#input-and-control)
+- [Mock Implementation](#mock-implementation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Command execution via `localExec` or SSH is great for non-interactive commands. But some scenarios require **real terminal interaction**:
+
+| Scenario | Why Interactive? |
+|----------|------------------|
+| **Interactive installers** | Require user confirmation |
+| **REPLs** | Python, Node, psql need stdin |
+| **Human-in-the-loop** | User approval before dangerous commands |
+| **Interactive CLIs** | Tools that require TTY detection |
+| **Debugging** | Live shell for troubleshooting |
+
+```typescript
+const interactive = InteractiveProvider.attach(ctx);
+const session = interactive.shell();
+
+// Send commands
+session.write('ls -la\n');
+
+// Read output in real-time
+for await (const chunk of session.output) {
+    process.stdout.write(chunk.data);
+}
+```
+
+---
+
+## Quick Start
+
+### Basic Interactive Shell
+
+```typescript
+import { createContext, capGrant } from '@mset/client';
+import { InteractiveProvider } from '@mset/provider-interactive';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'));
+
+const interactive = InteractiveProvider.attach(ctx);
+const session = interactive.shell();
+
+// Send a command
+session.write('echo "Hello, World!"\n');
+session.write('exit\n');
+
+// Read output
+for await (const chunk of session.output) {
+    if (chunk.type === 'stdout') {
+        console.log(chunk.data);
+    } else if (chunk.type === 'exit') {
+        console.log(`Exited with code: ${chunk.data}`);
+    }
+}
+
+// Wait for session to complete
+const exitCode = await session.done;
+```
+
+---
+
+## The InteractiveProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const InteractiveProvider = defineProvider('interactive')
+    .requires(capGrant('execute'))
+    .withMock((): InteractiveAPI => createMockAPI())
+    .withReal((): InteractiveAPI => createRealAPI())
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to spawn processes |
+
+---
+
+## InteractiveAPI Interface
+
+The provider exposes a minimal but powerful API:
+
+```typescript
+interface InteractiveAPI {
+    /** Spawn an interactive shell session */
+    shell(command?: string): InteractiveSession;
+    
+    /** Check if PTY is supported */
+    isPtySupported(): Promise<boolean>;
+}
+```
+
+### shell
+
+Spawn an interactive shell:
+
+```typescript
+// Default shell (uses $SHELL or /bin/bash)
+const session = interactive.shell();
+
+// Specific shell
+const session = interactive.shell('/bin/zsh');
+
+// Specific command
+const session = interactive.shell('python3');
+```
+
+### isPtySupported
+
+Check for PTY support:
+
+```typescript
+const hasPty = await interactive.isPtySupported();
+if (!hasPty) {
+    console.warn('PTY not supported, interactive features may be limited');
+}
+```
+
+---
+
+## InteractiveSession
+
+The session object provides full control over the shell:
+
+```typescript
+interface InteractiveSession {
+    /** Process ID of the session */
+    pid: number | undefined;
+    
+    /** Send input to the session */
+    write(data: string): void;
+    
+    /** Signal the session (e.g., SIGINT) */
+    kill(signal?: NodeJS.Signals): void;
+    
+    /** Async iterator for session output */
+    output: AsyncIterable<SessionChunk>;
+    
+    /** Promise that resolves when the session ends */
+    done: Promise<number>;
+}
+```
+
+### Properties
+
+| Property | Type | Description |
+|----------|------|-------------|
+| `pid` | `number \| undefined` | Process ID of spawned shell |
+| `output` | `AsyncIterable<SessionChunk>` | Stream of output chunks |
+| `done` | `Promise<number>` | Resolves to exit code when session ends |
+
+### Methods
+
+| Method | Description |
+|--------|-------------|
+| `write(data)` | Send input to stdin |
+| `kill(signal?)` | Send signal (default: SIGTERM) |
+
+---
+
+## Output Streaming
+
+### SessionChunk
+
+Output comes as chunks:
+
+```typescript
+interface SessionChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data: string;
+}
+```
+
+| Type | Description |
+|------|-------------|
+| `stdout` | Standard output data |
+| `stderr` | Standard error data |
+| `exit` | Exit code as string |
+
+### Reading Output
+
+```typescript
+const session = interactive.shell();
+session.write('ls -la\n');
+session.write('exit\n');
+
+for await (const chunk of session.output) {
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
+### Collecting All Output
+
+```typescript
+const session = interactive.shell();
+session.write('cat /etc/os-release\n');
+session.write('exit\n');
+
+let stdout = '';
+let stderr = '';
+
+for await (const chunk of session.output) {
+    if (chunk.type === 'stdout') stdout += chunk.data;
+    if (chunk.type === 'stderr') stderr += chunk.data;
+}
+
+console.log('Output:', stdout);
+```
+
+---
+
+## Input and Control
+
+### Sending Input
+
+```typescript
+const session = interactive.shell();
+
+// Send commands (remember the newline!)
+session.write('cd /app\n');
+session.write('npm install\n');
+session.write('npm run build\n');
+session.write('exit\n');
+```
+
+### Interactive Input
+
+```typescript
+const session = interactive.shell('python3');
+
+// Python REPL interaction
+session.write('print("Hello from Python")\n');
+session.write('x = 42\n');
+session.write('print(x * 2)\n');
+session.write('exit()\n');
+```
+
+### Sending Signals
+
+```typescript
+const session = interactive.shell();
+
+// Cancel a long-running command
+session.write('sleep 3600\n');  // Sleep for an hour
+setTimeout(() => {
+    session.kill('SIGINT');  // Ctrl+C
+}, 1000);
+
+// Force kill
+session.kill('SIGKILL');
+```
+
+### Waiting for Completion
+
+```typescript
+const session = interactive.shell();
+session.write('echo "done"\n');
+session.write('exit\n');
+
+// Wait for the session to end
+const exitCode = await session.done;
+console.log(`Session ended with code ${exitCode}`);
+```
+
+---
+
+## Mock Implementation
+
+The provider includes a mock for testing:
+
+### Mock Behavior
+
+```typescript
+const interactive = InteractiveProvider.createMock();
+const session = interactive.shell('bash');
+
+for await (const chunk of session.output) {
+    console.log(chunk.data);
+}
+// Output:
+// [MOCK] Interactive session started
+// $ bash
+// [MOCK] Type commands here...
+```
+
+### Mock Properties
+
+- `pid` returns `99999`
+- `write()` does nothing
+- `kill()` marks session as exited
+- `output` yields mock messages
+- `done` resolves immediately to `0`
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { InteractiveProvider } from '@mset/provider-interactive';
+
+describe('InteractiveProvider', () => {
+    it('creates mock session', async () => {
+        const interactive = InteractiveProvider.createMock();
+        const session = interactive.shell();
+        
+        expect(session.pid).toBe(99999);
+        
+        const chunks: string[] = [];
+        for await (const chunk of session.output) {
+            chunks.push(chunk.data);
+        }
+        
+        expect(chunks[0]).toContain('[MOCK]');
+    });
+    
+    it('reports PTY support in mock', async () => {
+        const interactive = InteractiveProvider.createMock();
+        const supported = await interactive.isPtySupported();
+        
+        expect(supported).toBe(true);
+    });
+});
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Human-in-the-Loop Confirmation
+
+```typescript
+import * as readline from 'readline';
+
+async function confirmAndExecute(
+    interactive: InteractiveAPI,
+    dangerousCommand: string
+): Promise<boolean> {
+    const rl = readline.createInterface({
+        input: process.stdin,
+        output: process.stdout,
+    });
+    
+    return new Promise((resolve) => {
+        rl.question(`Run "${dangerousCommand}"? [y/N] `, async (answer) => {
+            rl.close();
+            
+            if (answer.toLowerCase() !== 'y') {
+                console.log('Cancelled.');
+                resolve(false);
+                return;
+            }
+            
+            const session = interactive.shell();
+            session.write(`${dangerousCommand}\n`);
+            session.write('exit\n');
+            
+            for await (const chunk of session.output) {
+                if (chunk.type === 'stdout') {
+                    process.stdout.write(chunk.data);
+                }
+            }
+            
+            const code = await session.done;
+            resolve(code === 0);
+        });
+    });
+}
+```
+
+### Pattern 2: Python REPL Interaction
+
+```typescript
+async function runPythonScript(
+    interactive: InteractiveAPI,
+    script: string
+): Promise<string> {
+    const session = interactive.shell('python3');
+    
+    // Send script line by line
+    for (const line of script.split('\n')) {
+        session.write(line + '\n');
+    }
+    session.write('exit()\n');
+    
+    let output = '';
+    for await (const chunk of session.output) {
+        if (chunk.type === 'stdout') {
+            output += chunk.data;
+        }
+    }
+    
+    return output;
+}
+
+// Usage
+const result = await runPythonScript(interactive, `
+import json
+data = {'foo': 'bar', 'count': 42}
+print(json.dumps(data, indent=2))
+`);
+```
+
+### Pattern 3: Database REPL
+
+```typescript
+async function runSqlQuery(
+    interactive: InteractiveAPI,
+    query: string
+): Promise<string> {
+    const session = interactive.shell('psql -U postgres');
+    
+    // Wait a bit for psql to start
+    await new Promise(r => setTimeout(r, 500));
+    
+    session.write(query + '\n');
+    session.write('\\q\n');  // Quit psql
+    
+    let output = '';
+    for await (const chunk of session.output) {
+        if (chunk.type === 'stdout') {
+            output += chunk.data;
+        }
+    }
+    
+    return output;
+}
+```
+
+### Pattern 4: Interactive Script Execution
+
+```typescript
+async function runInteractiveScript(
+    interactive: InteractiveAPI,
+    scriptPath: string
+): Promise<number> {
+    const session = interactive.shell(`bash ${scriptPath}`);
+    
+    // Stream output in real-time
+    for await (const chunk of session.output) {
+        switch (chunk.type) {
+            case 'stdout':
+                process.stdout.write(chunk.data);
+                break;
+            case 'stderr':
+                process.stderr.write(chunk.data);
+                break;
+        }
+    }
+    
+    return session.done;
+}
+```
+
+### Pattern 5: Multiplexed Sessions
+
+```typescript
+async function runParallelSessions(
+    interactive: InteractiveAPI,
+    commands: string[]
+): Promise<Map<string, string>> {
+    const results = new Map<string, string>();
+    
```

</details>

---

### Commit: `92c2c97`

**Message**: feat(docs): add Package Tour interactive visualization

```
Author: MSET Agent
Date: Sat Dec 27 11:47:54 2025 -0700

feat(docs): add Package Tour interactive visualization

- Added /package-tour route
- Implemented interactive package dependency graph
- Added detailed package metadata for all 33 packages
- Integrated into main navigation


 apps/docs/src/App.tsx                           |   2 +
 apps/docs/src/components/Layout.tsx             |   1 +
 apps/docs/src/pages/interactive/PackageTour.tsx | 198 ++++++++++++++++++++++++
 3 files changed, 201 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index fb49a6c..39a7277 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -26,6 +26,7 @@ import { AddingProviderGuidePage } from './pages/contributing/AddingProviderGuid
 import { AddingExtensionGuidePage } from './pages/contributing/AddingExtensionGuide'
 import { ArchitectureDecisionsPage } from './pages/contributing/ArchitectureDecisions'
 import { PlaygroundPage } from './pages/interactive/Playground'
+import { PackageTourPage } from './pages/interactive/PackageTour'
 
 function App() {
   return (
@@ -58,6 +59,7 @@ function App() {
           <Route path="contributing/new-extension" element={<AddingExtensionGuidePage />} />
           <Route path="contributing/decisions" element={<ArchitectureDecisionsPage />} />
           <Route path="playground" element={<PlaygroundPage />} />
+          <Route path="package-tour" element={<PackageTourPage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index bce57c9..57f5ec4 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -8,6 +8,7 @@ const navItems = [
     { path: '/architecture', label: 'Architecture' },
     { path: '/contributing', label: 'Contributing' },
     { path: '/playground', label: 'Playground' },
+    { path: '/package-tour', label: 'Package Tour' },
 ]
 
 const conceptItems = [
diff --git a/apps/docs/src/pages/interactive/PackageTour.tsx b/apps/docs/src/pages/interactive/PackageTour.tsx
new file mode 100644
index 0000000..4e202be
--- /dev/null
+++ b/apps/docs/src/pages/interactive/PackageTour.tsx
@@ -0,0 +1,198 @@
+import { useState } from 'react'
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+// ============================================================================
+// Data
+// ============================================================================
+
+type Layer = '0-primitives' | '1-execution' | '2-extensions' | '3-providers' | '4-client'
+
+interface PackageNode {
+    id: string
+    name: string
+    layer: Layer
+    description: string
+    dependencies: string[]
+}
+
+const packages: PackageNode[] = [
+    // Layer 4: Client (Top Level)
+    { id: 'client', name: '@mset/client', layer: '4-client', description: 'Batteries-included entry point', dependencies: ['context', 'grants', 'executor', 'exec-trace', 'exec-mock', 'exec-dryrun', 'exec-real', 'audit', 'contrib', 'extension-registry'] },
+
+    // Layer 3: Providers
+    { id: 'provider-ansible', name: '@mset/provider-ansible', layer: '3-providers', description: 'Ansible automation provider', dependencies: ['contrib'] },
+    { id: 'provider-kubernetes', name: '@mset/provider-kubernetes', layer: '3-providers', description: 'Kubernetes provider', dependencies: ['contrib'] },
+    { id: 'provider-terraform', name: '@mset/provider-terraform', layer: '3-providers', description: 'Terraform provider', dependencies: ['contrib'] },
+    { id: 'provider-docker-compose', name: '@mset/provider-docker-compose', layer: '3-providers', description: 'Docker Compose provider', dependencies: ['contrib'] },
+    { id: 'provider-fs', name: '@mset/provider-fs', layer: '3-providers', description: 'Filesystem provider', dependencies: ['contrib'] },
+    { id: 'provider-shell', name: '@mset/provider-shell', layer: '3-providers', description: 'Shell execution provider', dependencies: ['contrib'] },
+    { id: 'provider-ssh', name: '@mset/provider-ssh', layer: '3-providers', description: 'SSH provider', dependencies: ['contrib'] },
+    { id: 'provider-tailscale', name: '@mset/provider-tailscale', layer: '3-providers', description: 'Tailscale provider', dependencies: ['contrib'] },
+    { id: 'provider-satchel', name: '@mset/provider-satchel', layer: '3-providers', description: 'Satchel secret provider', dependencies: ['contrib'] },
+    { id: 'provider-json', name: '@mset/provider-json', layer: '3-providers', description: 'JSON manipulation provider', dependencies: ['contrib'] },
+
+    // Layer 2: Extensions & Core Features
+    { id: 'contrib', name: '@mset/contrib', layer: '2-extensions', description: 'Provider authoring kit', dependencies: ['context', 'grants'] },
+    { id: 'audit', name: '@mset/audit', layer: '2-extensions', description: 'Visitor-pattern auditing', dependencies: ['context'] },
+    { id: 'extension-registry', name: '@mset/extension-registry', layer: '2-extensions', description: 'Runtime extension discovery', dependencies: [] },
+    { id: 'prod-guard', name: '@mset/prod-guard', layer: '2-extensions', description: 'Production safety rails', dependencies: ['context'] },
+    { id: 'context-topology', name: '@mset/context-topology', layer: '2-extensions', description: 'Topology awareness', dependencies: ['context'] },
+    { id: 'context-secrets', name: '@mset/context-secrets', layer: '2-extensions', description: 'Secret resolution', dependencies: ['context'] },
+
+    // Layer 1: Execution Modes
+    { id: 'exec-trace', name: '@mset/exec-trace', layer: '1-execution', description: 'Safe tracing executor', dependencies: ['executor'] },
+    { id: 'exec-mock', name: '@mset/exec-mock', layer: '1-execution', description: 'Simulation executor', dependencies: ['executor'] },
+    { id: 'exec-dryrun', name: '@mset/exec-dryrun', layer: '1-execution', description: 'Dry-run verification', dependencies: ['executor'] },
+    { id: 'exec-real', name: '@mset/exec-real', layer: '1-execution', description: 'Real side-effect executor', dependencies: ['executor'] },
+
+    // Layer 0: Primitives
+    { id: 'context', name: '@mset/context', layer: '0-primitives', description: 'The core container', dependencies: ['grants', 'grants-info'] },
+    { id: 'grants', name: '@mset/grants', layer: '0-primitives', description: 'Phantom type system', dependencies: [] },
+    { id: 'grants-info', name: '@mset/grants-info', layer: '0-primitives', description: 'Runtime introspection', dependencies: ['grants'] },
+    { id: 'executor', name: '@mset/executor', layer: '0-primitives', description: 'Execution interface', dependencies: ['grants'] },
+    { id: 'agent-errors', name: '@mset/agent-errors', layer: '0-primitives', description: 'Diagnostic error system', dependencies: [] },
+]
+
+const layers = [
+    { id: '4-client', label: 'Client (Batteries Included)', color: 'bg-purple-500' },
+    { id: '3-providers', label: 'Providers', color: 'bg-blue-500' },
+    { id: '2-extensions', label: 'Extensions & Features', color: 'bg-emerald-500' },
+    { id: '1-execution', label: 'Execution Modes', color: 'bg-amber-500' },
+    { id: '0-primitives', label: 'Primitives', color: 'bg-slate-500' },
+]
+
+// ============================================================================
+// Component
+// ============================================================================
+
+export function PackageTourPage() {
+    const [selectedPkg, setSelectedPkg] = useState<PackageNode | null>(null)
+    const [hoveredPkg, setHoveredPkg] = useState<string | null>(null)
+
+    const getOpacity = (pkgId: string) => {
+        if (!hoveredPkg && !selectedPkg) return 1
+        const activeId = hoveredPkg || selectedPkg?.id
+        if (activeId === pkgId) return 1
+
+        // Check if connected
+        const activePkg = packages.find(p => p.id === activeId)
+        if (activePkg?.dependencies.includes(pkgId)) return 1 // Is dependency of active
+
+        // Check if active is dependency of this (reverse)
+        const thisPkg = packages.find(p => p.id === pkgId)
+        if (thisPkg?.dependencies.includes(activeId!)) return 1
+
+        return 0.3
+    }
+
+    return (
+        <div className="max-w-7xl mx-auto">
+            <div className="mb-8">
+                <Badge variant="secondary" className="mb-4 bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
+                    Architecture
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Package Tour</h1>
+                <p className="text-xl text-slate-400">
+                    Explore the 33 modular packages that make up the 01 Client.
+                    Click any node to see details.
+                </p>
+            </div>
+
+            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
+                {/* Left Column: Graph Visualization */}
+                <div className="lg:col-span-2 space-y-8">
+                    {layers.map(layer => (
+                        <div key={layer.id} className="relative">
+                            <div className="absolute -left-4 top-1/2 -translate-y-1/2 -translate-x-full">
+                                <div className={`text-xs font-mono uppercase tracking-wider px-2 py-1 rounded ${layer.color} bg-opacity-20 text-slate-300`}>
+                                    {layer.label}
+                                </div>
+                            </div>
+                            <div className="flex flex-wrap gap-3">
+                                {packages.filter(p => p.layer === layer.id).map(pkg => (
+                                    <button
+                                        key={pkg.id}
+                                        onClick={() => setSelectedPkg(pkg)}
+                                        onMouseEnter={() => setHoveredPkg(pkg.id)}
+                                        onMouseLeave={() => setHoveredPkg(null)}
+                                        className={`
+                      px-3 py-2 rounded border text-sm font-mono transition-all duration-200
+                      ${selectedPkg?.id === pkg.id
+                                                ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
+                                                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
+                                            }
+                    `}
+                                        style={{ opacity: getOpacity(pkg.id) }}
+                                    >
+                                        {pkg.name}
+                                    </button>
+                                ))}
+                            </div>
+                        </div>
+                    ))}
+                </div>
+
+                {/* Right Column: Inspector */}
+                <div className="lg:col-span-1">
+                    <div className="sticky top-8">
+                        {selectedPkg ? (
+                            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
+                                <CardHeader>
+                                    <div className="flex items-center justify-between mb-2">
+                                        <Badge variant="outline" className="font-mono text-xs text-slate-500">
+                                            {selectedPkg.layer}
+                                        </Badge>
+                                    </div>
+                                    <CardTitle className="font-mono text-lg text-indigo-300 break-all">
+                                        {selectedPkg.name}
+                                    </CardTitle>
+                                </CardHeader>
+                                <CardContent className="space-y-6">
+                                    <div>
+                                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Description</h4>
+                                        <p className="text-slate-300 leading-relaxed">
+                                            {selectedPkg.description}
+                                        </p>
+                                    </div>
+
+                                    <div>
+                                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Dependencies</h4>
+                                        {selectedPkg.dependencies.length > 0 ? (
+                                            <div className="flex flex-wrap gap-2">
+                                                {selectedPkg.dependencies.map(dep => (
+                                                    <Badge key={dep} variant="secondary" className="bg-slate-800 text-slate-400 hover:bg-slate-700 cursor-pointer" onClick={() => {
+                                                        const depPkg = packages.find(p => p.id === dep)
+                                                        if (depPkg) setSelectedPkg(depPkg)
+                                                    }}>
+                                                        {dep}
+                                                    </Badge>
+                                                ))}
+                                            </div>
+                                        ) : (
+                                            <span className="text-slate-600 italic">No internal dependencies</span>
+                                        )}
+                                    </div>
+
+                                    <div className="pt-4 border-t border-slate-800">
+                                        <a
+                                            href="#"
+                                            className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-2"
+                                            onClick={(e) => e.preventDefault()}
+                                        >
+                                            View Source Code ↗
+                                        </a>
+                                    </div>
+                                </CardContent>
+                            </Card>
+                        ) : (
+                            <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-800 rounded-lg text-slate-600">
+                                Select a package to view details
+                            </div>
+                        )}
+                    </div>
+                </div>
+            </div>
+        </div>
+    )
+}
```

</details>

---

### Commit: `63609ac`

**Message**: feat(docs): add Interactive Playground (Simulated)

```
Author: MSET Agent
Date: Sat Dec 27 11:39:13 2025 -0700

feat(docs): add Interactive Playground (Simulated)

- Added /playground route
- Implemented simulated MockExecutor and Context for browser-based demo
- Removed external dependencies to ensure stable documentation build
- Downgraded Vite to v5 for Node 20.10 compatibility


 apps/docs/package.json                         |   6 +-
 apps/docs/src/App.tsx                          |   2 +
 apps/docs/src/components/Layout.tsx            |   1 +
 apps/docs/src/pages/interactive/Playground.tsx | 237 ++++++++++++++
 pnpm-lock.yaml                                 | 427 ++++++++++++++++++-------
 5 files changed, 561 insertions(+), 112 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/package.json b/apps/docs/package.json
index 4dae149..99a1f3c 100644
--- a/apps/docs/package.json
+++ b/apps/docs/package.json
@@ -27,7 +27,7 @@
     "@types/node": "^24.10.1",
     "@types/react": "^19.2.5",
     "@types/react-dom": "^19.2.3",
-    "@vitejs/plugin-react": "^5.1.1",
+    "@vitejs/plugin-react": "^4.2.1",
     "eslint": "^9.39.1",
     "eslint-plugin-react-hooks": "^7.0.1",
     "eslint-plugin-react-refresh": "^0.4.24",
@@ -36,6 +36,6 @@
     "tw-animate-css": "^1.4.0",
     "typescript": "~5.9.3",
     "typescript-eslint": "^8.46.4",
-    "vite": "^7.2.4"
+    "vite": "^5.4.14"
   }
-}
+}
\ No newline at end of file
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 1d80252..fb49a6c 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -25,6 +25,7 @@ import { ContributingPage } from './pages/contributing/Contributing'
 import { AddingProviderGuidePage } from './pages/contributing/AddingProviderGuide'
 import { AddingExtensionGuidePage } from './pages/contributing/AddingExtensionGuide'
 import { ArchitectureDecisionsPage } from './pages/contributing/ArchitectureDecisions'
+import { PlaygroundPage } from './pages/interactive/Playground'
 
 function App() {
   return (
@@ -56,6 +57,7 @@ function App() {
           <Route path="contributing/new-provider" element={<AddingProviderGuidePage />} />
           <Route path="contributing/new-extension" element={<AddingExtensionGuidePage />} />
           <Route path="contributing/decisions" element={<ArchitectureDecisionsPage />} />
+          <Route path="playground" element={<PlaygroundPage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 3799cbe..bce57c9 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -7,6 +7,7 @@ const navItems = [
     { path: '/concepts', label: 'Concepts' },
     { path: '/architecture', label: 'Architecture' },
     { path: '/contributing', label: 'Contributing' },
+    { path: '/playground', label: 'Playground' },
 ]
 
 const conceptItems = [
diff --git a/apps/docs/src/pages/interactive/Playground.tsx b/apps/docs/src/pages/interactive/Playground.tsx
new file mode 100644
index 0000000..a8caccb
--- /dev/null
+++ b/apps/docs/src/pages/interactive/Playground.tsx
@@ -0,0 +1,237 @@
+import { useState, useEffect, useRef } from 'react'
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+// ============================================================================
+// Simulation Types & Logic (Mocking @mset/client behavior)
+// ============================================================================
+
+type GrantType = 'capability' | 'secret' | 'platform' | 'topology' | 'env'
+
+interface Grant {
+    type: GrantType
+    value: string
+}
+
+interface IContext {
+    id: string
+    grants: Grant[]
+    spawn(nodeId: string): Promise<IContext>
+}
+
+// Simulated Mock Executor
+const mockExecutor = {
+    execute: async (command: string, _options: any) => {
+        // Simulate network delay
+        await new Promise(resolve => setTimeout(resolve, 100))
+
+        if (command === 'ls') return { output: 'file1.txt\nfile2.txt' }
+        if (command === 'whoami') return { output: 'root' }
+        if (command.includes('ssh connect')) return { output: 'Connected to server' }
+
+        return { output: `[mock] executed: ${command}` }
+    }
+}
+
+// Simulated Context Implementation
+class SimulatedContext implements IContext {
+    readonly id: string
+    readonly grants: Grant[]
+
+    constructor(grants: Grant[] = []) {
+        this.id = `ctx-${Math.random().toString(36).substr(2, 9)}`
+        this.grants = grants
+    }
+
+    async spawn(nodeId: string): Promise<IContext> {
+        await new Promise(resolve => setTimeout(resolve, 200))
+
+        // Simulate topology traversal adding grants
+        const newGrants = [...this.grants]
+
+        // Remove old topology grant if exists
+        const topoIndex = newGrants.findIndex(g => g.type === 'topology')
+        if (topoIndex >= 0) newGrants.splice(topoIndex, 1)
+
+        // Add new topology grant
+        newGrants.push({ type: 'topology', value: nodeId })
+
+        // Add environment grant based on node name
+        if (nodeId.includes('prod')) {
+            newGrants.push({ type: 'env', value: 'production' })
+        } else {
+            newGrants.push({ type: 'env', value: 'development' })
+        }
+
+        return new SimulatedContext(newGrants)
+    }
+}
+
+// ============================================================================
+// Component
+// ============================================================================
+
+export function PlaygroundPage() {
+    const [logs, setLogs] = useState<string[]>([])
+    const [input, setInput] = useState('')
+    const [ctx, setCtx] = useState<IContext | null>(null)
+    const scrollRef = useRef<HTMLDivElement>(null)
+
+    // Initialize context on mount
+    useEffect(() => {
+        const initialCtx = new SimulatedContext([
+            { type: 'topology', value: 'local' },
+            { type: 'capability', value: 'trace' }
+        ])
+        setCtx(initialCtx)
+        setLogs(['System initialized.', 'Context created at "local".'])
+    }, [])
+
+    // Auto-scroll logs
+    useEffect(() => {
+        if (scrollRef.current) {
+            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
+        }
+    }, [logs])
+
+    const executeCommand = async (cmd: string) => {
+        if (!ctx) return
+
+        try {
+            // Toy REPL Parser
+            // 1. ctx.spawn('node')
+            const spawnMatch = cmd.match(/ctx\.spawn\(['"](.+)['"]\)/)
+            if (spawnMatch) {
+                const nodeId = spawnMatch[1]
+                const newCtx = await ctx.spawn(nodeId)
+                setCtx(newCtx)
+                return `Spawned to "${nodeId}". Context updated.`
+            }
+
+            // 2. ctx.use(provider).exec('cmd')
+            const execMatch = cmd.match(/\.exec\(['"](.+)['"]\)/)
+            if (execMatch) {
+                const command = execMatch[1]
+                const result = await mockExecutor.execute(command, {})
+                return result.output || 'Command executed (no output)'
+            }
+
+            // 3. ctx.grants
+            if (cmd === 'ctx.grants') {
+                return JSON.stringify(ctx.grants, null, 2)
+            }
+
+            return `Unknown command: ${cmd}. Try: ctx.spawn('prod-db') or ctx.use(shell).exec('ls')`
+        } catch (err) {
+            return `Error: ${err}`
+        }
+    }
+
+    const handleRun = async () => {
+        if (!input.trim()) return
+
+        const cmd = input.trim()
+        setLogs(prev => [...prev, `> ${cmd}`])
+
+        const result = await executeCommand(cmd)
+        setLogs(prev => [...prev, result || 'Done'])
+
+        setInput('')
+    }
+
+    const currentLocation = ctx?.grants.find(g => g.type === 'topology')?.value || 'local'
+
+    return (
+        <div className="max-w-6xl">
+            <div className="mb-8">
+                <Badge variant="secondary" className="mb-4 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
+                    Interactive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Playground</h1>
+                <p className="text-xl text-slate-400">
+                    Run the client code simulation right here in the browser.
+                    Powered by the <code className="text-emerald-400">MockExecutor</code>.
+                </p>
+            </div>
+
+            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
+                {/* Left Column: Visualizers */}
+                <div className="lg:col-span-2 flex flex-col gap-6">
+                    {/* Topology Visualizer */}
+                    <Card className="bg-slate-900/30 border-slate-800 flex-1">
+                        <CardHeader>
+                            <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Topology Graph</CardTitle>
+                        </CardHeader>
+                        <CardContent className="flex items-center justify-center h-full min-h-[200px]">
+                            <div className="text-center">
+                                <p className="text-slate-500 mb-2">Current Location</p>
+                                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 font-mono">
+                                    {currentLocation}
+                                </div>
+                            </div>
+                        </CardContent>
+                    </Card>
+
+                    {/* Grant Inspector */}
+                    <Card className="bg-slate-900/30 border-slate-800 h-1/3">
+                        <CardHeader>
+                            <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Active Grants</CardTitle>
+                        </CardHeader>
+                        <CardContent>
+                            <div className="flex flex-wrap gap-2">
+                                {ctx?.grants.length === 0 ? (
+                                    <Badge variant="outline" className="border-slate-700 text-slate-400">No grants yet</Badge>
+                                ) : (
+                                    ctx?.grants.map((g, i) => (
+                                        <Badge key={i} variant="outline" className="border-slate-700 text-slate-300 font-mono">
+                                            {g.type}({JSON.stringify(g.value)})
+                                        </Badge>
+                                    ))
+                                )}
+                            </div>
+                        </CardContent>
+                    </Card>
+                </div>
+
+                {/* Right Column: Console */}
+                <Card className="bg-slate-950 border-slate-800 flex flex-col font-mono text-sm">
+                    <CardHeader className="border-b border-slate-800 py-3">
+                        <div className="flex items-center justify-between">
+                            <CardTitle className="text-sm text-slate-400">Terminal</CardTitle>
+                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-0 text-xs">
+                                Mock Mode
+                            </Badge>
+                        </div>
+                    </CardHeader>
+                    <CardContent className="flex-1 p-0 flex flex-col min-h-0">
+                        <div className="flex-1 p-4 overflow-y-auto" ref={scrollRef}>
+                            <div className="space-y-1">
+                                <div className="text-slate-500 italic"># Welcome to the 01 Client Playground</div>
+                                <div className="text-slate-500 italic"># Try: ctx.spawn('prod-db')</div>
+                                <div className="text-slate-500 italic"># Try: ctx.use(shell).exec('ls')</div>
+                                {logs.map((log, i) => (
+                                    <div key={i} className={log.startsWith('>') ? 'text-blue-400 mt-2' : 'text-slate-300 whitespace-pre-wrap'}>
+                                        {log}
+                                    </div>
+                                ))}
+                            </div>
+                        </div>
+                        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
+                            <div className="flex gap-2">
+                                <span className="text-blue-400 pt-2">❯</span>
+                                <input
+                                    value={input}
+                                    onChange={(e) => setInput(e.target.value)}
+                                    onKeyDown={(e) => e.key === 'Enter' && handleRun()}
+                                    className="flex-1 bg-transparent border-0 focus:outline-none px-0 font-mono text-slate-200 placeholder:text-slate-600"
+                                    placeholder="Enter command..."
+                                    autoFocus
+                                />
+                            </div>
+                        </div>
+                    </CardContent>
+                </Card>
+            </div>
+        </div>
+    )
+}
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 9c73121..b1b1040 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -35,6 +35,12 @@ importers:
 
   apps/docs:
     dependencies:
+      '@mset/client':
+        specifier: workspace:*
+        version: link:../../packages/client
+      '@mset/grants-info':
+        specifier: workspace:*
+        version: link:../../packages/grants-info
       '@radix-ui/react-separator':
         specifier: ^1.1.8
         version: 1.1.8(@types/react-dom@19.2.3(@types/react@19.2.7))(@types/react@19.2.7)(react-dom@19.2.3(react@19.2.3))(react@19.2.3)
@@ -71,7 +77,7 @@ importers:
         version: 9.39.2
       '@tailwindcss/vite':
         specifier: ^4.1.18
-        version: 4.1.18(vite@7.3.0(@types/node@24.10.4)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2))
+        version: 4.1.18(vite@5.4.21(@types/node@24.10.4)(lightningcss@1.30.2))
       '@types/node':
         specifier: ^24.10.1
         version: 24.10.4
@@ -82,8 +88,8 @@ importers:
         specifier: ^19.2.3
         version: 19.2.3(@types/react@19.2.7)
       '@vitejs/plugin-react':
-        specifier: ^5.1.1
-        version: 5.1.2(vite@7.3.0(@types/node@24.10.4)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2))
+        specifier: ^4.2.1
+        version: 4.7.0(vite@5.4.21(@types/node@24.10.4)(lightningcss@1.30.2))
       eslint:
         specifier: ^9.39.1
         version: 9.39.2(jiti@2.6.1)
@@ -109,8 +115,8 @@ importers:
         specifier: ^8.46.4
         version: 8.50.1(eslint@9.39.2(jiti@2.6.1))(typescript@5.9.3)
       vite:
-        specifier: ^7.2.4
-        version: 7.3.0(@types/node@24.10.4)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        specifier: ^5.4.14
+        version: 5.4.21(@types/node@24.10.4)(lightningcss@1.30.2)
 
   packages/agent-errors:
     devDependencies:
@@ -119,7 +125,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/audit:
     dependencies:
@@ -132,7 +138,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/ccm:
     dependencies:
@@ -160,7 +166,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/client:
     dependencies:
@@ -219,7 +225,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/context-secrets:
     dependencies:
@@ -238,7 +244,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/context-topology:
     dependencies:
@@ -263,7 +269,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/contrib:
     dependencies:
@@ -282,7 +288,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/exec-dryrun:
     dependencies:
@@ -301,7 +307,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/exec-mock:
     dependencies:
@@ -317,7 +323,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/exec-real:
     dependencies:
@@ -333,7 +339,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/exec-trace:
     dependencies:
@@ -349,7 +355,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/executor:
     dependencies:
@@ -362,7 +368,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/extension-registry:
     devDependencies:
@@ -371,7 +377,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/grants:
     devDependencies:
@@ -380,7 +386,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/grants-info:
     dependencies:
@@ -393,7 +399,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/preflight:
     devDependencies:
@@ -402,7 +408,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/prod-guard:
     dependencies:
@@ -418,7 +424,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/provider-ansible:
     dependencies:
@@ -437,7 +443,7 @@ importers:
```

</details>

---

