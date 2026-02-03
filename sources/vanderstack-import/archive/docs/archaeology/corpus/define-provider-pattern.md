# Archaeology Review: define-provider-pattern

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `define-provider-pattern` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/define-provider-pattern-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: define-provider-pattern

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
5. **Focus on your domain**: Only analyze patterns relevant to `define-provider-pattern`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `define-provider-pattern`

```
e4fecdb feat(providers): migrate remaining providers to defineProvider pattern
```

---

## Commit Details

### Commit: `e4fecdb`

**Message**: feat(providers): migrate remaining providers to defineProvider pattern

```
Author: MSET Agent
Date: Mon Dec 22 18:32:27 2025 -0700

feat(providers): migrate remaining providers to defineProvider pattern

Phase 1 - HTTP Client Providers:
- Jules provider, TailscaleApi provider

Phase 2 - Proxmox Split:
- ProxmoxShell (pctExec only), ProxmoxApi (HTTP API only)

Includes backward compatibility stubs for unmigrated consumers.


 .../experiments/src/providers/jules/index.ts       |  19 ++++
 .../experiments/src/providers/jules/provider.ts    |  81 +++++++++++++
 .../experiments/src/providers/jules/types.ts       |  32 ++++++
 .../experiments/src/providers/proxmox-api/index.ts |  12 ++
 .../src/providers/proxmox-api/provider.ts          | 125 +++++++++++++++++++++
 .../experiments/src/providers/proxmox-api/types.ts |  74 ++++++++++++
 .../src/providers/proxmox-shell/index.ts           |   9 ++
 .../src/providers/proxmox-shell/provider.ts        |  68 +++++++++++
 .../src/providers/proxmox-shell/types.ts           |  55 +++++++++
 .../src/providers/tailscale-api/index.ts           |  23 ++++
 .../src/providers/tailscale-api/provider.ts        |  94 ++++++++++++++++
 .../src/providers/tailscale-api/types.ts           |  45 ++++++++
 .../test/features/providers/jules.feature          |  82 ++++++++++++++
 .../test/features/providers/proxmox-api.feature    |  46 ++++++++
 .../test/features/providers/proxmox-shell.feature  |  55 +++++++++
 .../test/features/providers/tailscale-api.feature  |  87 ++++++++++++++
 .../src/builder/mixins/fluent-builders-mixin.ts    |   2 +-
 packages/client-impl/src/builder/remediation.ts    |   4 +-
 .../client-impl/src/providers/docker-compose.ts    |  76 +++++++++++++
 packages/client-impl/src/providers/index.ts        |  23 ++--
 .../src/providers/tailscale-provider.ts            | 120 ++++++++++++++++++++
 21 files changed, 1122 insertions(+), 10 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/jules/index.ts b/packages/client-impl/experiments/src/providers/jules/index.ts
new file mode 100644
index 0000000..e17629c
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/jules/index.ts
@@ -0,0 +1,19 @@
+/**
+ * Jules Provider - Public Exports
+ */
+
+// Provider factory and config
+export { JulesProvider, JulesProviderConfig } from './provider';
+
+// Secret key constant
+export { JULES_API_KEY } from './types';
+
+// Client types for consumers
+export type {
+    JulesClient,
+    JulesSession,
+    JulesSource,
+    JulesActivity,
+    CreateSessionRequest,
+    JulesClientOptions
+} from './types';
diff --git a/packages/client-impl/experiments/src/providers/jules/provider.ts b/packages/client-impl/experiments/src/providers/jules/provider.ts
new file mode 100644
index 0000000..9feba61
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/jules/provider.ts
@@ -0,0 +1,81 @@
+/**
+ * Jules AI Agent Provider (Type-Safe)
+ * 
+ * Exposes JulesClient as a provider using the defineConfigurableProvider pattern.
+ * Automatically resolves JULES_API_KEY from the node's satchel.
+ * 
+ * NO `as any` casts, NO `!` assertions in provider code.
+ */
+
+import { defineConfigurableProvider } from '../../factory/provider-factory';
+import { JulesClient } from '../../../../src/agent/jules-client';
+import { JULES_API_KEY } from './types';
+
+// ============================================================
+// CONFIGURATION
+// ============================================================
+
+/**
+ * Configuration options for the Jules provider.
+ */
+export interface JulesProviderConfig {
+    /** Run in dry-run mode (no real API calls) */
+    dryRun?: boolean;
+    /** Enable verbose logging */
+    verbose?: boolean;
+}
+
+// ============================================================
+// PROVIDER DEFINITION
+// ============================================================
+
+/**
+ * Jules AI Agent provider.
+ * 
+ * Provides access to the Google Jules API for orchestrating AI coding agents.
+ * 
+ * **Secrets:**
+ * - `JULES_API_KEY`: Required API key for authentication
+ * 
+ * **Capabilities:**
+ * - `execute`: Required (minimal capability)
+ * 
+ * **Usage:**
+ * ```typescript
+ * // Default config
+ * const jules = node.use(JulesProvider());
+ * 
+ * // With config
+ * const jules = node.use(JulesProvider({ dryRun: true, verbose: true }));
+ * 
+ * // List connected repositories
+ * const sources = await jules.listSources();
+ * 
+ * // Create a coding session
+ * const session = await jules.createSession({
+ *     sourceId: 'owner/repo',
+ *     prompt: 'Refactor the authentication module'
+ * });
+ * ```
+ */
+export const JulesProvider = defineConfigurableProvider<
+    JulesClient,
+    JulesProviderConfig,
+    'execute',
+    typeof JULES_API_KEY
+>({
+    name: 'jules',
+    defaults: { dryRun: false, verbose: false },
+    requires: {
+        capabilities: ['execute'],
+        secrets: [JULES_API_KEY]
+    },
+    create: (node, config) => {
+        const apiKey = node.getSecret(JULES_API_KEY);
+        return new JulesClient({
+            apiKey,
+            dryRun: config.dryRun,
+            verbose: config.verbose
+        });
+    }
+});
diff --git a/packages/client-impl/experiments/src/providers/jules/types.ts b/packages/client-impl/experiments/src/providers/jules/types.ts
new file mode 100644
index 0000000..3c0400f
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/jules/types.ts
@@ -0,0 +1,32 @@
+/**
+ * Jules Provider Types
+ * 
+ * Type definitions for the Jules AI Agent provider.
+ */
+
+// ============================================================
+// SECRET KEYS
+// ============================================================
+
+/**
+ * API Key for Google Jules (jules.googleapis.com).
+ * Required by JulesProvider.
+ */
+export const JULES_API_KEY = 'JULES_API_KEY';
+
+// ============================================================
+// RE-EXPORTS
+// ============================================================
+
+/**
+ * Re-export JulesClient and related types for convenience.
+ * Consumers can import everything from the provider module.
+ */
+export type {
+    JulesClient,
+    JulesSession,
+    JulesSource,
+    JulesActivity,
+    CreateSessionRequest,
+    JulesClientOptions
+} from '../../../../src/agent/jules-client';
diff --git a/packages/client-impl/experiments/src/providers/proxmox-api/index.ts b/packages/client-impl/experiments/src/providers/proxmox-api/index.ts
new file mode 100644
index 0000000..daee774
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/proxmox-api/index.ts
@@ -0,0 +1,12 @@
+/**
+ * ProxmoxApi Provider - Public Exports
+ */
+
+// Provider factory and config
+export { ProxmoxApiProvider, ProxmoxApiProviderConfig } from './provider';
+
+// Secret keys
+export { PROXMOX_API_TOKEN } from './types';
+
+// Types
+export type { IProxmoxApi, VerifyConnectionResult, ProxmoxNode } from './types';
diff --git a/packages/client-impl/experiments/src/providers/proxmox-api/provider.ts b/packages/client-impl/experiments/src/providers/proxmox-api/provider.ts
new file mode 100644
index 0000000..565ced7
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/proxmox-api/provider.ts
@@ -0,0 +1,125 @@
+/**
+ * ProxmoxApi Provider (Type-Safe)
+ * 
+ * Provides access to Proxmox VE HTTP API for cluster management.
+ * 
+ * **Scope**: HTTP API operations ONLY (no shell commands, no streaming).
+ * - For shell commands → ProxmoxShellProvider
+ * - For streaming operations → ProxmoxStreamingProvider (future)
+ * 
+ * NO `as any` casts, NO `!` assertions in provider code.
+ */
+
+import { defineConfigurableProvider } from '../../factory/provider-factory';
+import { IProxmoxApi, PROXMOX_API_TOKEN, VerifyConnectionResult, ProxmoxNode } from './types';
+
+// ============================================================
+// CONFIGURATION
+// ============================================================
+
+/**
+ * Configuration options for the ProxmoxApi provider.
+ */
+export interface ProxmoxApiProviderConfig {
+    /** Default Proxmox host (e.g., '192.168.1.10') */
+    host?: string;
+    /** Skip TLS verification (default: true for self-signed certs) */
+    skipTlsVerify?: boolean;
+}
+
+// ============================================================
+// PROVIDER DEFINITION
+// ============================================================
+
+/**
+ * Proxmox API provider.
+ * 
+ * Provides HTTP API access to Proxmox VE for cluster management operations.
+ * 
+ * **Secrets:**
+ * - `PROXMOX_API_TOKEN`: Required API token (format: user@realm!tokenid=secret)
+ * 
+ * **Capabilities:**
+ * - `execute`: Required (minimal capability)
+ * 
+ * **Usage:**
+ * ```typescript
+ * // With default config
+ * const pve = node.use(ProxmoxApiProvider());
+ * 
+ * // With host config
+ * const pve = node.use(ProxmoxApiProvider({ host: '192.168.1.10' }));
+ * 
+ * // Verify connection
+ * const { connected, nodes } = await pve.verifyConnection();
+ * if (connected) {
+ *     console.log('Available nodes:', nodes);
+ * }
+ * 
+ * // List nodes with details
+ * const nodeList = await pve.listNodes();
+ * ```
+ */
+export const ProxmoxApiProvider = defineConfigurableProvider<
+    IProxmoxApi,
+    ProxmoxApiProviderConfig,
+    'execute',
+    typeof PROXMOX_API_TOKEN
+>({
+    name: 'proxmox-api',
+    defaults: { skipTlsVerify: true },
+    requires: {
+        capabilities: ['execute'],
+        secrets: [PROXMOX_API_TOKEN]
+    },
+    create: (node, config) => {
+        const token = node.getSecret(PROXMOX_API_TOKEN);
+
+        // Helper to make API requests
+        const apiRequest = async <T>(host: string, path: string): Promise<T> => {
+            const url = `https://${host}:8006/api2/json${path}`;
+
+            // Note: In Node.js, we'd use an https.Agent with rejectUnauthorized: false
+            // For now, we'll use fetch with a note about TLS handling
+            const response = await fetch(url, {
+                headers: {
+                    'Authorization': `PVEAPIToken=${token}`
+                }
+            });
+
+            if (!response.ok) {
+                throw new Error(`Proxmox API error (${response.status}): ${await response.text()}`);
+            }
+
+            return response.json() as T;
+        };
+
+        return {
+            verifyConnection: async (host?: string): Promise<VerifyConnectionResult> => {
+                const targetHost = host || config.host;
+                if (!targetHost) {
+                    throw new Error('No host specified. Provide host in config or verifyConnection() argument.');
+                }
+
+                try {
+                    const data = await apiRequest<{ data: Array<{ node: string }> }>(targetHost, '/nodes');
+                    return {
+                        connected: true,
+                        nodes: data.data.map(n => n.node)
+                    };
+                } catch (e) {
+                    return { connected: false, nodes: [] };
+                }
+            },
+
+            listNodes: async (): Promise<ProxmoxNode[]> => {
+                if (!config.host) {
+                    throw new Error('No host configured. Provide host in ProxmoxApiProvider config.');
+                }
+
+                const data = await apiRequest<{ data: ProxmoxNode[] }>(config.host, '/nodes');
+                return data.data;
+            }
+        };
+    }
+});
diff --git a/packages/client-impl/experiments/src/providers/proxmox-api/types.ts b/packages/client-impl/experiments/src/providers/proxmox-api/types.ts
new file mode 100644
index 0000000..b2e1f50
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/proxmox-api/types.ts
@@ -0,0 +1,74 @@
+/**
+ * ProxmoxApi Provider Types
+ * 
+ * Type definitions for Proxmox API operations.
+ * This provider handles HTTP API calls to Proxmox VE.
+ * 
+ * **Note**: This is for API operations only, NOT shell commands.
+ * For shell commands, see ProxmoxShellProvider.
+ */
+
+// ============================================================
+// SECRET KEYS
+// ============================================================
+
+/**
+ * Proxmox API token for authentication.
+ * Format: user@realm!tokenid=secret
+ */
+export const PROXMOX_API_TOKEN = 'PROXMOX_API_TOKEN';
+
+// ============================================================
+// DATA TYPES
+// ============================================================
+
+/**
+ * Result of verifying Proxmox API connection.
+ */
+export interface VerifyConnectionResult {
+    /** Whether the connection was successful */
+    connected: boolean;
+    /** List of available nodes (empty if not connected) */
+    nodes: string[];
+}
+
+/**
+ * Proxmox node information from the API.
+ */
+export interface ProxmoxNode {
+    /** Node name */
+    node: string;
+    /** Node status */
+    status: string;
+    /** CPU usage percentage */
+    cpu?: number;
+    /** Memory usage in bytes */
+    mem?: number;
+    /** Total memory in bytes */
+    maxmem?: number;
+}
+
+// ============================================================
+// PROVIDER INTERFACE
+// ============================================================
+
+/**
+ * Proxmox API operations interface.
+ * 
+ * Provides access to Proxmox VE HTTP API.
+ */
+export interface IProxmoxApi {
+    /**
+     * Verify connectivity to Proxmox API.
+     * 
+     * @param host - Proxmox host (default: from config)
+     * @returns Connection status and available nodes
+     */
+    verifyConnection(host?: string): Promise<VerifyConnectionResult>;
+
+    /**
+     * List all nodes in the Proxmox cluster.
+     * @returns Array of node information
+     */
+    listNodes(): Promise<ProxmoxNode[]>;
+}
diff --git a/packages/client-impl/experiments/src/providers/proxmox-shell/index.ts b/packages/client-impl/experiments/src/providers/proxmox-shell/index.ts
new file mode 100644
index 0000000..4b82c7e
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/proxmox-shell/index.ts
@@ -0,0 +1,9 @@
+/**
+ * ProxmoxShell Provider - Public Exports
+ */
+
+// Provider
+export { ProxmoxShellProvider } from './provider';
+
+// Types
+export type { IProxmoxShell, PctExecResult } from './types';
diff --git a/packages/client-impl/experiments/src/providers/proxmox-shell/provider.ts b/packages/client-impl/experiments/src/providers/proxmox-shell/provider.ts
new file mode 100644
index 0000000..72b13f1
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/proxmox-shell/provider.ts
@@ -0,0 +1,68 @@
+/**
+ * ProxmoxShell Provider (Type-Safe)
+ * 
+ * Provides access to LXC container shell commands via `pct exec`.
+ * 
+ * **Scope**: Shell commands ONLY (no streaming, no API).
+ * - For API operations → ProxmoxApiProvider
+ * - For streaming operations → ProxmoxStreamingProvider (future)
+ * 
+ * NO `as any` casts, NO `!` assertions in provider code.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import { IProxmoxShell } from './types';
+
+// ============================================================
+// PROVIDER DEFINITION
+// ============================================================
+
+/**
+ * Proxmox shell provider.
+ * 
+ * Provides shell command execution in LXC containers via `pct exec`.
+ * 
+ * **Platform:**
+ * - `proxmox`: Required (only available on Proxmox VE hosts)
+ * 
+ * **Capabilities:**
+ * - `execute`: Required for command execution
+ * 
+ * **Usage:**
+ * ```typescript
+ * // Navigate to Proxmox host first
+ * const proxmoxNode = await builder.ssh<'proxmox'>('192.168.1.10').authorize();
+ * 
+ * // Attach provider
+ * const pve = proxmoxNode.use(ProxmoxShellProvider);
+ * 
+ * // Execute command in LXC container
+ * const output = await pve.pctExec(100, 'hostname');
+ * console.log(output);  // "my-container"
+ * 
+ * // With options
+ * const result = await pve.pctExec(100, 'apt update', { timeout: 60000 });
+ * ```
+ */
+export const ProxmoxShellProvider = defineProvider<
+    IProxmoxShell,
+    'execute',
+    never,
+    'proxmox'
+>({
+    name: 'proxmox-shell',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'proxmox'
+    },
+    create: (node) => ({
+        pctExec: async (lxcId, command, options) => {
+            const fullCommand = `pct exec ${lxcId} -- ${command}`;
+            return node.exec(fullCommand);
+        },
+
+        logCommand: (type, command) => {
+            console.log(`[ProxmoxShell] [${type}] ${command}`);
+        }
+    })
+});
diff --git a/packages/client-impl/experiments/src/providers/proxmox-shell/types.ts b/packages/client-impl/experiments/src/providers/proxmox-shell/types.ts
new file mode 100644
index 0000000..09cc089
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/proxmox-shell/types.ts
@@ -0,0 +1,55 @@
+/**
+ * ProxmoxShell Provider Types
+ * 
+ * Type definitions for Proxmox shell operations (pct exec).
+ * This provider handles direct command execution in LXC containers.
+ * 
+ * **Note**: This is for shell commands only, NOT streaming or API operations.
+ * For API operations, see ProxmoxApiProvider.
+ * For streaming operations, see ProxmoxStreamingProvider (future).
+ */
+
+// ============================================================
+// DATA TYPES
+// ============================================================
+
+import { ExecOptions } from '@mset/client-api';
+
+/**
+ * Result of pct exec command.
+ */
+export interface PctExecResult {
+    /** Command output */
+    output: string;
+    /** Whether the command succeeded */
+    success: boolean;
+}
```

</details>

---

