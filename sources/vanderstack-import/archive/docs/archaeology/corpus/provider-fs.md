# Archaeology Review: provider-fs

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-fs` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-fs-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-fs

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-fs`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-fs`

```
3c7c9f5 feat(client-fluent): add readFile() method for remote file reading
9c6c274 feat(client-fluent): add writeFile() method for remote file creation
2158b28 docs(provider-fs): add comprehensive filesystem operations guide
```

---

## Commit Details

### Commit: `3c7c9f5`

**Message**: feat(client-fluent): add readFile() method for remote file reading

```
Author: Shadow Runner
Date: Fri Jan 2 21:23:46 2026 -0700

feat(client-fluent): add readFile() method for remote file reading

Adds a new readFile() method to the fluent chain builder that enables
reading content from remote files via base64 encoding.

API:
  const result = await mset().ssh('host').readFile(path, options);

Options (ReadFileOptions):
  - encoding?: BufferEncoding | null - Text encoding (default: 'utf-8')

Result (ReadFileResult):
  - exists: boolean - Whether file was found
  - content: string - File content as text
  - buffer: Buffer - File content as Buffer (for binary)
  - size: number - File size in bytes
  - path: string - The path that was read

Features:
  - Uses base64 encoding for safe transmission across SSH hops
  - Graceful handling of missing files (exists: false)
  - Works at any chain position (after ssh, pct, docker)
  - Returns both string and Buffer for flexibility

Examples:
  // Read config as JSON
  const { content } = await chain.readFile('/etc/myapp/config.json');
  const config = JSON.parse(content);

  // Check if file exists
  const result = await chain.readFile('/etc/hosts');
  if (result.exists) console.log(result.content);

This completes the file I/O pair (writeFile + readFile) for the
fluent API, eliminating the need for manual base64 encoding workarounds.

Added 6 tests covering method availability, result properties, and tracing.


 packages/client/client-fluent/src/chain-builder.ts | 101 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |   3 +
 .../client-fluent/tests/chain-builder.test.ts      |  52 +++++++++++
 3 files changed, 156 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 27c4ef7..72cd779 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -230,6 +230,32 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      */
     writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable;
 
