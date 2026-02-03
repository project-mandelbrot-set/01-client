# Archaeology Review: provider-interactive

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-interactive` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-interactive-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-interactive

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-interactive`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-interactive`

```
1c86f49 fix(tests): update grant count expectation for tailscale provider
9ad7571 feat(provider-community-scripts): add stdin pre-answering for install prompts
f395e51 docs(provider-interactive): add comprehensive PTY session guide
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

### Commit: `9ad7571`

**Message**: feat(provider-community-scripts): add stdin pre-answering for install prompts

```
Author: Shadow Runner
Date: Wed Dec 31 23:07:27 2025 -0700

feat(provider-community-scripts): add stdin pre-answering for install prompts

Enables non-interactive Docker LXC deployment by pre-answering prompts:

Extended DockerLxcOptions with post-install options:
- installDockerCompose?: boolean (default: true)
- installPortainer?: boolean (default: false)
- installPortainerAgent?: boolean (default: false)
- exposeDockerSocket?: 'none' | 'local' | 'all' (default: 'none')

Added buildStdinResponses() to generate prompt answers:
- Answers Docker Compose, Portainer, TCP socket prompts
- Handles conditional Portainer Agent prompt

Updated runCommand helper and both deployment methods:
- runCommand now accepts optional stdin parameter
- Pipes pre-built responses to spawned process

Part of K3s 0→1 implementation journey - Phase 2.5 completion.


 examples/k3s-step3-bootstrap.ts                    |  5 ++
 .../provider-community-scripts/src/provider.ts     | 86 ++++++++++++++++++----
 .../provider-community-scripts/src/types.ts        | 35 +++++++++
 3 files changed, 113 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 322257a..7788ca7 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -30,6 +30,11 @@ const BOOTSTRAP_CONFIG = {
     cores: 2,
     memory: 4096,
     disk: '16G',
+    // Post-install options (pre-answered via stdin)
+    installDockerCompose: true,
+    installPortainer: false,
+    installPortainerAgent: false,
+    exposeDockerSocket: 'none' as const,
 };
 
 const EXECUTE = process.env.EXECUTE === 'true';
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index 72fad64..fcd1b1b 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -21,6 +21,39 @@ import type {
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
 
+/**
+ * Build stdin responses for install script prompts based on options.
+ * 
+ * The install script prompts in order:
+ * 1. "Install Docker Compose v2 plugin?" (y/N)
+ * 2. "Would you like to add Portainer (UI)?" (y/N)
+ * 3a. If Portainer=no: "Install Portainer Agent?" (y/N)
+ * 3b. "Expose Docker TCP socket?" (n/l/a)
+ * 
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/docker-install.sh
+ */
+function buildStdinResponses(options: DockerLxcOptions): string {
+    const responses: string[] = [];
+
+    // 1. Docker Compose (default: yes for convenience)
+    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
+
+    // 2. Portainer UI (default: no - most users don't need it)
+    responses.push(options.installPortainer ? 'y' : 'n');
+
+    // 3a. Portainer Agent - only prompted if Portainer UI is 'n'
+    if (!options.installPortainer) {
+        responses.push(options.installPortainerAgent ? 'y' : 'n');
+    }
+
+    // 3b. Docker TCP socket (n=none, l=local, a=all)
+    const socketChoice = options.exposeDockerSocket ?? 'none';
+    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
+    responses.push(socketMap[socketChoice]);
+
+    return responses.join('\n');
+}
+
 /**
  * Build the bash command to run the community Docker script.
  * 
@@ -29,10 +62,14 @@ import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.j
  * - CTID for container ID
  * - Various settings via env vars
  * 
+ * Also includes stdin piping for install script prompts.
+ * 
  * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/docker.sh
  */
-function buildDockerScriptCommand(options: DockerLxcOptions): string {
+function buildDockerScriptCommand(options: DockerLxcOptions): { command: string; stdin: string } {
     const envVars: string[] = [
+        // Terminal for whiptail (required for container creation)
+        'TERM=xterm',
         // Force non-interactive mode
         'DEBIAN_FRONTEND=noninteractive',
         // Container type: 1 = privileged (required for Docker)
@@ -41,10 +78,14 @@ function buildDockerScriptCommand(options: DockerLxcOptions): string {
         `CTID=${options.vmid}`,
         // Hostname
         `HN=${options.hostname}`,
-        // Resources
-        `CORE_COUNT=${options.cores ?? 2}`,
-        `RAM_SIZE=${options.memory ?? 2048}`,
-        `DISK_SIZE=${options.disk ?? '8'}`,
+        // Resources (using var_ prefix as expected by community scripts)
+        `var_cpu=${options.cores ?? 2}`,
+        `var_ram=${options.memory ?? 2048}`,
+        `var_disk=${options.disk?.replace('G', '') ?? '8'}`,
+        `var_os=${options.verbose ? 'debian' : 'debian'}`,
+        `var_version=12`,
+        // Privileged for Docker/K3s
+        `var_unprivileged=0`,
         // Storage
         `PCT_STORAGE=${options.storage ?? 'local-lvm'}`,
     ];
@@ -54,12 +95,16 @@ function buildDockerScriptCommand(options: DockerLxcOptions): string {
     }
 
     // Build the command
-    // The community script URL
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
 
     // Set env vars and run the script
     const envString = envVars.join(' ');
-    return `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    const command = `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    // Build stdin responses for install prompts
+    const stdin = buildStdinResponses(options);
+
+    return { command, stdin };
 }
 
 /**
@@ -112,9 +157,9 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
         },
     }))
     .withReal((ctx, config) => {
-        // Helper to run commands on the Proxmox host
+        // Helper to run commands on the Proxmox host with optional stdin
         // In real implementation, this would SSH to the Proxmox host
-        const runCommand = async (command: string): Promise<{ stdout: string; stderr: string }> => {
+        const runCommand = async (command: string, stdin?: string): Promise<{ stdout: string; stderr: string }> => {
             // For now, execute locally (assumes running on Proxmox host)
             // TODO: Integrate with SSH provider for remote execution
             return new Promise((resolve, reject) => {
@@ -132,6 +177,12 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     }
                 });
                 proc.on('error', reject);
+
+                // Pipe stdin if provided (for pre-answering prompts)
+                if (stdin) {
+                    proc.stdin.write(stdin);
+                    proc.stdin.end();
+                }
             });
         };
 
@@ -141,10 +192,10 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
                 }
 
-                const command = buildDockerScriptCommand(options);
+                const { command, stdin } = buildDockerScriptCommand(options);
 
                 try {
-                    await runCommand(command);
+                    await runCommand(command, stdin);
 
                     // Get the container IP after deployment
                     const ip = await getContainerIpFromPct(options.vmid, runCommand);
@@ -168,11 +219,20 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Streaming Docker LXC deployment: ${options.hostname}`);
                 }
 
