# Archaeology Review: execution-engine

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `execution-engine` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/execution-engine-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: execution-engine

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
5. **Focus on your domain**: Only analyze patterns relevant to `execution-engine`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `execution-engine`

```
9af3b0d archaeology(P1): executor layer deep dive complete
83c5feb feat(executor): add timeout detection and failure classification
dc0c778 fix(long-running): use output instead of stdout in ExecutorResult
d569d60 feat(dx): fail-loud execution with strict and requireOutput options
ac7bc98 fix(executor): use single quotes for base64 in execScript
1189e9d feat(executor): add execScript() for safe multi-line script execution over SSH
c54e5aa feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution
16db45b feat(provider-community-scripts): add SSH executor injection for remote execution
fe7ce56 feat(client): wire pty option through fluent API to executor chain
85f752f feat(executor): add PTY support for interactive scripts (DX-006/DX-007)
27b8b68 fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps
300a84f fix(client-fluent): resolve secrets from vault before execution
4fe3a2d refactor(proxmox): migrate to createStreamExecutor abstraction
f3f3bed docs: enhance package READMEs with streaming execution patterns
10878af feat(providers): complete streaming execution across SSH and Proxmox
3cf4639 feat(executor): add streaming execution support
80fbc71 docs(provider-core): add comprehensive execution utilities guide
117c9fe docs(executor): add comprehensive README with patterns and pitfalls
23cc90c fix(executor): convert dynamic imports to static for fail-fast handler registration
0206f0c feat(types): migrate ExecutionMode to @mset/types socket
c017ee6 feat(executor): implement handler registry, decompose God Executor
74c2bab feat(client-fluent): true per-step execution modes
db4c67b feat(provider-caddy): add remote execution support via context executor
4f02a8a feat(client-fluent): Wire up real execution with TopologyGraph
59d7b11 refactor: Decouple context from executor (create context-executor extension)
469c6ef feat: Add getExecutor() to IContext for type-safe executor access
52437de feat(executor): implement execution engine (real, mock, trace, dryrun)
cf6c053 feat(core): implement execution context and errors
b17b5b6 docs: add Layer 1 deep dive - execution modes
4a23d58 docs: add Layer 0 deep dives - executor and grants-info
```

---

## Commit Details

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

### Commit: `83c5feb`

**Message**: feat(executor): add timeout detection and failure classification

```
Author: Shadow Runner
Date: Mon Jan 5 10:49:45 2026 -0700

feat(executor): add timeout detection and failure classification

- Add failureType, wasTimeout, signal, suggestions to ExecutorResult
- Implement timeout detection via spawn signal (SIGTERM/SIGKILL)
- Classify failures: timeout, auth, connection, command, unknown
- Add timeoutMs option to ExecOptions (default 60s, was 30s)
- Wire timeout and failure info through chain-builder to ChainExecResult
- Add MSET_DEBUG_SSH=true debug logging for pct investigation
- Add COMMAND_TIMEOUT and LARGE_TRANSFER_TIMEOUT error patterns
- Error patterns include tool suggestions (rsync, nohup+poll)

P0 fix for silent failures remediation per right-tool-for-job analysis


 core                                               | Bin 0 -> 11595776 bytes
 packages/client/client-fluent/src/chain-builder.ts |  61 ++++++++++-
 packages/core/executor/src/real/executor.ts        | 121 ++++++++++++++++-----
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  18 ++-
 packages/core/executor/src/types.ts                |  29 +++++
 packages/tooling/middleware-errors/src/enricher.ts |  72 ++++++++++++
 6 files changed, 272 insertions(+), 29 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/core b/core
new file mode 100644
index 0000000..13d6667
Binary files /dev/null and b/core differ
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b7b70b0..c7d5ad4 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -128,6 +128,31 @@ export interface ExecOptions {
      * await mset().ssh(host).exec(cmd, { pty: { enabled: true, term: 'xterm-256color' } });
      */
     pty?: boolean | PtyOptions;
+
+    /**
+     * Timeout in milliseconds for command execution.
+     * 
+     * If exceeded, the command is killed and result includes:
+     * - `wasTimeout: true`
+     * - `failureType: 'timeout'`
+     * 
+     * For long-running operations (>60s), consider using Ansible async 
+     * or the nohup polling pattern instead of extending the timeout.
+     * 
+     * @default 60000 (60 seconds)
+     * @example
+     * // Allow 10 minutes for K3s install
+     * await mset().ssh(host).exec('curl -sfL https://get.k3s.io | sh -', { 
+     *     timeoutMs: 600000 
+     * });
+     * 
+     * @example
+     * // Short timeout for health checks
+     * await mset().ssh(host).exec('curl localhost:8080/health', { 
+     *     timeoutMs: 5000 
+     * });
+     */
+    timeoutMs?: number;
 }
 
 /**
@@ -168,6 +193,29 @@ export interface ChainExecResult {
     /** True if stdout is empty or whitespace only */
     readonly isEmpty: boolean;
 
+    /**
+     * True if command was killed due to timeout.
+     * When true, failureType will also be 'timeout'.
+     */
+    wasTimeout: boolean;
+
+    /**
+     * Classification of failure type when exitCode !== 0.
+     * 
+     * - 'timeout': Command was killed due to timeout
+     * - 'auth': SSH authentication failed
+     * - 'connection': Failed to establish connection
+     * - 'command': Command completed but with non-zero exit code
+     * - 'unknown': Failure type could not be determined
+     */
+    failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown';
+
+    /**
+     * Suggestions for resolving the failure.
+     * Populated by error-as-guidance patterns.
+     */
+    suggestions?: string[];
+
     /**
      * Parse stdout as JSON.
      * @throws AgentDiagnosticError if parsing fails
@@ -198,11 +246,17 @@ function createExecResult(data: {
     command: string;
     timing: ChainExecResult['timing'];
     trace?: readonly MsetTraceRecord[];
+    wasTimeout?: boolean;
+    failureType?: ChainExecResult['failureType'];
+    suggestions?: string[];
 }): ChainExecResult {
     const stdout = data.stdout;
 
     return {
         ...data,
+        wasTimeout: data.wasTimeout ?? false,
+        failureType: data.failureType,
+        suggestions: data.suggestions,
 
         get ok() {
             return data.exitCode === 0 && data.stdout.trim().length > 0;
@@ -1741,7 +1795,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Common executor options
         const execOptions: ExecutorOptions = {
             target,
-            timeoutMs: 30000,
+            timeoutMs: userExecOptions?.timeoutMs ?? 60000, // Default 60s, configurable via exec options
             secrets,
             topologyPath,
             // Pass PTY option through to executor for interactive script support
@@ -1808,7 +1862,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enforces strict and requireOutput options if specified.
      */
     private formatResult(
-        result: { output?: string; error?: string },
+        result: { output?: string; error?: string; wasTimeout?: boolean; failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown'; suggestions?: string[] },
         chain: ChainStep[],
         host: string,
         command: string,
@@ -1875,6 +1929,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             command,
             timing,
             trace,
+            wasTimeout: result.wasTimeout,
+            failureType: result.failureType,
+            suggestions: result.suggestions,
         });
     }
 }
diff --git a/packages/core/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
index e264ce7..8462410 100644
--- a/packages/core/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
@@ -67,21 +67,15 @@ export class RealExecutor implements IExecutor {
 
                 // Inject keys and build nested command
                 // Prefer secretResolver if available, fall back to secrets Map
-                const executeWithKeys = async (modifiedChain: ChainStep[]) => {
+                const executeWithKeys = async (modifiedChain: ChainStep[]): Promise<ExecutorResult> => {
                     const cmd = this.keyManager.buildChainCommand(
                         modifiedChain,
                         command,
                         options?.pty ? { pty: options.pty } : undefined
                     );
 
-                    const output = await this.runShellCommand(cmd, options);
-                    return {
-                        traced: false,
-                        command: cmd,
-                        output,
-                        mode: 'execute' as const,
-                        durationMs: Date.now() - startTime,
-                    };
+                    const result = await this.runShellCommand(cmd, options);
+                    return this.buildResult(cmd, result, startTime);
                 };
 
                 if (options?.secretResolver) {
@@ -91,28 +85,91 @@ export class RealExecutor implements IExecutor {
                 }
             }
 
-            const output = await this.runShellCommand(finalCommand, options);
+            const result = await this.runShellCommand(finalCommand, options);
+            return this.buildResult(finalCommand, result, startTime);
+        } catch (error) {
+            // Classify catch errors (these are setup/config errors, not command failures)
             return {
                 traced: false,
-                command: finalCommand,
-                output,
+                command,
+                output: '',
+                error: error instanceof Error ? error.message : String(error),
                 mode: 'execute',
                 durationMs: Date.now() - startTime,
+                failureType: 'unknown',
+                wasTimeout: false,
             };
-        } catch (error) {
+        }
+    }
+
+    /**
+     * Build ExecutorResult with proper failure classification.
+     */
+    private buildResult(
+        command: string,
+        result: { stdout: string; stderr: string; exitCode: number; signal?: string; wasTimeout: boolean },
+        startTime: number
+    ): ExecutorResult {
+        const durationMs = Date.now() - startTime;
+
+        // Success case
+        if (result.exitCode === 0) {
             return {
                 traced: false,
                 command,
-                output: '',
-                error: error instanceof Error ? error.message : String(error),
+                output: result.stdout,
                 mode: 'execute',
-                durationMs: Date.now() - startTime,
+                durationMs,
+                wasTimeout: false,
             };
         }
+
+        // Failure case - classify the failure type
+        let failureType: ExecutorResult['failureType'] = 'command';
+        const combinedOutput = result.stderr + result.stdout;
+
+        if (result.wasTimeout) {
+            failureType = 'timeout';
+        } else if (
+            combinedOutput.includes('Permission denied') ||
+            combinedOutput.includes('publickey') ||
+            combinedOutput.includes('authentication')
+        ) {
+            failureType = 'auth';
+        } else if (
+            combinedOutput.includes('Connection refused') ||
+            combinedOutput.includes('Connection timed out') ||
+            combinedOutput.includes('No route to host') ||
+            combinedOutput.includes('Host is unreachable')
+        ) {
+            failureType = 'connection';
+        }
+
+        return {
+            traced: false,
+            command,
+            output: result.stdout || result.stderr,
+            error: `Command failed with exit code ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}: ${result.stderr || result.stdout}`,
+            mode: 'execute',
+            durationMs,
+            failureType,
+            wasTimeout: result.wasTimeout,
+            ...(result.signal ? { signal: result.signal } : {}),
+        };
     }
 
-    private runShellCommand(command: string, options?: ExecutorOptions): Promise<string> {
-        return new Promise((resolve, reject) => {
+    /**
+     * Internal result from shell command execution.
+     * Contains all data needed for failure classification.
+     */
+    private runShellCommand(command: string, options?: ExecutorOptions): Promise<{
+        stdout: string;
+        stderr: string;
+        exitCode: number;
+        signal?: string;
+        wasTimeout: boolean;
+    }> {
+        return new Promise((resolve) => {
             // Build environment based on secureEnv setting
             let env: NodeJS.ProcessEnv;
             if (options?.secureEnv) {
@@ -139,22 +196,34 @@ export class RealExecutor implements IExecutor {
                 timeout: options?.timeoutMs,
             });
 
-
             let stdout = '';
             let stderr = '';
 
             child.stdout.on('data', data => { stdout += data.toString(); });
             child.stderr.on('data', data => { stderr += data.toString(); });
 
-            child.on('close', code => {
-                if (code === 0) {
-                    resolve(stdout);
-                } else {
-                    reject(new Error(`Command failed with code ${code}: ${stderr || stdout}`));
-                }
+            child.on('close', (code, signal) => {
+                // Detect if killed by timeout (SIGTERM from Node's timeout option)
+                const wasTimeout = signal === 'SIGTERM' || signal === 'SIGKILL';
+
+                resolve({
+                    stdout,
+                    stderr,
+                    exitCode: code ?? (wasTimeout ? 124 : 1), // 124 is standard timeout exit code
+                    ...(signal ? { signal } : {}),
+                    wasTimeout,
+                });
             });
 
-            child.on('error', reject);
+            child.on('error', (err) => {
+                // Process spawn errors (e.g., command not found)
+                resolve({
+                    stdout: '',
+                    stderr: err.message,
+                    exitCode: 127, // Standard "command not found" code
+                    wasTimeout: false,
+                });
+            });
         });
     }
 }
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index 6107303..9b270d2 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -239,6 +239,15 @@ export class SshKeyManager implements ISshKeyManager {
      * @param options - Optional build options including PTY allocation
      */
     buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string {
+        const debug = process.env.MSET_DEBUG_SSH === 'true';
+        if (debug) {
+            console.log('[MSET_DEBUG] buildChainCommand input:', {
+                chainLength: chain.length,
+                innerCommand: innerCommand.substring(0, 100),
+                steps: chain.map(s => ({ type: s.type, target: s.target }))
+            });
+        }
+
         const sshSteps = chain.filter((s): s is SshStep => s.type === 'ssh');
         const otherSteps = chain.filter(s => s.type !== 'ssh');
 
@@ -290,7 +299,11 @@ export class SshKeyManager implements ISshKeyManager {
             const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
             const quotedCommand = this.quote(innerCmd);
 
-            return `ssh ${ptyArg} -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
+            const finalCmd = `ssh ${ptyArg} -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
+            if (debug) {
+                console.log('[MSET_DEBUG] buildChainCommand output (2-hop):', finalCmd.substring(0, 200));
+            }
+            return finalCmd;
         }
 
         // For 1-hop or 3+ hops, nest the SSH commands
@@ -300,6 +313,9 @@ export class SshKeyManager implements ISshKeyManager {
             if (!sshStep) continue;
             cmd = this.buildSshCommand(sshStep, cmd, options);
         }
+        if (debug) {
+            console.log('[MSET_DEBUG] buildChainCommand output (n-hop):', cmd.substring(0, 200));
+        }
         return cmd;
     }
 
diff --git a/packages/core/executor/src/types.ts b/packages/core/executor/src/types.ts
index 345c3a9..fa48c01 100644
--- a/packages/core/executor/src/types.ts
+++ b/packages/core/executor/src/types.ts
@@ -68,6 +68,35 @@ export interface ExecutorResult {
 
     /** Which executor mode was used */
     mode: 'trace' | 'mock' | 'dry-run' | 'execute';
+
+    /**
+     * Classification of failure type when error occurred.
+     * 
+     * - 'timeout': Command was killed due to timeout
+     * - 'auth': SSH authentication failed
+     * - 'connection': Failed to establish connection
+     * - 'command': Command completed but with non-zero exit code
+     * - 'unknown': Failure type could not be determined
+     */
+    failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown';
+
+    /**
+     * True if the command was terminated due to timeout.
+     * When true, failureType will also be 'timeout'.
+     */
+    wasTimeout?: boolean;
+
+    /**
+     * Signal that terminated the process (if any).
+     * Examples: 'SIGTERM', 'SIGKILL', 'SIGINT'
+     */
+    signal?: string;
+
+    /**
+     * Suggestions for resolving the failure.
+     * Populated by error-as-guidance patterns.
+     */
+    suggestions?: string[];
 }
 
 // =============================================================================
diff --git a/packages/tooling/middleware-errors/src/enricher.ts b/packages/tooling/middleware-errors/src/enricher.ts
index c65781f..1093e10 100644
--- a/packages/tooling/middleware-errors/src/enricher.ts
+++ b/packages/tooling/middleware-errors/src/enricher.ts
@@ -22,6 +22,9 @@ export const ERROR_PATTERNS = {
     SSH_HOST_KEY_FAILED: 'SSH_HOST_KEY_FAILED',
     SSH_CONNECTION_REFUSED: 'SSH_CONNECTION_REFUSED',
     SSH_CONNECTION_TIMEOUT: 'SSH_CONNECTION_TIMEOUT',
+    // Timeout Patterns (Error-as-Guidance)
+    COMMAND_TIMEOUT: 'COMMAND_TIMEOUT',
+    LARGE_TRANSFER_TIMEOUT: 'LARGE_TRANSFER_TIMEOUT',
     // Proxmox/LXC Patterns
     PCT_TEMPLATE_NOT_FOUND: 'PCT_TEMPLATE_NOT_FOUND',
     PCT_PERMISSION_DENIED: 'PCT_PERMISSION_DENIED',
@@ -351,6 +354,75 @@ const builtInPatterns: ErrorPattern[] = [
             'Remove old logs: journalctl --vacuum-time=3d',
         ],
     },
+    // === Timeout Patterns (Error-as-Guidance) ===
+    {
+        name: 'COMMAND_TIMEOUT',
+        match: /SIGTERM|SIGKILL|timed? ?out|exit.*code.*124/i,
+        suggest: (error) => {
+            const suggestions: string[] = [
+                '⏱️ Command was killed due to timeout',
+                '',
+            ];
+
+            // Detect context from error message
+            const isInstall = /install|curl.*sh|apt|build|compile|k3s/i.test(error.message);
+            const isTransfer = /scp|rsync|transfer|\.(tar|gz|zip)|image|docker.*save/i.test(error.message);
+
+            if (isTransfer) {
+                suggestions.push(
+                    '💡 Large file transfers should use rsync with resume support:',
+                    '',
+                    '  // rsync pattern (when available)',
+                    '  await mset().ssh(host).exec(`rsync -avz --partial --progress /src /dest`);',
+                    '',
+                    '  // Or increase timeout for exec():',
+                    '  await mset().ssh(host).exec(cmd, { timeoutMs: 600000 }); // 10 min',
+                );
+            } else if (isInstall) {
+                suggestions.push(
+                    '💡 Long-running commands should use nohup + polling pattern:',
+                    '',
+                    '  // Start in background',
+                    '  await chain.exec(`nohup ./install.sh > /tmp/install.log 2>&1 &`);',
+                    '',
+                    '  // Poll for completion',
+                    '  await chain.waitFor(`grep -q COMPLETE /tmp/install.log`, { timeoutMs: 3600000 });',
+                    '',
+                    '  // Or use Ansible async/poll pattern (recommended for >5min operations)',
+                );
+            } else {
+                suggestions.push(
+                    '💡 Increase timeout or use background execution:',
+                    '',
+                    '  // Increase timeout',
+                    '  await chain.exec(cmd, { timeoutMs: 600000 }); // 10 min',
+                    '',
+                    '  // Or background with nohup',
+                    '  await chain.exec(`nohup ${cmd} > /tmp/out.log 2>&1 &`);',
+                );
+            }
+
+            return suggestions;
+        },
+    },
+    {
+        name: 'LARGE_TRANSFER_TIMEOUT',
+        match: /exit.*255.*\.(tar|gz|zip|image)|timeout.*transfer|scp.*exit/i,
+        suggest: () => [
+            '⏱️ Large file transfer timed out',
+            '',
+            '💡 Use rsync with resume support instead of scp/cat pipe:',
+            '',
+            '  // rsync with partial (resume) support',
+            '  rsync -avz --partial --progress -e ssh /local/file.tar user@host:/remote/',
+            '',
+            '  // Or use the nohup + poll pattern for multi-hop:',
+            '  // 1. Start transfer in background on source host',
+            '  await srcChain.exec(`nohup scp file.tar dest:/path/ > /tmp/scp.log 2>&1 &`);',
+            '  // 2. Poll until file appears on destination',
+            '  await destChain.waitFor(`stat /path/file.tar`, { timeoutMs: 1800000 });',
+        ],
+    },
 ];
 
 /**
```

</details>

---

### Commit: `dc0c778`

**Message**: fix(long-running): use output instead of stdout in ExecutorResult

```
Author: Shadow Runner
Date: Sun Jan 4 10:20:29 2026 -0700

fix(long-running): use output instead of stdout in ExecutorResult

Pre-existing bug: ExecutorResult has 'output' not 'stdout'.
Also removed unused GrantAuditEvent import.


 .../providers/provider-long-running/src/file-transfer.ts    |  8 ++++----
 .../provider-long-running/src/long-running-exec.ts          | 13 ++++++-------
 2 files changed, 10 insertions(+), 11 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-long-running/src/file-transfer.ts b/packages/providers/provider-long-running/src/file-transfer.ts
index 9cef5be..3f9188d 100644
--- a/packages/providers/provider-long-running/src/file-transfer.ts
+++ b/packages/providers/provider-long-running/src/file-transfer.ts
@@ -122,7 +122,7 @@ export async function transferViaHttp(
     try {
         // Get source file size
         const sizeResult = await execOnSource(`stat -c %s "${source}" 2>/dev/null || echo "0"`);
-        const fileSize = parseInt(sizeResult.stdout?.trim() || '0');
+        const fileSize = parseInt(sizeResult.output?.trim() || '0');
 
         if (fileSize === 0) {
             return {
@@ -136,7 +136,7 @@ export async function transferViaHttp(
 
         // Get source host IP
         const ipResult = await execOnSource("hostname -I | awk '{print $1}'");
-        const sourceIp = ipResult.stdout?.trim();
+        const sourceIp = ipResult.output?.trim();
 
         if (!sourceIp) {
             return {
@@ -172,7 +172,7 @@ export async function transferViaHttp(
             await new Promise(r => setTimeout(r, pollIntervalMs));
 
             const destSizeResult = await execOnDest(`stat -c %s "${destPath}" 2>/dev/null || echo "0"`);
-            const currentSize = parseInt(destSizeResult.stdout?.trim() || '0');
+            const currentSize = parseInt(destSizeResult.output?.trim() || '0');
 
             if (onProgress) {
                 onProgress(currentSize, targetSize);
@@ -260,7 +260,7 @@ export async function transferViaScp(
 
     if (result.ok) {
         const sizeResult = await execOnSource(`stat -c %s "${source}" 2>/dev/null || echo "0"`);
-        const fileSize = parseInt(sizeResult.stdout?.trim() || '0');
+        const fileSize = parseInt(sizeResult.output?.trim() || '0');
 
         return {
             ok: true,
diff --git a/packages/providers/provider-long-running/src/long-running-exec.ts b/packages/providers/provider-long-running/src/long-running-exec.ts
index 1adeb13..5d2462f 100644
--- a/packages/providers/provider-long-running/src/long-running-exec.ts
+++ b/packages/providers/provider-long-running/src/long-running-exec.ts
@@ -15,7 +15,6 @@
  */
 
 import type { ExecutorResult } from '@mset/executor';
-import type { GrantAuditEvent } from '@mset/grants';
 
 /**
  * Options for long-running command execution
@@ -174,7 +173,7 @@ export async function executeLongRunning(
 
         // Check process status
         const statusResult = await execFn(generateStatusCheckCommand(marker));
-        const statusLine = statusResult.stdout?.trim() || '';
+        const statusLine = statusResult.output?.trim() || '';
 
         if (statusLine.startsWith('DONE|')) {
             const exitCode = parseInt(statusLine.split('|')[1] || '0');
@@ -184,7 +183,7 @@ export async function executeLongRunning(
             return {
                 ok: exitCode === 0,
                 exitCode,
-                stdout: logResult.stdout || '',
+                stdout: logResult.output || '',
                 stderr: '',
                 timedOut: false,
                 elapsedMs: Date.now() - startTime,
@@ -194,7 +193,7 @@ export async function executeLongRunning(
         // If output file specified, check size-based completion
         if (outputFile) {
             const sizeResult = await execFn(generateFileSizeCheckCommand(outputFile));
-            const size = parseInt(sizeResult.stdout?.trim() || '0');
+            const size = parseInt(sizeResult.output?.trim() || '0');
 
             if (expectedSize && size >= expectedSize) {
                 // Size reached expected, wait for process to finish
@@ -208,13 +207,13 @@ export async function executeLongRunning(
                     // Wait a bit more for process to actually finish
                     await new Promise(r => setTimeout(r, 2000));
                     const finalCheck = await execFn(generateStatusCheckCommand(marker));
-                    if (finalCheck.stdout?.includes('DONE')) {
+                    if (finalCheck.output?.includes('DONE')) {
                         const logResult = await execFn(generateReadLogCommand(marker));
                         await execFn(generateCleanupCommand(marker));
                         return {
                             ok: true,
                             exitCode: 0,
-                            stdout: logResult.stdout || '',
+                            stdout: logResult.output || '',
                             stderr: '',
                             timedOut: false,
                             elapsedMs: Date.now() - startTime,
@@ -235,7 +234,7 @@ export async function executeLongRunning(
     return {
         ok: false,
         exitCode: -1,
-        stdout: logResult.stdout || '',
+        stdout: logResult.output || '',
         stderr: 'Command timed out',
         timedOut: true,
         elapsedMs: Date.now() - startTime,
```

</details>

---

### Commit: `d569d60`

**Message**: feat(dx): fail-loud execution with strict and requireOutput options

```
Author: Shadow Runner
Date: Sat Jan 3 22:30:50 2026 -0700

feat(dx): fail-loud execution with strict and requireOutput options

ExecOptions now supports:
- strict: true → throws AgentDiagnosticError on non-zero exit code
  instead of returning result with exitCode !== 0
- requireOutput: true → throws if command succeeds but stdout is empty
  catches the silent failure case from K3s token retrieval scenario

Both options provide rich error context:
- Command that failed
- Host where it ran
- stderr preview
- Suggestions for troubleshooting

Example usage:
  await chain.exec('cat /var/lib/rancher/k3s/server/token', {
      strict: true,
      requireOutput: true  // Fail if token is empty
  });

Fixes: FEEDBACK-002 from friction analysis


 packages/client/client-fluent/src/chain-builder.ts | 107 +++++++++++++++++----
 1 file changed, 88 insertions(+), 19 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index f3ab904..b7b70b0 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -80,6 +80,35 @@ export interface ExecOptions {
     onStderr?: (data: string) => void;
     /** Callback for exit (streaming) */
     onExit?: (code: number) => void;
+
+    /**
+     * Strict mode - throw AgentDiagnosticError on non-zero exit code.
+     * 
+     * When true, failed commands throw immediately with detailed context
+     * instead of returning a result with exitCode !== 0.
+     * 
+     * @default false
+     * @example
+     * // Throws if command fails
+     * await mset().ssh(host).exec('kubectl get pods', { strict: true });
+     */
+    strict?: boolean;
+
+    /**
+     * Require non-empty stdout - throw if command succeeds but returns no output.
+     * 
+     * Catches the silent failure case where commands return exit code 0
+     * but produce no output (e.g., missing files, misconfigured paths).
+     * 
+     * @default false
+     * @example
+     * // Throws if token file is empty or missing
+     * await mset().ssh(host).exec('cat /var/lib/rancher/k3s/server/token', { 
+     *     requireOutput: true 
+     * });
+     */
+    requireOutput?: boolean;
+
     /**
      * Allocate a pseudo-terminal (PTY) for interactive scripts.
      * 
@@ -1763,19 +1792,20 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 });
             case 'trace':
                 const traceResult = await executeWithEnrichment(() => traceExecutor.execute(command, execOptions));
-                return this.formatResult(traceResult, chain, target, command, buildTiming(), trace);
+                return this.formatResult(traceResult, chain, target, command, buildTiming(), trace, userExecOptions);
             case 'dryrun':
                 const dryRunResult = await executeWithEnrichment(() => dryRunExecutor.execute(command, execOptions));
-                return this.formatResult(dryRunResult, chain, target, command, buildTiming(), trace);
+                return this.formatResult(dryRunResult, chain, target, command, buildTiming(), trace, userExecOptions);
             case 'real':
             default:
                 const realResult = await executeWithEnrichment(() => realExecutor.execute(command, execOptions));
-                return this.formatResult(realResult, chain, target, command, buildTiming(), trace);
+                return this.formatResult(realResult, chain, target, command, buildTiming(), trace, userExecOptions);
         }
     }
 
     /**
-     * Format executor result to ChainExecResult
+     * Format executor result to ChainExecResult.
+     * Enforces strict and requireOutput options if specified.
      */
     private formatResult(
         result: { output?: string; error?: string },
@@ -1783,24 +1813,63 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         host: string,
         command: string,
         timing: { startedAt: Date; endedAt: Date; durationMs: number },
-        trace?: readonly MsetTraceRecord[]
+        trace?: readonly MsetTraceRecord[],
+        execOptions?: ExecOptions
     ): ChainExecResult {
-        if (result.error) {
-            return createExecResult({
-                stdout: result.output || '',
-                stderr: result.error,
-                exitCode: 1,
-                chain,
-                host,
-                command,
-                timing,
-                trace,
-            });
+        const stdout = result.output || '';
+        const stderr = result.error || '';
+        const exitCode = result.error ? 1 : 0;
+
+        // Enforce strict mode - throw on non-zero exit
+        if (execOptions?.strict && exitCode !== 0) {
+            throw new AgentDiagnosticError(
+                `Command failed with exit code ${exitCode}: ${command.substring(0, 100)}`,
+                {
+                    operation: 'exec (strict mode)',
+                    attempted: [command.substring(0, 200)],
+                    suggestions: [
+                        'Check command syntax and spelling',
+                        stderr ? `stderr: ${stderr.substring(0, 200)}` : 'No stderr output',
+                        'Remove { strict: true } to get result instead of throwing',
+                    ],
+                    context: {
+                        host,
+                        exitCode,
+                        command: command.substring(0, 200),
+                        stderrPreview: stderr.substring(0, 500),
+                    },
+                }
+            );
         }
+
+        // Enforce requireOutput - throw on empty stdout
+        if (execOptions?.requireOutput && stdout.trim().length === 0) {
+            throw new AgentDiagnosticError(
+                `Command produced no output: ${command.substring(0, 100)}`,
+                {
+                    operation: 'exec (requireOutput)',
+                    attempted: [command.substring(0, 200)],
+                    suggestions: [
+                        'Command succeeded (exit 0) but returned empty output',
+                        'Check if file/resource exists',
+                        'Verify path is correct',
+                        stderr ? `stderr: ${stderr.substring(0, 200)}` : 'No stderr output',
+                        'Remove { requireOutput: true } to allow empty results',
+                    ],
+                    context: {
+                        host,
+                        exitCode,
+                        command: command.substring(0, 200),
+                        stdoutLength: stdout.length,
+                    },
+                }
+            );
+        }
+
         return createExecResult({
-            stdout: result.output || '',
-            stderr: '',
-            exitCode: 0,
+            stdout,
+            stderr,
+            exitCode,
             chain,
             host,
             command,
```