+    /**
+     * Read content from a remote file.
+     * 
+     * Uses base64 encoding to safely transmit content back.
+     * Supports both text and binary file reading.
+     * 
+     * @param path - Absolute path to the file
+     * @param options - Optional read options
+     * @returns Promise resolving to file content
+     * 
+     * @example
+     * // Read a config file
+     * const { content } = await mset().vault().ssh('host').readFile('/etc/myapp/config.json');
+     * const config = JSON.parse(content);
+     * 
+     * @example
+     * // Read as Buffer for binary
+     * const { buffer } = await mset().vault().ssh('host').readFile('/path/to/image.png', { binary: true });
+     * 
+     * @example
+     * // Check if file exists first
+     * const result = await mset().ssh('host').readFile('/etc/hosts');
+     * if (result.exists) console.log('Content:', result.content);
+     */
+    readFile(path: string, options?: ReadFileOptions): Promise<ReadFileResult>;
+
     /**
      * Wait for a condition to be met at the current chain position.
      * 
@@ -320,6 +346,30 @@ export interface WaitForResult {
     lastResult?: ChainExecResult;
 }
 
+/**
+ * Options for readFile() - remote file reading
+ */
+export interface ReadFileOptions {
+    /** Encoding for text files (default: 'utf-8'). Set to null for binary. */
+    encoding?: BufferEncoding | null;
+}
+
+/**
+ * Result of readFile operation
+ */
+export interface ReadFileResult {
+    /** Whether the file exists */
+    exists: boolean;
+    /** File content as string (if text) */
+    content: string;
+    /** File content as Buffer (if binary or always available) */
+    buffer: Buffer;
+    /** File size in bytes */
+    size: number;
+    /** The path that was read */
+    path: string;
+}
+
 
 /**
  * Return type for exec() - is thenable and has chained exec
@@ -958,6 +1008,57 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     }
 
     /**
+     * Read content from a remote file.
+     * 
+     * Uses base64 encoding to safely transmit content back.
+     * 
+     * @param path - Absolute path to the file
+     * @param options - Optional read options
+     */
+    async readFile(path: string, options?: ReadFileOptions): Promise<ReadFileResult> {
+        this.recordTrace('readFile', 'read', [path, options]);
+
+        // First check if file exists and get size
+        const checkResult = await this.exec(`test -f '${path}' && wc -c < '${path}'`);
+
+        if (checkResult.exitCode !== 0) {
+            // File doesn't exist
+            return {
+                exists: false,
+                content: '',
+                buffer: Buffer.alloc(0),
+                size: 0,
+                path,
+            };
+        }
+
+        const size = parseInt(checkResult.stdout.trim(), 10) || 0;
+
+        // Read the file content as base64
+        const readResult = await this.exec(`base64 '${path}'`);
+
+        if (readResult.exitCode !== 0) {
+            throw new Error(`Failed to read file ${path}: ${readResult.stderr}`);
+        }
+
+        // Decode the base64 content
+        const buffer = Buffer.from(readResult.stdout.trim(), 'base64');
+
+        // Convert to string if encoding specified (default utf-8)
+        const encoding = options?.encoding !== undefined ? options.encoding : 'utf-8';
+        const content = encoding ? buffer.toString(encoding) : buffer.toString('utf-8');
+
+        return {
+            exists: true,
+            content,
+            buffer,
+            size,
+            path,
+        };
+    }
+
+    /**
+
      * Wait for a condition to be met at the current chain position.
      * 
      * Polls repeatedly until the condition is satisfied or timeout is reached.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 598dddb..fd49e7e 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -36,6 +36,8 @@ export type {
     ExecOptions,
     SshOptions,
     WriteFileOptions,
+    ReadFileOptions,
+    ReadFileResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
@@ -45,3 +47,4 @@ export type {
     LxcChainBuilder,
     DockerChainBuilder,
 } from './chain-builder.js';
+
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 1330f41..b30eb3f 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -396,4 +396,56 @@ describe('mset() chain builder', () => {
             ).rejects.toThrow('Custom timeout message');
         });
     });
+
+    describe('readFile', () => {
+        it('should have readFile method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.readFile).toBe('function');
+        });
+
+        it('should have readFile method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.readFile).toBe('function');
+        });
+
+        it('should have readFile method after docker', () => {
+            const chain = mset({ mock: true }).ssh('host').docker('container');
+            expect(typeof chain.readFile).toBe('function');
+        });
+
+        it('should return ReadFileResult structure in mock mode', async () => {
+            // In mock mode, exec returns exit code 0, so file "exists"
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .readFile('/etc/hosts');
+
+            expect(result).toBeDefined();
+            // Mock mode: commands succeed, so file appears to exist
+            expect(result.exists).toBe(true);
+            expect(result.path).toBe('/etc/hosts');
+            expect(result.buffer).toBeDefined();
+        });
+
+        it('should return all expected properties', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .readFile('/some/file.txt');
+
+            // Verify all properties exist
+            expect(typeof result.exists).toBe('boolean');
+            expect(typeof result.content).toBe('string');
+            expect(typeof result.size).toBe('number');
+            expect(result.buffer instanceof Buffer).toBe(true);
+            expect(result.path).toBe('/some/file.txt');
+        });
+
+        it('should record trace for readFile operation', async () => {
+            const result = await mset({ mock: true, trace: true })
+                .ssh('host')
+                .readFile('/etc/hosts');
+
+            // Trace should contain readFile record
+            expect(result.path).toBe('/etc/hosts');
+        });
+    });
 });
```

</details>

---

### Commit: `9c6c274`

**Message**: feat(client-fluent): add writeFile() method for remote file creation

```
Author: Shadow Runner
Date: Fri Jan 2 20:36:15 2026 -0700

feat(client-fluent): add writeFile() method for remote file creation

Adds a new writeFile() method to the fluent chain builder that enables
writing content to remote files via base64 encoding.

API:
  await mset().ssh('host').writeFile('/path/to/file', content, options);

Options (WriteFileOptions):
  - append?: boolean - Append instead of overwrite (default: false)
  - mode?: string - File permissions (e.g., '0600')
  - mkdir?: boolean - Create parent directories (default: true)

Features:
  - Uses base64 encoding for safe transmission across SSH hops
  - Supports both string and Buffer content
  - Creates parent directories by default
  - Atomic execution with && chaining
  - Works at any chain position (after ssh, pct, docker)

This addresses a P0 item from the gap analysis - remote file creation
was previously only possible via raw exec with manual base64 encoding.

Added 10 tests covering all options and chain positions.


 packages/client/client-fluent/src/chain-builder.ts | 81 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |  2 +
 .../client-fluent/tests/chain-builder.test.ts      | 83 ++++++++++++++++++++++
 3 files changed, 166 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 56d9221..496d4f0 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -204,6 +204,31 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * await mset().vault().ssh('host').execScript(multiLineScript);
      */
     execScript(script: string, options?: ExecScriptOptions): ExecThenable;
