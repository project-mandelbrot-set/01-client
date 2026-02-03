# Archaeology Review: timeout-detection

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `timeout-detection` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/timeout-detection-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: timeout-detection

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
5. **Focus on your domain**: Only analyze patterns relevant to `timeout-detection`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `timeout-detection`

```
83c5feb feat(executor): add timeout detection and failure classification
```

---

## Commit Details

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