</details>

---

### Commit: `ac7bc98`

**Message**: fix(executor): use single quotes for base64 in execScript

```
Author: Shadow Runner
Date: Thu Jan 1 11:44:10 2026 -0700

fix(executor): use single quotes for base64 in execScript

Changed from double quotes to single quotes around base64 content:
  echo '...' instead of echo "..."

This prevents shell expansion of any characters in the base64 that
might be interpreted as shell variables.

Also added test scripts:
- test-nested-base64.ts - nested base64 verification
- test-large-script.ts - 920-byte script with case statements
- debug-bash.ts - remote bash/base64 verification

Verified whiptail shim:
- Correctly intercepts --yesno 'Advanced Settings' → exit 1
- Correctly intercepts --menu → echo 'yes'
- PATH injection works on proxmox-4 via 2-hop SSH


 examples/debug-bash.ts                             | 41 +++++++++++
 examples/k3s-step3-bootstrap.ts                    | 28 ++++----
 examples/test-large-script.ts                      | 75 ++++++++++++++++++++
 examples/test-nested-base64.ts                     | 51 ++++++++++++++
 examples/test-whiptail-shim.ts                     | 79 ++++++++++++++++++++++
 packages/client/client-fluent/src/chain-builder.ts |  5 +-
 6 files changed, 266 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/debug-bash.ts b/examples/debug-bash.ts
new file mode 100644
index 0000000..7827609
--- /dev/null
+++ b/examples/debug-bash.ts
@@ -0,0 +1,41 @@
+#!/usr/bin/env node
+/**
+ * Debug: Check bash behavior on proxmox-4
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
+    console.log('=== Check remote bash environment ===\n');
+
+    const result1 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('bash --version && which base64 && base64 --version');
+
+    console.log('Exit code:', result1.exitCode);
+    console.log('stdout:', result1.stdout);
+    console.log('stderr:', result1.stderr);
+
+    // Test explicit bash -s with echo
+    console.log('\n=== Test bash -s directly ===\n');
+
+    const testB64 = Buffer.from('echo "Hello from bash -s"').toString('base64');
+    const result2 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`echo "${testB64}" | base64 -d | bash -s`);
+
+    console.log('Exit code:', result2.exitCode);
+    console.log('stdout:', result2.stdout);
+    console.log('stderr:', result2.stderr.slice(-300));
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index f5603a2..20f736a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -136,15 +136,8 @@ async function main() {
         BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
     ].join('\n');
 
-    // Full deployment script with whiptail shim
-    const deploymentScript = `#!/bin/bash
-# Alpine Docker LXC Deployment Script
-# Generated by @mset/client - uses whiptail shim for non-interactive execution
-
-# Create whiptail shim that auto-answers dialogs
-SHIM_DIR=$(mktemp -d)
-cat > "$SHIM_DIR/whiptail" << 'WHIPTAIL_SHIM'
-#!/bin/bash
+    // Whiptail shim script - will be base64 encoded separately
+    const whiptailShim = `#!/bin/bash
 case "$*" in
   *--yesno*"Advanced Settings"*) exit 1 ;;
   *--menu*"Default Settings"*) echo "yes" ;;
@@ -159,8 +152,19 @@ case "$*" in
   *--yesno*) exit 0 ;;
   *--menu*|*--radiolist*) echo "" ;;
   *) exit 0 ;;
-esac
-WHIPTAIL_SHIM
+esac`;
+
+    // Base64 encode the shim so we can embed it safely
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+
+    // Full deployment script - uses base64 for shim instead of here-doc
+    const deploymentScript = `#!/bin/bash
+# Alpine Docker LXC Deployment Script
+# Generated by @mset/client - uses whiptail shim for non-interactive execution
+
+# Create whiptail shim that auto-answers dialogs (via base64 to avoid here-doc issues)
+SHIM_DIR=$(mktemp -d)
+printf '%s' "${shimBase64}" | base64 -d > "$SHIM_DIR/whiptail"
 chmod +x "$SHIM_DIR/whiptail"
 export PATH="$SHIM_DIR:$PATH"
 trap "rm -rf $SHIM_DIR" EXIT
@@ -178,7 +182,7 @@ export var_unprivileged=1
 export PCT_STORAGE=local-lvm
 
 # Run the community script with stdin pre-answering
-printf '${stdinResponses}\n' | bash -c "$(wget -qLO - ${scriptUrl})"
+printf '${stdinResponses.replace(/\n/g, '\\n')}\\n' | bash -c "$(wget -qLO - ${scriptUrl})"
 `;
 
     console.log('Using execScript() for safe multi-line transmission');
diff --git a/examples/test-large-script.ts b/examples/test-large-script.ts
new file mode 100644
index 0000000..653a4ba
--- /dev/null
+++ b/examples/test-large-script.ts
@@ -0,0 +1,75 @@
+#!/usr/bin/env node
+/**
+ * Test large script to see if it's a size issue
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
+    // Build a large script (~2KB) with similar patterns
+    const largeScript = `#!/bin/bash
+# Large test script
+echo "Starting large script..."
+
+# Some nested base64 (simulating what we're doing)
+INNER_B64="SXQncyB3b3JraW5nIQ=="
+echo "Decoding inner: $INNER_B64"
+echo "$INNER_B64" | base64 -d
+echo ""
+
+# Some environment variables
+export FOO=bar
+export BAZ=qux
+export LONG_VALUE="this is a longer value with spaces"
+
+# Test case statement (like whiptail shim)
+test_case() {
+    case "$*" in
+        *foo*) echo "matched foo" ;;
+        *bar*) echo "matched bar" ;;
+        *) echo "no match" ;;
+    esac
+}
+
+test_case "hello foo world"
+test_case "hello bar world"
+test_case "hello baz world"
+
+# More padding to increase size
+echo "====================================="
+echo "Line 1 of padding"
+echo "Line 2 of padding"
+echo "Line 3 of padding"
+echo "Line 4 of padding"
+echo "Line 5 of padding"
+echo "====================================="
+
+# Final test
+echo "Script completed successfully!"
+hostname
+`;
+
+    console.log('=== Test: Large script over 2-hop SSH ===');
+    console.log(`Script: ${largeScript.length} bytes\n`);
+
+    const result = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(largeScript);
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
diff --git a/examples/test-nested-base64.ts b/examples/test-nested-base64.ts
new file mode 100644
index 0000000..1fdbd33
--- /dev/null
+++ b/examples/test-nested-base64.ts
@@ -0,0 +1,51 @@
+#!/usr/bin/env node
+/**
+ * Debug test for nested base64 encoding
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
+    // Test 1: Simple script with embedded base64
+    const innerScript = `#!/bin/bash
+echo "This is the inner script"
+echo "It works!"
+`;
+    const innerBase64 = Buffer.from(innerScript).toString('base64');
+
+    const testScript = `#!/bin/bash
+echo "=== Test: Nested base64 decoding ==="
+INNER="${innerBase64}"
+echo "Base64 length: \${#INNER}"
+echo "$INNER" | base64 -d > /tmp/inner.sh
+chmod +x /tmp/inner.sh
+bash /tmp/inner.sh
+rm /tmp/inner.sh
+echo "=== Done ==="
+`;
+
+    console.log('=== Test: Nested base64 over 2-hop SSH ===');
+    console.log(`Outer script: ${testScript.length} bytes`);
+    console.log(`Inner script: ${innerScript.length} bytes\n`);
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
+        console.log(result.stderr.slice(-1000));
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/test-whiptail-shim.ts b/examples/test-whiptail-shim.ts
new file mode 100644
index 0000000..bd43c33
--- /dev/null
+++ b/examples/test-whiptail-shim.ts
@@ -0,0 +1,79 @@
+#!/usr/bin/env node
+/**
+ * Test just the whiptail shim, not the full community script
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
+    // Simple whiptail shim that we want to test
+    const whiptailShim = `#!/bin/bash
+case "$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;
+  *--menu*) echo "yes" ;;
+  *) exit 0 ;;
+esac`;
+
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+
+    // Simplified test script - just tests the shim
+    const testScript = `#!/bin/bash
+echo "=== Testing whiptail shim bypass ==="
+
+# Create whiptail shim
+SHIM_DIR=$(mktemp -d)
+echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+echo "Shim directory: $SHIM_DIR"
+echo "PATH first entry: $(echo $PATH | cut -d: -f1)"
+echo ""
+
+# Validate the shim was created correctly
+echo "Shim file size: $(wc -c < "$SHIM_DIR/whiptail")"
+head -3 "$SHIM_DIR/whiptail"
+echo ""
+
+# Test: which whiptail should return our shim
+echo "which whiptail: $(which whiptail)"
+echo ""
+
+# Test: Call the shim with different patterns
+echo "Test 1: Advanced Settings (should exit 1)"
+"$SHIM_DIR/whiptail" --yesno "Use Advanced Settings" 10 60 && echo "FAIL: got 0" || echo "PASS: got 1"
+
+echo ""
+echo "Test 2: Menu (should echo yes)"
+MENU_RESULT=$("$SHIM_DIR/whiptail" --menu "Choose" 10 60 3)
+echo "Menu result: $MENU_RESULT"
+
+echo ""
+echo "=== All tests completed! ==="
+`;
+
+    console.log('=== Test: Whiptail shim bypass ===');
+    console.log(`Script: ${testScript.length} bytes\n`);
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
+    if (result.stderr) {
+        console.log('\n--- stderr ---');
+        console.log(result.stderr.slice(-500));
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 4e7e5f2..56d9221 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -797,7 +797,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Use keyManager to build base64-encoded command
         const shell = options?.shell ?? 'bash';
         const b64 = Buffer.from(script, 'utf-8').toString('base64');
-        const command = `echo "${b64}" | base64 -d | ${shell} -s`;
+
+        // IMPORTANT: Use single quotes around base64 to prevent any shell expansion.
+        // Double quotes would cause shell to interpret $ and other special chars.
+        const command = `echo '${b64}' | base64 -d | ${shell} -s`;
 
         // Delegate to exec with the safe command
         return this.exec(command, options);
```

</details>

---

### Commit: `1189e9d`

**Message**: feat(executor): add execScript() for safe multi-line script execution over SSH

```
Author: Shadow Runner
Date: Thu Jan 1 11:28:39 2026 -0700

feat(executor): add execScript() for safe multi-line script execution over SSH

Implements base64-encoded script transmission that avoids all quote/newline
escaping issues across SSH hops.

New APIs:
- ISshKeyManager.buildScriptCommand(script, options) - Encodes script as base64
- FluentChainBuilder.execScript(script, options) - User-facing method

How it works:
  echo "BASE64_ENCODED_SCRIPT" | base64 -d | bash -s

Verified working on:
- Single-hop SSH (proxmox-1)
- Two-hop SSH via ProxyCommand (proxmox-1 → proxmox-4)

This solves the SSH Command Escaping Wall (DX-008) by providing a robust
abstraction that handles complex multi-line scripts automatically.

Part of K3s 0→1 implementation journey - Discovery 8 solution.


 examples/k3s-step3-bootstrap.ts                    | 98 +++++++++++-----------
 examples/test-exec-script.ts                       | 48 +++++++++++
 packages/client/client-fluent/src/chain-builder.ts | 52 ++++++++++++
 packages/core/executor/src/ssh/index.ts            |  2 +-
 packages/core/executor/src/ssh/interfaces.ts       | 21 +++++
 packages/core/executor/src/ssh/ssh-key-manager.ts  | 29 ++++++-
 6 files changed, 199 insertions(+), 51 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 71b92f9..f5603a2 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -124,14 +124,29 @@ async function main() {
     // For non-interactive mode, we need to set environment variables.
     console.log('\n🚀 Creating Alpine Docker LXC container...');
     console.log('   This runs the Proxmox VE Helper Scripts alpine-docker.sh');
-    console.log('   Using whiptail shim for non-interactive execution');
+    console.log('   Using execScript() for safe multi-line script execution');
     console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=alpine-docker\n');
 
-    // Build whiptail shim - a fake whiptail that auto-answers dialogs
-    const whiptailShim = `#!/bin/bash
-# Whiptail Shim - Auto-answers dialogs for non-interactive execution
-case "\\$*" in
-  *--yesno*"Advanced Settings"*) exit 1 ;;  # Skip advanced, use defaults
+    // Build the complete deployment script (multi-line safe via execScript)
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
+    const stdinResponses = [
+        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',
+        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),
+        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',
+        BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
+    ].join('\n');
+
+    // Full deployment script with whiptail shim
+    const deploymentScript = `#!/bin/bash
+# Alpine Docker LXC Deployment Script
+# Generated by @mset/client - uses whiptail shim for non-interactive execution
+
+# Create whiptail shim that auto-answers dialogs
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'WHIPTAIL_SHIM'
+#!/bin/bash
+case "$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;
   *--menu*"Default Settings"*) echo "yes" ;;
   *--menu*"settings"*) echo "yes" ;;
   *--inputbox*"Container ID"*|*--inputbox*"CTID"*) echo "${BOOTSTRAP_CONFIG.vmid}" ;;
@@ -140,50 +155,35 @@ case "\\$*" in
   *--inputbox*"CPU"*|*--inputbox*"core"*) echo "${BOOTSTRAP_CONFIG.cores}" ;;
   *--inputbox*"RAM"*|*--inputbox*"memory"*) echo "${BOOTSTRAP_CONFIG.memory}" ;;
   *--passwordbox*) echo "" ;;
-  *--inputbox*"IP"*) exit 1 ;;  # Use DHCP
+  *--inputbox*"IP"*) exit 1 ;;
   *--yesno*) exit 0 ;;
   *--menu*|*--radiolist*) echo "" ;;
   *) exit 0 ;;
-esac`;
-
-    // Create shim script as a base64-encoded string to avoid escaping issues
-    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
-
-    // Shim setup as a single-line command using semicolons (avoids SSH newline issues)
-    const shimSetup = `SHIM_DIR=$(mktemp -d); echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"; chmod +x "$SHIM_DIR/whiptail"; export PATH="$SHIM_DIR:$PATH"; `;
-
-    // Environment variables for community script
-    const envVars = [
-        'TERM=xterm',
-        `CTID=${BOOTSTRAP_CONFIG.vmid}`,
-        `HN=${BOOTSTRAP_CONFIG.hostname}`,
-        `var_cpu=${BOOTSTRAP_CONFIG.cores}`,
-        `var_ram=${BOOTSTRAP_CONFIG.memory}`,
-        `var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}`,
-        'var_os=alpine',
-        'var_version=3.22',
-        'var_unprivileged=1',
-        'PCT_STORAGE=local-lvm',
-    ];
-
-    // Build stdin responses for Alpine install script prompts
-    // Alpine Order: Portainer (y/n), Portainer Agent (y/n), Docker Compose (y/n), TCP Socket (y/n)
-    const stdinResponses = [
-        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',
-        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),
-        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',
-        BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
-    ].join('\\n');
-
-    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
-
-    // Full command with shim injection + stdin piping (all on one line)
-    const command = `${shimSetup} printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
-
-    console.log('Command preview:');
-    console.log('   [whiptail shim injection]');
-    console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
-    console.log(`   printf '${stdinResponses.replace(/\\n/g, ' ')}' | bash -c "$(wget ...)"\n`);
+esac
+WHIPTAIL_SHIM
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+# Environment variables for community script
+export TERM=xterm
+export CTID=${BOOTSTRAP_CONFIG.vmid}
+export HN=${BOOTSTRAP_CONFIG.hostname}
+export var_cpu=${BOOTSTRAP_CONFIG.cores}
+export var_ram=${BOOTSTRAP_CONFIG.memory}
+export var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}
+export var_os=alpine
+export var_version=3.22
+export var_unprivileged=1
+export PCT_STORAGE=local-lvm
+
+# Run the community script with stdin pre-answering
+printf '${stdinResponses}\n' | bash -c "$(wget -qLO - ${scriptUrl})"
+`;
+
+    console.log('Using execScript() for safe multi-line transmission');
+    console.log(`   Script length: ${deploymentScript.length} bytes`);
+    console.log(`   Stdin responses: ${stdinResponses.replace(/\n/g, ' ')}\n`);
 
     if (USE_STREAMING) {
         // Use streaming for real-time output
@@ -193,7 +193,7 @@ esac`;
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .execStream(command, { pty: true })) {
+            .execStream(deploymentScript, { pty: true })) {
 
             if (chunk.type === 'stdout') {
                 process.stdout.write(chunk.data ?? '');
@@ -211,7 +211,7 @@ esac`;
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .exec(command, { pty: true });
+            .execScript(deploymentScript, { pty: true });
 
         console.log(`Exit code: ${result.exitCode}`);
         if (result.stdout) {
diff --git a/examples/test-exec-script.ts b/examples/test-exec-script.ts
new file mode 100644
index 0000000..1eb463f
--- /dev/null
+++ b/examples/test-exec-script.ts
@@ -0,0 +1,48 @@
+#!/usr/bin/env node
+/**
+ * Test execScript() with a simple multi-line script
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
+    const testScript = `#!/bin/bash
+echo "Hello from multi-line script"
+echo "This is line 2"
+hostname
+echo "Done!"
+`;
+
+    console.log('=== Test 1: Single-hop SSH ===');
+    console.log(`Script length: ${testScript.length} bytes\n`);
+
+    const result1 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(testScript);
+
+    console.log('Exit code:', result1.exitCode);
+    console.log('stdout:', result1.stdout.trim());
+
+    console.log('\n=== Test 2: Two-hop SSH (via proxmox-1 to proxmox-4) ===');
+
+    const result2 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(testScript);
+
+    console.log('Exit code:', result2.exitCode);
+    console.log('stdout:', result2.stdout.trim());
+    if (result2.stderr && result2.exitCode !== 0) {
+        console.log('stderr:', result2.stderr.slice(-500));
+    }
+}
+
+main().catch(console.error);
+
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index fcad99a..4e7e5f2 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -182,6 +182,36 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * }
      */
     execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk, void, undefined>;
+
+    /**
+     * Execute a multi-line script at the current chain position.
+     * 
+     * Uses base64 encoding to safely transmit complex scripts across SSH hops.
+     * This avoids all quote/newline escaping issues that occur with raw commands.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional execution options
+     * @returns Promise resolving to execution result
+     * 
+     * @example
+     * const multiLineScript = `
+     * #!/bin/bash
+     * echo "Setting up..."
+     * mkdir -p /tmp/work
+     * cd /tmp/work && wget -q https://example.com/setup.sh
+     * `;
+     * 
+     * await mset().vault().ssh('host').execScript(multiLineScript);
+     */
+    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
+}
+
+/**
+ * Options for execScript() - multi-line script execution
+ */
+interface ExecScriptOptions extends ExecOptions {
+    /** Shell to use (default: 'bash') */
+    shell?: 'bash' | 'sh';
 }
 
 /**
@@ -751,6 +781,28 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
+    /**
+     * Execute a multi-line script safely across SSH hops.
+     * 
+     * Uses base64 encoding to transmit the script, avoiding all quote/newline
+     * escaping issues that occur with raw command strings.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional execution options including shell choice
+     * @returns ExecThenable for chaining
+     */
+    execScript(script: string, options?: ExecScriptOptions): ExecThenable {
+        this.recordTrace('execScript', 'run', [script.substring(0, 100) + (script.length > 100 ? '...' : '')]);
+
+        // Use keyManager to build base64-encoded command
+        const shell = options?.shell ?? 'bash';
+        const b64 = Buffer.from(script, 'utf-8').toString('base64');
+        const command = `echo "${b64}" | base64 -d | ${shell} -s`;
+
+        // Delegate to exec with the safe command
+        return this.exec(command, options);
+    }
+
     /**
      * Execute a command with streaming output.
      * 
diff --git a/packages/core/executor/src/ssh/index.ts b/packages/core/executor/src/ssh/index.ts
index d649b72..38b8a4f 100644
--- a/packages/core/executor/src/ssh/index.ts
+++ b/packages/core/executor/src/ssh/index.ts
@@ -20,7 +20,7 @@ export type {
 export { normalizePtyOptions } from './types.js';
 
 // Interface
-export type { ISshKeyManager, SecretResolverLike } from './interfaces.js';
+export type { ISshKeyManager, SecretResolverLike, ScriptOptions } from './interfaces.js';
 
 // Implementation
 export { SshKeyManager, sshKeyManager } from './ssh-key-manager.js';
diff --git a/packages/core/executor/src/ssh/interfaces.ts b/packages/core/executor/src/ssh/interfaces.ts
index 031f371..e688153 100644
--- a/packages/core/executor/src/ssh/interfaces.ts
+++ b/packages/core/executor/src/ssh/interfaces.ts
@@ -51,5 +51,26 @@ export interface ISshKeyManager {
      * @param options - Optional build options including PTY allocation
      */
     buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string;
+
+    /**
+     * Build a base64-encoded script command for robust multi-line execution.
+     * 
+     * Encodes the script as base64 and wraps it in a self-decoding command.
+     * This avoids all quote/newline escaping issues across SSH hops.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional script execution options
+     * @returns Command string: `echo "BASE64" | base64 -d | shell -s`
+     */
+    buildScriptCommand(script: string, options?: ScriptOptions): string;
 }
 
+/**
+ * Options for script execution through SSH.
+ */
+export interface ScriptOptions {
+    /** Shell to use for execution (default: 'bash') */
+    shell?: 'bash' | 'sh';
+    /** Arguments to pass to the shell */
+    shellArgs?: string[];
+}
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index 7fd0300..18fb314 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -9,7 +9,7 @@ import * as fs from 'fs';
 import * as path from 'path';
 import type { ChainStep, SshStep, LxcStep, DockerStep, CommandBuildOptions } from './types.js';
 import { normalizePtyOptions } from './types.js';
-import type { ISshKeyManager } from './interfaces.js';
+import type { ISshKeyManager, ScriptOptions } from './interfaces.js';
 
 /**
  * Manages temporary SSH keys for execution.
@@ -244,6 +244,33 @@ export class SshKeyManager implements ISshKeyManager {
         // Single quote and escape existing single quotes
         return "'" + s.replace(/'/g, "'\\''") + "'";
     }
+
+    /**
+     * Build a base64-encoded script command for robust multi-line execution.
+     * 
+     * This encodes the script as base64 and wraps it in a self-decoding command:
+     *   echo "BASE64" | base64 -d | shell -s
+     * 
+     * This approach avoids all quote/newline escaping issues across SSH hops.
+     * The `-s` flag tells the shell to read commands from stdin.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional script execution options
+     * @returns Command string safe for SSH execution
+     */
+    buildScriptCommand(script: string, options?: ScriptOptions): string {
+        const shell = options?.shell ?? 'bash';
+        const shellArgs = options?.shellArgs?.join(' ') ?? '-s';
+
+        // Encode script as base64 - this is universally safe across shells
+        const b64 = Buffer.from(script, 'utf-8').toString('base64');
+
+        // Build self-decoding command:
+        // - Double quotes around base64 (it never contains special chars)
+        // - Pipe through base64 -d to decode
+        // - Pipe to shell with -s to read from stdin
+        return `echo "${b64}" | base64 -d | ${shell} ${shellArgs}`;
+    }
 }
 
 /** Default singleton instance */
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

### Commit: `16db45b`

**Message**: feat(provider-community-scripts): add SSH executor injection for remote execution

```
Author: Shadow Runner
Date: Wed Dec 31 23:35:04 2025 -0700

feat(provider-community-scripts): add SSH executor injection for remote execution

Enables truly standalone provider with remote Proxmox host execution:

New types:
- CommandExecutor: Interface for injecting custom command execution
- Updated CommunityScriptsConfig with optional 'executor' field

Provider updates:
- runCommand now uses config.executor if provided
- Falls back to local spawn when no executor injected

New exports:
- DockerInstallOptions: Options for Docker installation
- CommandExecutor: Interface for remote execution
- createFluentExecutor(): Factory for wrapping fluent SSH chains

Example usage:
  const executor = createFluentExecutor(async (cmd) => {
      const result = await mset().vault().ssh(host).exec(cmd);
      return { stdout: result.stdout, stderr: result.stderr };
  });

  const scripts = Provider.attach(ctx, {
      proxmoxHost: 'server-4',
      executor,
  });

Part of K3s 0→1 implementation journey - Phase 2.6 completion.


 .../docs/implementation-journey-k3s-homelab.md     | 15 ++++++++---
 .../provider-community-scripts/src/index.ts        | 24 +++++++++++++++++
 .../provider-community-scripts/src/provider.ts     | 11 +++++---
 .../provider-community-scripts/src/types.ts        | 31 +++++++++++++++++++++-
 4 files changed, 74 insertions(+), 7 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index f43433b..48b41db 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -366,10 +366,19 @@ ct/docker.sh → build.func → start() → advanced_settings()
 - [x] Add tests for PTY mode (13 tests)
 - [x] Export types from @mset/executor/ssh
 
+### Phase 2.6: Native Provider Methods ✅
+- [x] Research whiptail bypass (Discovery 7: none found)
+- [x] Design native provider approach (pct create + docker-install.sh)
+- [x] Implement `buildPctCreateCommand()` with Docker-ready flags
+- [x] Implement `buildInstallDockerCommand()` with stdin pre-answering
+- [x] Add `createDockerLxc()` - native container creation
+- [x] Add `installDocker()` - Docker installation via pct exec
+- [x] Add `deployDockerLxcNative()` - composed convenience method
+- [/] Add SSH executor injection for remote execution
+
 ### Phase 3: Bootstrap Flow
-- [ ] Deploy Alpine+Docker LXC to proxmox-4 (using `pty: true`)
-- [ ] Configure as bootstrap environment
-- [ ] Install k3sup or similar inside Docker
+- [ ] Wire provider through SSH for remote Proxmox execution
+- [ ] Deploy Docker LXC to proxmox-4
 
 ### Phase 4: K3s Deployment
 - [ ] Deploy K3s-ready LXCs to proxmox-2, proxmox-3, proxmox-4
diff --git a/packages/providers/provider-community-scripts/src/index.ts b/packages/providers/provider-community-scripts/src/index.ts
index 5dcd30b..e549162 100644
--- a/packages/providers/provider-community-scripts/src/index.ts
+++ b/packages/providers/provider-community-scripts/src/index.ts
@@ -38,6 +38,30 @@ export type {
     CommunityScriptsConfig,
     CommunityScriptsStreamChunk,
     DockerLxcOptions,
+    DockerInstallOptions,
     DeployedContainer,
+    CommandExecutor,
 } from './types.js';
 export { getMockDeployedContainer, getMockDeploymentStream, defaultMockResponses } from './mock-data.js';
+
+/**
+ * Create a CommandExecutor that uses a fluent chain for SSH execution.
+ * 
+ * @example
+ * const executor = createFluentExecutor(async (command, stdin) => {
+ *     const result = await mset({ projectRoot })
+ *         .vault()
+ *         .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+ *         .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+ *         .exec(command, { pty: true });
+ *     return { stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
+ * });
+ */
+export function createFluentExecutor(
+    executeFn: (command: string, stdin?: string) => Promise<{ stdout: string; stderr: string }>
+): import('./types.js').CommandExecutor {
+    return {
+        execute: executeFn,
+    };
+}
+
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index fd87190..874dae3 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -19,6 +19,7 @@ import type {
     DockerLxcOptions,
     DockerInstallOptions,
     DeployedContainer,
+    CommandExecutor,
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
 
@@ -251,10 +252,14 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
     }))
     .withReal((ctx, config) => {
         // Helper to run commands on the Proxmox host with optional stdin
-        // In real implementation, this would SSH to the Proxmox host
+        // Uses injected executor for remote execution, or local spawn fallback
         const runCommand = async (command: string, stdin?: string): Promise<{ stdout: string; stderr: string }> => {
-            // For now, execute locally (assumes running on Proxmox host)
-            // TODO: Integrate with SSH provider for remote execution
+            // Use injected executor for remote execution
+            if (config.executor) {
+                return config.executor.execute(command, stdin);
+            }
+
+            // Fallback: execute locally (only works if running on Proxmox host)
             return new Promise((resolve, reject) => {
                 const proc = spawn('bash', ['-c', command]);
                 let stdout = '';
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index 51da046..a75104c 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -217,16 +217,45 @@ export interface CommunityScriptsAPI {
     getContainerIp(vmid: number): Promise<string | null>;
 }
 
+/**
+ * Command executor interface for running commands remotely.
+ * Allows injection of SSH execution for remote Proxmox hosts.
+ */
+export interface CommandExecutor {
+    /**
+     * Execute a command with optional stdin.
+     * @param command - The command to execute
+     * @param stdin - Optional stdin to pipe to the command
+     * @returns Promise with stdout and stderr
+     */
+    execute(command: string, stdin?: string): Promise<{ stdout: string; stderr: string }>;
+}
+
 /**
  * Configuration for the Community Scripts provider
  */
 export interface CommunityScriptsConfig {
-    /** Proxmox host to run scripts on (will SSH to this host) */
+    /** Proxmox host to run scripts on */
     proxmoxHost: string;
 
     /** Secret key name for SSH access to Proxmox host */
     sshKeySecret?: string;
 
+    /**
+     * Optional command executor for remote execution.
+     * If not provided, commands run locally (only works if running on Proxmox host).
+     * 
+     * @example
+     * // Using fluent API for SSH execution:
+     * const executor = createSshExecutor(mset().vault().ssh(proxmoxHost));
+     * 
+     * const scripts = CommunityScriptsProvider.attach(ctx, {
+     *     proxmoxHost: 'server-4',
+     *     executor,
+     * });
+     */
+    executor?: CommandExecutor;
+
     /** Enable verbose logging */
     verbose?: boolean;
 }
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

### Commit: `300a84f`

**Message**: fix(client-fluent): resolve secrets from vault before execution

```
Author: Shadow Runner
Date: Wed Dec 31 18:35:05 2025 -0700