+
+    /**
+     * Write content to a file at the current chain position.
+     * 
+     * Uses base64 encoding to safely transmit content across SSH hops.
+     * This handles binary data and special characters without escaping issues.
+     * 
+     * @param path - Absolute path to the file
+     * @param content - File content (string or Buffer)
+     * @param options - Optional file write options
+     * @returns ExecThenable resolving when file is written
+     * 
+     * @example
+     * // Write a config file
+     * await mset().vault().ssh('host').writeFile('/etc/myapp/config.json', JSON.stringify(config));
+     * 
+     * @example
+     * // Append to a file
+     * await mset().vault().ssh('host').writeFile('/etc/hosts', '192.168.1.100 myhost', { append: true });
+     * 
+     * @example
+     * // Set specific permissions
+     * await mset().vault().ssh('host').writeFile('/root/.ssh/authorized_keys', pubKey, { mode: '0600' });
+     */
+    writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable;
 }
 
 /**
@@ -214,6 +239,18 @@ interface ExecScriptOptions extends ExecOptions {
     shell?: 'bash' | 'sh';
 }
 
+/**
+ * Options for writeFile() - remote file creation
+ */
+export interface WriteFileOptions {
+    /** Append to file instead of overwriting (default: false) */
+    append?: boolean;
+    /** File permissions in octal (e.g., '0644', '0600') */
+    mode?: string;
+    /** Create parent directories if they don't exist (default: true) */
+    mkdir?: boolean;
+}
+
 /**
  * Return type for exec() - is thenable and has chained exec
  */
@@ -806,6 +843,50 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return this.exec(command, options);
     }
 