-                const command = buildDockerScriptCommand(options);
+                const { command, stdin } = buildDockerScriptCommand(options);
 
                 // Use centralized stream executor for audit integration
+                // Spawn with stdin piping for pre-answering prompts
                 const stream = createStreamExecutor({
-                    spawn: () => spawn('bash', ['-c', command]),
+                    spawn: () => {
+                        const proc = spawn('bash', ['-c', command]);
+                        // Pre-answer prompts via stdin
+                        if (stdin) {
+                            proc.stdin.write(stdin);
+                            proc.stdin.end();
+                        }
+                        return proc;
+                    },
                     audit: {
                         contextId: `community-scripts:${config.proxmoxHost}`,
                         command,
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index cc7f646..be93563 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -12,6 +12,8 @@
  * - CT_TYPE=1 (privileged)
  * - PCT_OPTIONS for resource configuration
  * - SSH_KEY for key injection
+ * 
+ * Post-install options are passed via stdin pre-answering to the install script.
  */
 export interface DockerLxcOptions {
     /** Container VMID (must be unique on the Proxmox host) */
@@ -43,6 +45,39 @@ export interface DockerLxcOptions {
 
     /** Skip confirmation prompts (for automation) */
     unattended?: boolean;
+
+    // =========================================================================
+    // Post-Installation Options (passed via stdin pre-answering)
+    // =========================================================================
+
+    /**
+     * Install Docker Compose v2 plugin.
+     * @default true
+     */
+    installDockerCompose?: boolean;
+
+    /**
+     * Install Portainer web UI for Docker management.
+     * If true, installs Portainer CE on port 9443.
+     * @default false
+     */
+    installPortainer?: boolean;
+
+    /**
+     * Install Portainer Agent for remote management.
+     * Only used if installPortainer is false.
+     * @default false
+     */
+    installPortainerAgent?: boolean;
+
+    /**
+     * Expose Docker TCP socket for remote access.
+     * - 'none': No TCP socket (default, most secure)
+     * - 'local': Expose on 127.0.0.1:2375 only
+     * - 'all': Expose on 0.0.0.0:2375 (insecure!)
+     * @default 'none'
+     */
+    exposeDockerSocket?: 'none' | 'local' | 'all';
 }
 
 /**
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