fix(client-fluent): resolve secrets from vault before execution

- Added resolveChainSecrets() method to populate secrets map
- Scans chain for SSH keySecret values and resolves from vault
- Fixes root cause of 'SSH Key Secret not found' errors with fluent API
- Also added README for @mset/middleware-errors package


 packages/client/client-fluent/src/chain-builder.ts |  46 +++++++-
 packages/tooling/middleware-errors/README.md       | 119 +++++++++++++++++++++
 2 files changed, 164 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index dafee3a..52f2957 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -555,6 +555,47 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         );
     }
 
+    /**
+     * Resolve all secrets needed by the chain from the vault.
+     * 
+     * This is called automatically before exec() to populate the secrets map
+     * with values needed for SSH key resolution.
+     * 
+     * @param chain - The chain steps to scan for secrets
+     * @param secrets - The secrets map to populate (mutated in place)
+     */
+    private async resolveChainSecrets(
+        chain: ChainStep[],
+        secrets: Map<string, string>
+    ): Promise<void> {
+        if (!this.secretProvider) {
+            return; // No vault loaded, nothing to resolve
+        }
+
+        // Collect all keySecret values from SSH steps
+        const neededSecrets = new Set<string>();
+        for (const step of chain) {
+            if (step.type === 'ssh') {
+                const sshStep = step as SshStep;
+                if (sshStep.options?.keySecret && !secrets.has(sshStep.options.keySecret)) {
+                    neededSecrets.add(sshStep.options.keySecret);
+                }
+            }
+        }
+
+        // Resolve each needed secret from the vault
+        for (const secretName of neededSecrets) {
+            try {
+                const result = await this.secretProvider.resolve(secretName);
+                if (result) {
+                    secrets.set(secretName, result.value);
+                }
+            } catch {
+                // Secret not found - error will be caught by error enrichment middleware
+            }
+        }
+    }
+
     /**
      * Execute a command at the current chain position.
      * 
@@ -567,12 +608,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         const chain = [...this.steps];
         const options = this.options;
-        const secrets = this.secrets;
+        const secrets = new Map(this.secrets); // Create mutable copy
         const fallbackMode = this.resolveMode();
         const traceRecords = this.traceRecords;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
+            // Resolve all needed secrets from vault before execution
+            await this.resolveChainSecrets(chain, secrets);
+
             const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
 
             // Get per-step modes, defaulting to fallback mode
diff --git a/packages/tooling/middleware-errors/README.md b/packages/tooling/middleware-errors/README.md
new file mode 100644
index 0000000..6096cc5
--- /dev/null
+++ b/packages/tooling/middleware-errors/README.md
@@ -0,0 +1,119 @@
+# @mset/middleware-errors
+
+Error enrichment middleware that provides **zero-burden** rich error diagnostics for agents and developers.
+
+## Overview
+
+This middleware wraps an executor and automatically converts plain errors into `AgentDiagnosticError` with contextual suggestions. It catches all errors at the executor boundary and enriches them based on pattern matching and system state.
+
+## Quick Start
+
+```typescript
+import { withErrorEnrichment, withTopology, realExecutor } from '@mset/client';
+
+// Explicit API - wrap your executor
+const executor = withErrorEnrichment(
+    withTopology(realExecutor, { graph }),
+    { vault }  // Optional: enables key suggestions
+);
+
+// Now any error includes helpful suggestions:
+// "SSH Key Secret 'WRONG' not found"
+// 💡 Suggestions:
+//   - Available SSH keys: FLEET_SSH_PRIVATE_KEY
+//   - Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts
+```
+
+## Features
+
+### Zero Implementation Burden
+
+Providers and existing code don't need any changes. Errors are enriched at the middleware boundary automatically.
+
+### Built-in Patterns
+
+| Pattern | Matches | Suggestions |
+|---------|---------|-------------|
+| `SSH_KEY_NOT_FOUND` | `/SSH Key Secret '([^']+)' not found/` | Available vault keys, fuzzy match |
+| `SSH_AUTH_FAILED` | `/Permission denied \(publickey/` | Key verification commands |
+| `TOPOLOGY_NO_PATH` | `/No path found/` | Graph inspection hints |
+| `SECRET_GRANT_MISSING` | `/SecGrant.*not in context/` | assertGrant usage |
+| `SPAWN_NO_HANDLER` | `/No extension handled spawn/` | Extension registration |
+
+### Custom Patterns
+
+```typescript
+const executor = withErrorEnrichment(inner, {
+    vault,
+    patterns: [
+        {
+            name: 'CUSTOM_ERROR',
+            match: /my custom error/i,
+            suggest: (error, ctx) => [
+                `Try doing X instead`,
+                `Available secrets: ${ctx.vault?.listKeys().join(', ')}`,
+            ],
+        },
+    ],
+});
+```
+
+## API
+
+### `withErrorEnrichment(executor, options)`
+
+Wraps an executor with error enrichment.
+
+#### Options
+
+```typescript
+interface ErrorEnrichmentOptions {
+    /** Vault provider for suggesting available keys */
+    vault?: VaultLike;
+    /** Enable verbose logging of error enrichment */
+    verbose?: boolean;
+    /** Custom error patterns to match */
+    patterns?: ErrorPattern[];
+}
+```
+
+### `enrichError(error, context)`
+
+Standalone function to enrich an error. Used internally by the middleware.
+
+```typescript
+import { enrichError } from '@mset/middleware-errors';
+
+try {
+    await something();
+} catch (e) {
+    throw enrichError(e, {
+        command: 'pct list',
+        target: 'server-2',
+        vault: myVault,
+    });
+}
+```
+
+## Integration
+
+### With @mset/client (Explicit API)
+
+```typescript
+import { withErrorEnrichment } from '@mset/client';
+```
+
+### With @mset/client-fluent (Automatic)
+
+The fluent API automatically enriches errors via `executeWithMode()`. No additional setup required.
+
+## Design Philosophy
+
+This middleware implements the **Error Boundary** pattern from the Educational Telemetry case study. It:
+
+1. Catches errors at a single chokepoint (executor boundary)
+2. Pattern-matches on error messages
+3. Enriches with contextual suggestions
+4. Re-throws as `AgentDiagnosticError`
+
+This approach places **zero burden on provider authors** - they throw plain errors, and the middleware enriches them.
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

### Commit: `f3f3bed`

**Message**: docs: enhance package READMEs with streaming execution patterns

```
Author: Shadow Runner
Date: Wed Dec 31 15:52:29 2025 -0700

docs: enhance package READMEs with streaming execution patterns

Boy scout principle applied to all execStream-impacted packages:

@mset/executor:
- Add Streaming Execution section with IStreamingExecutor
- Document StreamChunk, StreamingExecutorOptions
- Add when-to-use comparison table
- Update API Reference with streaming exports

@mset/provider-shell:
- Add execStream() method to ShellAPI interface
- Document ShellStreamChunk type
- Add streaming callbacks to ShellExecOptions
- Update Table of Contents

@mset/provider-ssh:
- Add execStream() to SshConnection interface
- Document SshStreamChunk type
- Add streaming callbacks to SshExecOptions
- Add streaming examples