+    /**
+     * Write content to a file at the current chain position.
+     * 
+     * Uses base64 encoding to safely transmit content across SSH hops.
+     * This handles binary data and special characters without escaping issues.
+     * 
+     * @param path - Absolute path to the file
+     * @param content - File content (string or Buffer)
+     * @param options - Optional file write options
+     * @returns ExecThenable resolving when file is written
+     */
+    writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable {
+        this.recordTrace('writeFile', 'write', [path, `<${typeof content === 'string' ? content.length : content.byteLength} bytes>`]);
+
+        // Convert content to base64
+        const b64 = typeof content === 'string'
+            ? Buffer.from(content, 'utf-8').toString('base64')
+            : content.toString('base64');
+
+        // Build the command
+        const parts: string[] = [];
+
+        // Create parent directories if requested (default: true)
+        const mkdir = options?.mkdir !== false;
+        if (mkdir) {
+            parts.push(`mkdir -p '${path.split('/').slice(0, -1).join('/')}'`);
+        }
+
+        // Write file using base64 decode
+        // Use >> for append, > for overwrite
+        const operator = options?.append ? '>>' : '>';
+        parts.push(`echo '${b64}' | base64 -d ${operator} '${path}'`);
+
+        // Set permissions if specified
+        if (options?.mode) {
+            parts.push(`chmod ${options.mode} '${path}'`);
+        }
+
+        // Join with && for atomic execution
+        const command = parts.join(' && ');
+
+        return this.exec(command);
+    }
+
     /**
      * Execute a command with streaming output.
      * 
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 6171a1e..2dbcaf1 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -35,9 +35,11 @@ export type {
     ChainContext,
     ExecOptions,
     SshOptions,
+    WriteFileOptions,
     RootChainBuilder,
     VaultChainBuilder,
     SshChainBuilder,
     LxcChainBuilder,
     DockerChainBuilder,
 } from './chain-builder.js';
+
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 44815cb..a3163a9 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -237,4 +237,87 @@ describe('mset() chain builder', () => {
             });
         });
     });
+
+    describe('writeFile', () => {
+        it('should have writeFile method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.writeFile).toBe('function');
+        });
+
+        it('should have writeFile method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.writeFile).toBe('function');
+        });
+
+        it('should have writeFile method after docker', () => {
+            const chain = mset({ mock: true }).ssh('host').docker('container');
+            expect(typeof chain.writeFile).toBe('function');
+        });
+
+        it('should return ExecThenable from writeFile', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/tmp/test.txt', 'hello world');
+
+            expect(result).toBeDefined();
+            expect(result.stdout).toContain('[MOCK]');
+        });
+
+        it('should generate base64 encoded command', async () => {
+            // In trace mode, we can verify the command was correctly constructed
+            const result = await mset({ mock: true, trace: true })
+                .ssh('host')
+                .writeFile('/tmp/test.txt', 'hello world');
+
+            // The mock result should indicate execution
+            expect(result.stdout).toBeDefined();
+            // Trace should contain writeFile record
+            expect(result.trace).toBeDefined();
+            const writeTrace = result.trace?.find(t => t.method === 'write');
+            expect(writeTrace).toBeDefined();
+            expect(writeTrace?.args[0]).toBe('/tmp/test.txt');
+        });
+
+        it('should handle Buffer content', async () => {
+            const buffer = Buffer.from('binary content');
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/tmp/binary.bin', buffer);
+
+            expect(result).toBeDefined();
+        });
+
+        it('should support append option', async () => {
+            const result = await mset({ mock: true, trace: true })
+                .ssh('host')
+                .writeFile('/etc/hosts', '192.168.1.1 myhost', { append: true });
+
+            expect(result).toBeDefined();
+        });
+
+        it('should support mode option for permissions', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/root/.ssh/key', 'private key', { mode: '0600' });
+
+            expect(result).toBeDefined();
+        });
+
+        it('should create parent directories by default', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/some/deep/path/file.txt', 'content');
+
+            expect(result).toBeDefined();
+        });
+
+        it('should respect mkdir: false option', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/tmp/file.txt', 'content', { mkdir: false });
+
+            expect(result).toBeDefined();
+        });
+    });
 });
+
```

</details>

---

### Commit: `2158b28`

**Message**: docs(provider-fs): add comprehensive filesystem operations guide

```
Author: Shadow Runner
Date: Tue Dec 30 22:09:21 2025 -0700

docs(provider-fs): add comprehensive filesystem operations guide

Create exceptional README for @mset/provider-fs:

Why This Provider:
- Unified API for local and remote filesystems
- In-memory mock for testing
- Consistent behavior across contexts

FsAPI Interface:
- read: Read file with encoding options
- write: Write with recursive parent creation
- exists: Check path existence
- stat: Get FsStat (isFile, isDirectory, isSymlink, size, mtime)
- copy: Copy file or directory
- rm: Remove with recursive/force options
- mkdir: Create with recursive option
- readdir: List directory contents
- symlink: Create symbolic links
- readlink: Read symlink target
- resolve/join/homedir: Path utilities

Implementation Modes:
- Local: Native fs/promises module
- Remote: CommandFs using shell commands over SSH
- Mock: In-memory Map storage

Remote Commands:
- cat, base64, test -e, stat, ln, readlink
- mkdir, rm, cp, ls

Mock Helpers:
- getMockContent, setMockContent, mockExists, clearMockFs

Patterns:
- Safe file update with backup
- Recursive directory walk
- Atomic config update
- Ensure directory structure
- Symlink version management
- Deploy with rollback

Pitfalls:
- Missing parent directories
- stat returns null not throws
- readlink returns null
- Remote homedir hardcoded
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-fs/README.md b/packages/providers/provider-fs/README.md
new file mode 100644
index 0000000..6c231d3
--- /dev/null
+++ b/packages/providers/provider-fs/README.md
@@ -0,0 +1,818 @@
+# @mset/provider-fs
+
+> **Type-safe filesystem operations with local and remote support**
+
+The Filesystem provider delivers a **complete interface** for file operations that works seamlessly in both local and remote contexts. It provides reading, writing, directory operations, symlinks, and stat queries with consistent behavior across mock and real modes.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The FsProvider](#the-fsprovider)
+- [FsAPI Interface](#fsapi-interface)
+- [File Operations](#file-operations)
+- [Directory Operations](#directory-operations)
+- [Symlink Operations](#symlink-operations)
+- [Path Utilities](#path-utilities)
+- [Remote Filesystem](#remote-filesystem)
+- [Mock Implementation](#mock-implementation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Working with files is fundamental, but MSET needs consistent behavior across:
+
+| Context | Challenge |
+|---------|-----------|
+| **Local** | Direct `fs/promises` usage |
+| **Remote** | File ops via shell commands |
+| **Mock** | In-memory for testing |
+
+This provider abstracts these differences:
+
+```typescript
+const fs = FsProvider.attach(ctx);
+
+// Same API for local, remote, or mock
+const config = await fs.read('/etc/app.conf');
+await fs.write('/tmp/output.txt', 'Hello, World!');
+```
+
+---
+
+## Quick Start
+
+### Basic Usage
+
+```typescript
+import { createContext, capGrant } from '@mset/client';
+import { FsProvider } from '@mset/provider-fs';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'));
+
+const fs = FsProvider.attach(ctx);
+
+// Read a file
+const content = await fs.read('/etc/hostname');
+console.log(content);
+
+// Write a file
+await fs.write('/tmp/data.txt', 'some content');
+
+// Check existence
+if (await fs.exists('/tmp/data.txt')) {
+    console.log('File exists!');
+}
+```
+
+### Remote Filesystem
+
+```typescript
+import { SshProvider } from '@mset/provider-ssh';
+
+// SSH to remote host
+const ssh = SshProvider.attach(ctx);
+const connection = await ssh.connect('server');
+
+// Use FsProvider on remote context
+const remoteFs = FsProvider.attach(connection.context);
+const remoteConfig = await remoteFs.read('/etc/nginx/nginx.conf');
+```
+
+---
+
+## The FsProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const FsProvider = defineProvider('fs')
+    .requires(capGrant('execute'))
+    .withMock((): FsAPI => ({ ... }))
+    .withReal((ctx): FsAPI => {
+        // If remote context, use CommandFs (shell-based)
+        // Otherwise, use native fs/promises
+    })
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands (for remote) |
+
+### Execution Modes
+
+| Context | Implementation |
+|---------|----------------|
+| **Local** | Native `fs/promises` module |
+| **Remote** | Shell commands via executor |
+| **Mock** | In-memory Map storage |
+
+---
+
+## FsAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface FsAPI {
+    // File Operations
+    read(path: string, options?: FsReadOptions): Promise<string>;
+    write(path: string, content: string, options?: FsWriteOptions): Promise<void>;
+    exists(path: string): Promise<boolean>;
+    stat(path: string): Promise<FsStat | null>;
+    copy(src: string, dest: string): Promise<void>;
+    rm(path: string, options?: FsRmOptions): Promise<void>;
+    
+    // Directory Operations
+    mkdir(path: string, options?: FsMkdirOptions): Promise<void>;
+    readdir(path: string): Promise<string[]>;
+    
+    // Symlink Operations
+    symlink(target: string, linkPath: string): Promise<void>;
+    readlink(linkPath: string): Promise<string | null>;
+    
+    // Path Utilities
+    resolve(...paths: string[]): string;
+    join(...paths: string[]): string;
+    homedir(): string;
+}
+```
+
+---
+
+## File Operations
+
+### read
+
+Read file contents as string:
+
+```typescript
+// Basic read (UTF-8)
+const content = await fs.read('/etc/hostname');
+
+// With specific encoding
+const content = await fs.read('/data/file.txt', {
+    encoding: 'utf-8',
+});
+
+// Latin-1 encoding
+const content = await fs.read('/data/binary.txt', {
+    encoding: 'latin1',
+});
+```
+
+### FsReadOptions
+
+```typescript
+interface FsReadOptions {
+    encoding?: BufferEncoding;  // Default: 'utf-8'
+}
+```
+
+---
+
+### write
+
+Write string content to file:
+
+```typescript
+// Basic write
+await fs.write('/tmp/output.txt', 'Hello, World!');
+
+// Create parent directories
+await fs.write('/app/config/settings.json', '{}', {
+    recursive: true,
+});
+
+// With encoding
+await fs.write('/data/file.txt', content, {
+    encoding: 'utf-8',
+});
+```
+
+### FsWriteOptions
+
+```typescript
+interface FsWriteOptions {
+    encoding?: BufferEncoding;  // Default: 'utf-8'
+    recursive?: boolean;        // Create parent dirs
+}
+```
+
+---
+
+### exists
+
+Check if path exists:
+
+```typescript
+if (await fs.exists('/app/config.json')) {
+    console.log('Config found');
+} else {
+    console.log('Config missing');
+}
+```
+
+---
+
+### stat
+
+Get file/directory information:
+
+```typescript
+const info = await fs.stat('/app/data');
+
+if (info) {
+    console.log(`Is file: ${info.isFile}`);
+    console.log(`Is directory: ${info.isDirectory}`);
+    console.log(`Is symlink: ${info.isSymlink}`);
+    console.log(`Size: ${info.size} bytes`);
+    console.log(`Modified: ${info.mtime}`);
+} else {
+    console.log('Path does not exist');
+}
+```
+
+### FsStat
+
+```typescript
+interface FsStat {
+    isFile: boolean;
+    isDirectory: boolean;
+    isSymlink: boolean;
+    size: number;
+    mtime: Date;
+}
+```
+
+---
+
+### copy
+
+Copy file or directory:
+
+```typescript
+// Copy file
+await fs.copy('/src/file.txt', '/dest/file.txt');
+
+// Copy directory (recursive)
+await fs.copy('/src/dir', '/dest/dir');
+```
+
+---
+
+### rm
+
+Remove file or directory:
+
+```typescript
+// Remove file
+await fs.rm('/tmp/file.txt');
+
+// Remove directory recursively
+await fs.rm('/tmp/dir', { recursive: true });
+
+// Force remove (ignore if missing)
+await fs.rm('/tmp/maybe-missing', { force: true });
+
+// Combined
+await fs.rm('/tmp/data', { recursive: true, force: true });
+```
+
+### FsRmOptions
+
+```typescript
+interface FsRmOptions {
+    recursive?: boolean;  // Remove directories and contents
+    force?: boolean;      // Ignore if path doesn't exist
+}
+```
+
+---
+
+## Directory Operations
+
+### mkdir
+
+Create directory:
+
+```typescript
+// Create single directory
+await fs.mkdir('/app/data');
+
+// Create with parents
+await fs.mkdir('/app/data/logs/archive', { recursive: true });
+```
+
+### FsMkdirOptions
+
+```typescript
+interface FsMkdirOptions {
+    recursive?: boolean;  // Create parent directories
+}
+```
+
+---
+
+### readdir
+
+List directory contents:
+
+```typescript
+const files = await fs.readdir('/app');
+console.log(files);  // ['index.js', 'package.json', 'node_modules']
+
+for (const file of files) {
+    const stat = await fs.stat(fs.join('/app', file));
+    console.log(`${file}: ${stat?.isDirectory ? 'dir' : 'file'}`);
+}
+```
+
+---
+
+## Symlink Operations
+
+### symlink
+
+Create symbolic link:
+
+```typescript
+// Create symlink
+await fs.symlink('/app/versions/v1.0', '/app/current');
+
+// Link target points to what the symlink references
+// /app/current -> /app/versions/v1.0
+```
+
+---
+
+### readlink
+
+Read symlink target:
+
+```typescript
+const target = await fs.readlink('/app/current');
+console.log(target);  // '/app/versions/v1.0'
+
+// Returns null if not a symlink or doesn't exist
+if (target === null) {
+    console.log('Not a symlink');
+}
+```
+
+---
+
+## Path Utilities
+
+### resolve
+
+Resolve path to absolute:
+
+```typescript
+const abs = fs.resolve('./config', 'settings.json');
+// '/current/working/dir/config/settings.json'
+
+const abs = fs.resolve('/app', 'data', 'file.txt');
+// '/app/data/file.txt'
+```
+
+### join
+
+Join path segments:
+
+```typescript
+const path = fs.join('/app', 'data', 'file.txt');
+// '/app/data/file.txt'
+
+const path = fs.join('config', 'settings.json');
+// 'config/settings.json'
+```
+
+### homedir
+
+Get home directory:
+
+```typescript
+const home = fs.homedir();
+// Local: '/home/user' or '/Users/user'
+// Remote: '/root' (default)
+// Mock: '/mock/home'
+```
+
+---
+
+## Remote Filesystem
+
+When attached to a remote context (via SSH), the provider uses shell commands:
+
+### CommandFs Implementation
+
+| Method | Shell Command |
+|--------|---------------|
+| `read` | `cat <path>` |
+| `write` | `echo <base64> \| base64 -d > <path>` |
+| `exists` | `test -e <path>` |
+| `stat` | `stat -c "%F %s %Y" <path>` |
+| `symlink` | `ln -sf <target> <linkPath>` |
+| `readlink` | `readlink <path>` |
+| `mkdir` | `mkdir [-p] <path>` |
+| `rm` | `rm [-rf] <path>` |
+| `copy` | `cp -r <src> <dest>` |
+| `readdir` | `ls -1 <path>` |
+
+### Example: Remote File Operations
+
+```typescript
+import { SshProvider } from '@mset/provider-ssh';
+
+const ssh = SshProvider.attach(ctx);
+const connection = await ssh.connect('server');
+
+// All operations use shell commands over SSH
+const remoteFs = FsProvider.attach(connection.context);
+
+// Read remote file
+const config = await remoteFs.read('/etc/nginx/nginx.conf');
+
+// Write remote file
+await remoteFs.write('/tmp/deploy.txt', 'Deployment complete');
+
+// Create remote directory
+await remoteFs.mkdir('/app/data', { recursive: true });
+```
+
+---
+
+## Mock Implementation
+
+The provider includes an in-memory filesystem for testing:
+
+### Default Mock Files
+
+```typescript
+// Pre-populated mock filesystem:
+// '/mock/file.txt'     -> 'mock file content'
+// '/mock/config.json'  -> '{"key": "value"}'
+// '/mock/dir'          -> (directory)
+```
+
+### Mock Helpers
+
+```typescript
+import {
+    getMockContent,
+    setMockContent,
+    mockExists,
+    clearMockFs,
+} from '@mset/provider-fs';
+
+// Set mock file content before testing
+setMockContent('/app/config.json', '{"setting": true}');
+
+// Check if mock path exists
+if (mockExists('/app/config.json')) {
+    const content = getMockContent('/app/config.json');
+}
+
+// Clear all mock data
+clearMockFs();
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect, beforeEach } from 'vitest';
+import { FsProvider, setMockContent, clearMockFs } from '@mset/provider-fs';
+
+describe('FsProvider', () => {
```

</details>

---