@mset/client-fluent:
- Add execStream() and ExecOptions documentation
- Document ChainStreamChunk with host tracking
- Add callback pattern examples
- Update Table of Contents


 packages/client/client-fluent/README.md     | 64 ++++++++++++++++++++++++-
 packages/core/executor/README.md            | 72 +++++++++++++++++++++++++++++
 packages/providers/provider-shell/README.md | 46 ++++++++++++++++--
 packages/providers/provider-ssh/README.md   | 32 ++++++++++++-
 4 files changed, 206 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index b69f693..c6962ab 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -14,6 +14,8 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
 - [LXC Containers](#lxc-containers)
 - [Docker Containers](#docker-containers)
 - [Command Execution](#command-execution)
+  - [exec (buffered)](#exectable)
+  - [execStream (streaming)](#execstream-real-time-output)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -309,7 +311,18 @@ After `.docker()`, you can:
 Execute commands at the current chain position:
 
 ```typescript
-.exec(command: string): ExecThenable
+.exec(command: string, options?: ExecOptions): ExecThenable
+.execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk>
+```
+
+### ExecOptions
+
+```typescript
+interface ExecOptions {
+    onStdout?: (data: string) => void;  // Streaming callback
+    onStderr?: (data: string) => void;  // Streaming callback
+    onExit?: (code: number) => void;    // Exit callback
+}
 ```
 
 ### ExecThenable
@@ -329,6 +342,50 @@ const result = await mset()
     .exec('pm2 restart all');
 ```
 
+### execStream (Real-time Output)
+
+For long-running commands, use `execStream()` for real-time output:
+
+```typescript
+// AsyncGenerator pattern
+for await (const chunk of mset().execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
+}
+
+// With chain
+for await (const chunk of mset().vault().ssh('server').execStream('make build')) {
+    if (chunk.type === 'stdout') console.log(chunk.data);
+}
+```
+
+### ChainStreamChunk
+
+```typescript
+interface ChainStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;       // For stdout/stderr
+    code?: number;       // For exit
+    timestamp: Date;     // When received
+    host: string;        // Target host
+}
+```
+
+### Callback Pattern
+
+Use callbacks for fire-and-forget streaming:
+
+```typescript
+await mset()
+    .ssh('server')
+    .exec('npm install', {
+        onStdout: (data) => console.log(data),
+        onStderr: (data) => console.error(data),
+        onExit: (code) => console.log('Done:', code),
+    });
+```
+
 ### Examples
 
 ```typescript
@@ -355,6 +412,11 @@ const result = await mset()
 if (result.exitCode !== 0) {
     console.log('Config file missing');
 }
+
+// Long build with streaming
+for await (const chunk of mset().ssh('build').execStream('make all')) {
+    if (chunk.type === 'stdout') console.log(chunk.data);
+}
 ```
 
 ---
diff --git a/packages/core/executor/README.md b/packages/core/executor/README.md
index 5a641b7..63ad199 100644
--- a/packages/core/executor/README.md
+++ b/packages/core/executor/README.md
@@ -9,6 +9,7 @@ The executor package provides the command execution layer for MSET. It supports
 - [Mental Model](#mental-model)
 - [Quick Start](#quick-start)
 - [Execution Modes](#execution-modes)
+- [Streaming Execution](#streaming-execution)
 - [IExecutor Interface](#iexecutor-interface)
 - [Handler Registry](#handler-registry)
 - [SSH Key Management](#ssh-key-management)
@@ -103,6 +104,67 @@ const executor = selectExecutor(grants);
 
 ---
 
+## Streaming Execution
+
+For long-running commands, use streaming to get real-time output instead of waiting for completion.
+
+### IStreamingExecutor
+
+```typescript
+import { realStreamingExecutor, type StreamChunk } from '@mset/executor';
+
+// AsyncGenerator pattern
+for await (const chunk of realStreamingExecutor.executeStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Done:', chunk.code);
+}
+
+// Callback pattern
+for await (const chunk of realStreamingExecutor.executeStream('make build', {
+    onStdout: (data) => console.log(data),
+    onStderr: (data) => console.error(data),
+    onExit: (code) => console.log('Exit:', code),
+})) {
+    // Chunks are still yielded, callbacks are bonus
+}
+```
+
+### StreamChunk Interface
+
+```typescript
+interface StreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;      // For stdout/stderr
+    code?: number;      // For exit (the exit code)
+    timestamp: Date;    // When chunk was received
+}
+```
+
+### StreamingExecutorOptions
+
+```typescript
+interface StreamingExecutorOptions {
+    cwd?: string;                         // Working directory
+    env?: Record<string, string>;         // Environment variables
+    timeoutMs?: number;                   // Command timeout
+    onStdout?: (data: string) => void;   // Callback for stdout
+    onStderr?: (data: string) => void;   // Callback for stderr
+    onExit?: (code: number) => void;     // Callback for exit
+}
+```
+
+### When to Use Streaming
+
+| Scenario | Buffered `execute()` | Streaming `executeStream()` |
+|----------|----------------------|----------------------------|
+| Quick commands (< 1s) | ✅ Preferred | Overkill |
+| Long builds | ❌ No feedback | ✅ Real-time progress |
+| AI agent output | ❌ Blocks until done | ✅ Token-by-token |
+| Package upgrades | ❌ User waits blindly | ✅ See what's happening |
+
+---
+
 ## IExecutor Interface
 
 ```typescript
@@ -612,6 +674,16 @@ import { sshKeyManager } from '@mset/executor';
 | `TraceExecutor` | Class for custom instances |
 | `DryRunExecutor` | Class for custom instances |
 
+### Streaming
+
+| Export | Description |
+|--------|-------------|
+| `realStreamingExecutor` | Singleton for streaming execution |
+| `RealStreamingExecutor` | Class for custom instances |
+| `StreamChunk` | Output chunk type |
+| `IStreamingExecutor` | Streaming interface |
+| `StreamingExecutorOptions` | Options with callbacks |
+
 ### Registry
 
 | Export | Description |
diff --git a/packages/providers/provider-shell/README.md b/packages/providers/provider-shell/README.md
index a370493..ef7e083 100644
--- a/packages/providers/provider-shell/README.md
+++ b/packages/providers/provider-shell/README.md
@@ -10,6 +10,8 @@ The Shell provider delivers **local command execution** with structured results,
 - [Quick Start](#quick-start)
 - [ShellAPI Interface](#shellapi-interface)
 - [Command Execution](#command-execution)
+  - [exec (buffered)](#exec)
+  - [execStream (streaming)](#execstream)
 - [Environment & Utilities](#environment--utilities)
 - [Mock Implementation](#mock-implementation)
 - [Module Augmentation](#module-augmentation)
@@ -57,6 +59,7 @@ console.log(result.exitCode);  // 0
 ```typescript
 interface ShellAPI {
     exec(command: string, options?: ShellExecOptions): Promise<ShellExecResult>;
+    execStream(command: string, options?: ShellExecOptions): AsyncGenerator<ShellStreamChunk>;
     which(command: string): Promise<string | null>;
     cwd(): string;
     env(key: string): string | undefined;
@@ -69,7 +72,7 @@ interface ShellAPI {
 
 ### exec
 
-Execute a shell command:
+Execute a shell command (buffered):
 
 ```typescript
 // Basic
@@ -89,16 +92,38 @@ const result = await shell.exec('sleep 60', { timeoutMs: 5000 });
 // Capture stderr separately
 const result = await shell.exec('npm run build', { captureStderr: true });
 console.log(result.stderr);
+
+// With streaming callbacks
+await shell.exec('npm install', {
+    onStdout: (data) => console.log(data),
+    onStderr: (data) => console.error(data),
+    onExit: (code) => console.log('Done:', code),
+});
+```
+
+### execStream
+
+Execute with real-time streaming output:
+
+```typescript
+for await (const chunk of shell.execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
+}
 ```
 
 ### ShellExecOptions
 
 ```typescript
 interface ShellExecOptions {
-    cwd?: string;                   // Working directory
-    env?: Record<string, string>;   // Environment variables
-    timeoutMs?: number;             // Timeout in milliseconds
-    captureStderr?: boolean;        // Capture stderr separately
+    cwd?: string;                         // Working directory
+    env?: Record<string, string>;         // Environment variables
+    timeoutMs?: number;                   // Timeout in milliseconds
+    captureStderr?: boolean;              // Capture stderr separately
+    onStdout?: (data: string) => void;   // Streaming callback
+    onStderr?: (data: string) => void;   // Streaming callback
+    onExit?: (code: number) => void;     // Exit callback
 }
 ```
 
@@ -114,6 +139,17 @@ interface ShellExecResult {
 }
 ```
 
+### ShellStreamChunk
+
+```typescript
+interface ShellStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;       // For stdout/stderr
+    code?: number;       // For exit
+    timestamp: Date;     // When received
+}
+```
+
 ---
 
 ## Environment & Utilities
diff --git a/packages/providers/provider-ssh/README.md b/packages/providers/provider-ssh/README.md
index e8a8282..50f136a 100644
--- a/packages/providers/provider-ssh/README.md
+++ b/packages/providers/provider-ssh/README.md
@@ -140,6 +140,7 @@ interface SshConnection<G extends Grant> {
     readonly context: IContext<G>;   // Spawned context (for multi-hop)
     
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
+    execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk>;
     close(): Promise<void>;
 }
 ```
@@ -148,8 +149,11 @@ interface SshConnection<G extends Grant> {
 
 ```typescript
 interface SshExecOptions {
-    timeoutMs?: number;       // Command timeout
-    captureStderr?: boolean;  // Capture stderr separately
+    timeoutMs?: number;                  // Command timeout
+    captureStderr?: boolean;             // Capture stderr separately
+    onStdout?: (data: string) => void;  // Streaming callback
+    onStderr?: (data: string) => void;  // Streaming callback
+    onExit?: (code: number) => void;    // Exit callback
 }
 ```
 
@@ -166,6 +170,17 @@ interface SshExecResult {
 }
 ```
 
+### SshStreamChunk
+
+```typescript
+interface SshStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;       // For stdout/stderr
+    code?: number;       // For exit
+    timestamp: Date;     // When received
+}
+```
+
 ### Examples
 
 ```typescript
@@ -191,6 +206,19 @@ const result = await connection.exec('test -f /app/config.json');
 if (result.exitCode !== 0) {
     console.log('Config file missing');
 }
+
+// Streaming execution - real-time output
+for await (const chunk of connection.execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Done:', chunk.code);
+}
+
+// Callbacks pattern
+await connection.exec('make build', {
+    onStdout: (data) => console.log(data),
+    onExit: (code) => console.log('Build finished with:', code),
+});
 ```
 
 ---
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

### Commit: `3cf4639`

**Message**: feat(executor): add streaming execution support

```
Author: Shadow Runner
Date: Wed Dec 31 14:52:05 2025 -0700

feat(executor): add streaming execution support

Phase 1 of execStream implementation:
- Add StreamChunk, IStreamingExecutor, StreamingExecutorOptions types
- Add RealStreamingExecutor with executeStream() AsyncGenerator
- Support onStdout/onStderr/onExit callbacks
- Add 10 streaming tests (14 total in executor)

Enables real-time output for long-running commands like builds,
package upgrades, and AI agent interactions.


 packages/core/executor/src/index.ts            |  13 +-
 packages/core/executor/src/real/index.ts       |   1 +
 packages/core/executor/src/real/streaming.ts   | 208 +++++++++++++++++++++++++
 packages/core/executor/src/types.ts            |  86 ++++++++++
 packages/core/executor/tests/streaming.test.ts | 131 ++++++++++++++++
 5 files changed, 438 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/executor/src/index.ts b/packages/core/executor/src/index.ts
index 0745b8a..2451e59 100644
--- a/packages/core/executor/src/index.ts
+++ b/packages/core/executor/src/index.ts
@@ -15,7 +15,17 @@
  */
 
 // Core types and registry
-export type { IExecutor, ExecutorResult, ExecutorOptions, SafeEnvVar, ExecutionMode } from './types.js';
+export type {
+    IExecutor,
+    ExecutorResult,
+    ExecutorOptions,
+    SafeEnvVar,
+    ExecutionMode,
+    // Streaming types
+    StreamChunk,
+    IStreamingExecutor,
+    StreamingExecutorOptions
+} from './types.js';
 export { DEFAULT_SAFE_ENV_VARS, DEFAULT_EXECUTION_MODE } from './types.js';
 export { registerExecutor, selectExecutor, getRegisteredExecutors } from './registry.js';
 export { composeMiddleware, pipeMiddleware } from './compose.js';
@@ -36,6 +46,7 @@ export { MockExecutor, mockExecutor, configureMock } from './mock/index.js';
 export type { MockConfig } from './mock/index.js';
 export { DryRunExecutor, dryRunExecutor } from './dryrun/index.js';
 export { RealExecutor, realExecutor } from './real/index.js';
+export { RealStreamingExecutor, realStreamingExecutor } from './real/index.js';
 
 // SSH utilities
 export { SshKeyManager, sshKeyManager } from './ssh/index.js';
diff --git a/packages/core/executor/src/real/index.ts b/packages/core/executor/src/real/index.ts
index 0239c44..08b6715 100644
--- a/packages/core/executor/src/real/index.ts
+++ b/packages/core/executor/src/real/index.ts
@@ -8,6 +8,7 @@
  */
 
 export { RealExecutor, realExecutor } from './executor.js';
+export { RealStreamingExecutor, realStreamingExecutor } from './streaming.js';
 
 // Re-export SSH utilities from ../ssh for convenience
 export { SshKeyManager, sshKeyManager } from '../ssh/index.js';
diff --git a/packages/core/executor/src/real/streaming.ts b/packages/core/executor/src/real/streaming.ts
new file mode 100644
index 0000000..0f72e56
--- /dev/null
+++ b/packages/core/executor/src/real/streaming.ts
@@ -0,0 +1,208 @@
+/**
+ * RealStreamingExecutor - Streaming command execution
+ * 
+ * Provides real-time output streaming for long-running commands.
+ * 
+ * @example
+ * import { realStreamingExecutor } from '@mset/executor';
+ * 
+ * for await (const chunk of realStreamingExecutor.executeStream('apt upgrade -y')) {
+ *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+ *     if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+ *     if (chunk.type === 'exit') console.log(`Exit code: ${chunk.code}`);
+ * }
+ */
+
+import { spawn } from 'child_process';
+import { capGrant } from '@mset/grants';
+import type {
+    IStreamingExecutor,
+    ExecutorResult,
+    ExecutorOptions,
+    StreamChunk,
+    StreamingExecutorOptions
+} from '../types.js';
+import { DEFAULT_SAFE_ENV_VARS } from '../types.js';
+
+/**
+ * RealStreamingExecutor yields output chunks in real-time.
+ * 
+ * This executor is ideal for:
+ * - Long-running builds
+ * - Package upgrades with progress
+ * - AI agent interactions
+ * - Log tailing
+ */
+export class RealStreamingExecutor implements IStreamingExecutor {
+    readonly requiredGrant = capGrant('execute');
+    readonly priority = 100;
+
+    /**
+     * Execute a command and return the buffered result.
+     * For streaming, use executeStream() instead.
+     */
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        const startTime = Date.now();
+        let stdout = '';
+        let stderr = '';
+        let exitCode = 0;
+
+        try {
+            for await (const chunk of this.executeStream(command, options)) {
+                if (chunk.type === 'stdout' && chunk.data) {
+                    stdout += chunk.data;
+                } else if (chunk.type === 'stderr' && chunk.data) {
+                    stderr += chunk.data;
+                } else if (chunk.type === 'exit') {
+                    exitCode = chunk.code ?? 0;
+                }
+            }
+
+            if (exitCode !== 0) {
+                return {
+                    traced: false,
+                    command,
+                    output: stdout,
+                    error: stderr || `Exit code ${exitCode}`,
+                    mode: 'execute',
+                    durationMs: Date.now() - startTime,
+                };
+            }
+
+            return {
+                traced: false,
+                command,
+                output: stdout,
+                mode: 'execute',
+                durationMs: Date.now() - startTime,
+            };
+        } catch (error) {
+            return {
+                traced: false,
+                command,
+                output: '',
+                error: error instanceof Error ? error.message : String(error),
+                mode: 'execute',
+                durationMs: Date.now() - startTime,
+            };
+        }
+    }
+
+    /**
+     * Execute a command with streaming output.
+     * Yields StreamChunk objects as output arrives.
+     */
+    async *executeStream(
+        command: string,
+        options?: StreamingExecutorOptions
+    ): AsyncGenerator<StreamChunk, void, undefined> {
+        // Build environment based on secureEnv setting
+        let env: NodeJS.ProcessEnv;
+        if (options?.secureEnv) {
+            const allowed = options.allowedInheritedEnv ?? DEFAULT_SAFE_ENV_VARS;
+            env = {};
+            for (const key of allowed) {
+                if (process.env[key]) {
+                    env[key] = process.env[key];
+                }
+            }
+            if (options.env) {
+                Object.assign(env, options.env);
+            }
+        } else {
+            env = { ...process.env, ...options?.env };
+        }
+
+        const child = spawn('bash', ['-c', command], {
+            cwd: options?.cwd,
+            env,
+            timeout: options?.timeoutMs,
+        });
+
+        // Create event emitter wrapper for async iteration
+        const chunks: StreamChunk[] = [];
+        let done = false;
+        let error: Error | null = null;
+        let resolveNext: (() => void) | null = null;
+
+        const pushChunk = (chunk: StreamChunk) => {
+            chunks.push(chunk);
+            // Invoke callbacks if provided
+            if (chunk.type === 'stdout' && chunk.data && options?.onStdout) {
+                options.onStdout(chunk.data);
+            } else if (chunk.type === 'stderr' && chunk.data && options?.onStderr) {
+                options.onStderr(chunk.data);
+            } else if (chunk.type === 'exit' && options?.onExit) {
+                options.onExit(chunk.code ?? 0);
+            }
+            // Wake up the iterator if it's waiting
+            if (resolveNext) {
+                const r = resolveNext;
+                resolveNext = null;
+                r();
+            }
+        };
+
+        child.stdout.on('data', (data: Buffer) => {
+            pushChunk({
+                type: 'stdout',
+                data: data.toString(),
+                timestamp: new Date()
+            });
+        });
+
+        child.stderr.on('data', (data: Buffer) => {
+            pushChunk({
+                type: 'stderr',
+                data: data.toString(),
+                timestamp: new Date()
+            });
+        });
+
+        child.on('close', (code) => {
+            pushChunk({
+                type: 'exit',
+                code: code ?? 0,
+                timestamp: new Date()
+            });
+            done = true;
+            if (resolveNext) {
+                const r = resolveNext;
+                resolveNext = null;
+                r();
+            }
+        });
+
+        child.on('error', (err) => {
+            error = err;
+            done = true;
+            if (resolveNext) {
+                const r = resolveNext;
+                resolveNext = null;
+                r();
+            }
+        });
+
+        // Yield chunks as they arrive
+        while (true) {
+            if (chunks.length > 0) {
+                yield chunks.shift()!;
+            } else if (done) {
+                if (error) {
+                    throw error;
+                }
+                return;
+            } else {
+                // Wait for next event
+                await new Promise<void>((resolve) => {
+                    resolveNext = resolve;
+                });
+            }
+        }
+    }
+}
+
+/**
+ * Singleton instance for convenience.
+ */
+export const realStreamingExecutor = new RealStreamingExecutor();
diff --git a/packages/core/executor/src/types.ts b/packages/core/executor/src/types.ts
index 15c65b2..f946536 100644
--- a/packages/core/executor/src/types.ts
+++ b/packages/core/executor/src/types.ts
@@ -88,6 +88,92 @@ export interface IExecutor {
     execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult>;
 }
 
+// =============================================================================
+// Streaming Execution
+// =============================================================================
+
+/**
+ * A chunk of output from a streaming command execution.
+ * 
+ * @example
+ * for await (const chunk of executor.executeStream('apt upgrade -y')) {
+ *     if (chunk.type === 'stdout') process.stdout.write(chunk.data);
+ *     if (chunk.type === 'stderr') process.stderr.write(chunk.data);
+ *     if (chunk.type === 'exit') console.log(`Exit code: ${chunk.code}`);
+ * }
+ */
+export interface StreamChunk {
+    /** Type of chunk: stdout data, stderr data, or exit signal */
+    type: 'stdout' | 'stderr' | 'exit';
+
+    /** The data for stdout/stderr chunks */
+    data?: string;
+
+    /** Exit code (only present when type is 'exit') */
+    code?: number;
+
+    /** Timestamp when this chunk was received */
+    timestamp: Date;
+}
+
+/**
+ * A streaming executor that can yield output chunks in real-time.
+ * 
+ * This extends the base IExecutor with streaming capabilities for
+ * long-running commands where real-time feedback is valuable.
+ * 
+ * @example
+ * // Real-time output for package upgrades
+ * for await (const chunk of executor.executeStream('apt upgrade -y')) {
+ *     process.stdout.write(chunk.data ?? '');
+ * }
+ * 
+ * @example
+ * // Collect output while streaming
+ * const chunks: StreamChunk[] = [];
+ * for await (const chunk of executor.executeStream('make build')) {
+ *     chunks.push(chunk);
+ *     if (chunk.type !== 'exit') console.log(chunk.data);
+ * }
+ */
+export interface IStreamingExecutor extends IExecutor {
+    /**
+     * Execute a command with streaming output.
+     * 
+     * @param command The command to execute
+     * @param options Execution options
+     * @yields StreamChunk for each piece of output
+     */
+    executeStream(
+        command: string,
+        options?: StreamingExecutorOptions
+    ): AsyncGenerator<StreamChunk, void, undefined>;
+}
+
+/**
+ * Options for streaming executor operations.
+ * Extends base ExecutorOptions with streaming-specific settings.
+ */
+export interface StreamingExecutorOptions extends ExecutorOptions {
+    /**
+     * Callback for stdout data (alternative to async iteration).
+     * Called for each chunk of stdout output.
+     */
+    onStdout?: (data: string) => void;
+
+    /**
+     * Callback for stderr data (alternative to async iteration).
+     * Called for each chunk of stderr output.
+     */
+    onStderr?: (data: string) => void;
+
+    /**
+     * Callback for command exit (alternative to async iteration).
+     * Called when the command completes.
+     */
+    onExit?: (code: number) => void;
+}
+
 /**
  * Options for executor operations
  */
diff --git a/packages/core/executor/tests/streaming.test.ts b/packages/core/executor/tests/streaming.test.ts
new file mode 100644
index 0000000..93dc333
--- /dev/null
+++ b/packages/core/executor/tests/streaming.test.ts
@@ -0,0 +1,131 @@
+/**
+ * RealStreamingExecutor Tests
+ */
+
+import { describe, it, expect } from 'vitest';
+import { RealStreamingExecutor, realStreamingExecutor } from '../src/real/index.js';
+import type { StreamChunk } from '../src/types.js';
+
+describe('RealStreamingExecutor', () => {
+    describe('executeStream', () => {
+        it('should yield stdout chunks for echo command', async () => {
+            const chunks: StreamChunk[] = [];
+
+            for await (const chunk of realStreamingExecutor.executeStream('echo "hello world"')) {
+                chunks.push(chunk);
+            }
+
+            // Should have at least stdout and exit
+            expect(chunks.length).toBeGreaterThanOrEqual(2);
+
+            const stdoutChunks = chunks.filter(c => c.type === 'stdout');
+            const exitChunks = chunks.filter(c => c.type === 'exit');
+
+            expect(stdoutChunks.length).toBeGreaterThanOrEqual(1);
+            expect(exitChunks.length).toBe(1);
+
+            // Check content
+            const allStdout = stdoutChunks.map(c => c.data).join('');
+            expect(allStdout.trim()).toBe('hello world');
+
+            // Check exit code
+            expect(exitChunks[0]?.code).toBe(0);
+        });
+
+        it('should yield stderr chunks for error output', async () => {
+            const chunks: StreamChunk[] = [];
+
+            for await (const chunk of realStreamingExecutor.executeStream('echo "error" >&2')) {
+                chunks.push(chunk);
+            }
+
+            const stderrChunks = chunks.filter(c => c.type === 'stderr');
+            expect(stderrChunks.length).toBeGreaterThanOrEqual(1);
+
+            const allStderr = stderrChunks.map(c => c.data).join('');
+            expect(allStderr.trim()).toBe('error');
+        });
+
+        it('should include timestamps on all chunks', async () => {
+            const chunks: StreamChunk[] = [];
+            const before = new Date();
+
+            for await (const chunk of realStreamingExecutor.executeStream('echo "test"')) {
+                chunks.push(chunk);
+            }
+
+            const after = new Date();
+
+            for (const chunk of chunks) {
+                expect(chunk.timestamp).toBeInstanceOf(Date);
+                expect(chunk.timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime());
+                expect(chunk.timestamp.getTime()).toBeLessThanOrEqual(after.getTime());
+            }
+        });
+
+        it('should invoke onStdout callback', async () => {
+            const stdoutData: string[] = [];
+
+            for await (const chunk of realStreamingExecutor.executeStream('echo "callback test"', {
+                onStdout: (data) => stdoutData.push(data),
+            })) {
+                // consume iterator
+            }
+
+            expect(stdoutData.length).toBeGreaterThanOrEqual(1);
+            expect(stdoutData.join('').trim()).toBe('callback test');
+        });
+
+        it('should invoke onExit callback with exit code', async () => {
+            let exitCode: number | undefined;
+
+            for await (const chunk of realStreamingExecutor.executeStream('exit 0', {
+                onExit: (code) => { exitCode = code; },
+            })) {
+                // consume iterator
+            }
+
+            expect(exitCode).toBe(0);
+        });
+
+        it('should handle non-zero exit codes', async () => {
+            const chunks: StreamChunk[] = [];
+
+            for await (const chunk of realStreamingExecutor.executeStream('exit 42')) {
+                chunks.push(chunk);
+            }
+
+            const exitChunk = chunks.find(c => c.type === 'exit');
+            expect(exitChunk?.code).toBe(42);
+        });
+    });
+
+    describe('execute (buffered)', () => {
+        it('should return buffered result', async () => {
+            const result = await realStreamingExecutor.execute('echo "buffered"');
+
+            expect(result.output.trim()).toBe('buffered');
+            expect(result.mode).toBe('execute');
+            expect(result.traced).toBe(false);
+        });
+
+        it('should return error for non-zero exit', async () => {
+            const result = await realStreamingExecutor.execute('exit 1');
+
+            expect(result.error).toBeDefined();
+            expect(result.error).toContain('1');
+        });
+    });
+
+    describe('class instantiation', () => {
+        it('should have correct requiredGrant', () => {
+            const executor = new RealStreamingExecutor();
+            expect(executor.requiredGrant).toBeDefined();
+        });
+
+        it('should have priority of 100', () => {
+            const executor = new RealStreamingExecutor();
+            expect(executor.priority).toBe(100);
+        });
+    });
+});
```

</details>

---

### Commit: `80fbc71`

**Message**: docs(provider-core): add comprehensive execution utilities guide

```
Author: Shadow Runner
Date: Tue Dec 30 20:16:39 2025 -0700

docs(provider-core): add comprehensive execution utilities guide

Create exceptional README for @mset/provider-core:

Core Documentation:
- localExec: child_process spawn with timeout, shell options
- localExecOrThrow: convenience wrapper that throws on failure
- execCommand: topology-aware execution through context executor
- buildEnvSecure: secure-by-default environment building

Why This Package:
- Executor-agnostic utilities
- Control-node vs target-node patterns
- Consistent interface across local/remote

Secure-by-Default Pattern:
- Visual diagram of secure environment building
- Explicit opt-in for secret exposure
- Missing secret detection

Decision Tree:
- When to use localExec vs execCommand
- Control-node vs target-node scenarios

Patterns:
- Ansible provider with vault password
- Terraform provider with init/plan/apply
- Remote database provider
- Timeout with retry pattern

Pitfalls:
- Shell injection risk
- Secrets in plain text
- localExec doesn't throw
- Missing context executor
- Timeout exit code 124
- Empty secrets by default


 packages/core/provider-core/README.md | 660 ++++++++++++++++++++++++++++++++++
 1 file changed, 660 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/provider-core/README.md b/packages/core/provider-core/README.md
new file mode 100644
index 0000000..73dabd2
--- /dev/null
+++ b/packages/core/provider-core/README.md
@@ -0,0 +1,660 @@
+# @mset/provider-core
+
+> **Reusable execution utilities for provider authors**
+
+The provider-core package provides **executor-agnostic execution utilities** that allow providers to run commands without coupling to specific execution mechanisms. Whether your provider runs locally or remotely, these utilities provide a consistent interface.
+
+## Table of Contents
+
+- [Why This Package?](#why-this-package)
+- [Quick Start](#quick-start)
+- [Local Execution](#local-execution)
+- [Remote Execution](#remote-execution)
+- [Secure Environment Building](#secure-environment-building)
+- [Choosing the Right Function](#choosing-the-right-function)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Package?
+
+Providers need to execute commands, but the execution mechanism varies:
+
+| Scenario | Execution Mechanism |
+|----------|---------------------|
+| Control-node provider (Ansible, Terraform) | Local `child_process.spawn` |
+| Target-node provider (on remote host) | Remote via SSH/LXC/Docker |
+| Multi-hop topology | Routed through executor |
+
+This package provides:
+- **`localExec`** — Direct local execution for control-node providers
+- **`execCommand`** — Topology-aware execution through context's executor
+- **`buildEnvSecure`** — Secure-by-default environment building
+
+> **Note**: Provider authors should import these from `@mset/contrib`, not directly from this package.
+
+---
+
+## Quick Start
+
+```typescript
+import { 
+    localExec, 
+    localExecOrThrow, 
+    execCommand, 
+    buildEnvSecure 
+} from '@mset/contrib';
+
+// Local execution
+const result = await localExec('docker ps');
+console.log(result.stdout);
+
+// Or throw on failure
+const output = await localExecOrThrow('terraform --version');
+
+// Remote execution through context
+const remote = await execCommand(ctx, 'kubectl', ['get', 'pods']);
+
+// Secure environment
+const { env } = await buildEnvSecure({
+    exposedSecrets: ['KUBECONFIG'],
+    secretResolver: ctx.secrets,
+});
+```
+
+---
+
+## Local Execution
+
+For **control-node providers** that run commands on the local machine to manage remote infrastructure.
+
+### localExec
+
+Execute a command locally, always returns (never throws):
+
+```typescript
+import { localExec } from '@mset/contrib';
+
+const result = await localExec('ls -la');
+// result: { exitCode, stdout, stderr, success }
+
+if (result.success) {
+    console.log(result.stdout);
+} else {
+    console.error(`Failed: ${result.stderr}`);
+}
+```
+
+### Signature
+
+```typescript
+function localExec(
+    command: string, 
+    options?: LocalExecOptions
+): Promise<LocalExecResult>
+```
+
+### LocalExecOptions
+
+```typescript
+interface LocalExecOptions {
+    args?: string[];              // Arguments (when shell=false)
+    cwd?: string;                 // Working directory
+    shell?: boolean;              // Use shell (default: true for string commands)
+    env?: NodeJS.ProcessEnv;      // Environment variables
+    timeoutMs?: number;           // Timeout (exit code 124 on timeout)
+}
+```
+
+### LocalExecResult
+
+```typescript
+interface LocalExecResult {
+    exitCode: number;             // Exit code (0 = success, 124 = timeout)
+    stdout: string;               // Standard output (trimmed)
+    stderr: string;               // Standard error (trimmed)
+    success: boolean;             // True if exitCode === 0
+}
+```
+
+### Examples
+
+```typescript
+// Simple command
+const result = await localExec('docker ps');
+
+// With arguments (no shell)
+const result = await localExec('ansible-playbook', {
+    args: ['site.yml', '-i', 'inventory'],
+    cwd: '/app/ansible',
+    shell: false,
+});
+
+// With timeout
+const result = await localExec('long-running-command', {
+    timeoutMs: 30000,  // 30 seconds
+});
+if (result.exitCode === 124) {
+    console.log('Command timed out');
+}
+
+// With custom environment
+const result = await localExec('kubectl get pods', {
+    env: { ...process.env, KUBECONFIG: '/path/to/config' },
+});
+```
+
+---
+
+### localExecOrThrow
+
+Convenience wrapper that throws on failure:
+
+```typescript
+import { localExecOrThrow } from '@mset/contrib';
+
+try {
+    const output = await localExecOrThrow('terraform init');
+    console.log('Terraform output:', output);
+} catch (error) {
+    // Error message includes exit code and stderr/stdout
+    console.error(error.message);
+}
+```
+
+### Signature
+
+```typescript
+function localExecOrThrow(
+    command: string, 
+    options?: LocalExecOptions
+): Promise<string>  // Returns stdout on success
+```
+
+### When to Use
+
+| Scenario | Use |
+|----------|-----|
+| Need to check exit code | `localExec` |
+| Want to handle all outcomes | `localExec` |
+| Command must succeed to continue | `localExecOrThrow` |
+| Want concise code | `localExecOrThrow` |
+
+---
+
+## Remote Execution
+
+For **target-aware execution** that routes through the context's executor.
+
+### execCommand
+
+Execute a command using the context's executor, which handles:
+- Local vs remote routing (based on topology)
+- Multi-hop connections (SSH → LXC → container)
+- Execution mode (real, mock, trace, dry-run)
+
+```typescript
+import { execCommand } from '@mset/contrib';
+
+const result = await execCommand(ctx, 'kubectl', ['get', 'pods', '-n', 'production']);
+if (!result.success) {
+    throw new Error(`kubectl failed: ${result.stderr}`);
+}
+console.log(result.stdout);
+```
+
+### Signature
+
+```typescript
+function execCommand<G extends Grant>(
+    ctx: IContext<G>,
+    cmd: string,
+    args: string[],
+    options?: ExecCommandOptions
+): Promise<ExecCommandResult>
+```
+
+### ExecCommandOptions
+
+```typescript
+interface ExecCommandOptions {
+    cwd?: string;                   // Working directory
+    env?: Record<string, string>;   // Additional environment variables
+    timeoutMs?: number;             // Timeout in milliseconds
+    target?: string;                // Target node (for topology routing)
+    exposedSecrets?: string[];      // Secrets to expose to command
+}
+```
+
+### ExecCommandResult
+
+```typescript
+interface ExecCommandResult {
+    exitCode: number;           // Exit code (0 = success)
+    stdout: string;             // Standard output
+    stderr: string;             // Standard error
+    success: boolean;           // True if exitCode === 0
+    durationMs?: number;        // Execution duration
+}
+```
+
+### Examples
+
+```typescript
+// Basic remote execution
+const result = await execCommand(ctx, 'systemctl', ['status', 'nginx']);
+
+// With target node
+const result = await execCommand(ctx, 'docker', ['ps'], {
+    target: 'prod-web-1',
+});
+
+// With exposed secrets
+const result = await execCommand(ctx, 'aws', ['s3', 'ls'], {
+    exposedSecrets: ['AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY'],
+});
+
+// With working directory and timeout
+const result = await execCommand(ctx, 'npm', ['test'], {
+    cwd: '/app',
+    timeoutMs: 60000,
+});
+```
+
+---
+
+## Secure Environment Building
+
+The **"secure by default"** pattern for handling secrets in process environments.
+
+### buildEnvSecure
+
+Builds an environment object with explicit secret exposure:
+
+```typescript
+import { buildEnvSecure } from '@mset/contrib';
+
+const { env, exposedBy, missing } = await buildEnvSecure({
+    exposedSecrets: ['DATABASE_URL', 'API_KEY'],
+    secretResolver: ctx.secrets,
+});
+
+// Only DATABASE_URL and API_KEY are added to env
+// All other secrets are NOT exposed
+spawn('my-command', [], { env });
+```
+
+### The Secure-by-Default Principle
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│                  Secure-by-Default Pattern                       │
+│  ────────────────────────────────────────────────────────────    │
+│                                                                  │
+│  Traditional (INSECURE):                                         │
+│  ───────────────────────                                         │
+│  const env = { ...process.env, ...allSecrets };                 │
+│  // ALL secrets exposed to child process!                        │
+│                                                                  │
+│  Secure-by-Default (buildEnvSecure):                            │
+│  ────────────────────────────────────                           │
+│  const { env } = await buildEnvSecure({                         │
+│      exposedSecrets: ['SPECIFIC_SECRET'],                       │
+│  });                                                             │
+│  // ONLY SPECIFIC_SECRET is exposed                              │
+│                                                                  │
+│  ✓ If exposedSecrets is empty → NO secrets exposed              │
+│  ✓ If exposedSecrets is undefined → NO secrets exposed           │
+│  ✓ Explicit opt-in for each secret                               │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+### Signature
+
+```typescript
+function buildEnvSecure(
+    options?: BuildEnvSecureOptions
+): Promise<SecureEnvResult>
+```
+
+### BuildEnvSecureOptions
+
+```typescript
+interface BuildEnvSecureOptions {
+    baseEnv?: NodeJS.ProcessEnv;        // Base env (default: process.env)
+    additionalEnv?: Record<string, string>;  // Non-secret additions
+    exposedSecrets?: string[];          // ONLY these secrets are exposed
+    secretResolver?: SecretResolver;    // For resolving secrets
+    secrets?: Map<string, string>;      // Legacy: pre-resolved secrets
+}
+```
+
+### SecureEnvResult
+
+```typescript
+interface SecureEnvResult {
+    env: NodeJS.ProcessEnv;     // The built environment
+    exposedBy: string[];        // Secrets that were found and exposed
+    missing: string[];          // Secrets that were requested but not found
+}
+```
+
+### Examples
+
+```typescript
+// Only expose specific secrets
+const { env } = await buildEnvSecure({
+    exposedSecrets: ['ANSIBLE_VAULT_PASSWORD'],
+    secretResolver: ctx.secrets,
+});
+spawn('ansible-playbook', ['site.yml'], { env });
+
+// With additional (non-secret) environment
+const { env } = await buildEnvSecure({
+    additionalEnv: {
+        ANSIBLE_HOST_KEY_CHECKING: 'false',
+        ANSIBLE_RETRY_FILES_ENABLED: 'false',
+    },
+    exposedSecrets: ['ANSIBLE_VAULT_PASSWORD'],
+    secretResolver: ctx.secrets,
+});
+
+// Check for missing secrets
+const { env, missing } = await buildEnvSecure({
+    exposedSecrets: ['DB_PASSWORD', 'API_KEY', 'OPTIONAL_SECRET'],
+    secretResolver: ctx.secrets,
+});
+if (missing.length > 0) {
+    console.warn(`Missing secrets: ${missing.join(', ')}`);
+}
+
+// Completely isolated environment (no process.env inheritance)
+const { env } = await buildEnvSecure({
+    baseEnv: {},  // Start from empty
+    exposedSecrets: ['ONLY_THIS_SECRET'],
+    secretResolver: ctx.secrets,
+});
+```
+
+---
+
+## Choosing the Right Function
+
+| Scenario | Function |
+|----------|----------|
+| Provider runs locally, manages remote infra | `localExec` / `localExecOrThrow` |
+| Provider runs on target, controlled by MSET | `execCommand` |
+| Need topology-aware routing | `execCommand` |
+| Building a CLI tool | `localExec` |
+| Need secure secret handling | `buildEnvSecure` |
+| Simple script, must succeed | `localExecOrThrow` |
+
+### Decision Tree
+
+```
+Is the command running on the local machine?
+├── Yes: Is it a control-node provider (Ansible, Terraform)?
+│   ├── Yes: Use localExec or localExecOrThrow
+│   └── No: Consider execCommand with local target
+└── No: Is there a topology involved?
+    ├── Yes: Use execCommand with target option
+    └── No: Use localExec (if truly local) or execCommand
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Ansible Provider
+
+```typescript
+import { defineProvider, capGrant, localExec, buildEnvSecure } from '@mset/contrib';
+
+export const AnsibleProvider = defineProvider('ansible')
+    .requires(capGrant('execute'))
+    .withAutoMock()
+    .withReal((ctx) => ({
+        async playbook(playbookPath: string, inventory: string) {
+            const { env } = await buildEnvSecure({
+                exposedSecrets: ['ANSIBLE_VAULT_PASSWORD'],
+                secretResolver: ctx.secrets,
+                additionalEnv: {
+                    ANSIBLE_HOST_KEY_CHECKING: 'false',
+                },
+            });
+            
+            const result = await localExec('ansible-playbook', {
+                args: [playbookPath, '-i', inventory],
+                env,
+                cwd: '/app/ansible',
+            });
+            
+            if (!result.success) {
+                throw new Error(`Ansible failed: ${result.stderr}`);
+            }
+            
+            return result.stdout;
+        },
+    }))
+    .build();
+```
+
+### Pattern 2: Terraform Provider
+
+```typescript
+import { defineProvider, capGrant, localExecOrThrow } from '@mset/contrib';
+
+export const TerraformProvider = defineProvider('terraform')
+    .requires(capGrant('execute'))
+    .withAutoMock()
+    .withReal(() => ({
+        async init(dir: string) {
+            return localExecOrThrow('terraform init', { cwd: dir });
+        },
+        
+        async plan(dir: string) {
+            return localExecOrThrow('terraform plan', { cwd: dir });
+        },
+        
+        async apply(dir: string, autoApprove = false) {
+            const args = autoApprove ? '-auto-approve' : '';
+            return localExecOrThrow(`terraform apply ${args}`, { cwd: dir });
+        },
+    }))
+    .build();
+```
+
+### Pattern 3: Remote Database Provider
+
+```typescript
+import { defineProvider, capGrant, secGrant, execCommand } from '@mset/contrib';
+
+export const DatabaseProvider = defineProvider<{ host: string }>('database')
+    .requires(capGrant('execute'), secGrant('DB_PASSWORD'))
+    .withAutoMock()
+    .withReal((ctx, config) => ({
+        async query(sql: string) {
+            const result = await execCommand(
+                ctx,
+                'psql',
+                ['-c', sql, '-h', config.host],
+                {
+                    target: 'db-server',
+                    exposedSecrets: ['DB_PASSWORD'],
+                }
+            );
+            
+            if (!result.success) {
+                throw new Error(`Query failed: ${result.stderr}`);
+            }
+            
+            return result.stdout;
+        },
+    }))
```

</details>

---

### Commit: `117c9fe`

**Message**: docs(executor): add comprehensive README with patterns and pitfalls

```
Author: Shadow Runner
Date: Tue Dec 30 19:23:23 2025 -0700

docs(executor): add comprehensive README with patterns and pitfalls

Create exceptional README for @mset/executor package including:

Mental Model:
- Visual diagram of executor architecture
- Handler registry delegation pattern

Core Documentation:
- Four execution modes (real, mock, trace, dry-run)
- IExecutor interface and ExecutorOptions
- Handler registry with 5 built-in handlers
- ChainStep types (SshStep, LxcStep, DockerStep)

Security Features:
- Production protection middleware (withProdCommands)
- Secure environment mode (secureEnv)
- Safe command patterns

SSH Management:
- SshKeyManager for temp files and cleanup
- Multi-hop command building
- ProxyCommand support

Additional Content:
- Middleware composition patterns
- Common usage patterns
- Pitfalls (handler timing, secureEnv, force flag)


 packages/core/executor/README.md | 657 +++++++++++++++++++++++++++++++++++++++
 1 file changed, 657 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/executor/README.md b/packages/core/executor/README.md
new file mode 100644
index 0000000..5a641b7
--- /dev/null
+++ b/packages/core/executor/README.md
@@ -0,0 +1,657 @@
+# @mset/executor
+
+> **Flexible command execution with multiple modes and extensible handlers**
+
+The executor package provides the command execution layer for MSET. It supports multiple execution modes (real, mock, trace, dry-run), an extensible handler registry for different connection methods, SSH key management, production safety middleware, and secure environment handling.
+
+## Table of Contents
+
+- [Mental Model](#mental-model)
+- [Quick Start](#quick-start)
+- [Execution Modes](#execution-modes)
+- [IExecutor Interface](#iexecutor-interface)
+- [Handler Registry](#handler-registry)
+- [SSH Key Management](#ssh-key-management)
+- [Chain Steps](#chain-steps)
+- [Production Protection](#production-protection)
+- [Secure Environment](#secure-environment)
+- [Middleware](#middleware)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Mental Model
+
+The executor is the **engine** that actually runs commands. Think of it as a dispatcher:
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│                        @mset/executor                            │
+│  ─────────────────────────────────────────────────────────────   │
+│                                                                  │
+│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐  │
+│  │ realExec   │  │ mockExec   │  │ traceExec  │  │ dryRun   │  │
+│  │ (execute)  │  │ (simulate) │  │ (log only) │  │ (verify) │  │
+│  └─────┬──────┘  └────────────┘  └────────────┘  └──────────┘  │
+│        │                                                         │
+│        ▼                                                         │
+│  ┌──────────────────────────────────────────────────────────┐  │
+│  │              Handler Registry                              │  │
+│  │  ┌─────┐ ┌─────┐ ┌────────┐ ┌───────────┐ ┌───────┐      │  │
+│  │  │ SSH │ │ LXC │ │ Docker │ │ Tailscale │ │ Local │      │  │
+│  │  └─────┘ └─────┘ └────────┘ └───────────┘ └───────┘      │  │
+│  └──────────────────────────────────────────────────────────┘  │
+│                         │                                        │
+│                         ▼                                        │
+│  ┌──────────────────────────────────────────────────────────┐  │
+│  │           SSH Key Manager (temp files, cleanup)           │  │
+│  └──────────────────────────────────────────────────────────┘  │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+**Key Insight**: The executor doesn't know *how* to connect to every host type. Instead, it delegates to registered **handlers** that convert topology hops into `ChainSteps`. This makes the system extensible without modifying core code.
+
+---
+
+## Quick Start
+
+```typescript
+import { realExecutor, mockExecutor, traceExecutor } from '@mset/executor';
+
+// Real execution
+const result = await realExecutor.execute('ls -la', {
+    cwd: '/app',
+    secureEnv: true,  // Don't inherit process.env
+});
+
+// Mock execution (for tests)
+const mockResult = await mockExecutor.execute('ls -la');
+console.log(mockResult.mode); // 'mock'
+
+// Trace execution (log what would happen)
+const traceResult = await traceExecutor.execute('rm -rf /');
+console.log(traceResult.traced); // true - nothing was deleted!
+```
+
+---
+
+## Execution Modes
+
+| Mode | Executor | Behavior | Use Case |
+|------|----------|----------|----------|
+| **Execute** | `realExecutor` | Runs commands on real infrastructure | Production, Deployment |
+| **Mock** | `mockExecutor` | Returns simulated responses | Unit Testing |
+| **Trace** | `traceExecutor` | Logs commands, returns success | Debugging logic flow |
+| **Dry-Run** | `dryRunExecutor` | Validates commands without execution | Pre-flight checks |
+
+### Selecting Executors by Capability
+
+```typescript
+import { selectExecutor, registerExecutor } from '@mset/executor';
+import { capGrant } from '@mset/grants';
+
+// Executors self-register with their required grant
+// mockExecutor requires capGrant('mock')
+// realExecutor requires capGrant('execute')
+
+// Select based on what grants you have
+const grants = [capGrant('mock')];
+const executor = selectExecutor(grants);
+// Returns mockExecutor (since we have 'mock' capability)
+```
+
+---
+
+## IExecutor Interface
+
+```typescript
+interface IExecutor {
+    /** The capability grant required for this executor */
+    readonly requiredGrant: CapGrant<string>;
+    
+    /** Priority for selection (higher = preferred) */
+    readonly priority: number;
+    
+    /** Execute a command */
+    execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult>;
+}
+```
+
+### ExecutorResult
+
+```typescript
+interface ExecutorResult {
+    traced: boolean;      // Was this a trace/mock?
+    command: string;      // The command executed
+    output: string;       // stdout from command
+    error?: string;       // Error message if failed
+    durationMs?: number;  // Execution time
+    mode: 'trace' | 'mock' | 'dry-run' | 'execute';
+}
+```
+
+### ExecutorOptions
+
+```typescript
+interface ExecutorOptions {
+    cwd?: string;                     // Working directory
+    env?: Record<string, string>;     // Environment variables
+    timeoutMs?: number;               // Timeout in ms
+    
+    // Security
+    secureEnv?: boolean;              // Don't inherit process.env
+    allowedInheritedEnv?: string[];   // Whitelist for secureEnv
+    
+    // Routing
+    target?: string;                  // Remote host
+    topologyPath?: {                  // Path from TopologyMiddleware
+        hops: Array<TopologyHop>;
+        totalCost: number;
+    };
+    
+    // Secret resolution
+    secretResolver?: {
+        resolve(name: string): Promise<{value: string; source: string} | undefined>;
+    };
+    
+    // Safety overrides
+    force?: boolean;                  // Bypass production checks
+    safe?: boolean;                   // Mark command as read-only
+    mockData?: string;                // Custom mock response
+}
+```
+
+---
+
+## Handler Registry
+
+The handler registry enables **extensible execution** without modifying core code.
+
+### How It Works
+
+1. Handlers register themselves for specific connection methods
+2. When `realExecutor` receives a topology path, it looks up handlers for each hop
+3. Handlers convert `TopologyHop` → `ChainStep`
+4. The SSH key manager builds the final command
+
+### Built-in Handlers
+
+| Handler | Method | Converts To |
+|---------|--------|-------------|
+| `SshExecutionHandler` | `'ssh'` | `SshStep` |
+| `LxcExecutionHandler` | `'lxc'` | `LxcStep` |
+| `DockerExecutionHandler` | `'docker'` | `DockerStep` |
+| `TailscaleExecutionHandler` | `'tailscale'` | `SshStep` (via tailscale IP) |
+| `LocalExecutionHandler` | `'local'` | `SshStep` (to localhost) |
+
+### Registering Custom Handlers
+
+```typescript
+import { handlerRegistry, IExecutionHandler, TopologyHop, ChainStep } from '@mset/executor';
+
+class PodmanHandler implements IExecutionHandler {
+    readonly method = 'podman';
+    
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        return {
+            type: 'docker',  // Reuse docker step type
+            target: hop.node,
+            options: {
+                container: hop.params?.container ?? hop.node,
+                runtime: 'podman',  // Use podman instead of docker
+            },
+        };
+    }
+}
+
+// Register globally
+handlerRegistry.register(new PodmanHandler());
+```
+
+### Checking Supported Methods
+
+```typescript
+import { handlerRegistry } from '@mset/executor';
+
+console.log(handlerRegistry.supportedMethods());
+// ['ssh', 'lxc', 'docker', 'tailscale', 'local']
+
+if (!handlerRegistry.has('podman')) {
+    handlerRegistry.register(new PodmanHandler());
+}
+```
+
+---
+
+## SSH Key Management
+
+The `SshKeyManager` handles secure SSH key operations:
+
+- Writes keys to temporary files with correct permissions (0600)
+- Manages ProxyCommand for multi-hop connections
+- Cleans up temporary files automatically
+- Supports secret resolution for keys
+
+### ISshKeyManager Interface
+
+```typescript
+interface ISshKeyManager {
+    /** Build the SSH command parts with proper key setup */
+    buildSshParts(options: {
+        host: string;
+        user?: string;
+        port?: number;
+        keyPath?: string;
+        extraArgs?: string[];
+    }): Promise<string[]>;
+    
+    /** Build a full command chain for multi-hop execution */
+    buildChainCommand(steps: ChainStep[], command: string): Promise<string>;
+    
+    /** Clean up temporary resources */
+    cleanup(): Promise<void>;
+}
+```
+
+### Usage with Secret Resolution
+
+```typescript
+import { sshKeyManager } from '@mset/executor';
+
+// Build SSH command with key from secrets
+const parts = await sshKeyManager.buildSshParts({
+    host: 'prod-server',
+    user: 'deploy',
+    keyPath: '/path/to/key',  // Or resolved from secrets
+});
+
+// Build multi-hop command
+const fullCommand = await sshKeyManager.buildChainCommand(
+    [
+        { type: 'ssh', target: 'jump', options: { host: 'jump.example.com' } },
+        { type: 'ssh', target: 'prod', options: { host: '192.168.1.10' } },
+    ],
+    'systemctl status nginx'
+);
+// Result: ssh -J jump.example.com 192.168.1.10 'systemctl status nginx'
+```
+
+---
+
+## Chain Steps
+
+Chain steps describe *how* to reach a target:
+
+### SshStep
+
+```typescript
+interface SshStep {
+    type: 'ssh';
+    target: string;
+    options?: {
+        host: string;
+        user?: string;
+        port?: number;
+        keySecret?: string;   // Name of secret containing the key
+        keyPath?: string;     // Direct path to key file
+    };
+}
+```
+
+### LxcStep
+
+```typescript
+interface LxcStep {
+    type: 'lxc';
+    target: string;
+    options?: {
+        container: string;    // VMID for pct exec
+    };
+}
+```
+
+### DockerStep
+
+```typescript
+interface DockerStep {
+    type: 'docker';
+    target: string;
+    options?: {
+        container: string;    // Container name/id
+        runtime?: 'docker' | 'podman';
+    };
+}
+```
+
+### ChainStep Union
+
+```typescript
+type ChainStep = SshStep | LxcStep | DockerStep;
+```
+
+---
+
+## Production Protection
+
+The `withProdCommands` middleware blocks dangerous commands on production hosts:
+
+```typescript
+import { withProdCommands, realExecutor } from '@mset/executor';
+
+// Wrap the executor with production protection
+const safeExecutor = withProdCommands(realExecutor);
+
+// Safe commands pass through
+await safeExecutor.execute('ls -la', { target: 'prod-web' }); // ✅ OK
+
+// Dangerous commands are blocked
+await safeExecutor.execute('rm -rf /', { target: 'prod-web' }); 
+// ❌ Throws ProductionProtectionError
+
+// Override with force flag
+await safeExecutor.execute('rm -rf /tmp/*', { 
+    target: 'prod-web', 
+    force: true  // Bypass protection
+}); // ✅ Proceeds (use with caution!)
+```
+
+### Safe Command Patterns
+
+Commands matching these patterns bypass protection:
+
+| Pattern | Examples |
+|---------|----------|
+| Read filesystem | `ls`, `cat`, `head`, `tail`, `find` |
+| Inspect | `hostname`, `whoami`, `id`, `pwd` |
+| Docker readonly | `docker ps`, `docker logs` |
+| Container status | `pct list`, `pct status` |
+| Service status | `systemctl status`, `rc-status` |
+| Package info | `apt list`, `dpkg -l`, `apk info` |
+
+### Custom Production Detection
+
+```typescript
+const safeExecutor = withProdCommands(realExecutor, {
+    isProduction: (host) => {
+        // Custom logic
+        return host.includes('prod') || host.includes('prd');
+    },
+});
+```
+
+---
+
+## Secure Environment
+
+By default, `realExecutor` uses **secure environment mode** to prevent secret leakage:
+
+```typescript
+// secureEnv: true (default for RealExecutor)
+await realExecutor.execute('echo $API_KEY', { secureEnv: true });
+// Output: "" (API_KEY not inherited)
+
+// Explicit environment
+await realExecutor.execute('echo $MY_VAR', {
+    secureEnv: true,
+    env: { MY_VAR: 'explicitly-passed' },
+});
+// Output: "explicitly-passed"
+```
+
+### Default Safe Variables
+
+When `secureEnv` is true, these are inherited by default:
+
+| Variable | Purpose |
+|----------|---------|
+| `PATH` | Command resolution |
+| `HOME` | Home directory |
+| `USER` | Current username |
+| `SHELL` | User's shell |
+| `TERM` | Terminal type |
+
+### Allowing Additional Variables
+
+```typescript
+await realExecutor.execute('node --version', {
+    secureEnv: true,
+    allowedInheritedEnv: ['PATH', 'HOME', 'NODE_ENV'],
+});
+```
+
+---
+
+## Middleware
+
+Middleware wraps executors to add cross-cutting concerns:
+
+### Composition
+
+```typescript
+import { composeMiddleware, pipeMiddleware } from '@mset/executor';
+
+// Compose: Right-to-left application
+const executor1 = composeMiddleware(realExecutor, [
+    withProdCommands,
+    withTopology,
+    withLogging,
+]);
+// Order: logging → topology → prodCommands → realExecutor
+
+// Pipe: Left-to-right application  
+const executor2 = pipeMiddleware(realExecutor, [
+    withLogging,
+    withTopology,
+    withProdCommands,
+]);
+// Order: logging → topology → prodCommands → realExecutor
+```
+
+### Creating Custom Middleware
+
+```typescript
+import type { IExecutor, ExecutorMiddleware } from '@mset/executor';
+
+const withTiming: ExecutorMiddleware = (executor) => ({
+    ...executor,
+    async execute(cmd, opts) {
+        const start = Date.now();
+        const result = await executor.execute(cmd, opts);
+        return {
+            ...result,
+            durationMs: Date.now() - start,
+        };
+    },
+});
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Test Fixtures with Mock
+
+```typescript
+import { mockExecutor, configureMock } from '@mset/executor';
+
+// Configure mock responses
+configureMock({
+    responses: {
+        'cat /etc/os-release': 'PRETTY_NAME="Ubuntu 24.04 LTS"',
+        'hostname': 'test-host',
+    },
+    defaultResponse: '[MOCK]',
+});
+
+// Tests get predictable responses
+test('reads OS info', async () => {
+    const result = await mockExecutor.execute('cat /etc/os-release');
+    expect(result.output).toContain('Ubuntu');
+});
+```
+
+### Pattern 2: Multi-Hop Execution
```

</details>

---

### Commit: `23cc90c`

**Message**: fix(executor): convert dynamic imports to static for fail-fast handler registration

```
Author: Shadow Runner
Date: Tue Dec 30 17:45:28 2025 -0700

fix(executor): convert dynamic imports to static for fail-fast handler registration

Move handler registry and handlers imports from dynamic (inside execute loop)
to static (module top-level). This ensures:

1. Handlers are registered when the module loads, not during execution
2. Missing handler errors occur at import time, not at runtime
3. Better startup verification - if handlers fail to load, app fails early

Before: Code compiles, but throws 'No handler registered' during execution
After: Code fails at module load if handlers aren't available

Build: 42 packages | Tests: 82 passing


 packages/core/executor/src/real/executor.ts | 10 ++++++----
 1 file changed, 6 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
index 771499c..eb12d1f 100644
--- a/packages/core/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
@@ -11,6 +11,11 @@ import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';
 import { DEFAULT_SAFE_ENV_VARS } from '../types.js';
 import { sshKeyManager, type ChainStep, type ISshKeyManager } from '../ssh/index.js';
 
+// Static import for fail-fast handler registration
+// This ensures handlers are registered when RealExecutor is used, not during execution
+import { handlerRegistry } from '../handler-registry.js';
+import '../handlers/index.js'; // Side-effect import: registers all built-in handlers
+
 /**
  * RealExecutor actually runs commands with real side effects.
  */
@@ -35,10 +40,7 @@ export class RealExecutor implements IExecutor {
             if (options?.topologyPath && options.topologyPath.hops.length > 0) {
                 const chain: ChainStep[] = [];
                 for (const hop of options.topologyPath.hops) {
-                    // Dynamically import handler registry and handlers
-                    const { handlerRegistry } = await import('../handler-registry.js');
-                    await import('../handlers/index.js');
-
+                    // Handlers are already registered via static import above
                     const handler = handlerRegistry.get(hop.method);
                     if (!handler) {
                         throw new Error(
```

</details>

---

### Commit: `0206f0c`

**Message**: feat(types): migrate ExecutionMode to @mset/types socket

```
Author: Shadow Runner
Date: Tue Dec 30 11:13:45 2025 -0700

feat(types): migrate ExecutionMode to @mset/types socket

- Add ExecutionModes interface to @mset/types for plugin augmentation
- Update executor to import from socket, re-export for compatibility
- Add churn/coupling analysis research doc (11-churn-coupling-analysis.md)

Plugins can now add custom execution modes via module augmentation:
declare module '@mset/types' {
    interface ExecutionModes {
        'custom-mode': {};
    }
}


 .../03-client-developer-experience-audit.md        | 208 +++++++++++++
 docs/research/04-architecture-sprawl-audit.md      | 101 +++++++
 docs/research/05-unified-type-theory.md            | 333 +++++++++++++++++++++
 docs/research/06-refactoring-scope.md              | 112 +++++++
 docs/research/07-research-synthesis.md             |  53 ++++
 docs/research/08-grant-system-analysis.md          | 139 +++++++++
 docs/research/09-pattern-comparison.md             | 183 +++++++++++
 docs/research/10-secrets-grants-disconnect.md      | 230 ++++++++++++++
 docs/research/11-churn-coupling-analysis.md        | 221 ++++++++++++++
 packages/executor/package.json                     |   3 +-
 packages/executor/src/types.ts                     |  26 +-
 packages/types/src/index.ts                        |  40 +++
 12 files changed, 1628 insertions(+), 21 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/03-client-developer-experience-audit.md b/docs/research/03-client-developer-experience-audit.md
new file mode 100644
index 0000000..6c1491c
--- /dev/null
+++ b/docs/research/03-client-developer-experience-audit.md
@@ -0,0 +1,208 @@
+# Client Developer Experience Audit
+
+**Date**: 2025-12-30  
+**Purpose**: Identify opportunities to simplify, consolidate, and improve the MSET Client codebase to make it easier for new contributors to understand and extend.
+
+---
+
+## Executive Summary
+
+The MSET client has grown to **40 packages** with **177+ TypeScript source files**. While feature-rich, this complexity presents challenges for onboarding new developers. This audit identifies opportunities for simplification without sacrificing type safety or functionality.
+
+---
+
+## Current Architecture Overview
+
+```
+packages/
+├── Core Infrastructure (9 packages)
+│   ├── context (19 files)       # IContext, grants, extensions
+│   ├── executor (28 files)      # Command execution (real/mock/trace)
+│   ├── grants (11 files)        # Type-level capability system
+│   ├── secrets (11 files)       # Secret resolution chain
+│   ├── topology (7 files)       # Network topology graph
+│   └── 4 more...
+│
+├── Provider Ecosystem (18 packages)
+│   ├── provider-proxmox         # Proxmox VE API
+│   ├── provider-ssh             # SSH execution
+│   ├── provider-shell           # Shell commands
+│   └── 15 more...
+│
+├── Client/Fluent API (3 packages)
+│   ├── client-fluent            # mset().ssh().exec() API
+│   ├── client-core              # Core client types
+│   └── client                   # Re-exports
+│
+└── Support Packages (10 packages)
+    ├── runbook                  # Task orchestration
+    ├── audit                    # Audit logging
+    └── 8 more...
+```
+
+---
+
+## Pain Points Identified
+
+### 1. **Package Proliferation**
+
+| Issue | Evidence |
+|-------|----------|
+| Too many small packages | 18 provider packages, many with only 5-6 files |
+| Duplicate patterns | Each provider re-implements mock/real/types pattern |
+| Import complexity | `@mset/provider-x` vs `@mset/x` vs `@mset/client-x` naming |
+
+**Recommendation**: Consolidate providers into `@mset/providers` with sub-exports:
+```typescript
+// Before: 18 imports
+import { ProxmoxAPI } from '@mset/provider-proxmox';
+import { ShellAPI } from '@mset/provider-shell';
+
+// After: 1 import, tree-shakeable
+import { proxmox, shell } from '@mset/providers';
+```
+
+---
+
+### 2. **Overlapping Execution Paths**
+
+Three overlapping executor implementations:
+
+| Package | Purpose | Overlap |
+|---------|---------|---------|
+| `executor/real` | Execute commands | SSH, LXC, Docker |
+| `provider-ssh` | SSH execution | Duplicates executor SSH logic |
+| `executor/interactive` | Interactive shells | Separate from real executor |
+
+**Recommendation**: Unify into single `executor` with execution strategies:
+```typescript
+executor.execute(cmd, { strategy: 'real' | 'mock' | 'trace' | 'interactive' });
+```
+
+---
+
+### 3. **Context vs Chain Builder Confusion**
+
+Two parallel APIs for the same use case:
+
+| API | Style | When to Use |
+|-----|-------|-------------|
+| `IContext<G>` | Provider-centric | Formal grants, extension registration |
+| `FluentChainBuilder<G>` | Script-centric | Quick SSH chains, vault access |
+
+**Issue**: Developers don't know which to use. Chain builder creates context internally but exposes different interface.
+
+**Recommendation**: Clear documentation or unify. Consider `mset().toContext()` as the bridge, but document it prominently.
+
+---
+
+### 4. **Generic Type Complexity**
+
+The `<G extends Grant>` generic permeates the codebase but:
+- Often ends up as `Grant` (base type)
+- Requires type casts in many places (we just fixed this)
+- Factory pattern needed to preserve types across method chains
+
+**Evidence**: We added `FluentChainBuilder.create<G>()` factory to preserve generics.
+
+**Recommendation**: Document the grant system clearly. Consider simplifying to:
+- `Context` (always has full grants) for scripts
+- `RestrictedContext<G>` for production with explicit grants
+
+---
+
+### 5. **Inconsistent Provider Patterns**
+
+Some providers follow patterns, others don't:
+
+| Pattern | Used By | Not Used By |
+|---------|---------|-------------|
+| Real/Mock split | proxmox, shell | community-scripts |
+| `create*API()` factory | proxmox | ssh (uses class directly) |
+| Types in separate file | most | some inline types |
+
+**Recommendation**: Create `packages/provider-template/` as reference implementation. Document the standard provider pattern.
+
+---
+
+### 6. **Script Accumulation**
+
+The `scripts/` directory has **108 files** including many one-off debug scripts.
+
+**Recommendation**: 
+1. Move reusable scripts to `examples/`
+2. Delete obsolete debug scripts
+3. Keep only essential tooling scripts
+
+---
+
+## Recommended Consolidations
+
+### Phase 1: Low-Risk Cleanup
+
+1. **Delete obsolete scripts** (debug-*, test-*, fix-* that are one-off)
+2. **Consolidate client packages**: `client` + `client-core` → `client`
+3. **Document provider pattern** in `docs/contributing/provider-guide.md`
+
+### Phase 2: Provider Consolidation
+
+1. **Create `@mset/providers`** umbrella package
+2. **Move small providers** into it as sub-modules
+3. **Keep large providers** (proxmox, kubernetes) standalone
+
+### Phase 3: Executor Simplification
+
+1. **Merge `provider-ssh`** into `executor/ssh`
+2. **Integrate interactive executor** into main executor
+3. **Single execution interface** with strategy pattern
+
+---
+
+## Developer Onboarding Friction
+
+### What's Hard to Understand
+
+1. **Grant System**: Why does `IContext<G>` need generics? What grants do I need?
+2. **Topology**: When do I need middleware-topology? What does it do?
+3. **Secret Resolution**: Why secretChain, vault, and withSecrets?
+4. **Execution Modes**: Real vs Mock vs Trace vs Interactive - when to use each?
+
+### Recommended Documentation
+
+1. **Getting Started Guide**: 5-minute first script
+2. **Architecture Overview**: Visual diagram of package relationships
+3. **Grant System Explainer**: With type examples
+4. **Provider Development Guide**: Template-based
+
+---
+
+## Immediate Actions
+
+### High Impact, Low Effort
+
+| Action | Effort | Impact |
+|--------|--------|--------|
+| Delete 50+ obsolete scripts | 1 hour | Reduces noise |
+| Add `docs/architecture.md` | 2 hours | Reduces confusion |
+| Provider pattern template | 2 hours | Standardizes future work |
+
+### Medium Effort
+
+| Action | Effort | Impact |
+|--------|--------|--------|
+| Consolidate client packages | 4 hours | Cleaner imports |
+| Merge provider-ssh into executor | 8 hours | Less duplication |
+| Create @mset/providers umbrella | 1 day | Simpler dependencies |
+
+---
+
+## Conclusion
+
+The MSET client is **feature-rich but complex**. The main opportunities are:
+
+1. **Reduce package count** from 40 to ~15 core packages
+2. **Standardize patterns** across providers
+3. **Improve documentation** significantly
+4. **Clean up scripts directory**
+
+These changes would make it significantly easier for new contributors to understand and extend the client.
diff --git a/docs/research/04-architecture-sprawl-audit.md b/docs/research/04-architecture-sprawl-audit.md
new file mode 100644
index 0000000..3148d68
--- /dev/null
+++ b/docs/research/04-architecture-sprawl-audit.md
@@ -0,0 +1,101 @@
+# Architecture Audit: Foundation Deep Dive
+
+## Executive Summary
+
+**Verdict**: The Core Foundation (`@mset/topology`, `@mset/executor`) violates the Open/Closed Principle. It is not possible to add new infrastructure types (e.g., `k8s-pod`) without modifying the core packages.
+
+## 1. Topology Violations
+
+The `NodeType` and `ConnectionMethod` are hardcoded union types in `@mset/topology`.
+
+**File**: `packages/topology/src/types.ts`
+```typescript
+// ❌ Hardcoded Union - Closed for extension
+export type NodeType = 'host' | 'lxc' | 'docker' | 'k8s-pod' | 'tailscale' | 'vm' | 'local';
+
+export type ConnectionMethod = 'ssh' | 'lxc' | 'docker' | 'tailscale' | 'k8s-exec' | 'local';
+```
+
+**Impact**: To add a new type (e.g., `aws-lambda`), you must:
+1.  Modify `packages/topology/src/types.ts`.
+2.  Recompile the entire topology package.
+3.  Update all consumers to handle the new case.
+
+## 2. Executor Coupling
+
+The `RealExecutor` contains hardcoded logic for specific connection methods, effectively acting as a "God Executor".
+
+**File**: `packages/executor/src/real/executor.ts`
+```typescript
+// ❌ Coupling: Executor knows about Docker details
+} else if (method === 'docker' && params && 'container' in params) {
+    const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
+    // ...
+}
+```
+
+**Impact**: The "Executor" is not generic. It is a monolithic implementation of every supported connection method.
+
+## 3. Grant System Rigidity
+
+The `Grant` type is also a discriminated union, which means adding new capability types requires modifying the core.
+
+**File**: `packages/grants/src/types.ts`
+```typescript
+export type Grant = 
+    | CapGrant 
+    | SecGrant 
+    | PlatGrant 
+    | TopoGrant 
+    | StateGrant 
+    | ResourceGrant 
+    | EnvGrant;
+```
+
+## Proposed Solution: Registry Pattern & Generics
+
+### 1. Generic Topology
+Make `NodeType` and `ConnectionMethod` generic strings or allow module augmentation.
+
+```typescript
+export type NodeType = string; // Or use a registry
+```
+
+### 2. Pluggable Executors
+Instead of one `RealExecutor` with a giant switch statement, use a **Chain of Responsibility** or **Middleware** pattern where providers register their own execution logic.
+
+```typescript
+// @mset/provider-docker
+registerExecutorStrategy('docker', (step) => { ... });
+```
+
+### 3. Open Grant System
+Allow extensions to define their own Grant types that satisfy a `IGrant` interface, rather than a hardcoded union.
+
+## Historical Analysis (`main-backup`)
+
+We reviewed the `main-backup` branch to see if this coupling is a recent regression.
+
+**Findings**:
+- **Persistent Coupling**: The `RealExecutor` in `main-backup` (in `packages/exec-real`) also contained hardcoded logic for `lxc` and `docker`.
+- **Evolution**: The architecture has *always* been coupled at the execution layer. The "Opt-In" philosophy was applied to the *consumer* side (Context API) but not the *implementer* side (Executor).
+- **Conclusion**: This is a foundational design flaw, not a recent "sprawl". It requires a refactor of the core interfaces, not just a cleanup.
+
+## 4. Cross-Cutting Concerns Audit
+
+### Secrets (Status: ✅ Good)
+The `@mset/secrets` package uses an interface-based design (`ISecretProvider`).
+- **Open**: You can implement `ISecretProvider` to add a new backend (e.g., AWS Secrets Manager) without modifying the core.
+- **Verdict**: This is the pattern we should emulate elsewhere.
+
+### Audit (Status: ❌ Bad)
+The `@mset/audit` package relies on hardcoded union types for events.
+
+**File**: `packages/audit/src/types.ts`
+```typescript
+// ❌ Closed for extension
+export type AuditAction = 'exec' | 'assertGrant' | 'spawn' | ...;
+export type EvidenceEventType = 'secret:resolved' | 'ssh:connected' | ...;
+```
+
+**Impact**: A provider cannot define its own audit event types (e.g., `k8s:pod-created`). It must coerce its events into existing types or modify the core.
diff --git a/docs/research/05-unified-type-theory.md b/docs/research/05-unified-type-theory.md
new file mode 100644
index 0000000..2d198bf
--- /dev/null
+++ b/docs/research/05-unified-type-theory.md
@@ -0,0 +1,333 @@
+# The Unified Type Theory: A "Grand Unified" Pattern for MSET
+
+## Executive Summary
+This document proposes a standard architectural pattern to resolve the "Sprawl" and "Coupling" issues identified in the MSET audit. It recommends a specific combination of **Interface Handlers**, **Runtime Registries**, and **Module Augmentation** to achieve true Open/Closed Principle compliance while maintaining strict TypeScript safety.
+
+---
+
+## 1. The Problem: The "Closed Union" Trap
+Currently, MSET relies heavily on **Discriminated Unions** for its core types.
+
+```typescript
+// packages/topology/src/types.ts
+export type NodeType = 'host' | 'lxc' | 'docker'; // <--- The Trap
+```
+
+### Why is this a trap?
+1.  **Centralized Knowledge**: The `topology` package must know about *every possible* node type in the universe.
+2.  **Coupling**: To add `k8s`, you must edit `topology`. To run `k8s`, you must edit `executor`.
+3.  **Sprawl**: A single feature request ("Add K8s support") forces changes across 3-5 core packages.
+
+---
+
+## 2. Alternatives Considered (The Thought Experiments)
+
+Before recommending the "Unified Type Theory", we evaluated several alternative approaches.
+
+### Alternative A: The "Generic Everything" Approach
+We could make every method generic, pushing the type definition to the call site.
+
+```typescript
+// The Definition
+interface IContext {
+    spawn<TConfig>(type: string, config: TConfig): Promise<void>;
+}
+
+// The Usage
+import { K8sConfig } from '@mset/provider-k8s';
+ctx.spawn<K8sConfig>('k8s', { image: 'nginx' });
+```
+
+*   **Pros**: Perfectly decoupled. Core knows nothing.
+*   **Cons**: **Horrible Developer Experience (DX)**. The user must manually import types and pass generics for every single call. It breaks the "Fluent" promise of MSET. There is no autocomplete for the `type` string.
+
+### Alternative B: The "Runtime Registry" (The `any` Approach)
+We could rely entirely on runtime registration and give up on compile-time safety for plugins.
+
+```typescript
+// The Definition
+const registry = new Map<string, any>();
+
+// The Usage
+ctx.spawn('k8s', { image: 'nginx' }); // Typescript treats config as 'any'
+```
+
+*   **Pros**: Easy to implement. Maximum flexibility.
+*   **Cons**: **Unsafe**. MSET's core value proposition is "Type-Safe Infrastructure". This abandons that mission. Users will make typo errors that only explode in production.
+
+### Alternative C: Code Generation
+We could write a script that scans all packages and generates a `types.ts` file.
+
+*   **Pros**: Strong types, decoupled source code.
+*   **Cons**: **Tooling Fragility**. Requires a "build step" before the IDE works. If the codegen breaks, the whole project is red. It adds significant friction to the inner loop.
+
+---
+
+## 3. The Recommendation: "Unified Type Theory"
+
+We recommend a hybrid approach that combines **Runtime Registries** (for logic) with **Module Augmentation** (for types). This is the "Sweet Spot" that offers:
+1.  **Decoupling**: Core knows nothing about plugins.
+2.  **Safety**: Full TypeScript validation and autocomplete.
+3.  **DX**: No manual generics; it "just works" if the package is installed.
+
+### The 3 Primitives
+
+#### Primitive 1: The `IHandler<T>` (The Logic)
+Every extensible feature is fundamentally about *handling* a specific data type.
+
+```typescript
+// @mset/core
+export interface IHandler<TInput, TOutput> {
+    readonly supportedType: string;
+    handle(input: TInput): Promise<TOutput>;
+}
+```
+
+#### Primitive 2: The `IRegistry<T>` (The Dispatch)
+We replace switch statements with a dynamic map.
+
+```typescript
+// @mset/core
+export class Registry<T extends IHandler<any, any>> {
+    private handlers = new Map<string, T>();
+    register(handler: T) { this.handlers.set(handler.supportedType, handler); }
+    get(type: string) { return this.handlers.get(type); }
+}
+```
+
+#### Primitive 3: The `AugmentedUnion` (The Type Glue)
+This is the "Magic" that makes TypeScript click. We define an empty interface in Core, and Plugins fill it in.
+
+**In Core (`@mset/types`):**
+```typescript
+// The "Socket"
+export interface MsetCapabilities {
+    // Empty by default, or contains core types
+}
+
+// The "Plug"
+export type CapabilityType = keyof MsetCapabilities;
+```
+
+**In Plugin (`@mset/provider-k8s`):**
+```typescript
+// The "Injection"
+declare module '@mset/types' {
+    interface MsetCapabilities {
+        'k8s': K8sConfig; // <--- Adds 'k8s' to CapabilityType globally!
+    }
+}
+```
+
+---
+
+## 4. Applying the Theory (Concrete Examples)
+
+### Case Study 1: Topology
+**Current**: `NodeType` is a hardcoded union.
+**Proposed**:
+1.  Core defines `interface NodeTypes {}`.
+2.  `@mset/provider-lxc` augments `NodeTypes` with `{ 'lxc': LxcConfig }`.
+3.  `ctx.spawn(type: keyof NodeTypes)` automatically accepts `'lxc'`.
+
+### Case Study 2: Executors
+**Current**: `RealExecutor` has a giant switch statement.
+**Proposed**:
+1.  `RealExecutor` becomes a `Registry<IExecutorHandler>`.
+2.  `@mset/provider-lxc` registers `LxcExecutorHandler`.
+3.  When `ctx.exec()` runs, it looks up the handler for the current node type.
+
+### Case Study 3: Audit
+**Current**: `AuditAction` is a hardcoded union.
+**Proposed**:
+1.  Core defines `interface AuditEvents {}`.
+2.  `@mset/provider-k8s` augments it with `{ 'k8s:pod-crash': PodCrashData }`.
+3.  `audit.log('k8s:pod-crash', data)` is type-checked.
+
+---
+
+## 5. Trade-offs and Risks
+
+### Risk: The "Global Namespace" Pollution
+Module augmentation is global. If two plugins define the same key `'ssh'`, they will conflict.
+*   **Mitigation**: Use namespaced keys (e.g., `'aws:ec2'`, `'gcp:compute'`) or strict governance on core keys.
+
+### Risk: "Phantom" Types
+If you import the type definitions but forget to register the runtime handler, the compiler will be happy, but the code will crash at runtime.
+*   **Mitigation**: Use a "Loader" pattern where importing the package automatically registers the handler (side-effect imports), OR strict runtime checks that throw helpful errors: *"Handler for 'k8s' not found. Did you forget to `use(K8sProvider)`?"*
+
+## 6. Conclusion
+The **Unified Type Theory** (Handlers + Registry + Augmentation) is the only architecture that satisfies all constraints:
+1.  **Open/Closed Principle**: Add features without touching core.
+2.  **Type Safety**: Full compile-time validation.
+3.  **Developer Experience**: "It just works" autocomplete.
+
+This is not an experiment; it is a proven pattern in the TypeScript ecosystem (used by Express, Fastify, Vue, etc.) and is already partially successful in `@mset/secrets`. We should adopt it universally.
+
+## 7. Case Study: The Success of `@mset/secrets`
+
+The user asked for a concrete example of this "fluidity" in action. We don't need to look far—`@mset/secrets` already implements 2 out of the 3 primitives (Handler + Registry) perfectly.
+
+### The Handler (`ISecretProvider`)
+The unit of logic is simple and decoupled. It knows nothing about the rest of the system.
+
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

### Commit: `74c2bab`

**Message**: feat(client-fluent): true per-step execution modes

```
Author: Shadow Runner
Date: Mon Dec 29 16:30:03 2025 -0700

feat(client-fluent): true per-step execution modes

- Add mode?: ExecutionMode to ChainStep types (SshStepOptions, etc.)
- Store resolved mode in step.options.mode during chain building
- Implement segmented execution in exec():
  - Fast path when all steps have same mode (no overhead)
  - Detects mode boundaries and executes segments appropriately
  - Real steps execute with real executor, mock steps return simulated
- Add executeWithMode() and formatResult() helper methods
- Verified: --verify-ssh connects to proxmox-1 (real), rest mock
- All 35 tests pass


 docs/design/progressive-execution-modes.md         |  98 ++++++
 .../research/legacy-staging/gap-analysis-report.md |  52 +++
 packages/client-fluent/src/chain-builder.ts        | 349 ++++++++++++++++-----
 packages/client-fluent/tests/chain-builder.test.ts |  97 ++++++
 packages/executor/src/index.ts                     |   4 +-
 packages/executor/src/ssh/types.ts                 |   9 +
 packages/executor/src/types.ts                     |  21 ++
 scripts/deploy-antigravity-manager.ts              | 135 ++++++++
 8 files changed, 689 insertions(+), 76 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/design/progressive-execution-modes.md b/docs/design/progressive-execution-modes.md
new file mode 100644
index 0000000..0595c85
--- /dev/null
+++ b/docs/design/progressive-execution-modes.md
@@ -0,0 +1,98 @@
+# Design: Progressive Execution Modes
+
+## Overview
+
+**Progressive Execution Modes** allows per-step mode overrides in the MSET fluent chain API, enabling incremental promotion from mock → trace → dryrun → real execution.
+
+## Problem Statement
+
+Currently, execution mode is all-or-nothing:
+```typescript
+mset({ mock: true })   // Everything mocked
+mset({ mock: false })  // Everything real
+```
+
+This prevents developers from incrementally verifying their deployment chain.
+
+## Solution
+
+Add an optional `mode` parameter to chain methods that cascades down the topology:
+
+```typescript
+type ExecutionMode = 'real' | 'mock' | 'trace' | 'dryrun' | 'inherit';
+
+mset({ mock: false })
+  .ssh('gateway', { mode: 'real' })      // Verify SSH works
+  .pct(100, { mode: 'trace' })           // Log only, don't exec
+  .docker('caddy', { mode: 'inherit' })  // Inherits 'trace' from parent
+  .exec('caddy reload');
+```
+
+## Design Principles
+
+1. **Opt-In**: Default behavior unchanged. `mode` is always optional.
+2. **Cascade**: Mode inherits down the chain unless overridden.
+3. **Type-Safe**: Invalid mode combinations are compile-time errors.
+4. **Auditable**: Audit log shows mode used for each step.
+
+## API Changes
+
+### ChainStep Types
+```typescript
+interface ChainStepOptions {
+  mode?: ExecutionMode;
+}
+
+interface SshOptions extends ChainStepOptions {
+  user?: string;
+  keySecret?: string;
+}
+```
+
+### promoteToReal() Helper
+```typescript
+mset({ mock: true })
+  .ssh('host')
+  .promoteToReal()  // Everything after this point is real
+  .pct(100)
+  .exec('...');
+```
+
+## Mode Cascade Logic
+
+```
+mset({ mock: true })        → mode = 'mock'
+  .ssh('host')              → mode = 'mock' (inherited)
+  .pct(100, {mode:'real'})  → mode = 'real' (override)
+  .docker('caddy')          → mode = 'real' (inherited from pct)
+```
+
+## Implementation Phases
+
+### Phase 1: Core Types
+- Add `ExecutionMode` type to `@mset/executor`
+- Add `mode` field to `ChainStep` interface
+
+### Phase 2: Chain Builder
+- Modify `FluentChainBuilder` to track mode per step
+- Implement mode cascade in `exec()`
+
+### Phase 3: Promotion Helper
+- Add `promoteToReal()`, `promoteToMock()`, `promoteTo(mode)` methods
+
+### Phase 4: Evidence
+- Capture mode in step results for auditability
+
+## Backwards Compatibility
+
+| Scenario | Behavior |
+|----------|----------|
+| `mset({ mock: true })` | All steps mock (unchanged) |
+| `mset({ mock: false })` | All steps real (unchanged) |
+| `mset().ssh('x', { mode: 'trace' })` | SSH step uses trace executor |
+
+## Verification Plan
+
+1. Unit tests for mode cascade logic
+2. Integration test with multi-hop chain
+3. Dogfood with antigravity-manager deployment
diff --git a/docs/research/legacy-staging/gap-analysis-report.md b/docs/research/legacy-staging/gap-analysis-report.md
new file mode 100644
index 0000000..67d3fe3
--- /dev/null
+++ b/docs/research/legacy-staging/gap-analysis-report.md
@@ -0,0 +1,52 @@
+# Gap Analysis: Legacy Criticisms vs. Latest Client Capabilities
+
+This report evaluates the latest `main` branch capabilities against the criticisms raised in the legacy archaeology (specifically the "Python vs MSET" analysis).
+
+## 1. Ergonomics & Developer Experience (DX)
+
+### Criticism: "Ergonomic Hostility"
+- **Legacy Issue**: Setting up a full MSET context was too verbose for quick tasks, leading to ad-hoc Python scripts.
+- **Latest Status**: **CLOSED**.
+- **Evidence**: The new `packages/client-fluent` implements the **Proxied Thenable** pattern.
+- **Capability**: Chaining is now possible: `await mset().vault().ssh('host').pct(100).exec('cmd')`. This matches the "scripting-like" requirement.
+
+## 2. Implementation Gaps (Missing Providers)
+
+### Criticism: "Missing Cloudflare/DNS"
+- **Legacy Issue**: No way to automate DNS records for new deployments.
+- **Latest Status**: **OPEN**.
+- **Evidence**: No `provider-cloudflare` exists in the current 47 packages.
+
+### Criticism: "Missing FileTransfer"
+- **Legacy Issue**: No easy way to move files between local and remote hosts.
+- **Latest Status**: **PARTIALLY CLOSED**.
+- **Evidence**: `packages/provider-fs` now includes `CommandFs`, which can `read()` and `write()` files on remote hosts using the context's executor.
+- **Gap**: A dedicated high-performance `FileTransfer` module (e.g., using `scp` or `rsync`) is still missing.
+
+## 3. The "Node.js Barrier" (Portability)
+
+### Criticism: "No Portable Entry Point"
+- **Legacy Issue**: Running MSET requires a full Node.js environment and a build step, which is often unavailable in minimal containers.
+- **Latest Status**: **OPEN**.
+- **Evidence**: There is still no standalone `@mset/cli` package or a portable single-file binary. The user must still rely on `tsx` or `ts-node` to run scripts.
+
+## 4. Architectural Consistency
+
+### New Observation: "Inconsistent Remote Support"
+- **Status**: **NEW GAP**.
+- **Evidence**: While `provider-fs` supports remote execution via the context's executor, the new `provider-caddy` is **local-only** (it uses `child_process.spawn` directly).
+- **Impact**: Managing Caddy on a remote host still requires manual `ssh` commands or a custom provider wrapper.
+
+## Summary Table
+
+| Feature / Gap | Status | Package / Evidence |
+|---|-|---|
+| **Fluent API** | ✅ Closed | `packages/client-fluent` |
+| **Remote FS** | ⚠️ Partial | `packages/provider-fs` (CommandFs) |
+| **Caddy Mgmt** | ✅ New | `packages/provider-caddy` (Local only) |
+| **Cloudflare** | ❌ Open | Missing |
+| **Portable CLI** | ❌ Open | Missing |
+| **Remote Caddy** | ❌ Open | `provider-caddy` is local-only |
+
+---
+*Analysis based on inspection of `main` branch packages and types (2025-12-29).*
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 019cde8..3894ac5 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -14,11 +14,20 @@
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
+import type { ExecutionMode } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
 import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
-import { realExecutor } from '@mset/executor/real';
+import { realExecutor, mockExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
 import { withTopology } from '@mset/middleware-topology';
 
+/**
+ * Base options for step methods with mode override
+ */
+export interface StepModeOptions {
+    /** Execution mode override for this step */
+    mode?: ExecutionMode;
+}
+
 /**
  * Options for mset() entry point
  */
@@ -64,7 +73,7 @@ export interface ChainContext {
 /**
  * SSH connection options
  */
-export interface SshOptions {
+export interface SshOptions extends StepModeOptions {
     /** SSH user (default: root) */
     user?: string;
     /** Secret key name for SSH private key */
@@ -72,63 +81,89 @@ export interface SshOptions {
 }
 
 /**
- * Base interface for all chain builders - they are Thenables
+ * LXC container options
+ */
+export interface LxcOptions extends StepModeOptions {
+    // Future: additional LXC-specific options
+}
+
+/**
+ * Docker container options
+ */
+export interface DockerOptions extends StepModeOptions {
+    /** Container runtime (default: 'docker') */
+    runtime?: 'docker' | 'podman';
+}
+
+/**
+ * Base interface for all chain builders - they are Thenables that resolve to ChainContext
  */
-interface ChainThenable<T> extends PromiseLike<T> {
+interface ChainThenable extends PromiseLike<ChainContext> {
     /** Execute a command at the current chain position */
-    exec(command: string): ChainThenable<ChainExecResult>;
+    exec(command: string): ExecThenable;
+}
+
+/**
+ * Return type for exec() - is thenable and has chained exec
+ */
+interface ExecThenable extends PromiseLike<ChainExecResult> {
+    exec(command: string): ExecThenable;
+}
+
+/**
+ * Chain builders that support promotion methods
+ * T is the concrete builder type for fluent returns
+ */
+interface PromotableChainBuilder<T> extends ChainThenable {
+    /** Set mode to 'real' for all subsequent steps */
+    promoteToReal(): T;
+    /** Set mode to 'mock' for all subsequent steps */
+    promoteToMock(): T;
+    /** Set mode for all subsequent steps */
+    promoteTo(mode: ExecutionMode): T;
 }
 
 /**
  * Chain builder after SSH connection
  */
-export interface SshChainBuilder extends ChainThenable<ChainContext> {
+export interface SshChainBuilder extends PromotableChainBuilder<SshChainBuilder> {
     /** Enter an LXC container via pct exec */
-    pct(vmid: number): LxcChainBuilder;
+    pct(vmid: number, options?: LxcOptions): LxcChainBuilder;
     /** Enter a Docker container */
-    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
-    /** Execute a command on the SSH host */
-    exec(command: string): ChainThenable<ChainExecResult>;
+    docker(container: string, options?: DockerOptions): DockerChainBuilder;
 }
 
 /**
  * Chain builder after LXC entry
  */
-export interface LxcChainBuilder extends ChainThenable<ChainContext> {
+export interface LxcChainBuilder extends PromotableChainBuilder<LxcChainBuilder> {
     /** Enter a Docker container within the LXC */
-    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
-    /** Execute a command inside the LXC */
-    exec(command: string): ChainThenable<ChainExecResult>;
+    docker(container: string, options?: DockerOptions): DockerChainBuilder;
 }
 
 /**
  * Chain builder after Docker entry
  */
-export interface DockerChainBuilder extends ChainThenable<ChainContext> {
-    /** Execute a command inside the container */
-    exec(command: string): ChainThenable<ChainExecResult>;
+export interface DockerChainBuilder extends PromotableChainBuilder<DockerChainBuilder> {
+    // No additional methods beyond exec and promotion
 }
 
 /**
  * Chain builder with vault configured
  */
-export interface VaultChainBuilder extends ChainThenable<ChainContext> {
+export interface VaultChainBuilder extends PromotableChainBuilder<VaultChainBuilder> {
     /** Connect to a remote host via SSH */
     ssh(host: string, options?: SshOptions): SshChainBuilder;
-    /** Execute a command locally */
-    exec(command: string): ChainThenable<ChainExecResult>;
 }
 
 /**
  * Root chain builder from mset()
  */
-export interface RootChainBuilder extends ChainThenable<ChainContext> {
+export interface RootChainBuilder extends PromotableChainBuilder<RootChainBuilder> {
     /** Load secrets from a vault file */
     vault(vaultPath?: string): VaultChainBuilder;
     /** Connect to a remote host via SSH (vault not loaded, keySecret won't work) */
     ssh(host: string, options?: SshOptions): SshChainBuilder;
-    /** Execute a command locally */
-    exec(command: string): ChainThenable<ChainExecResult>;
 }
 
 /**
@@ -211,11 +246,66 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly options: MsetOptions;
     private readonly secrets: Map<string, string>;
     private secretChain: ISecretProviderChain | null = null;
-
-    constructor(steps: ChainStep[] = [], options: MsetOptions = {}, secrets: Map<string, string> = new Map()) {
+    /** Current execution mode for cascade logic */
+    private readonly currentMode: ExecutionMode;
+
+    constructor(
+        steps: ChainStep[] = [],
+        options: MsetOptions = {},
+        secrets: Map<string, string> = new Map(),
+        currentMode: ExecutionMode = 'inherit'
+    ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
+        this.currentMode = currentMode;
+    }
+
+    /**
+     * Resolve the effective mode for a step.
+     * If step mode is 'inherit', cascades from current mode.
+     * If current mode is also 'inherit', falls back to options.mock.
+     */
+    private resolveMode(stepMode?: ExecutionMode): ExecutionMode {
+        const mode = stepMode ?? 'inherit';
+        if (mode !== 'inherit') {
+            return mode;
+        }
+        if (this.currentMode !== 'inherit') {
+            return this.currentMode;
+        }
+        // Fall back to options.mock for backwards compatibility
+        return this.options.mock ? 'mock' : 'real';
+    }
+
+    /**
+     * Create a new builder with a different mode (for promotion methods)
+     */
+    private withMode(mode: ExecutionMode): FluentChainBuilder {
+        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode);
+        builder.secretChain = this.secretChain;
+        return builder;
+    }
+
+    /**
+     * Set mode to 'real' for all subsequent steps
+     */
+    promoteToReal(): this {
+        return this.withMode('real') as this;
+    }
+
+    /**
+     * Set mode to 'mock' for all subsequent steps
+     */
+    promoteToMock(): this {
+        return this.withMode('mock') as this;
+    }
+
+    /**
+     * Set mode for all subsequent steps
+     */
+    promoteTo(mode: ExecutionMode): this {
+        return this.withMode(mode) as this;
     }
 
     /**
@@ -261,7 +351,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         this.secretChain = createSecretChain([vault]);
 
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets);
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode);
         builder.secretChain = this.secretChain;
         return builder as VaultChainBuilder;
     }
@@ -271,12 +361,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      */
     ssh(host: string, options?: SshOptions): SshChainBuilder {
         const user = options?.user || 'root';
+        const stepMode = this.resolveMode(options?.mode);
         const step: SshStep = {
             type: 'ssh',
             target: host,
-            options: { host, user, keySecret: options?.keySecret },
+            options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -284,13 +375,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     /**
      * Enter an LXC container via pct exec
      */
-    pct(vmid: number): LxcChainBuilder {
+    pct(vmid: number, options?: LxcOptions): LxcChainBuilder {
+        const stepMode = this.resolveMode(options?.mode);
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
-            options: { container: String(vmid) },
+            options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -298,70 +390,114 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     /**
      * Enter a Docker container
      */
-    docker(container: string, runtime: 'docker' | 'podman' = 'docker'): DockerChainBuilder {
+    docker(container: string, options?: DockerOptions): DockerChainBuilder {
+        const runtime = options?.runtime ?? 'docker';
+        const stepMode = this.resolveMode(options?.mode);
         const step: DockerStep = {
             type: 'docker',
             target: container,
-            options: { container, runtime },
+            options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
         builder.secretChain = this.secretChain;
         return builder;
     }
 
     /**
-     * Execute a command at the current chain position
+     * Execute a command at the current chain position.
+     * 
+     * Supports per-step execution modes:
+     * - If all steps have the same mode, executes as single unit (no overhead)
+     * - If steps have different modes, executes segments appropriately
      */
-    exec(command: string): ChainThenable<ChainExecResult> {
+    exec(command: string): ExecThenable {
         const chain = [...this.steps];
         const options = this.options;
         const secrets = this.secrets;
+        const fallbackMode = this.resolveMode();
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
-            if (options.mock) {
-                // Mock mode - return simulated result
-                return {
-                    stdout: `[MOCK] Executed: ${command}`,
-                    stderr: '',
-                    exitCode: 0,
-                    chain,
-                    host: chain.length > 0 ? chain[chain.length - 1].target : 'local',
-                };
-            }
-
-            // Real execution: build topology from chain and execute
-            const graph = buildTopologyFromChain(chain, options);
             const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
 
-            const executor = withTopology(realExecutor, {
-                graph,
-                verbose: options.trace ?? false
-            });
+            // Get per-step modes, defaulting to fallback mode
+            const stepModes = chain.map(step => step.options?.mode ?? fallbackMode);
 
-            const result = await executor.execute(command, {
-                target,
-                timeoutMs: 30000,
-                secrets,
-            });
+            // Check if all modes are the same (common case - no segmentation needed)
+            const allSameMode = stepModes.length === 0 || stepModes.every(m => m === stepModes[0]);
+            const effectiveMode = stepModes[0] ?? fallbackMode;
 
-            if (result.error) {
-                return {
-                    stdout: result.output || '',
-                    stderr: result.error,
-                    exitCode: 1,
-                    chain,
-                    host: target,
-                };
+            if (allSameMode) {
+                // Fast path: all steps have same mode, execute as single unit
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets);
             }
```

</details>

---

### Commit: `db4c67b`

**Message**: feat(provider-caddy): add remote execution support via context executor

```
Author: Shadow Runner
Date: Mon Dec 29 13:50:47 2025 -0700

feat(provider-caddy): add remote execution support via context executor


 packages/provider-caddy/src/provider.ts | 121 +++++++++++++++++++++++++++++++-
 1 file changed, 120 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-caddy/src/provider.ts b/packages/provider-caddy/src/provider.ts
index 6fb6f38..1decf94 100644
--- a/packages/provider-caddy/src/provider.ts
+++ b/packages/provider-caddy/src/provider.ts
@@ -2,11 +2,13 @@
  * @mset/provider-caddy - Caddy Web Server Provider
  * 
  * Provides Caddy web server management operations.
+ * Supports both local and remote execution via context executor.
  */
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant } from '@mset/grants';
+import { getExecutor, executeCommand } from '@mset/context/executor';
 
 /**
  * Result of a Caddy operation
@@ -45,6 +47,113 @@ export interface CaddyAPI {
     stop(): Promise<CaddyResult>;
 }
 
+/**
+ * Command-based CaddyAPI implementation for remote contexts.
+ * Uses the context's executor to perform operations via shell commands.
+ */
+class CommandCaddyAPI implements CaddyAPI {
+    constructor(private ctx: any) { }
+
+    async version(): Promise<string> {
+        const result = await executeCommand(this.ctx, 'caddy version');
+        return result.output.trim();
+    }
+
+    async reload(caddyfilePath?: string): Promise<CaddyResult> {
+        const cmd = caddyfilePath
+            ? `caddy reload --config ${caddyfilePath}`
+            : 'caddy reload';
+        try {
+            const result = await executeCommand(this.ctx, cmd);
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+
+    async validate(caddyfilePath: string): Promise<CaddyResult> {
+        try {
+            const result = await executeCommand(this.ctx, `caddy validate --config ${caddyfilePath}`);
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+
+    async status(): Promise<CaddyStatus> {
+        try {
+            const result = await executeCommand(this.ctx, 'caddy version');
+            return {
+                running: true,
+                version: result.output.trim().split(' ')[0],
+            };
+        } catch {
+            return { running: false };
+        }
+    }
+
+    async start(caddyfilePath?: string): Promise<CaddyResult> {
+        const cmd = caddyfilePath
+            ? `caddy start --config ${caddyfilePath}`
+            : 'caddy start';
+        try {
+            const result = await executeCommand(this.ctx, cmd);
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+
+    async stop(): Promise<CaddyResult> {
+        try {
+            const result = await executeCommand(this.ctx, 'caddy stop');
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+}
+
 /**
  * Execute a caddy command
  */
@@ -144,9 +253,19 @@ function createRealAPI(): CaddyAPI {
 
 /**
  * CaddyProvider - Caddy web server management
+ * 
+ * Automatically uses remote execution when context is not local.
  */
 export const CaddyProvider = defineProvider('caddy')
     .requires(capGrant('execute'))
     .withMock((): CaddyAPI => createMockAPI())
-    .withReal((): CaddyAPI => createRealAPI())
+    .withReal((ctx): CaddyAPI => {
+        // If we have an executor and we're not local, use CommandCaddyAPI
+        const executor = getExecutor(ctx);
+        if (executor && !ctx.isAt('local')) {
+            return new CommandCaddyAPI(ctx);
+        }
+        // Otherwise use local spawn-based implementation
+        return createRealAPI();
+    })
     .build();
```

</details>

---

### Commit: `4f02a8a`

**Message**: feat(client-fluent): Wire up real execution with TopologyGraph

```
Author: Shadow Runner
Date: Sun Dec 28 16:37:30 2025 -0700

feat(client-fluent): Wire up real execution with TopologyGraph

Implements actual command execution in the chain builder:

- Added buildTopologyFromChain() helper function (72 lines)
  - Converts ChainStep array to TopologyGraph
  - Creates nodes for local, ssh, lxc, docker steps
  - Links edges with proper method and params

- Updated exec() method
  - Uses withTopology(realExecutor) for real execution
  - Passes secrets Map to executor
  - Returns structured ChainExecResult

- Added dependencies to package.json
  - @mset/topology for TopologyGraph
  - @mset/exec-real for realExecutor and withTopology

Usage (real execution):
  await mset()
    .vault()
    .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
    .pct(100)
    .docker('caddy')
    .exec('hostname');


 packages/client-fluent/package.json         |   4 +-
 packages/client-fluent/src/chain-builder.ts | 114 ++++++++++++++++++++++++++--
 2 files changed, 109 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index 4fd6a5b..dbb1727 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -36,7 +36,9 @@
         "@mset/provider-ssh": "workspace:*",
         "@mset/provider-shell": "workspace:*",
         "@mset/exec-ssh": "workspace:*",
-        "@mset/secrets": "workspace:*"
+        "@mset/secrets": "workspace:*",
+        "@mset/topology": "workspace:*",
+        "@mset/exec-real": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 50187c3..e1515bb 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -15,6 +15,8 @@
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
+import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
+import { realExecutor, withTopology } from '@mset/exec-real';
 
 /**
  * Options for mset() entry point
@@ -128,6 +130,78 @@ export interface RootChainBuilder extends ChainThenable<ChainContext> {
     exec(command: string): ChainThenable<ChainExecResult>;
 }
 
+/**
+ * Build a TopologyGraph from a chain of steps.
+ * 
+ * Converts the fluent chain into the graph structure expected by withTopology().
+ */
+function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): TopologyGraph {
+    const graph = createTopologyGraph();
+
+    // Always start with local node
+    graph.addNode({ id: 'local', type: 'local', name: 'Local' });
+
+    if (chain.length === 0) {
+        return graph;
+    }
+
+    let previousNodeId = 'local';
+
+    for (const step of chain) {
+        const nodeId = step.target;
+
+        switch (step.type) {
+            case 'ssh': {
+                const sshStep = step as SshStep;
+                graph.addNode({ id: nodeId, type: 'host', name: nodeId });
+                graph.addEdge({
+                    from: previousNodeId,
+                    to: nodeId,
+                    method: 'ssh',
+                    params: {
+                        host: sshStep.options?.host || nodeId,
+                        user: sshStep.options?.user || 'root',
+                        keySecret: sshStep.options?.keySecret,
+                    },
+                });
+                break;
+            }
+            case 'lxc': {
+                const lxcStep = step as LxcStep;
+                graph.addNode({ id: nodeId, type: 'lxc', name: nodeId });
+                graph.addEdge({
+                    from: previousNodeId,
+                    to: nodeId,
+                    method: 'lxc',
+                    params: {
+                        container: lxcStep.options?.container || nodeId,
+                        runtime: 'proxmox',
+                    },
+                });
+                break;
+            }
+            case 'docker': {
+                const dockerStep = step as DockerStep;
+                graph.addNode({ id: nodeId, type: 'docker', name: nodeId });
+                graph.addEdge({
+                    from: previousNodeId,
+                    to: nodeId,
+                    method: 'docker',
+                    params: {
+                        container: dockerStep.options?.container || nodeId,
+                        runtime: dockerStep.options?.runtime || 'docker',
+                    },
+                });
+                break;
+            }
+        }
+
+        previousNodeId = nodeId;
+    }
+
+    return graph;
+}
+
 /**
  * Internal implementation of the chain builder
  */
@@ -255,14 +329,38 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 };
             }
 
-            // Real execution would go here
-            // For now, we'll throw an error if not in mock mode
-            // Real implementation will use SshKeyManager and RealExecutor
-            throw new Error(
-                `Real execution not yet implemented. Use mset({ mock: true }) for testing.\n` +
-                `Chain: ${JSON.stringify(chain, null, 2)}\n` +
-                `Secrets loaded: ${secrets.size}`
-            );
+            // Real execution: build topology from chain and execute
+            const graph = buildTopologyFromChain(chain, options);
+            const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
+
+            const executor = withTopology(realExecutor, {
+                graph,
+                verbose: options.trace ?? false
+            });
+
+            const result = await executor.execute(command, {
+                target,
+                timeoutMs: 30000,
+                secrets,
+            });
+
+            if (result.error) {
+                return {
+                    stdout: result.output || '',
+                    stderr: result.error,
+                    exitCode: 1,
+                    chain,
+                    host: target,
+                };
+            }
+
+            return {
+                stdout: result.output || '',
+                stderr: '',
+                exitCode: 0,
+                chain,
+                host: target,
+            };
         })();
 
         // Return a thenable wrapper
```

</details>

---

### Commit: `59d7b11`

**Message**: refactor: Decouple context from executor (create context-executor extension)

```
Author: MSET Agent
Date: Sat Dec 27 22:55:46 2025 -0700

refactor: Decouple context from executor (create context-executor extension)

BREAKING CHANGE for modularity improvement:

1. Created @mset/context-executor extension package:
   - getExecutor(ctx) - Get executor for a context
   - requireExecutor(ctx) - Same but throws if none available
   - executeCommand(ctx, cmd, opts) - Convenience wrapper
   - ExecutorExtension - Context extension for registration

2. Removed from @mset/context:
   - getExecutor() method from IContext interface
   - @mset/executor dependency from package.json

3. Updated consumers:
   - provider-proxmox: Uses getExecutor from context-executor
   - provider-core: Uses requireExecutor from context-executor

BENEFIT: Core context package no longer depends on executor system.
Users who only need grants/context don't pay for executor infrastructure.


 packages/context-executor/package.json            |  38 ++++++++
 packages/context-executor/src/extension.ts        | 109 ++++++++++++++++++++++
 packages/context-executor/src/index.ts            |   5 +
 packages/context-executor/tests/extension.test.ts |  64 +++++++++++++
 packages/context-executor/tsconfig.json           |  22 +++++
 packages/context/package.json                     |   3 +-
 packages/context/src/impl.ts                      |   7 --
 packages/context/src/types.ts                     |  18 ----
 packages/provider-core/package.json               |   1 +
 packages/provider-core/src/exec-command.ts        |  12 +--
 packages/provider-proxmox/package.json            |   3 +-
 packages/provider-proxmox/src/real.ts             |   3 +-
 12 files changed, 246 insertions(+), 39 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context-executor/package.json b/packages/context-executor/package.json
new file mode 100644
index 0000000..26d6202
--- /dev/null
+++ b/packages/context-executor/package.json
@@ -0,0 +1,38 @@
+{
+    "name": "@mset/context-executor",
+    "version": "0.1.0",
+    "description": "Context extension for executor access - opt-in executor integration",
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
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "context",
+        "executor",
+        "extension"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4",
+        "tsup": "^8.3.5"
+    }
+}
\ No newline at end of file
diff --git a/packages/context-executor/src/extension.ts b/packages/context-executor/src/extension.ts
new file mode 100644
index 0000000..cef9d47
--- /dev/null
+++ b/packages/context-executor/src/extension.ts
@@ -0,0 +1,109 @@
+/**
+ * @mset/context-executor - Executor access extension
+ * 
+ * This extension provides executor access to contexts without coupling
+ * the core context package to the executor system.
+ * 
+ * Usage:
+ * ```typescript
+ * import { ExecutorExtension } from '@mset/context-executor';
+ * import { realExecutor } from '@mset/exec-real';
+ * 
+ * // Register executors first
+ * registerExecutor(realExecutor);
+ * 
+ * // Extend context with executor support
+ * const ctx = createContext().extend(new ExecutorExtension());
+ * 
+ * // Now you can get the executor
+ * const executor = getExecutor(ctx);
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IContext, IContextExtension } from '@mset/context';
+import type { IExecutor } from '@mset/executor';
+import { selectExecutor } from '@mset/executor';
+
+/**
+ * Symbol for storing executor reference on context
+ */
+const EXECUTOR_KEY = Symbol.for('@mset/context-executor');
+
+/**
+ * ExecutorExtension provides executor access to contexts.
+ * 
+ * This is the recommended way to access executors from contexts,
+ * keeping the core context package decoupled from the executor system.
+ */
+export class ExecutorExtension implements IContextExtension {
+    readonly name = 'executor';
+
+    /**
+     * Called when spawn() is invoked - not used by this extension
+     */
+    async onSpawnRequest(): Promise<null> {
+        return null;
+    }
+
+    /**
+     * Called when resolveSecret() is invoked - not used by this extension
+     */
+    async onSecretResolve(): Promise<null> {
+        return null;
+    }
+}
+
+/**
+ * Get the executor for a context.
+ * 
+ * Uses the executor registry to select the best executor based on
+ * the context's grants.
+ * 
+ * @example
+ * ```typescript
+ * const executor = getExecutor(ctx);
+ * if (executor) {
+ *     const result = await executor.execute('uptime');
+ * }
+ * ```
+ */
+export function getExecutor<G extends Grant>(ctx: IContext<G>): IExecutor | undefined {
+    return selectExecutor(ctx.grants as Grant[]);
+}
+
+/**
+ * Get the executor for a context, throwing if none available.
+ * 
+ * @throws Error if no executor matches the context's grants
+ */
+export function requireExecutor<G extends Grant>(ctx: IContext<G>): IExecutor {
+    const executor = getExecutor(ctx);
+    if (!executor) {
+        throw new Error(
+            'No executor available for context. ' +
+            'Ensure an executor is registered that matches the context grants.'
+        );
+    }
+    return executor;
+}
+
+/**
+ * Execute a command using the context's executor.
+ * 
+ * Convenience function that combines getExecutor() and execute().
+ * 
+ * @example
+ * ```typescript
+ * const result = await executeCommand(ctx, 'echo hello');
+ * console.log(result.output); // 'hello'
+ * ```
+ */
+export async function executeCommand<G extends Grant>(
+    ctx: IContext<G>,
+    command: string,
+    options?: Parameters<IExecutor['execute']>[1]
+): Promise<ReturnType<IExecutor['execute']>> {
+    const executor = requireExecutor(ctx);
+    return executor.execute(command, options);
+}
diff --git a/packages/context-executor/src/index.ts b/packages/context-executor/src/index.ts
new file mode 100644
index 0000000..9098567
--- /dev/null
+++ b/packages/context-executor/src/index.ts
@@ -0,0 +1,5 @@
+/**
+ * @mset/context-executor - Public API
+ */
+
+export { ExecutorExtension, getExecutor, requireExecutor, executeCommand } from './extension.js';
diff --git a/packages/context-executor/tests/extension.test.ts b/packages/context-executor/tests/extension.test.ts
new file mode 100644
index 0000000..80d1c72
--- /dev/null
+++ b/packages/context-executor/tests/extension.test.ts
@@ -0,0 +1,64 @@
+/**
+ * Tests for @mset/context-executor
+ */
+
+import { describe, it, expect, beforeEach, vi } from 'vitest';
+import { ExecutorExtension, getExecutor, requireExecutor } from '../src/extension.js';
+import { createContext } from '@mset/context';
+import { registerExecutor, getRegisteredExecutors } from '@mset/executor';
+import { capGrant } from '@mset/grants';
+
+describe('@mset/context-executor', () => {
+    describe('ExecutorExtension', () => {
+        it('should have correct name', () => {
+            const ext = new ExecutorExtension();
+            expect(ext.name).toBe('executor');
+        });
+
+        it('should return null for spawn requests', async () => {
+            const ext = new ExecutorExtension();
+            const result = await ext.onSpawnRequest?.();
+            expect(result).toBeNull();
+        });
+
+        it('should return null for secret resolve', async () => {
+            const ext = new ExecutorExtension();
+            const result = await ext.onSecretResolve?.();
+            expect(result).toBeNull();
+        });
+    });
+
+    describe('getExecutor', () => {
+        it('should return undefined when no executor matches', () => {
+            const ctx = createContext();
+            const executor = getExecutor(ctx);
+            // May or may not be defined depending on registered executors
+            // Just checking it doesn't throw
+            expect(typeof executor === 'undefined' || typeof executor === 'object').toBe(true);
+        });
+    });
+
+    describe('requireExecutor', () => {
+        it('should throw when no executor available', () => {
+            const ctx = createContext();
+            // Clear the registry would be ideal, but for now just verify it works
+            // The function should either return an executor or throw
+            try {
+                const executor = requireExecutor(ctx);
+                expect(executor).toBeDefined();
+            } catch (error) {
+                expect(error).toBeInstanceOf(Error);
+            }
+        });
+    });
+
+    describe('exports', () => {
+        it('should export all public API functions', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.ExecutorExtension).toBeDefined();
+            expect(mod.getExecutor).toBeDefined();
+            expect(mod.requireExecutor).toBeDefined();
+            expect(mod.executeCommand).toBeDefined();
+        });
+    });
+});
diff --git a/packages/context-executor/tsconfig.json b/packages/context-executor/tsconfig.json
new file mode 100644
index 0000000..574bc2a
--- /dev/null
+++ b/packages/context-executor/tsconfig.json
@@ -0,0 +1,22 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "strict": true,
+        "esModuleInterop": true,
+        "skipLibCheck": true,
+        "declaration": true,
+        "declarationMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src"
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
diff --git a/packages/context/package.json b/packages/context/package.json
index 4237fa5..34a8b3e 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -30,8 +30,7 @@
     "dependencies": {
         "@mset/grants": "workspace:*",
         "@mset/grants-info": "workspace:*",
-        "@mset/agent-errors": "workspace:*",
-        "@mset/executor": "workspace:*"
+        "@mset/agent-errors": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 4a3350d..781dc72 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -18,8 +18,6 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
-import type { IExecutor } from '@mset/executor';
-import { selectExecutor } from '@mset/executor';
 import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 import { AgentDiagnosticError } from '@mset/agent-errors';
@@ -106,11 +104,6 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return undefined;
     }
 
-    getExecutor(): IExecutor | undefined {
-        // Use the executor registry to find the best executor for our grants
-        return selectExecutor(this._grants);
-    }
-
     // Notify all visitors of an event
     private notifyVisitors(
         eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index af77316..fa7186c 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -7,7 +7,6 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
-import type { IExecutor } from '@mset/executor';
 
 // =============================================================================
 // Context Visitor Pattern (R-OPT-03)
@@ -216,25 +215,8 @@ export interface IContext<G extends Grant> {
      */
     readonly extensions: readonly IContextExtension[];
 
-    /**
-     * Resolve a secret using registered extensions.
-     * Returns the first non-null result from extensions.
-     */
     resolveSecret(key: string): Promise<string | undefined>;
 
-    /**
-     * Get the executor for this context.
-     * Returns the highest-priority executor that matches the context's grants.
-     * May return undefined if no executor is available.
-     * 
-     * @example
-     * const executor = ctx.getExecutor();
-     * if (executor) {
-     *     const result = await executor.execute('uptime');
-     * }
-     */
-    getExecutor(): IExecutor | undefined;
-
     /**
      * Unique identifier for this context
      */
diff --git a/packages/provider-core/package.json b/packages/provider-core/package.json
index 2086616..e2d9383 100644
--- a/packages/provider-core/package.json
+++ b/packages/provider-core/package.json
@@ -19,6 +19,7 @@
     "dependencies": {
         "@mset/executor": "workspace:*",
         "@mset/context": "workspace:*",
+        "@mset/context-executor": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/grants": "workspace:*"
     },
diff --git a/packages/provider-core/src/exec-command.ts b/packages/provider-core/src/exec-command.ts
index 4197558..b03617a 100644
--- a/packages/provider-core/src/exec-command.ts
+++ b/packages/provider-core/src/exec-command.ts
@@ -7,6 +7,7 @@
  */
 
 import type { IContext } from '@mset/context';
+import { requireExecutor } from '@mset/context-executor';
 import type { ExecutorResult, ExecutorOptions, IExecutor } from '@mset/executor';
 import type { Grant } from '@mset/grants';
 
@@ -121,14 +122,5 @@ function buildCommandString(cmd: string, args: string[]): string {
  * Get the executor from the context.
  */
 function getExecutorFromContext<G extends Grant>(ctx: IContext<G>): IExecutor {
-    const executor = ctx.getExecutor();
-
-    if (executor) {
-        return executor;
-    }
-
-    throw new Error(
-        'execCommand: Context does not have an executor. ' +
-        'Ensure an executor is registered in the executor registry.'
-    );
+    return requireExecutor(ctx);
 }
diff --git a/packages/provider-proxmox/package.json b/packages/provider-proxmox/package.json
index 0971b6a..0f80f5d 100644
--- a/packages/provider-proxmox/package.json
+++ b/packages/provider-proxmox/package.json
@@ -20,7 +20,8 @@
         "@mset/contrib": "workspace:*",
         "@mset/grants": "workspace:*",
         "@mset/provider-core": "workspace:*",
-        "@mset/context": "workspace:*"
+        "@mset/context": "workspace:*",
+        "@mset/context-executor": "workspace:*"
     },
     "devDependencies": {
         "tsup": "^8.3.5",
diff --git a/packages/provider-proxmox/src/real.ts b/packages/provider-proxmox/src/real.ts
index 60047ad..98bcf20 100644
--- a/packages/provider-proxmox/src/real.ts
+++ b/packages/provider-proxmox/src/real.ts
@@ -5,6 +5,7 @@
  */
 
 import type { IContext } from '@mset/context';
+import { getExecutor } from '@mset/context-executor';
 import type { Grant, SecGrant } from '@mset/grants';
 import type {
     ProxmoxAPI,
@@ -43,7 +44,7 @@ export function createRealProxmoxAPI<G extends Grant>(
 
     // Helper to run a command through the context's executor
     const runCommand = async (command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> => {
-        const executor = ctx.getExecutor();
+        const executor = getExecutor(ctx);
         if (executor) {
             const result = await executor.execute(command);
             return {
```

</details>

---

### Commit: `469c6ef`

**Message**: feat: Add getExecutor() to IContext for type-safe executor access

```
Author: MSET Agent
Date: Sat Dec 27 22:34:34 2025 -0700

feat: Add getExecutor() to IContext for type-safe executor access

- Added getExecutor() method to IContext interface
- Implemented in ContextImpl using selectExecutor from registry
- Updated provider-proxmox/real.ts to use ctx.getExecutor() and ctx.resolveSecret()
- Updated provider-core/exec-command.ts to use ctx.getExecutor()
- Removed 3 'as unknown as' casts in favor of typed methods

This provides a clean, type-safe way for providers to access the executor
without unsafe type assertions.


 packages/context/package.json              |  3 ++-
 packages/context/src/impl.ts               |  7 +++++++
 packages/context/src/types.ts              | 14 ++++++++++++++
 packages/provider-core/src/exec-command.ts | 17 ++++-------------
 packages/provider-proxmox/src/real.ts      | 16 ++++++----------
 5 files changed, 33 insertions(+), 24 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context/package.json b/packages/context/package.json
index 34a8b3e..4237fa5 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -30,7 +30,8 @@
     "dependencies": {
         "@mset/grants": "workspace:*",
         "@mset/grants-info": "workspace:*",
-        "@mset/agent-errors": "workspace:*"
+        "@mset/agent-errors": "workspace:*",
+        "@mset/executor": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 781dc72..4a3350d 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -18,6 +18,8 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
+import type { IExecutor } from '@mset/executor';
+import { selectExecutor } from '@mset/executor';
 import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 import { AgentDiagnosticError } from '@mset/agent-errors';
@@ -104,6 +106,11 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return undefined;
     }
 
+    getExecutor(): IExecutor | undefined {
+        // Use the executor registry to find the best executor for our grants
+        return selectExecutor(this._grants);
+    }
+
     // Notify all visitors of an event
     private notifyVisitors(
         eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index 0fe135d..af77316 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -7,6 +7,7 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import type { IExecutor } from '@mset/executor';
 
 // =============================================================================
 // Context Visitor Pattern (R-OPT-03)
@@ -221,6 +222,19 @@ export interface IContext<G extends Grant> {
      */
     resolveSecret(key: string): Promise<string | undefined>;
 
+    /**
+     * Get the executor for this context.
+     * Returns the highest-priority executor that matches the context's grants.
+     * May return undefined if no executor is available.
+     * 
+     * @example
+     * const executor = ctx.getExecutor();
+     * if (executor) {
+     *     const result = await executor.execute('uptime');
+     * }
+     */
+    getExecutor(): IExecutor | undefined;
+
     /**
      * Unique identifier for this context
      */
diff --git a/packages/provider-core/src/exec-command.ts b/packages/provider-core/src/exec-command.ts
index 4f1f960..4197558 100644
--- a/packages/provider-core/src/exec-command.ts
+++ b/packages/provider-core/src/exec-command.ts
@@ -119,25 +119,16 @@ function buildCommandString(cmd: string, args: string[]): string {
 
 /**
  * Get the executor from the context.
- * 
- * This is a compatibility layer. In a future refactor, IContext should
- * directly expose an executor property.
  */
 function getExecutorFromContext<G extends Grant>(ctx: IContext<G>): IExecutor {
-    // Check if context has a direct executor property
-    const ctxAny = ctx as unknown as { executor?: IExecutor; getExecutor?: () => IExecutor };
-
-    if (ctxAny.executor) {
-        return ctxAny.executor;
-    }
+    const executor = ctx.getExecutor();
 
-    if (typeof ctxAny.getExecutor === 'function') {
-        return ctxAny.getExecutor();
+    if (executor) {
+        return executor;
     }
 
-    // Fallback: throw an error indicating the context needs an executor
     throw new Error(
         'execCommand: Context does not have an executor. ' +
-        'Ensure the context is created with an executor or use provider-specific execution.'
+        'Ensure an executor is registered in the executor registry.'
     );
 }
diff --git a/packages/provider-proxmox/src/real.ts b/packages/provider-proxmox/src/real.ts
index 45c9112..60047ad 100644
--- a/packages/provider-proxmox/src/real.ts
+++ b/packages/provider-proxmox/src/real.ts
@@ -35,21 +35,17 @@ export function createRealProxmoxAPI<G extends Grant>(
 
     // Helper to get the API token from context secrets
     const getToken = async (): Promise<string> => {
-        // Try to get from context's secret resolver if available
-        const ctxAny = ctx as unknown as { secrets?: { get: (name: string) => string | undefined } };
-        if (ctxAny.secrets) {
-            const token = ctxAny.secrets.get('PROXMOX_API_TOKEN');
-            if (token) return token;
-        }
+        // Use the context's resolveSecret method
+        const token = await ctx.resolveSecret('PROXMOX_API_TOKEN');
+        if (token) return token;
         throw new Error('PROXMOX_API_TOKEN not found in context secrets');
     };
 
     // Helper to run a command through the context's executor
     const runCommand = async (command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> => {
-        // Get executor from context if available
-        const ctxAny = ctx as unknown as { executor?: { execute: (cmd: string) => Promise<{ output: string; error?: string }> } };
-        if (ctxAny.executor) {
-            const result = await ctxAny.executor.execute(command);
+        const executor = ctx.getExecutor();
+        if (executor) {
+            const result = await executor.execute(command);
             return {
                 stdout: result.output,
                 stderr: result.error || '',
```

</details>

---

### Commit: `52437de`

**Message**: feat(executor): implement execution engine (real, mock, trace, dryrun)

```
Author: vanderstack
Date: Sat Dec 27 16:45:54 2025 -0700

feat(executor): implement execution engine (real, mock, trace, dryrun)


 packages/exec-dryrun/package.json         | 32 ++++++++++++
 packages/exec-dryrun/src/executor.ts      | 48 +++++++++++++++++
 packages/exec-dryrun/src/index.ts         |  1 +
 packages/exec-dryrun/tests/dryrun.test.ts | 38 ++++++++++++++
 packages/exec-dryrun/tsconfig.json        | 28 ++++++++++
 packages/exec-dryrun/vitest.config.ts     |  2 +
 packages/exec-mock/package.json           | 31 +++++++++++
 packages/exec-mock/src/executor.ts        | 80 ++++++++++++++++++++++++++++
 packages/exec-mock/src/index.ts           |  6 +++
 packages/exec-mock/tests/mock.test.ts     | 66 +++++++++++++++++++++++
 packages/exec-mock/tsconfig.json          | 28 ++++++++++
 packages/exec-mock/vitest.config.ts       |  2 +
 packages/exec-real/package.json           | 31 +++++++++++
 packages/exec-real/src/executor.ts        | 74 ++++++++++++++++++++++++++
 packages/exec-real/src/index.ts           |  1 +
 packages/exec-real/tests/real.test.ts     | 39 ++++++++++++++
 packages/exec-real/tsconfig.json          | 28 ++++++++++
 packages/exec-real/vitest.config.ts       |  2 +
 packages/exec-trace/package.json          | 31 +++++++++++
 packages/exec-trace/src/executor.ts       | 43 +++++++++++++++
 packages/exec-trace/src/index.ts          |  8 +++
 packages/exec-trace/tests/trace.test.ts   | 48 +++++++++++++++++
 packages/exec-trace/tsconfig.json         | 28 ++++++++++
 packages/exec-trace/vitest.config.ts      |  9 ++++
 packages/executor/package.json            | 36 +++++++++++++
 packages/executor/src/index.ts            | 21 ++++++++
 packages/executor/src/registry.ts         | 73 ++++++++++++++++++++++++++
 packages/executor/src/types.ts            | 67 ++++++++++++++++++++++++
 packages/executor/tests/registry.test.ts  | 87 +++++++++++++++++++++++++++++++
 packages/executor/tsconfig.json           | 35 +++++++++++++
 packages/executor/vitest.config.ts        |  9 ++++
 31 files changed, 1032 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/exec-dryrun/package.json b/packages/exec-dryrun/package.json
new file mode 100644
index 0000000..724f2df
--- /dev/null
+++ b/packages/exec-dryrun/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/exec-dryrun",
+    "version": "0.1.0",
+    "description": "Dry-run executor - combines trace logging with mock data",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/exec-mock": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/exec-dryrun/src/executor.ts b/packages/exec-dryrun/src/executor.ts
new file mode 100644
index 0000000..248d0a0
--- /dev/null
+++ b/packages/exec-dryrun/src/executor.ts
@@ -0,0 +1,48 @@
+/**
+ * DryRunExecutor - Combines trace logging with mock data
+ * 
+ * This is the sweet spot for development and testing:
+ * - Logs what WOULD happen (trace)
+ * - Returns plausible mock data (mock)
+ * - Zero side effects
+ */
+
+import { capGrant } from '@mset/grants';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+import { MockExecutor } from '@mset/exec-mock';
+
+/**
+ * DryRunExecutor combines trace logging with mock data return.
+ * It's the ideal mode for safe development and testing.
+ */
+export class DryRunExecutor implements IExecutor {
+    readonly requiredGrant = capGrant('dry-run');
+    readonly priority = 75; // Higher than mock, lower than execute
+
+    private readonly logger: (msg: string) => void;
+    private readonly mockExecutor: MockExecutor;
+
+    constructor(logger: (msg: string) => void = console.log) {
+        this.logger = logger;
+        this.mockExecutor = new MockExecutor();
+    }
+
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        // First, log the trace (like TraceExecutor)
+        const logMessage = `[DRY-RUN] would execute: ${command}${options?.cwd ? ` (in ${options.cwd})` : ''}`;
+        this.logger(logMessage);
+
+        // Then, get mock data (like MockExecutor)
+        const mockResult = await this.mockExecutor.execute(command, options);
+
+        // Return combined result
+        return {
+            traced: true,
+            command,
+            output: mockResult.output,
+            mode: 'dry-run',
+        };
+    }
+}
+
+export const dryRunExecutor = new DryRunExecutor();
diff --git a/packages/exec-dryrun/src/index.ts b/packages/exec-dryrun/src/index.ts
new file mode 100644
index 0000000..1dcb753
--- /dev/null
+++ b/packages/exec-dryrun/src/index.ts
@@ -0,0 +1 @@
+export { DryRunExecutor, dryRunExecutor } from './executor.js';
diff --git a/packages/exec-dryrun/tests/dryrun.test.ts b/packages/exec-dryrun/tests/dryrun.test.ts
new file mode 100644
index 0000000..3f79cf3
--- /dev/null
+++ b/packages/exec-dryrun/tests/dryrun.test.ts
@@ -0,0 +1,38 @@
+import { describe, it, expect, vi } from 'vitest';
+import { DryRunExecutor } from '../src/index.js';
+
+describe('DryRunExecutor', () => {
+    it('should both log AND return mock data', async () => {
+        const logs: string[] = [];
+        const executor = new DryRunExecutor((msg) => logs.push(msg));
+
+        const result = await executor.execute('rm -rf /');
+
+        // Should log (trace behavior)
+        expect(logs.length).toBe(1);
+        expect(logs[0]).toContain('[DRY-RUN]');
+        expect(logs[0]).toContain('rm -rf /');
+
+        // Should return mock data
+        expect(result.traced).toBe(true);
+        expect(result.mode).toBe('dry-run');
+        expect(result.output).toBeDefined();
+    });
+
+    it('should have priority 75', () => {
+        const executor = new DryRunExecutor();
+        expect(executor.priority).toBe(75);
+    });
+
+    it('should require dry-run grant', () => {
+        const executor = new DryRunExecutor();
+        expect(executor.requiredGrant[Symbol.for('__cap') as keyof typeof executor.requiredGrant]).toBe('dry-run');
+    });
+
+    it('should use mockData option if provided', async () => {
+        const executor = new DryRunExecutor(() => { });
+        const result = await executor.execute('ls', { mockData: 'custom mock' });
+
+        expect(result.output).toBe('custom mock');
+    });
+});
diff --git a/packages/exec-dryrun/tsconfig.json b/packages/exec-dryrun/tsconfig.json
new file mode 100644
index 0000000..fa67d78
--- /dev/null
+++ b/packages/exec-dryrun/tsconfig.json
@@ -0,0 +1,28 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "ESNext",
+    "moduleResolution": "bundler",
+    "lib": [
+      "ES2022"
+    ],
+    "strict": true,
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "skipLibCheck": true,
+    "esModuleInterop": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/exec-dryrun/vitest.config.ts b/packages/exec-dryrun/vitest.config.ts
new file mode 100644
index 0000000..3705558
--- /dev/null
+++ b/packages/exec-dryrun/vitest.config.ts
@@ -0,0 +1,2 @@
+import { defineConfig } from 'vitest/config';
+export default defineConfig({ test: { globals: true, environment: 'node', include: ['tests/**/*.test.ts'] } });
diff --git a/packages/exec-mock/package.json b/packages/exec-mock/package.json
new file mode 100644
index 0000000..4a1e438
--- /dev/null
+++ b/packages/exec-mock/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/exec-mock",
+    "version": "0.1.0",
+    "description": "Mock executor - returns configured mock data without execution",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/executor": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/exec-mock/src/executor.ts b/packages/exec-mock/src/executor.ts
new file mode 100644
index 0000000..2b93ba9
--- /dev/null
+++ b/packages/exec-mock/src/executor.ts
@@ -0,0 +1,80 @@
+/**
+ * MockExecutor - Returns mock data without execution
+ * 
+ * Used for testing and development without real side effects.
+ * Unlike TraceExecutor, it returns plausible mock data.
+ */
+
+import { capGrant } from '@mset/grants';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+
+/**
+ * Configuration for mock data
+ */
+export interface MockConfig {
+    /** Default output when no specific mock is configured */
+    defaultOutput?: string;
+    /** Map of command patterns to mock outputs */
+    mockOutputs?: Map<string | RegExp, string>;
+}
+
+const globalMockConfig: MockConfig = {
+    defaultOutput: '[mock output]',
+    mockOutputs: new Map(),
+};
+
+/**
+ * Configure global mock behavior
+ */
+export function configureMock(config: Partial<MockConfig>): void {
+    if (config.defaultOutput !== undefined) {
+        globalMockConfig.defaultOutput = config.defaultOutput;
+    }
+    if (config.mockOutputs) {
+        for (const [pattern, output] of config.mockOutputs) {
+            globalMockConfig.mockOutputs!.set(pattern, output);
+        }
+    }
+}
+
+/**
+ * MockExecutor returns configured mock data without executing commands.
+ */
+export class MockExecutor implements IExecutor {
+    readonly requiredGrant = capGrant('mock');
+    readonly priority = 50; // Higher than trace, lower than execute
+
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        // Check for command-specific mock first
+        if (options?.mockData) {
+            return {
+                traced: false,
+                command,
+                output: options.mockData,
+                mode: 'mock',
+            };
+        }
+
+        // Check global mock config
+        let output = globalMockConfig.defaultOutput ?? '[mock]';
+
+        for (const [pattern, mockOutput] of globalMockConfig.mockOutputs ?? []) {
+            if (typeof pattern === 'string' && command.includes(pattern)) {
+                output = mockOutput;
+                break;
+            } else if (pattern instanceof RegExp && pattern.test(command)) {
+                output = mockOutput;
+                break;
+            }
+        }
+
+        return {
+            traced: false,
+            command,
+            output,
+            mode: 'mock',
+        };
+    }
+}
+
+export const mockExecutor = new MockExecutor();
diff --git a/packages/exec-mock/src/index.ts b/packages/exec-mock/src/index.ts
new file mode 100644
index 0000000..5295d78
--- /dev/null
+++ b/packages/exec-mock/src/index.ts
@@ -0,0 +1,6 @@
+/**
+ * @mset/exec-mock - Public API
+ */
+
+export { MockExecutor, mockExecutor, configureMock } from './executor.js';
+export type { MockConfig } from './executor.js';
diff --git a/packages/exec-mock/tests/mock.test.ts b/packages/exec-mock/tests/mock.test.ts
new file mode 100644
index 0000000..ca41c2e
--- /dev/null
+++ b/packages/exec-mock/tests/mock.test.ts
@@ -0,0 +1,66 @@
+/**
+ * Tests for MockExecutor
+ */
+
+import { describe, it, expect, beforeEach } from 'vitest';
+import { MockExecutor, configureMock } from '../src/index.js';
+
+describe('MockExecutor', () => {
+    it('should return mock data without logging', async () => {
+        const executor = new MockExecutor();
+        const result = await executor.execute('dangerous-command');
+
+        expect(result.traced).toBe(false);
+        expect(result.mode).toBe('mock');
+        expect(result.output).toBeDefined();
+    });
+
+    it('should use provided mockData option', async () => {
+        const executor = new MockExecutor();
+        const result = await executor.execute('ls -la', { mockData: 'file1.txt\nfile2.txt' });
+
+        expect(result.output).toBe('file1.txt\nfile2.txt');
+    });
+
+    it('should have priority 50', () => {
+        const executor = new MockExecutor();
+        expect(executor.priority).toBe(50);
+    });
+
+    it('should require mock grant', () => {
+        const executor = new MockExecutor();
+        expect(executor.requiredGrant[Symbol.for('__cap') as keyof typeof executor.requiredGrant]).toBe('mock');
+    });
+});
+
+describe('configureMock()', () => {
+    beforeEach(() => {
+        configureMock({ defaultOutput: '[mock output]', mockOutputs: new Map() });
+    });
+
+    it('should set default output', async () => {
+        configureMock({ defaultOutput: 'custom default' });
+
+        const executor = new MockExecutor();
+        const result = await executor.execute('anything');
+
+        expect(result.output).toBe('custom default');
+    });
+
+    it('should match command patterns', async () => {
+        configureMock({
+            mockOutputs: new Map([
+                ['docker ps', 'CONTAINER ID   IMAGE   STATUS'],
+                [/git (log|status)/, 'On branch main'],
+            ]),
+        });
+
+        const executor = new MockExecutor();
+
+        const dockerResult = await executor.execute('docker ps -a');
+        expect(dockerResult.output).toBe('CONTAINER ID   IMAGE   STATUS');
+
+        const gitResult = await executor.execute('git status');
+        expect(gitResult.output).toBe('On branch main');
+    });
+});
diff --git a/packages/exec-mock/tsconfig.json b/packages/exec-mock/tsconfig.json
new file mode 100644
index 0000000..fa67d78
--- /dev/null
+++ b/packages/exec-mock/tsconfig.json
@@ -0,0 +1,28 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "ESNext",
+    "moduleResolution": "bundler",
+    "lib": [
+      "ES2022"
+    ],
+    "strict": true,
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "skipLibCheck": true,
+    "esModuleInterop": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/exec-mock/vitest.config.ts b/packages/exec-mock/vitest.config.ts
new file mode 100644
index 0000000..3705558
--- /dev/null
+++ b/packages/exec-mock/vitest.config.ts
@@ -0,0 +1,2 @@
+import { defineConfig } from 'vitest/config';
+export default defineConfig({ test: { globals: true, environment: 'node', include: ['tests/**/*.test.ts'] } });
diff --git a/packages/exec-real/package.json b/packages/exec-real/package.json
new file mode 100644
index 0000000..e175052
--- /dev/null
+++ b/packages/exec-real/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/exec-real",
+    "version": "0.1.0",
+    "description": "Real executor - actual command execution with side effects",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/executor": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/exec-real/src/executor.ts b/packages/exec-real/src/executor.ts
new file mode 100644
index 0000000..5dc903a
--- /dev/null
+++ b/packages/exec-real/src/executor.ts
@@ -0,0 +1,74 @@
+/**
+ * RealExecutor - Actual command execution
+ * 
+ * WARNING: This executor has REAL SIDE EFFECTS.
+ * Only contexts with CapGrant<'execute'> should use this.
+ */
+
+import { spawn } from 'child_process';
+import { capGrant } from '@mset/grants';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+
+/**
+ * RealExecutor actually runs commands with real side effects.
+ */
+export class RealExecutor implements IExecutor {
+    readonly requiredGrant = capGrant('execute');
+    readonly priority = 100; // Highest priority
+
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        const startTime = Date.now();
```

</details>

---

### Commit: `cf6c053`

**Message**: feat(core): implement execution context and errors

```
Author: vanderstack
Date: Sat Dec 27 16:45:31 2025 -0700

feat(core): implement execution context and errors


 packages/agent-errors/package.json                 |  34 +++
 packages/agent-errors/src/diagnostic-error.ts      |  53 ++++
 packages/agent-errors/src/index.ts                 |  12 +
 .../agent-errors/tests/diagnostic-error.test.ts    |  68 +++++
 packages/agent-errors/tsconfig.json                |  26 ++
 packages/context/package.json                      |  39 +++
 packages/context/src/factory.ts                    |  24 ++
 packages/context/src/impl.ts                       | 314 +++++++++++++++++++++
 packages/context/src/index.ts                      |  23 ++
 packages/context/src/spawn.ts                      |  96 +++++++
 packages/context/src/types.ts                      | 314 +++++++++++++++++++++
 packages/context/tests/agent-introspection.test.ts |  91 ++++++
 packages/context/tests/audit.test.ts               | 176 ++++++++++++
 packages/context/tests/factory.test.ts             |  24 ++
 packages/context/tests/immutability.test.ts        |  47 +++
 packages/context/tests/introspection.test.ts       |  94 ++++++
 packages/context/tests/spawn.test.ts               |  94 ++++++
 packages/context/tsconfig.json                     |  35 +++
 packages/context/vitest.config.ts                  |   9 +
 packages/grants-info/package.json                  |  30 ++
 packages/grants-info/src/index.ts                  |  39 +++
 packages/grants-info/src/introspection.ts          | 185 ++++++++++++
 packages/grants-info/tests/introspection.test.ts   | 190 +++++++++++++
 packages/grants-info/tsconfig.json                 |  28 ++
 packages/grants-info/vitest.config.ts              |   9 +
 25 files changed, 2054 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/agent-errors/package.json b/packages/agent-errors/package.json
new file mode 100644
index 0000000..bbde23c
--- /dev/null
+++ b/packages/agent-errors/package.json
@@ -0,0 +1,34 @@
+{
+    "name": "@mset/agent-errors",
+    "version": "0.1.0",
+    "description": "Rich diagnostic errors designed for AI agents",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "errors",
+        "diagnostics",
+        "agent",
+        "ai"
+    ],
+    "license": "MIT",
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
diff --git a/packages/agent-errors/src/diagnostic-error.ts b/packages/agent-errors/src/diagnostic-error.ts
new file mode 100644
index 0000000..1083100
--- /dev/null
+++ b/packages/agent-errors/src/diagnostic-error.ts
@@ -0,0 +1,53 @@
+/**
+ * AgentDiagnosticError - Rich errors designed for AI agents
+ * 
+ * Includes what was tried, why it failed, and suggestions for fixing.
+ * This makes debugging much easier for agents who can't easily search docs.
+ */
+
+export interface AgentDiagnostics {
+    /** What operation was attempted */
+    operation: string;
+    /** What was checked/tried */
+    attempted: string[];
+    /** Suggested fixes */
+    suggestions: string[];
+    /** Related context/state for debugging */
+    context?: Record<string, unknown>;
+}
+
+export class AgentDiagnosticError extends Error {
+    public readonly diagnostics: AgentDiagnostics;
+
+    constructor(message: string, diagnostics: AgentDiagnostics) {
+        super(AgentDiagnosticError.format(message, diagnostics));
+        this.name = 'AgentDiagnosticError';
+        this.diagnostics = diagnostics;
+    }
+
+    private static format(msg: string, d: AgentDiagnostics): string {
+        const lines = [msg, '', '📋 Diagnostics:'];
+        lines.push(`  Operation: ${d.operation}`);
+        if (d.attempted.length) {
+            lines.push(`  Attempted: ${d.attempted.join(', ')}`);
+        }
+        if (d.context) {
+            lines.push(`  Context: ${JSON.stringify(d.context)}`);
+        }
+        if (d.suggestions.length) {
+            lines.push('', '💡 Suggestions:');
+            d.suggestions.forEach(s => lines.push(`  - ${s}`));
+        }
+        return lines.join('\n');
+    }
+
+    /**
+     * Get a JSON-serializable representation for structured error handling
+     */
+    toJSON(): { message: string; diagnostics: AgentDiagnostics } {
+        return {
+            message: this.message,
+            diagnostics: this.diagnostics,
+        };
+    }
+}
diff --git a/packages/agent-errors/src/index.ts b/packages/agent-errors/src/index.ts
new file mode 100644
index 0000000..24cda23
--- /dev/null
+++ b/packages/agent-errors/src/index.ts
@@ -0,0 +1,12 @@
+/**
+ * @mset/agent-errors - Public API
+ * 
+ * Rich diagnostic errors designed for AI agents.
+ * When errors happen, agents get:
+ * - What operation failed
+ * - What was attempted
+ * - Suggestions for fixing
+ */
+
+export { AgentDiagnosticError } from './diagnostic-error.js';
+export type { AgentDiagnostics } from './diagnostic-error.js';
diff --git a/packages/agent-errors/tests/diagnostic-error.test.ts b/packages/agent-errors/tests/diagnostic-error.test.ts
new file mode 100644
index 0000000..c6eb83e
--- /dev/null
+++ b/packages/agent-errors/tests/diagnostic-error.test.ts
@@ -0,0 +1,68 @@
+/**
+ * Tests for AgentDiagnosticError
+ */
+
+import { describe, it, expect } from 'vitest';
+import { AgentDiagnosticError } from '../src/index.js';
+
+describe('AgentDiagnosticError', () => {
+    it('should format message with diagnostics', () => {
+        const error = new AgentDiagnosticError('Spawn failed', {
+            operation: 'spawn',
+            attempted: ['SecretsExtension', 'TopologyExtension'],
+            suggestions: ['Add TopologyExtension', 'Check node ID'],
+        });
+
+        expect(error.message).toContain('Spawn failed');
+        expect(error.message).toContain('📋 Diagnostics:');
+        expect(error.message).toContain('Operation: spawn');
+        expect(error.message).toContain('Attempted: SecretsExtension, TopologyExtension');
+        expect(error.message).toContain('💡 Suggestions:');
+        expect(error.message).toContain('Add TopologyExtension');
+    });
+
+    it('should include context in message when provided', () => {
+        const error = new AgentDiagnosticError('Spawn failed', {
+            operation: 'spawn',
+            attempted: [],
+            suggestions: [],
+            context: { requestedNode: 'prod-db' },
+        });
+
+        expect(error.message).toContain('requestedNode');
+        expect(error.message).toContain('prod-db');
+    });
+
+    it('should have name AgentDiagnosticError', () => {
+        const error = new AgentDiagnosticError('Test', {
+            operation: 'test',
+            attempted: [],
+            suggestions: [],
+        });
+
+        expect(error.name).toBe('AgentDiagnosticError');
+    });
+
+    it('should expose diagnostics property', () => {
+        const diagnostics = {
+            operation: 'spawn',
+            attempted: ['ext1'],
+            suggestions: ['fix1'],
+            context: { key: 'value' },
+        };
+        const error = new AgentDiagnosticError('Test', diagnostics);
+
+        expect(error.diagnostics).toEqual(diagnostics);
+    });
+
+    it('should serialize to JSON', () => {
+        const error = new AgentDiagnosticError('Test', {
+            operation: 'spawn',
+            attempted: ['ext1'],
+            suggestions: ['fix1'],
+        });
+
+        const json = error.toJSON();
+        expect(json.diagnostics.operation).toBe('spawn');
+    });
+});
diff --git a/packages/agent-errors/tsconfig.json b/packages/agent-errors/tsconfig.json
new file mode 100644
index 0000000..47468bb
--- /dev/null
+++ b/packages/agent-errors/tsconfig.json
@@ -0,0 +1,26 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "NodeNext",
+    "moduleResolution": "NodeNext",
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "strict": true,
+    "esModuleInterop": true,
+    "skipLibCheck": true,
+    "forceConsistentCasingInFileNames": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/context/package.json b/packages/context/package.json
new file mode 100644
index 0000000..34a8b3e
--- /dev/null
+++ b/packages/context/package.json
@@ -0,0 +1,39 @@
+{
+    "name": "@mset/context",
+    "version": "0.1.0",
+    "description": "Context abstraction - execution environment with grants",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "context",
+        "execution",
+        "grants",
+        "infrastructure"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/grants-info": "workspace:*",
+        "@mset/agent-errors": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/context/src/factory.ts b/packages/context/src/factory.ts
new file mode 100644
index 0000000..66d5eb0
--- /dev/null
+++ b/packages/context/src/factory.ts
@@ -0,0 +1,24 @@
+/**
+ * Context Factory - Entry point for creating contexts
+ */
+
+import type { CapGrant } from '@mset/grants';
+import { capGrant } from '@mset/grants';
+import type { IContext } from './types.js';
+import { ContextImpl } from './impl.js';
+
+/**
+ * Create a new context with only trace capability.
+ * 
+ * This is the entry point for all context creation.
+ * A fresh context can only trace operations - it cannot execute.
+ * 
+ * @example
+ * const ctx = createContext();
+ * // ctx has only CapGrant<'trace'>
+ * // To execute, you must: ctx.assertGrant(capGrant('execute'))
+ */
+export function createContext(): IContext<CapGrant<'trace'>> {
+    const traceGrant = capGrant('trace');
+    return new ContextImpl<CapGrant<'trace'>>([traceGrant]);
+}
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
new file mode 100644
index 0000000..781dc72
--- /dev/null
+++ b/packages/context/src/impl.ts
@@ -0,0 +1,314 @@
+/**
+ * ContextImpl - The implementation of IContext
+ * 
+ * NOTE: This file contains the ONLY allowed type casts in the system.
+ * Each cast is documented with reasoning.
+ * 
+ * VISITOR PATTERN (R-OPT-03):
+ * Instead of hard-coding audit calls, we notify registered visitors.
+ * This allows audit, metrics, logging, etc. to be opt-in.
+ */
+
+import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants-info';
+import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
+import { applyStrategies } from './spawn.js';
+import { AgentDiagnosticError } from '@mset/agent-errors';
+
+// =============================================================================
+// ID Generation
+// =============================================================================
+
+function generateContextId(): string {
+    return `ctx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
+}
+
+// =============================================================================
+// ContextImpl
+// =============================================================================
+
+/**
+ * Implementation of the Context interface.
+ * 
+ * CAST DOCUMENTATION:
+ * - Line ~95: `as IContext<G | R>` — Type narrowing after grant validation
+ * - Line ~110: `as unknown as ...` — Provider attachment with grant check
+ * 
+ * These casts are necessary because TypeScript cannot track the runtime
+ * modification of the grants array. The type-level guarantee is that
+ * invoking code can ONLY reach these casts if the grants are valid.
+ */
+export class ContextImpl<G extends Grant> implements IContext<G> {
+    private readonly _grants: Grant[];
+    private readonly _visitors: Observer[];
+    private readonly _extensions: IContextExtension[];
+    private readonly _parentId: string | undefined;
+    readonly id: string;
+
+    constructor(
+        grants: Grant[] = [],
+        options?: {
+            id?: string | undefined;
+            visitors?: Observer[] | undefined;
+            extensions?: IContextExtension[] | undefined;
+            parentId?: string | undefined;
+        }
+    ) {
+        this._grants = grants;
+        this.id = options?.id ?? generateContextId();
+        this._visitors = options?.visitors ? [...options.visitors] : [];
+        this._extensions = options?.extensions ? [...options.extensions] : [];
+        this._parentId = options?.parentId;
+    }
+
+    get grants(): readonly Grant[] {
+        return this._grants;
+    }
+
+    get visitors(): readonly Observer[] {
+        return this._visitors;
+    }
+
+    get parentId(): string | undefined {
+        return this._parentId;
+    }
+
+    registerVisitor(visitor: Observer): this {
+        this._visitors.push(visitor);
+        return this;
+    }
+
+    get extensions(): readonly IContextExtension[] {
+        return this._extensions;
+    }
+
+    extend(extension: IContextExtension): this {
+        this._extensions.push(extension);
+        return this;
+    }
+
+    async resolveSecret(key: string): Promise<string | undefined> {
+        for (const ext of this._extensions) {
+            const result = await ext.onSecretResolve?.(key, this as unknown as IContext<Grant>);
+            if (result !== undefined && result !== null) {
+                return result;
+            }
+        }
+        return undefined;
+    }
+
+    // Notify all visitors of an event
+    private notifyVisitors(
+        eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
+        ...args: unknown[]
+    ): void {
+        for (const visitor of this._visitors) {
+            try {
+                const handler = visitor[eventName];
+                if (handler) {
+                    (handler as (...a: unknown[]) => void).apply(visitor, args);
+                }
+            } catch {
+                // Visitors should not throw, but if they do, continue
+            }
+        }
+    }
+
+    async assertGrant<R extends Grant>(
+        grant: R,
+        validator?: () => Promise<boolean>
+    ): Promise<IContext<G | R>> {
+        // Notify visitors
+        this.notifyVisitors('onAssertGrant', this.id, grant);
+
+        // If validator provided, run it
+        if (validator) {
+            const isValid = await validator();
+            if (!isValid) {
+                throw new Error(`Grant assertion failed for: ${JSON.stringify(grant)}`);
+            }
+        }
+
+        // Create new context with the additional grant
+        const newGrants = [...this._grants, grant];
+
+        // CAST: Type narrowing - we're adding grant R to G
+        // This is safe because we've just added the grant to the array
+        return new ContextImpl<G | R>(newGrants, {
+            visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
+            parentId: this._parentId,
+        }) as IContext<G | R>;
+    }
+
+    use<API, Req extends Grant>(
+        provider: IProvider<API, Req>
+    ): Has<G, Req> extends true ? API : never {
+        // Notify visitors
+        this.notifyVisitors('onUse', this.id, provider.constructor?.name ?? 'Provider');
+
+        // Notify extensions (R-OPT-05)
+        for (const ext of this._extensions) {
+            ext.beforeUse?.(provider.constructor?.name ?? 'Provider', this as unknown as IContext<Grant>);
+        }
+
+        // The type system ensures this is only called when Has<G, Req> is true
+        // But at runtime we need to delegate to the provider's attach method
+
+        // CAST: The return type is conditional based on Has<G, Req>
+        // If this code is reachable, TypeScript has verified Has<G, Req> is true
+        return provider.attach(this as unknown as IContext<Req>) as Has<G, Req> extends true ? API : never;
+    }
+
+    spawn<New extends Grant>(options: SpawnOptions<New>): IContext<G | New>;
+    spawn(nodeId: string): Promise<IContext<G | Grant>>;
+    spawn<New extends Grant>(optionsOrNodeId: SpawnOptions<New> | string): IContext<G | New> | Promise<IContext<G | Grant>> {
+        if (typeof optionsOrNodeId === 'string') {
+            return this.spawnAsync(optionsOrNodeId);
+        }
+
+        const options = optionsOrNodeId;
+        const childGrants = applyStrategies(
+            this._grants,
+            options.add,
+            options.strategies,
+            options.explicit
+        );
+
+        const childContext = new ContextImpl<G | New>(childGrants, {
+            visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
+            parentId: this.id,  // Track lineage
+        });
+
+        // Notify visitors of spawn
+        this.notifyVisitors('onSpawn', this.id, childContext.id);
+
+        // Check extensions for spawn handling if options is a string (nodeId)
+        // Note: This requires spawn to support string overload, which we haven't added to IContext yet.
```

</details>

---

### Commit: `b17b5b6`

**Message**: docs: add Layer 1 deep dive - execution modes

```
Author: MSET Agent
Date: Sat Dec 27 10:10:10 2025 -0700

docs: add Layer 1 deep dive - execution modes

Execution Deep Dive:
- Trace Mode (default, safe)
- Mock Mode (predictable)
- DryRun Mode (validation)
- Real Mode (execution)
- Selection logic (Strategy pattern)
- Opt-in safety hierarchy

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   2 +
 apps/docs/src/components/Layout.tsx                |   1 +
 apps/docs/src/pages/architecture/Architecture.tsx  |   6 +
 .../src/pages/architecture/ExecutionDeepDive.tsx   | 214 +++++++++++++++++++++
 4 files changed, 223 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index f2cf66d..fbace80 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -14,6 +14,7 @@ import { GrantsDeepDivePage } from './pages/architecture/GrantsDeepDive'
 import { ContextDeepDivePage } from './pages/architecture/ContextDeepDive'
 import { ExecutorDeepDivePage } from './pages/architecture/ExecutorDeepDive'
 import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
+import { ExecutionDeepDivePage } from './pages/architecture/ExecutionDeepDive'
 
 function App() {
   return (
@@ -34,6 +35,7 @@ function App() {
           <Route path="architecture/context" element={<ContextDeepDivePage />} />
           <Route path="architecture/executor" element={<ExecutorDeepDivePage />} />
           <Route path="architecture/grants-info" element={<GrantsInfoDeepDivePage />} />
+          <Route path="architecture/execution" element={<ExecutionDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 2c6fde4..4296a03 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -22,6 +22,7 @@ const architectureItems = [
     { path: '/architecture/context', label: '@mset/context' },
     { path: '/architecture/executor', label: '@mset/executor' },
     { path: '/architecture/grants-info', label: '@mset/grants-info' },
+    { path: '/architecture/execution', label: 'Layer 1: Execution' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index a23f22e..ca9d8fb 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -27,6 +27,12 @@ const sections = [
         tagline: 'The execution strategy',
         description: 'Strategy pattern for decoupling execution logic from context. Registry and selection.',
     },
+    {
+        title: 'Layer 1: Execution Deep Dive',
+        path: '/architecture/execution',
+        tagline: 'Trace, Mock, DryRun, Real',
+        description: 'The 4 execution modes, how selection works, and the safety hierarchy.',
+    },
     {
         title: '@mset/grants-info Deep Dive',
         path: '/architecture/grants-info',
diff --git a/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx b/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
new file mode 100644
index 0000000..d4eaa52
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
@@ -0,0 +1,214 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
+
+export function ExecutionDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 1: Execution Modes
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Execution Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Trace, Mock, DryRun, Real
+                </p>
+                <p className="text-xl text-slate-400">
+                    Execution mode is a property of the context, not the code.
+                    The same code can run in four different safety modes depending on the context's capabilities.
+                </p>
+            </div>
+
+            {/* The 4 Modes */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">The Four Modes</h2>
+                <Tabs defaultValue="trace" className="w-full">
+                    <TabsList className="bg-slate-900 border border-slate-800 w-full justify-start">
+                        <TabsTrigger value="trace">Trace (Default)</TabsTrigger>
+                        <TabsTrigger value="mock">Mock</TabsTrigger>
+                        <TabsTrigger value="dryrun">DryRun</TabsTrigger>
+                        <TabsTrigger value="real">Real</TabsTrigger>
+                    </TabsList>
+
+                    <TabsContent value="trace">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-slate-300">Trace Mode</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4">
+                                    <strong>Safety:</strong> 100% Safe<br />
+                                    <strong>Side Effects:</strong> None<br />
+                                    <strong>Grant Required:</strong> None (Default)
+                                </p>
+                                <p className="mb-4 text-slate-400">
+                                    Trace mode logs what <em>would</em> happen but executes nothing.
+                                    It returns empty or default values. It is the fallback when no other mode matches.
+                                </p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// No grants needed
+const ctx = createContext();
+
+// Will log: [Trace] Executing: echo "hello"
+await ctx.use(shellProvider).exec('echo "hello"');`}</code>
+                                </pre>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="mock">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-purple-400">Mock Mode</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4">
+                                    <strong>Safety:</strong> 100% Safe<br />
+                                    <strong>Side Effects:</strong> None<br />
+                                    <strong>Grant Required:</strong> <code className="text-purple-400">capGrant('mock')</code>
+                                </p>
+                                <p className="mb-4 text-slate-400">
+                                    Mock mode returns predictable, configured responses.
+                                    Essential for testing and development without external dependencies.
+                                </p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`import { configureMock } from '@mset/exec-mock';
+
+// Configure responses
+configureMock({
+  'shell:exec': { stdout: 'mocked response' }
+});
+
+const ctx = await root.assertGrant(capGrant('mock'));
+const res = await ctx.use(shellProvider).exec('echo "hello"');
+console.log(res.stdout); // "mocked response"`}</code>
+                                </pre>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="dryrun">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-yellow-400">DryRun Mode</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4">
+                                    <strong>Safety:</strong> High (Read-only validation)<br />
+                                    <strong>Side Effects:</strong> None (should be)<br />
+                                    <strong>Grant Required:</strong> <code className="text-yellow-400">capGrant('dryrun')</code>
+                                </p>
+                                <p className="mb-4 text-slate-400">
+                                    DryRun mode validates inputs, checks permissions, and ensures the operation
+                                    <em>could</em> succeed, without actually making changes.
+                                </p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`const ctx = await root.assertGrant(capGrant('dryrun'));
+
+// Will validate syntax and permissions
+// Will NOT execute the command
+await ctx.use(shellProvider).exec('rm -rf /');`}</code>
+                                </pre>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="real">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">Real Mode</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4">
+                                    <strong>Safety:</strong> None (Real execution)<br />
+                                    <strong>Side Effects:</strong> Yes<br />
+                                    <strong>Grant Required:</strong> <code className="text-emerald-400">capGrant('execute')</code>
+                                </p>
+                                <p className="mb-4 text-slate-400">
+                                    Real mode actually executes the operation. This is the only mode that
+                                    produces side effects.
+                                </p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`const ctx = await root.assertGrant(capGrant('execute'));
+
+// DANGER: Will actually execute
+await ctx.use(shellProvider).exec('echo "hello"');`}</code>
+                                </pre>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+                </Tabs>
+            </section>
+
+            {/* Selection Logic */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">How Selection Works</h2>
+                <p className="text-slate-400 mb-6">
+                    When you call an operation, the system selects the best executor based on
+                    priority and available grants.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <table className="w-full text-sm">
+                            <thead>
+                                <tr className="text-left text-slate-400 border-b border-slate-700">
+                                    <th className="pb-2 pr-4">Priority</th>
+                                    <th className="pb-2 pr-4">Executor</th>
+                                    <th className="pb-2">Required Grant</th>
+                                </tr>
+                            </thead>
+                            <tbody className="text-slate-300">
+                                <tr className="border-b border-slate-800">
+                                    <td className="py-3 pr-4 font-mono text-emerald-400">100</td>
+                                    <td className="py-3 pr-4">RealExecutor</td>
+                                    <td className="py-3"><code className="text-emerald-400">execute</code></td>
+                                </tr>
+                                <tr className="border-b border-slate-800">
+                                    <td className="py-3 pr-4 font-mono text-yellow-400">90</td>
+                                    <td className="py-3 pr-4">DryRunExecutor</td>
+                                    <td className="py-3"><code className="text-yellow-400">dryrun</code></td>
+                                </tr>
+                                <tr className="border-b border-slate-800">
+                                    <td className="py-3 pr-4 font-mono text-purple-400">80</td>
+                                    <td className="py-3 pr-4">MockExecutor</td>
+                                    <td className="py-3"><code className="text-purple-400">mock</code></td>
+                                </tr>
+                                <tr>
+                                    <td className="py-3 pr-4 font-mono text-slate-400">0</td>
+                                    <td className="py-3 pr-4">TraceExecutor</td>
+                                    <td className="py-3 text-slate-400">None (Fallback)</td>
+                                </tr>
+                            </tbody>
+                        </table>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Opt-In Safety */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Opt-In Safety</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">
+                            This architecture enforces the <strong>"Shift Left on Safety"</strong> principle:
+                        </p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-emerald-400">✓</span>
+                                <span><strong>Safe by default</strong> — Without grants, nothing happens (Trace)</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-emerald-400">✓</span>
+                                <span><strong>Explicit opt-in</strong> — You must explicitly assert grants to escalate</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-emerald-400">✓</span>
+                                <span><strong>Context-bound</strong> — Safety is bound to the context object, not global state</span>
+                            </li>
+                        </ul>
+                    </CardContent>
+                </Card>
+            </section>
+        </div>
+    )
+}
```

</details>

---

### Commit: `4a23d58`

**Message**: docs: add Layer 0 deep dives - executor and grants-info

```
Author: MSET Agent
Date: Sat Dec 27 10:03:14 2025 -0700

docs: add Layer 0 deep dives - executor and grants-info

@mset/executor deep dive:
- Strategy pattern for execution
- Registry and selection logic
- Decoupling 'what' from 'how'

@mset/grants-info deep dive:
- Collaborator pattern (R-OPT-04)
- Runtime introspection helpers
- Separation of pure types and logic

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   4 +
 apps/docs/src/components/Layout.tsx                |   2 +
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 ++
 .../src/pages/architecture/ExecutorDeepDive.tsx    | 162 +++++++++++++++++++++
 .../src/pages/architecture/GrantsInfoDeepDive.tsx  | 136 +++++++++++++++++
 5 files changed, 316 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 3f081e9..f2cf66d 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -12,6 +12,8 @@ import { ClientEntryPage } from './pages/architecture/ClientEntry'
 import { PackageGraphPage } from './pages/architecture/PackageGraph'
 import { GrantsDeepDivePage } from './pages/architecture/GrantsDeepDive'
 import { ContextDeepDivePage } from './pages/architecture/ContextDeepDive'
+import { ExecutorDeepDivePage } from './pages/architecture/ExecutorDeepDive'
+import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
 
 function App() {
   return (
@@ -30,6 +32,8 @@ function App() {
           <Route path="architecture/packages" element={<PackageGraphPage />} />
           <Route path="architecture/grants" element={<GrantsDeepDivePage />} />
           <Route path="architecture/context" element={<ContextDeepDivePage />} />
+          <Route path="architecture/executor" element={<ExecutorDeepDivePage />} />
+          <Route path="architecture/grants-info" element={<GrantsInfoDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 3613964..2c6fde4 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -20,6 +20,8 @@ const architectureItems = [
     { path: '/architecture/packages', label: 'Package Graph' },
     { path: '/architecture/grants', label: '@mset/grants' },
     { path: '/architecture/context', label: '@mset/context' },
+    { path: '/architecture/executor', label: '@mset/executor' },
+    { path: '/architecture/grants-info', label: '@mset/grants-info' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index 49dbc63..a23f22e 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -21,6 +21,18 @@ const sections = [
         tagline: 'The type-state foundation',
         description: 'Phantom types for compile-time permissions — 7 grant types, Has/Gated, extensibility.',
     },
+    {
+        title: '@mset/executor Deep Dive',
+        path: '/architecture/executor',
+        tagline: 'The execution strategy',
+        description: 'Strategy pattern for decoupling execution logic from context. Registry and selection.',
+    },
+    {
+        title: '@mset/grants-info Deep Dive',
+        path: '/architecture/grants-info',
+        tagline: 'The collaborator pattern',
+        description: 'Runtime introspection for grants. Separating pure types from logic.',
+    },
     {
         title: '@mset/context Deep Dive',
         path: '/architecture/context',
diff --git a/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx b/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
new file mode 100644
index 0000000..45d4d1a
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
@@ -0,0 +1,162 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function ExecutorDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 0: Primitives
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/executor Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The execution strategy
+                </p>
+                <p className="text-xl text-slate-400">
+                    Executors define HOW operations run. The executor is selected based on context grants.
+                    This decouples the 'what' from the 'how'.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "Execution mode is a property of the CONTEXT, not the CODE.
+                    Same code, different context, different behavior."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Key principles:</p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">1.</span>
+                                <span><strong>Interface only</strong> — This package contains NO implementations</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">2.</span>
+                                <span><strong>Strategy pattern</strong> — Implementations are swapped at runtime</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">3.</span>
+                                <span><strong>Grant-driven</strong> — Selection logic uses context grants</span>
+                            </li>
+                        </ul>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The IExecutor Interface */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The IExecutor Interface</h2>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`interface IExecutor {
+  readonly name: string;
+  
+  /**
+   * Execute an operation
+   */
+  execute<T>(
+    context: IContext<any>,
+    operation: () => Promise<T>,
+    options?: ExecutorOptions
+  ): Promise<ExecutorResult<T>>;
+}
+
+interface ExecutorResult<T> {
+  success: boolean;
+  result?: T;
+  error?: Error;
+  metadata?: Record<string, any>;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The Registry */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Registry & Selection</h2>
+                <p className="text-slate-400 mb-6">
+                    Executors are registered with a priority and a matching function.
+                    When <code className="text-blue-400">selectExecutor(ctx)</code> is called,
+                    it finds the highest priority executor that matches the context's grants.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`// Registration (happens in @mset/client or manually)
+registerExecutor({
+  name: 'real',
+  priority: 100,
+  matches: (grants) => hasCapability(grants, 'execute'),
+  factory: () => new RealExecutor(),
+});
+
+registerExecutor({
+  name: 'dryrun',
+  priority: 90,
+  matches: (grants) => hasCapability(grants, 'dryrun'),
+  factory: () => new DryRunExecutor(),
+});
+
+registerExecutor({
+  name: 'trace',
+  priority: 0, // Fallback
+  matches: () => true,
+  factory: () => new TraceExecutor(),
+});
+
+// Usage
+const executor = selectExecutor(ctx);
+await executor.execute(ctx, async () => {
+  // ... operation ...
+});`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Implementations */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Implementations (Layer 1)</h2>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">@mset/exec-trace</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            The default fallback. Logs what would happen but does nothing. Safe by default.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">@mset/exec-mock</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Returns predictable test data. Used for testing and development.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">@mset/exec-dryrun</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Validates inputs and permissions without side effects. Pre-flight checks.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-emerald-400">@mset/exec-real</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Actually executes the operation. Requires explicit 'execute' grant.
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx b/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
new file mode 100644
index 0000000..97269f2
--- /dev/null
+++ b/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
@@ -0,0 +1,136 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function GrantsInfoDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 0: Primitives
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/grants-info Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The Collaborator Pattern
+                </p>
+                <p className="text-xl text-slate-400">
+                    Runtime introspection for grants. This package works WITH grants FROM OUTSIDE,
+                    keeping the core grants package pure.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "Introspection is a collaborator, not a member.
+                    By separating types from runtime logic, we avoid circular dependencies and keep the core minimal."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Why separate packages?</p>
+                        <div className="grid md:grid-cols-2 gap-6">
+                            <div>
+                                <h3 className="text-emerald-400 font-semibold mb-2">@mset/grants</h3>
+                                <ul className="text-sm space-y-1 text-slate-400">
+                                    <li>• Pure types</li>
+                                    <li>• Factory functions</li>
+                                    <li>• Zero dependencies</li>
+                                    <li>• ~275 LOC</li>
+                                </ul>
+                            </div>
+                            <div>
+                                <h3 className="text-blue-400 font-semibold mb-2">@mset/grants-info</h3>
+                                <ul className="text-sm space-y-1 text-slate-400">
+                                    <li>• Runtime logic</li>
+                                    <li>• Introspection helpers</li>
+                                    <li>• Depends on @mset/grants</li>
+                                    <li>• ~200 LOC</li>
+                                </ul>
+                            </div>
+                        </div>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The API */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The API</h2>
+                <p className="text-slate-400 mb-6">
+                    These helpers are used by <code className="text-blue-400">@mset/context</code> to provide
+                    its convenience methods, but can also be used directly on raw grant arrays.
+                </p>
+
+                <div className="space-y-4">
+                    <Card className="bg-slate-900/50 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Type Checkers</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                                <code>{`import { isCapGrant, isSecGrant } from '@mset/grants-info';
+
+const grant = grants[0];
+if (isCapGrant(grant)) {
+  // TypeScript knows grant is CapGrant here
+  console.log(grant.value);
+}`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/50 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Value Extractors</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                                <code>{`import { getCapabilities, getSecrets } from '@mset/grants-info';
+
+const caps = getCapabilities(ctx.grants);
+// -> ['trace', 'execute']
+
+const secrets = getSecrets(ctx.grants);
+// -> ['SSH_KEY', 'API_TOKEN']`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/50 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">High-Level Helpers</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                                <code>{`import { getTopologyPath, isAtLocation } from '@mset/grants-info';
+
+const path = getTopologyPath(ctx.grants);
+// -> ['jump-host', 'prod-web-1']
+
+if (isAtLocation(ctx.grants, 'prod-web-1')) {
+  // We are at this node
+}`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+
+            {/* Opt-In Rule R-OPT-04 */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Rule R-OPT-04</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">
+                            <strong>"Introspection via Collaborator pattern"</strong>
+                        </p>
+                        <p className="text-slate-400">
+                            This rule ensures that the core data structures (Grants) remain simple and serializable.
+                            Logic that <em>interprets</em> the data lives in a separate collaborator package.
+                            This makes it easy to add new ways of interpreting grants without changing the grant types themselves.
+                        </p>
+                    </CardContent>
+                </Card>
+            </section>
+        </div>
+    )
+}
```

</details>

---

