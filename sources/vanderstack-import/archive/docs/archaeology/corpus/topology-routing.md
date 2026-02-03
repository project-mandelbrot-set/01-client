# Archaeology Review: topology-routing

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `topology-routing` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/topology-routing-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: topology-routing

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
5. **Focus on your domain**: Only analyze patterns relevant to `topology-routing`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `topology-routing`

```
a5ebfe8 archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine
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
6ad325a feat: complete network topology implementation (Phase 3-6)
98423c2 feat: implement network topology architecture (Phase 0-2, 5)
c7a1371 docs: revise network topology design for extensibility
26c37fc docs: expand network topology design with comprehensive file change list
741bdf0 docs: add network topology reachability design document
8b5c211 feat(context): auto-add platGrant when spawning via TopologyExtension
44cec69 docs(topology): add comprehensive README with graph patterns
9612fab refactor(fluent): unify mset and topology patterns
3ad05d6 feat(types): create @mset/types socket, migrate topology
4f02a8a feat(client-fluent): Wire up real execution with TopologyGraph
8c5e2ce feat(topology): add graph algorithms for infrastructure mapping
89a3155 docs: add Feature deep dives - topology and secrets
6265cd2 docs: add architecture section - @mset/client entry + package graph
9f10271 feat: implement extension patterns for prod-guard, secrets, and topology
c25b9da feat: Add @mset/secrets and @mset/topology core packages
08090ba feat(grants,context): Add topology and grant introspection
```

---

## Commit Details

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

### Commit: `6ad325a`

**Message**: feat: complete network topology implementation (Phase 3-6)

```
Author: Shadow Runner
Date: Mon Jan 5 13:01:26 2026 -0700

feat: complete network topology implementation (Phase 3-6)

Phase 3: @mset/provider-long-running
- Added TransferConnectivityCheck interface
- Added checkTransferConnectivity() using topology (no regex detection)
- Exported from index.ts

Phase 4: @mset/middleware-errors
- Added SSH_DIRECT_UNREACHABLE error pattern
- Pattern suggests topology configuration and checkTransferConnectivity()
- Generic guidance (no VPN-specific detection)

Phase 6: @mset/provider-tailscale
- Added module augmentation for NetworkTypes (tailscale)
- Added module augmentation for NetworkCapabilityRegistry
- Calls registerNetworkCapabilities() on module load
- Added @mset/topology as dependency

All 55 packages build successfully.


 .../provider-long-running/src/file-transfer.ts     | 86 ++++++++++++++++++++++
 .../providers/provider-long-running/src/index.ts   |  2 +
 packages/providers/provider-tailscale/package.json |  1 +
 packages/providers/provider-tailscale/src/types.ts | 52 ++++++++++++-
 packages/tooling/middleware-errors/src/enricher.ts | 26 +++++++
 pnpm-lock.yaml                                     |  3 +
 6 files changed, 169 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-long-running/src/file-transfer.ts b/packages/providers/provider-long-running/src/file-transfer.ts
index a3a23fb..39161d8 100644
--- a/packages/providers/provider-long-running/src/file-transfer.ts
+++ b/packages/providers/provider-long-running/src/file-transfer.ts
@@ -75,6 +75,92 @@ export interface TransferResult {
     method: TransferMethod;
 }
 
+/**
+ * Result of topology-aware connectivity check.
+ * Uses declared network topology instead of runtime detection.
+ */
+export interface TransferConnectivityCheck {
+    /** Can hosts SSH directly to each other? */
+    directSSH: boolean;
+
+    /** Can hosts reach TCP ports on each other? */
+    directTCP: boolean;
+
+    /** Is the network reliable for large transfers? */
+    reliableTransfer: boolean;
+
+    /** Recommended transfer method based on topology */
+    recommendedMethod: TransferMethod;
+
+    /** Warning if connectivity is limited */
+    warning?: string;
+
+    /** The shared network used (if any) */
+    network?: { name: string; type: string };
+}
+
+/**
+ * Check transfer connectivity using declared topology.
+ * 
+ * This function consults the topology's network configuration
+ * instead of attempting runtime detection (no IP regex, no SSH probes).
+ * 
+ * @example
+ * ```typescript
+ * import { buildReachabilityGraph } from '@mset/topology';
+ * 
+ * const reachability = buildReachabilityGraph(networkConfig);
+ * const check = checkTransferConnectivity(reachability, 'server-1', 'server-2');
+ * 
+ * if (!check.directSSH) {
+ *   console.log(check.warning);
+ *   // Use HTTP transfer instead
+ * }
+ * ```
+ */
+export function checkTransferConnectivity(
+    reachability: {
+        canDirectSSH(source: string, dest: string): boolean;
+        canDirectTCP(source: string, dest: string): boolean;
+        getConnectivity(source: string, dest: string): {
+            directSSH: boolean;
+            directTCP: boolean;
+            reliableTransfer: boolean;
+            recommendedMethod: string;
+            warning?: string;
+            network?: { name: string; type: string };
+        };
+    },
+    sourceHost: string,
+    destHost: string
+): TransferConnectivityCheck {
+    const connectivity = reachability.getConnectivity(sourceHost, destHost);
+
+    // Map the ReachabilityGraph's method to our TransferMethod type
+    let recommendedMethod: TransferMethod = 'auto';
+    switch (connectivity.recommendedMethod) {
+        case 'rsync':
+        case 'scp':
+            recommendedMethod = connectivity.recommendedMethod;
+            break;
+        case 'http':
+            recommendedMethod = 'http';
+            break;
+        default:
+            // 'controllerRelay' or unknown maps to 'http' as safest option
+            recommendedMethod = 'http';
+    }
+
+    return {
+        directSSH: connectivity.directSSH,
+        directTCP: connectivity.directTCP,
+        reliableTransfer: connectivity.reliableTransfer,
+        recommendedMethod,
+        warning: connectivity.warning,
+        network: connectivity.network,
+    };
+}
+
 /**
  * Detect the best transfer method based on context
  */
diff --git a/packages/providers/provider-long-running/src/index.ts b/packages/providers/provider-long-running/src/index.ts
index 287ea2c..c11cbe4 100644
--- a/packages/providers/provider-long-running/src/index.ts
+++ b/packages/providers/provider-long-running/src/index.ts
@@ -53,7 +53,9 @@ export {
     transferViaHttp,
     transferViaScp,
     transferViaRsync,
+    checkTransferConnectivity,
     type TransferFileOptions,
     type TransferResult,
     type TransferMethod,
+    type TransferConnectivityCheck,
 } from './file-transfer.js';
diff --git a/packages/providers/provider-tailscale/package.json b/packages/providers/provider-tailscale/package.json
index d56f57d..6fad6a0 100644
--- a/packages/providers/provider-tailscale/package.json
+++ b/packages/providers/provider-tailscale/package.json
@@ -25,6 +25,7 @@
         "@mset/context": "workspace:*",
         "@mset/contrib": "workspace:*",
         "@mset/provider-core": "workspace:*",
+        "@mset/topology": "workspace:*",
         "@mset/types": "workspace:*"
     },
     "devDependencies": {
diff --git a/packages/providers/provider-tailscale/src/types.ts b/packages/providers/provider-tailscale/src/types.ts
index adb5e18..629913f 100644
--- a/packages/providers/provider-tailscale/src/types.ts
+++ b/packages/providers/provider-tailscale/src/types.ts
@@ -1,9 +1,59 @@
 /**
  * Tailscale Provider Types
- * 
+ *
  * Type definitions for Tailscale VPN operations.
  */
 
+// =============================================================================
+// Network Type Augmentation
+// This demonstrates how providers extend NetworkTypes for topology reachability.
+// =============================================================================
+
+import { registerNetworkCapabilities } from '@mset/topology';
+
+/**
+ * Module augmentation for Tailscale network type.
+ *
+ * This is an EXAMPLE of how providers extend the NetworkTypes registry.
+ * Tailscale is NOT a core type - it's added by importing this provider.
+ */
+declare module '@mset/types' {
+    interface NetworkTypes {
+        /**
+         * Tailscale mesh network.
+         * May use DERP relay servers when direct paths are unavailable.
+         */
+        tailscale: {
+            /** Tailnet name (e.g., 'mycompany.ts.net') */
+            tailnet: string;
+            /** DERP region hint (optional) */
+            derpRegion?: string;
+        };
+    }
+
+    interface NetworkCapabilityRegistry {
+        /**
+         * Tailscale networks are conservatively marked as non-direct.
+         * DERP relay may be used, making large transfers unreliable.
+         */
+        tailscale: {
+            directSSH: false;
+            directTCP: false;
+            reliableTransfer: false;
+            latency: 'variable';
+        };
+    }
+}
+
+// Register Tailscale capabilities at runtime
+// This is called when the provider module is loaded
+registerNetworkCapabilities('tailscale', {
+    directSSH: false,
+    directTCP: false,
+    reliableTransfer: false,
+    latency: 'variable',
+});
+
 /**
  * A device/peer on the Tailscale network
  */
diff --git a/packages/tooling/middleware-errors/src/enricher.ts b/packages/tooling/middleware-errors/src/enricher.ts
index 1093e10..1634605 100644
--- a/packages/tooling/middleware-errors/src/enricher.ts
+++ b/packages/tooling/middleware-errors/src/enricher.ts
@@ -43,6 +43,7 @@ export const ERROR_PATTERNS = {
     SPAWN_NO_HANDLER: 'SPAWN_NO_HANDLER',
     // Network Patterns
     NETWORK_UNREACHABLE: 'NETWORK_UNREACHABLE',
+    SSH_DIRECT_UNREACHABLE: 'SSH_DIRECT_UNREACHABLE',
     DNS_RESOLUTION_FAILED: 'DNS_RESOLUTION_FAILED',
     // General Patterns
     COMMAND_NOT_FOUND: 'COMMAND_NOT_FOUND',
@@ -331,6 +332,31 @@ const builtInPatterns: ErrorPattern[] = [
             'In LXC, verify network mode: cat /etc/pve/lxc/<VMID>.conf | grep net',
         ],
     },
+    {
+        name: 'SSH_DIRECT_UNREACHABLE',
+        // More specific match: only when ssh/scp/rsync is in the error message
+        match: /(?:ssh|scp|rsync).*(?:Connection timed out|Connection refused)|(?:Connection timed out|Connection refused).*(?:ssh|scp|rsync)/i,
+        suggest: () => [
+            '🔴 Direct SSH connection failed between hosts',
+            '',
+            '💡 Check your network topology configuration:',
+            '   - Ensure both hosts are members of a shared network',
+            '   - Verify the network type has directSSH: true in topology',
+            '',
+            '📋 Solutions:',
+            '   1. Use transferViaHttp() if directSSH is unavailable',
+            '   2. Use checkTransferConnectivity() to auto-select method',
+            '   3. Add hosts to a network with direct connectivity',
+            '',
+            '💡 Example topology fix:',
+            '   networks: {',
+            '     "office-lan": {',
+            '       type: "lan",',
+            '       members: ["host-a", "host-b"],',
+            '     }',
+            '   }',
+        ],
+    },
     {
         name: 'DNS_RESOLUTION_FAILED',
         match: /Could not resolve host|Name or service not known|Temporary failure in name resolution/i,
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index f44cfc9..afef9bb 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -1033,6 +1033,9 @@ importers:
       '@mset/provider-core':
         specifier: workspace:*
         version: link:../../core/provider-core
+      '@mset/topology':
+        specifier: workspace:*
+        version: link:../../core/topology
       '@mset/types':
         specifier: workspace:*
         version: link:../../core/types
```

</details>

---

### Commit: `98423c2`

**Message**: feat: implement network topology architecture (Phase 0-2, 5)

```
Author: Shadow Runner
Date: Mon Jan 5 12:27:23 2026 -0700

feat: implement network topology architecture (Phase 0-2, 5)

Phase 0: @mset/types
- Added NetworkTypes interface (extensible via module augmentation)
- Added NetworkCapabilityRegistry with lan/vpn/public defaults
- Added NetworkType, NetworkParams, NetworkCapabilitiesFor type helpers

Phase 1: @mset/grants
- Added NetGrant<N> type for network requirements
- Added netGrant() factory function
- Added isNetGrant, getNetValue, getNetworkRequirements introspection
- Updated grantToString and hasGrantIn

Phase 2: @mset/topology
- Created network-config.ts (NetworkConfig, NetworkTopologyConfig)
- Created reachability.ts (ReachabilityGraph, buildReachabilityGraph)
- Added registerNetworkCapabilities for plugin extensibility
- Exported from index.ts

Phase 5: @mset/contrib
- Added netGrant, NetGrant to grant exports
- Added NetworkTypes, NetworkCapabilityRegistry to type exports

Clean break: No deprecation markers, follows existing module augmentation pattern.


 core                                           | Bin 11595776 -> 11902976 bytes
 packages/contrib/contrib/src/index.ts          |   8 +
 packages/core/grants/src/factories.ts          |  11 +
 packages/core/grants/src/index.ts              |   5 +
 packages/core/grants/src/info/index.ts         |   4 +-
 packages/core/grants/src/info/introspection.ts |  35 ++++
 packages/core/grants/src/types.ts              |  15 +-
 packages/core/topology/src/index.ts            |  29 ++-
 packages/core/topology/src/network-config.ts   |  77 +++++++
 packages/core/topology/src/reachability.ts     | 273 +++++++++++++++++++++++++
 packages/core/types/src/index.ts               | 123 +++++++++++
 11 files changed, 575 insertions(+), 5 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/core b/core
index 13d6667..5111eba 100644
Binary files a/core and b/core differ
diff --git a/packages/contrib/contrib/src/index.ts b/packages/contrib/contrib/src/index.ts
index a516c8d..4e4de62 100644
--- a/packages/contrib/contrib/src/index.ts
+++ b/packages/contrib/contrib/src/index.ts
@@ -70,6 +70,12 @@ export type {
     GrantType,
     ExecutionModes,
     ExecutionMode,
+    // Network types for topology reachability
+    NetworkTypes,
+    NetworkType,
+    NetworkParams,
+    NetworkCapabilities,
+    NetworkCapabilityRegistry,
 } from '@mset/types';
 
 export { DEFAULT_EXECUTION_MODE } from '@mset/types';
@@ -95,11 +101,13 @@ export {
     capGrant,
     envGrant,
     platGrant,
+    netGrant,
     type Grant,
     type SecGrant,
     type CapGrant,
     type EnvGrant,
     type PlatGrant,
+    type NetGrant,
 } from '@mset/grants';
 
 // =============================================================================
diff --git a/packages/core/grants/src/factories.ts b/packages/core/grants/src/factories.ts
index df42c43..74ed0c6 100644
--- a/packages/core/grants/src/factories.ts
+++ b/packages/core/grants/src/factories.ts
@@ -6,6 +6,7 @@ import type {
     StateGrant,
     ResourceGrant,
     EnvGrant,
+    NetGrant,
 } from './types.js';
 
 // We need access to the brand symbols for runtime creation
@@ -18,6 +19,7 @@ declare const __topo: unique symbol;
 declare const __state: unique symbol;
 declare const __resource: unique symbol;
 declare const __env: unique symbol;
+declare const __net: unique symbol;
 
 /**
  * Create a capability grant
@@ -75,3 +77,12 @@ export function envGrant<E extends string>(environment: E): EnvGrant<E> {
     return { [Symbol.for('__env')]: environment } as unknown as EnvGrant<E>;
 }
 
+/**
+ * Create a network grant
+ * Encodes network reachability requirements for provider operations.
+ * 
+ * @example netGrant('direct-ssh'), netGrant('direct-tcp'), netGrant('reliable-transfer')
+ */
+export function netGrant<N extends string>(requirement: N): NetGrant<N> {
+    return { [Symbol.for('__net')]: requirement } as unknown as NetGrant<N>;
+}
diff --git a/packages/core/grants/src/index.ts b/packages/core/grants/src/index.ts
index 5a16677..25481ff 100644
--- a/packages/core/grants/src/index.ts
+++ b/packages/core/grants/src/index.ts
@@ -19,6 +19,7 @@ export type {
     StateGrant,
     ResourceGrant,
     EnvGrant,
+    NetGrant,
 } from './types.js';
 
 // Type helpers
@@ -33,6 +34,7 @@ export {
     stateGrant,
     resourceGrant,
     envGrant,
+    netGrant,
 } from './factories.js';
 
 // Registry
@@ -55,6 +57,7 @@ export {
     isTopoGrant,
     isStateGrant,
     isResourceGrant,
+    isNetGrant,
     // Value extractors
     getCapValue,
     getSecValue,
@@ -62,6 +65,7 @@ export {
     getTopoValue,
     getStateValue,
     getResourceValue,
+    getNetValue,
     // High-level helpers
     getTopologyPath,
     isAtLocation,
@@ -70,6 +74,7 @@ export {
     getPlatforms,
     getResources,
     getStateKeys,
+    getNetworkRequirements,
     // Grant validation helpers
     grantToString,
     hasGrantIn,
diff --git a/packages/core/grants/src/info/index.ts b/packages/core/grants/src/info/index.ts
index 686acd9..d51c19c 100644
--- a/packages/core/grants/src/info/index.ts
+++ b/packages/core/grants/src/info/index.ts
@@ -17,6 +17,7 @@ export {
     isStateGrant,
     isResourceGrant,
     isEnvGrant,
+    isNetGrant,
     // Value extractors
     getCapValue,
     getSecValue,
@@ -25,6 +26,7 @@ export {
     getStateValue,
     getResourceValue,
     getEnvValue,
+    getNetValue,
     // High-level helpers
     getTopologyPath,
     isAtLocation,
@@ -34,9 +36,9 @@ export {
     getResources,
     getStateKeys,
     getEnvironments,
+    getNetworkRequirements,
     // Grant validation helpers
     grantToString,
     hasGrantIn,
     getMissingGrants,
 } from './introspection.js';
-
diff --git a/packages/core/grants/src/info/introspection.ts b/packages/core/grants/src/info/introspection.ts
index fcc5de1..c45bcde 100644
--- a/packages/core/grants/src/info/introspection.ts
+++ b/packages/core/grants/src/info/introspection.ts
@@ -15,6 +15,7 @@ const TOPO_SYMBOL = Symbol.for('__topo');
 const STATE_SYMBOL = Symbol.for('__state');
 const RESOURCE_SYMBOL = Symbol.for('__resource');
 const ENV_SYMBOL = Symbol.for('__env');
+const NET_SYMBOL = Symbol.for('__net');
 
 /**
  * Check if a grant is a capability grant
@@ -65,6 +66,13 @@ export function isEnvGrant(grant: Grant): boolean {
     return ENV_SYMBOL in (grant as object);
 }
 
+/**
+ * Check if a grant is a network grant
+ */
+export function isNetGrant(grant: Grant): boolean {
+    return NET_SYMBOL in (grant as object);
+}
+
 /**
  * Get the value of a capability grant
  */
@@ -121,6 +129,14 @@ export function getEnvValue(grant: Grant): string | undefined {
     return obj[ENV_SYMBOL];
 }
 
+/**
+ * Get the value of a network grant
+ */
+export function getNetValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[NET_SYMBOL];
+}
+
 // =============================================================================
 // High-Level Introspection
 // =============================================================================
@@ -214,6 +230,20 @@ export function getEnvironments(grants: readonly Grant[]): string[] {
         .filter((v): v is string => v !== undefined);
 }
 
+/**
+ * Get all network requirements from grants
+ * 
+ * @example
+ * getNetworkRequirements(ctx.grants)
+ * // ['direct-ssh', 'reliable-transfer']
+ */
+export function getNetworkRequirements(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isNetGrant)
+        .map(g => getNetValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
 // =============================================================================
 // Grant Validation Helpers
 // =============================================================================
@@ -233,6 +263,7 @@ export function grantToString(grant: Grant): string {
     if (isStateGrant(grant)) return `stateGrant('${getStateValue(grant)}')`;
     if (isResourceGrant(grant)) return `resourceGrant('${getResourceValue(grant)}')`;
     if (isEnvGrant(grant)) return `envGrant('${getEnvValue(grant)}')`;
+    if (isNetGrant(grant)) return `netGrant('${getNetValue(grant)}')`;
     return 'unknownGrant()';
 }
 
@@ -279,6 +310,10 @@ export function hasGrantIn(required: Grant, grants: readonly Grant[]): boolean {
         const value = getEnvValue(required);
         return getEnvironments(grants).includes(value!);
     }
+    if (isNetGrant(required)) {
+        const value = getNetValue(required);
+        return getNetworkRequirements(grants).includes(value!);
+    }
     return false;
 }
 
diff --git a/packages/core/grants/src/types.ts b/packages/core/grants/src/types.ts
index 909b4c2..bc09007 100644
--- a/packages/core/grants/src/types.ts
+++ b/packages/core/grants/src/types.ts
@@ -64,6 +64,17 @@ export type ResourceGrant<R extends string> = { readonly [__resource]: R };
  */
 export type EnvGrant<E extends string> = { readonly [__env]: E };
 
+// Network Grant
+declare const __net: unique symbol;
+
+/**
+ * Network Grant - Tracks network reachability requirements
+ * Used to express connectivity constraints between hosts in the topology.
+ * 
+ * @example NetGrant<'direct-ssh'> | NetGrant<'direct-tcp'> | NetGrant<'reliable-transfer'>
+ */
+export type NetGrant<N extends string> = { readonly [__net]: N };
+
 /**
  * Union of all grant types
  */
@@ -74,5 +85,5 @@ export type Grant =
     | TopoGrant<string>
     | StateGrant<string>
     | ResourceGrant<string>
-    | EnvGrant<string>;
-
+    | EnvGrant<string>
+    | NetGrant<string>;
diff --git a/packages/core/topology/src/index.ts b/packages/core/topology/src/index.ts
index 0a79dd6..2151abb 100644
--- a/packages/core/topology/src/index.ts
+++ b/packages/core/topology/src/index.ts
@@ -1,7 +1,8 @@
 /**
  * @mset/topology - Public API
- * 
- * Infrastructure topology graph with BFS pathfinding.
+ *
+ * Infrastructure topology graph with BFS pathfinding
+ * and network reachability analysis.
  */
 
 // Types
@@ -28,3 +29,27 @@ export {
     resetTopologyGraph,
     createTopologyGraph,
 } from './graph.js';
+
+// Network Configuration
+export type {
+    NetworkConfig,
+    NetworkTopologyConfig,
+} from './network-config.js';
+
+export {
+    getHostNetworks,
+    getSharedNetworks,
+} from './network-config.js';
+
+// Reachability
+export type {
+    ReachabilityGraph,
+    TransferSuggestion,
+    ConnectivityCheck,
+} from './reachability.js';
+
+export {
+    buildReachabilityGraph,
+    getNetworkCapabilities,
+    registerNetworkCapabilities,
+} from './reachability.js';
diff --git a/packages/core/topology/src/network-config.ts b/packages/core/topology/src/network-config.ts
new file mode 100644
index 0000000..5e0e7a9
--- /dev/null
+++ b/packages/core/topology/src/network-config.ts
@@ -0,0 +1,77 @@
+/**
+ * Network Configuration for Topology
+ *
+ * Defines network segments and how they connect hosts.
+ * Uses NetworkType and NetworkCapabilities from @mset/types.
+ */
+
+import type { NetworkType, NetworkParams } from '@mset/types';
+
+/**
+ * Configuration for a network segment in the topology.
+ * Each network has a type (from NetworkTypes registry) and members.
+ */
+export interface NetworkConfig<T extends NetworkType = NetworkType> {
+    /** Type-safe network type from NetworkTypes registry */
+    type: T;
+
+    /** Network-specific parameters from NetworkTypes */
+    params?: NetworkParams<T>;
+
+    /** Hosts that are members of this network */
+    members: string[];
+
+    /** Human-readable description for error messages */
+    description?: string;
+}
+
+/**
+ * Extended topology configuration with network segments.
+ */
+export interface NetworkTopologyConfig {
+    /**
+     * Named network segments.
+     * Each network has a type and list of member hosts.
+     *
+     * @example
+     * networks: {
+     *   'office-lan': {
+     *     type: 'lan',
+     *     params: { subnet: '192.168.1.0/24' },
+     *     members: ['server1', 'server2'],
+     *   },
+     * }
+     */
+    networks: Record<string, NetworkConfig>;
+}
+
+/**
+ * Get the networks that contain a specific host
+ */
+export function getHostNetworks(
+    config: NetworkTopologyConfig,
+    hostId: string
+): Array<{ name: string; config: NetworkConfig }> {
+    return Object.entries(config.networks)
+        .filter(([, net]) => net.members.includes(hostId))
+        .map(([name, config]) => ({ name, config }));
+}
+
+/**
+ * Find shared networks between two hosts
+ */
+export function getSharedNetworks(
+    config: NetworkTopologyConfig,
+    hostA: string,
+    hostB: string
+): Array<{ name: string; config: NetworkConfig }> {
+    const networksA = new Set(
+        Object.entries(config.networks)
+            .filter(([, net]) => net.members.includes(hostA))
+            .map(([name]) => name)
+    );
+
+    return Object.entries(config.networks)
+        .filter(([name, net]) => networksA.has(name) && net.members.includes(hostB))
+        .map(([name, config]) => ({ name, config }));
+}
diff --git a/packages/core/topology/src/reachability.ts b/packages/core/topology/src/reachability.ts
new file mode 100644
index 0000000..90f2d83
--- /dev/null
+++ b/packages/core/topology/src/reachability.ts
@@ -0,0 +1,273 @@
+/**
+ * Reachability Graph
+ *
+ * Computes inter-host connectivity from network topology configuration.
+ * Uses the NetworkCapabilityRegistry to determine what operations are
+ * available between hosts on different network types.
+ */
+
+import type { NetworkType, NetworkCapabilities, NetworkCapabilityRegistry } from '@mset/types';
+import type { NetworkConfig, NetworkTopologyConfig } from './network-config.js';
+import { getSharedNetworks } from './network-config.js';
+
+/**
+ * Transfer method suggestion with reasoning.
+ */
+export interface TransferSuggestion {
+    /** Recommended transfer method */
+    method: 'rsync' | 'scp' | 'http' | 'controllerRelay';
+
+    /** Human-readable reason for this recommendation */
+    reason: string;
+
+    /** Warning if the transfer may be unreliable */
+    warning?: string;
+}
+
+/**
+ * Result of a connectivity check between two hosts.
+ */
+export interface ConnectivityCheck {
+    /** Can hosts SSH directly to each other? */
+    directSSH: boolean;
+
+    /** Can hosts reach TCP ports on each other? */
+    directTCP: boolean;
+
+    /** Is the network reliable for large transfers? */
+    reliableTransfer: boolean;
+
+    /** Recommended transfer method */
+    recommendedMethod: 'rsync' | 'scp' | 'http' | 'controllerRelay';
+
+    /** Warning message if connectivity is limited */
+    warning?: string;
+
+    /** The network used for this connection (if any) */
+    network?: { name: string; type: NetworkType };
+}
+
+/**
+ * Default capabilities for known network types.
+ * These match the NetworkCapabilityRegistry in @mset/types.
+ */
+const DEFAULT_CAPABILITIES: Record<string, NetworkCapabilities> = {
+    lan: { directSSH: true, directTCP: true, reliableTransfer: true, latency: 'low' },
+    vpn: { directSSH: false, directTCP: false, reliableTransfer: false, latency: 'variable' },
+    public: { directSSH: false, directTCP: false, reliableTransfer: false, latency: 'variable' },
+};
+
+/**
+ * Plugin-registered network capabilities.
+ * Providers can register their network type capabilities here.
+ */
+const registeredCapabilities = new Map<string, NetworkCapabilities>();
+
+/**
+ * Register capabilities for a custom network type.
+ * Call this when loading a network provider.
+ *
+ * @example
+ * registerNetworkCapabilities('tailscale', {
+ *   directSSH: false,
+ *   directTCP: false,
+ *   reliableTransfer: false,
+ *   latency: 'variable',
+ * });
+ */
+export function registerNetworkCapabilities(
+    networkType: string,
+    capabilities: NetworkCapabilities
+): void {
+    registeredCapabilities.set(networkType, capabilities);
+}
+
+/**
+ * Get capabilities for a network type.
+ * Checks registered capabilities first, then falls back to defaults.
+ */
+export function getNetworkCapabilities(networkType: string): NetworkCapabilities {
+    // Check plugin-registered capabilities first
+    const registered = registeredCapabilities.get(networkType);
+    if (registered) return registered;
+
+    // Check default capabilities
+    const defaults = DEFAULT_CAPABILITIES[networkType];
+    if (defaults) return defaults;
+
+    // Unknown network type - conservative defaults
+    return {
+        directSSH: false,
+        directTCP: false,
+        reliableTransfer: false,
+        latency: 'variable',
+    };
+}
+
+/**
+ * Interface for querying network reachability between hosts.
+ */
+export interface ReachabilityGraph {
+    /**
+     * Check if source can directly SSH to dest
+     */
+    canDirectSSH(source: string, dest: string): boolean;
+
```

</details>

---

### Commit: `c7a1371`

**Message**: docs: revise network topology design for extensibility

```
Author: Shadow Runner
Date: Mon Jan 5 12:12:35 2026 -0700

docs: revise network topology design for extensibility

Key changes from user feedback:
- NetworkTypes/NetworkCapabilityRegistry as extensible registries
  (follows existing pattern for NodeTypes, ConnectionMethods, etc.)
- Tailscale moved from core type to example plugin demonstrating extensibility
- Pre-flight checks use declared topology, NOT runtime IP detection
- Removed all regex-based Tailscale detection (100.x.x.x pattern)
- Error patterns are generic, guide users to topology config

Package impact:
- @mset/types: NetworkTypes + NetworkCapabilityRegistry interfaces
- @mset/grants: NetGrant as 8th grant type
- @mset/topology: ReachabilityGraph from declared networks
- @mset/provider-tailscale: Example module augmentation
- @mset/provider-long-running: Topology-aware connectivity checks
- @mset/middleware-errors: Generic network error patterns
- @mset/contrib: New exports

Design principle: 'For Python dev: just works. For enterprise: deep customization.'


 .../17-network-topology-reachability-design.md     | 463 ++++++++++++++-------
 1 file changed, 301 insertions(+), 162 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
index a19e026..d2e55c6 100644
--- a/docs/research/17-network-topology-reachability-design.md
+++ b/docs/research/17-network-topology-reachability-design.md
@@ -103,165 +103,261 @@ From the K3s Homelab Implementation Journey:
 
 ## Design Proposal
 
-### 1. Network Segments in Topology
+### Core Principle: Extensibility via Module Augmentation
 
-Extend the topology schema to include network definitions:
+> **The same pattern used for `NodeTypes`, `ConnectionMethods`, and `AuditEvents` applies to network topology.**
+
+Following the existing `@mset/types` architecture, network types are defined as empty interfaces that plugins augment. Tailscale is an *example* demonstrating extensibility, not a core type.
+
+**For the Python Developer**: Just works out of the box with sensible defaults.
+
+**For the Enterprise Customer**: Deep customization via module augmentation.
+
+---
+
+### 1. NetworkTypes in @mset/types (Extensible Registry)
+
+Add to `@mset/types` following the existing pattern:
 
 ```typescript
-interface TopologySchema {
-    // Existing
-    hosts: Record<string, HostConfig>;
+// packages/core/types/src/index.ts
+
+/**
+ * Registry of network types for topology reachability.
+ * Plugins augment this interface to add proprietary VPN types.
+ * 
+ * @example
+ * // Plugin augmentation for enterprise VPN
+ * declare module '@mset/types' {
+ *     interface NetworkTypes {
+ *         'aws-transit-gateway': { 
+ *             transitGatewayId: string;
+ *             attachmentIds: string[];
+ *         };
+ *         'cloudflare-tunnel': {
+ *             tunnelId: string;
+ *         };
+ *     }
+ * }
+ */
+export interface NetworkTypes {
+    /** Local area network - direct connectivity */
+    lan: { subnet?: string };
     
-    // NEW: Network segments
-    networks: Record<string, NetworkConfig>;
+    /** Generic VPN - may or may not have direct connectivity */
+    vpn: { directConnectivity: boolean };
     
-    // NEW: Host network membership
-    hostNetworks: Record<string, string[]>;
+    /** Public internet - no inherent trust or direct paths */
+    public: {};
 }
 
-interface NetworkConfig {
-    /** Network type for context-aware suggestions */
-    type: 'lan' | 'tailscale' | 'wireguard' | 'vpn' | 'public';
-    
-    /** IP subnet for this network (optional) */
-    subnet?: string;
-    
-    /** Hosts that are members of this network */
-    members: string[];
-    
-    /** Can hosts on this network directly SSH to each other? */
+/** Union of all registered network types */
+export type NetworkType = keyof NetworkTypes;
+
+/** Get params for a specific network type */
+export type NetworkParams<N extends NetworkType> = NetworkTypes[N];
+
+/**
+ * Registry of network connectivity capabilities.
+ * Defines what operations each network type supports.
+ */
+export interface NetworkCapabilities {
+    /** Can hosts on this network type SSH directly to each other? */
     directSSH: boolean;
     
-    /** Can hosts on this network reach TCP ports on each other? */
+    /** Can hosts reach TCP ports on each other? */
     directTCP: boolean;
     
-    /** Description for error messages */
-    description?: string;
+    /** Is this network type suitable for large file transfers? */
+    reliableTransfer: boolean;
+    
+    /** Estimated latency characteristics */
+    latency: 'low' | 'medium' | 'high' | 'variable';
+}
+
+/**
+ * Registry mapping network types to their capabilities.
+ * Plugins augment to define their network type's capabilities.
+ */
+export interface NetworkCapabilityRegistry {
+    lan: { directSSH: true; directTCP: true; reliableTransfer: true; latency: 'low' };
+    vpn: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
+    public: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
+}
+```
+
+### 2. Tailscale as Example Plugin (Not Core)
+
+Tailscale demonstrates extensibility - it's NOT baked into core:
+
+```typescript
+// packages/providers/provider-tailscale/src/types.ts
+
+/**
+ * Module augmentation for Tailscale network type
+ */
+declare module '@mset/types' {
+    interface NetworkTypes {
+        tailscale: {
+            /** Tailnet name (e.g., 'mycompany.ts.net') */
+            tailnet: string;
+            /** DERP region for relayed connections */
+            derpRegion?: string;
+        };
+    }
+    
+    interface NetworkCapabilityRegistry {
+        tailscale: { 
+            // Tailscale may not have direct paths (DERP relay)
+            directSSH: false;  
+            directTCP: false;
+            reliableTransfer: false;  // Relay can be slow/unreliable
+            latency: 'variable';
+        };
+    }
 }
 ```
 
-**Example configuration**:
+**Other VPN examples** (would be in their own provider packages):
 
 ```typescript
+// @mset/provider-wireguard (hypothetical)
+declare module '@mset/types' {
+    interface NetworkTypes {
+        wireguard: { interfaceName: string; publicKey?: string };
+    }
+    interface NetworkCapabilityRegistry {
+        wireguard: { directSSH: true; directTCP: true; reliableTransfer: true; latency: 'low' };
+    }
+}
+
+// @mset/provider-cloudflare (hypothetical)  
+declare module '@mset/types' {
+    interface NetworkTypes {
+        'cloudflare-tunnel': { tunnelId: string; accountId: string };
+    }
+    interface NetworkCapabilityRegistry {
+        'cloudflare-tunnel': { directSSH: false; directTCP: true; reliableTransfer: true; latency: 'medium' };
+    }
+}
+```
+
+### 3. Topology Schema with Network Declarations
+
+The topology declares networks and their types - **no runtime detection needed**:
+
+```typescript
+// At configuration time, not runtime
 const topology = {
-    hosts: {
-        'server-1': { ssh: { host: 'server-1.homelab.example' } },
-        'server-2': { ssh: { host: 'server-2.homelab.example' } },
-        'server-3': { ssh: { host: 'server-3.homelab.example' } },
-    },
+    hosts: { ... },
     
+    // Networks are DECLARED, not detected
     networks: {
-        'lan-192': {
-            type: 'lan',
+        'office-lan': {
+            type: 'lan',  // From NetworkTypes registry
             subnet: '192.168.1.0/24',
             members: ['server-1', 'server-2', 'server-3'],
-            directSSH: true,
-            directTCP: true,
         },
-        'tailnet-prod': {
-            type: 'tailscale',
-            members: ['server-1', 'server-2', 'server-3', 'controller'],
-            directSSH: false,  // Relayed via DERP, not reliable for rsync
-            directTCP: false,
-            description: 'Tailscale mesh - connectivity via DERP relay',
+        'home-tailnet': {
+            type: 'tailscale',  // From provider-tailscale augmentation
+            tailnet: 'example.ts.net',
+            members: ['server-1', 'server-2', 'controller'],
         },
     },
-    
-    hostNetworks: {
-        'controller': ['tailnet-prod'],
-        'server-1': ['lan-192', 'tailnet-prod'],
-        'server-2': ['lan-192', 'tailnet-prod'],
-        'server-3': ['lan-192', 'tailnet-prod'],
-    },
 };
 ```
 
-### 2. Network Grants
+### 4. Pre-Flight Checks Use Declared Topology (No Regex)
 
-Add network-related grants alongside existing platform and capability grants:
+The pre-flight check consults the **declared topology**, not runtime IP detection:
 
 ```typescript
-// packages/core/grants/src/network.ts
+// WRONG: Runtime regex detection (leaks implementation detail)
+const isTailscale = /^100\.\d+\.\d+\.\d+$/.test(destIp);
 
-export const netGrant = (requirement: NetworkRequirement) => ({
-    type: 'network' as const,
-    requirement,
-});
+// RIGHT: Consult topology declaration
+const network = topology.getNetworkBetween(sourceHost, destHost);
+const capabilities = getNetworkCapabilities(network.type);
 
-type NetworkRequirement =
-    | 'direct-ssh'        // Source can SSH directly to dest
-    | 'direct-tcp'        // Source can reach TCP ports on dest
-    | 'controller-proxy'  // Can route through controller machine
-    | 'same-network'      // Hosts are on the same network segment
-    | 'any';              // Any connectivity path exists
-```
-
-**Usage in providers**:
-
-```typescript
-const transferMethods = {
-    rsync: {
-        name: 'rsync',
-        requires: netGrant('direct-ssh'),
-        description: 'Direct SSH required between source and destination',
-    },
-    scp: {
-        name: 'scp', 
-        requires: netGrant('direct-ssh'),
-        description: 'Direct SSH required between source and destination',
-    },
-    http: {
-        name: 'http',
-        requires: netGrant('direct-tcp'),
-        description: 'TCP connectivity from dest to source required',
-    },
-    controllerRelay: {
-        name: 'controllerRelay',
-        requires: netGrant('controller-proxy'),
-        description: 'Routes data through controller machine',
-    },
-};
+if (!capabilities.directSSH) {
+    console.log(`ℹ️ Network "${network.name}" (${network.type}) does not support direct SSH`);
+    console.log(`   Using HTTP transfer instead`);
+    return transferViaHttp(...);
+}
 ```
 
-### 3. Reachability Graph (Computed)
+### 5. Network Grants from Topology
 
-Generate a reachability graph from topology at initialization:
+The grant system queries the topology for network capabilities:
 
 ```typescript
-interface ReachabilityGraph {
-    canDirectSSH(source: string, dest: string): boolean;
-    canDirectTCP(source: string, dest: string): boolean;
-    hasAnyPath(source: string, dest: string): boolean;
-    suggestTransferMethod(source: string, dest: string): TransferMethodSuggestion;
-    explainFailure(source: string, dest: string, method: string): string;
+// Provider declares network requirements
+const RsyncProvider = defineProvider('rsync')
+    .requires(netGrant('direct-ssh'))  // Requires direct SSH capability
+    .withReal((ctx) => { ... });
+
+// At runtime, grant resolution checks topology
+function resolveNetGrant(requirement: NetworkRequirement, ctx: Context): boolean {
+    const sourceHost = ctx.currentHost;
+    const destHost = ctx.targetHost;
+    
+    // Find shared network between hosts
+    const network = ctx.topology.getNetworkBetween(sourceHost, destHost);
+    if (!network) return false;
+    
+    // Get capabilities from registry (type-safe lookup)
+    const caps = getNetworkCapabilities(network.type);
+    
+    switch (requirement) {
+        case 'direct-ssh': return caps.directSSH;
+        case 'direct-tcp': return caps.directTCP;
+        case 'reliable-transfer': return caps.reliableTransfer;
+        default: return false;
+    }
 }
 ```
 
-### 4. Pre-Flight Connectivity Checks
+### 6. Extensibility for Enterprise (AWS, Azure, GCP)
 
-Before long-running operations, validate connectivity:
+An enterprise customer adds their proprietary network types:
 
 ```typescript
-async function checkConnectivity(
-    execOnSource: ExecFn,
-    destIp: string
-): Promise<ConnectivityCheck> {
-    const sshTest = await execOnSource(
-        `timeout 5 ssh -o BatchMode=yes ${destIp} "echo OK" 2>&1`
-    );
-    
-    const directSSH = sshTest.output?.includes('OK') ?? false;
-    const isTailscale = /^100\.\d+\.\d+\.\d+$/.test(destIp);
+// @acme/mset-aws-network (customer package)
+declare module '@mset/types' {
+    interface NetworkTypes {
+        'aws-vpc-peering': {
+            vpcId: string;
+            peeringConnectionId: string;
+        };
+        'aws-transit-gateway': {
+            transitGatewayId: string;
+        };
+        'aws-privatelink': {
+            endpointId: string;
+        };
+    }
     
-    return {
-        directSSH,
-        warning: isTailscale && !directSSH 
-            ? 'Tailscale IP - may be relay-only. Consider HTTP transfer.'
-            : undefined,
-        recommendedMethod: directSSH ? 'rsync' : 'http',
-    };
+    interface NetworkCapabilityRegistry {
+        'aws-vpc-peering': { 
+            directSSH: true; 
+            directTCP: true; 
+            reliableTransfer: true; 
+            latency: 'low' 
+        };
+        'aws-transit-gateway': { 
+            directSSH: true; 
+            directTCP: true; 
+            reliableTransfer: true; 
+            latency: 'low' 
+        };
+        'aws-privatelink': { 
+            directSSH: false;  // PrivateLink is for specific services
+            directTCP: true; 
+            reliableTransfer: true; 
+            latency: 'low' 
+        };
+    }
 }
-```
 
 ---
 
@@ -273,12 +369,13 @@ async function checkConnectivity(
 
 | Package | Impact Level | Files Changed |
 |---------|--------------|---------------|
+| `@mset/types` | **HIGH** | 1 file (NetworkTypes registry) |
 | `@mset/grants` | **HIGH** | 5 files (new grant type) |
-| `@mset/topology` | **HIGH** | 3 files (new schema) |
+| `@mset/topology` | **HIGH** | 4 files (new schema, reachability) |
 | `@mset/contrib` | **MEDIUM** | 1 file (new exports) |
-| `@mset/provider-long-running` | **MEDIUM** | 2 files (pre-flight checks) |
-| `@mset/middleware-errors` | **LOW** | 1 file (new patterns) |
-| `@mset/client-fluent` | **LOW** | 1 file (context tracking) |
+| `@mset/provider-long-running` | **MEDIUM** | 2 files (topology-aware checks) |
+| `@mset/provider-tailscale` | **LOW** | 1 file (example augmentation) |
+| `@mset/middleware-errors` | **LOW** | 1 file (generic patterns) |
 
 ---
 
@@ -399,16 +496,38 @@ Export new network grant APIs.
 
 ### Phase 2: Topology Extension
 
-#### [NEW] `packages/core/topology/src/network-config.ts`
-New file defining network segment configuration.
+#### [NEW] Phase 0: Type Socket Extension
+
+#### [MODIFY] `packages/core/types/src/index.ts`
+Add NetworkTypes and NetworkCapabilityRegistry interfaces.
 
 ```typescript
-/**
- * Network Configuration for Topology
- */
+// Following existing pattern for NodeTypes, ConnectionMethods, etc.
+export interface NetworkTypes {
+    lan: { subnet?: string };
+    vpn: { directConnectivity: boolean };
+    public: {};
+}
+
+export type NetworkType = keyof NetworkTypes;
+export type NetworkParams<N extends NetworkType> = NetworkTypes[N];
+
+export interface NetworkCapabilityRegistry {
+    lan: { directSSH: true; directTCP: true; reliableTransfer: true; latency: 'low' };
+    vpn: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
+    public: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
+}
+```
+
+---
+
+### Phase 2: Topology Extension
+
+#### [NEW] `packages/core/topology/src/network-config.ts`
+Network segment configuration using types from @mset/types.
 
-/** Network segment types */
-export type NetworkType = 'lan' | 'tailscale' | 'wireguard' | 'vpn' | 'public';
+```typescript
+import type { NetworkType, NetworkParams } from '@mset/types';
 
 /** Network segment configuration */
 export interface NetworkConfig {
@@ -545,31 +664,35 @@ Add pre-flight connectivity checks and network-aware method selection.
 +}
 +
 +/**
-+ * Check connectivity before starting transfer
++ * Check connectivity using declared topology (no runtime detection)
 + */
-+export async function checkConnectivity(
-+    execOnSource: (cmd: string) => Promise<ExecutorResult>,
-+    destIp: string,
-+    timeoutSec = 5
-+): Promise<ConnectivityCheck> {
-+    const sshTest = await execOnSource(
-+        `timeout ${timeoutSec} ssh -o BatchMode=yes -o ConnectTimeout=${timeoutSec} ${destIp} "echo OK" 2>&1`
-+    );
-+    
-+    const directSSH = sshTest.output?.includes('OK') ?? false;
-+    const isTailscale = /^100\.\d+\.\d+\.\d+$/.test(destIp);
++export function checkConnectivity(
++    topology: TopologyGraph,
++    sourceHost: string,
++    destHost: string
++): ConnectivityCheck {
++    // Consult topology declaration - no regex or IP sniffing
++    const network = topology.getNetworkBetween(sourceHost, destHost);
 +    
-+    let warning: string | undefined;
-+    if (isTailscale && !directSSH) {
-+        warning = 'Tailscale IP detected but direct SSH timed out. ' +
-+                  'Hosts may be relay-only. Using HTTP transfer.';
++    if (!network) {
++        return {
++            directSSH: false,
++            directTCP: false,
++            recommendedMethod: 'controllerRelay',
++            warning: 'No shared network found between hosts',
++        };
 +    }
 +    
++    // Get capabilities from NetworkCapabilityRegistry (type-safe)
++    const caps = getNetworkCapabilities(network.type);
++    
 +    return {
-+        directSSH,
-+        directTCP: directSSH,
-+        recommendedMethod: directSSH ? 'rsync' : 'http',
-+        warning,
++        directSSH: caps.directSSH,
++        directTCP: caps.directTCP,
++        recommendedMethod: caps.directSSH ? 'rsync' : caps.directTCP ? 'http' : 'controllerRelay',
++        warning: !caps.reliableTransfer 
++            ? `Network "${network.name}" (${network.type}) may not be reliable for large transfers`
++            : undefined,
 +    };
 +}
 
```

</details>

---

### Commit: `26c37fc`

**Message**: docs: expand network topology design with comprehensive file change list

```
Author: Shadow Runner
Date: Mon Jan 5 11:52:45 2026 -0700

docs: expand network topology design with comprehensive file change list

Clean break migration scope:
- 6 packages impacted (grants, topology, contrib, provider-long-running,
  middleware-errors, client-fluent)
- 17 files to be modified/created
- NetGrant as 8th grant type
- ReachabilityGraph for network connectivity modeling
- Pre-flight connectivity checks for transfers
- Tailscale-aware error patterns

Phase 1: Grant system extension (5 files)
Phase 2: Topology extension (5 files)
Phase 3: Provider integration (2 files)
Phase 4: Error guidance (1 file)
Phase 5: Contrib facade (1 file)
Phase 6: Documentation & tests (3 files)


 .../17-network-topology-reachability-design.md     | 457 +++++++++++++++++++--
 1 file changed, 432 insertions(+), 25 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
index 3b6657f..a19e026 100644
--- a/docs/research/17-network-topology-reachability-design.md
+++ b/docs/research/17-network-topology-reachability-design.md
@@ -265,42 +265,449 @@ async function checkConnectivity(
 
 ---
 
-## Implementation Phases
+## Clean Break Migration Scope
 
-### Phase 1: Foundation (3-4 days)
+> **Design Decision**: This migration is implemented as a **clean break** with no deprecation markers. New developers should see only the new pattern.
 
-| Task | Package | Priority |
-|------|---------|----------|
-| Add `networks` to topology schema | `@mset/topology` | P0 |
-| Add `netGrant()` function | `@mset/grants` | P0 |
-| Build `ReachabilityGraph` | `@mset/topology` | P0 |
-| Add network error patterns | `@mset/middleware-errors` | P0 |
+### Package Impact Summary
 
-### Phase 2: Provider Integration (2-3 days)
+| Package | Impact Level | Files Changed |
+|---------|--------------|---------------|
+| `@mset/grants` | **HIGH** | 5 files (new grant type) |
+| `@mset/topology` | **HIGH** | 3 files (new schema) |
+| `@mset/contrib` | **MEDIUM** | 1 file (new exports) |
+| `@mset/provider-long-running` | **MEDIUM** | 2 files (pre-flight checks) |
+| `@mset/middleware-errors` | **LOW** | 1 file (new patterns) |
+| `@mset/client-fluent` | **LOW** | 1 file (context tracking) |
 
-| Task | Package | Priority |
-|------|---------|----------|
-| Add pre-flight checks to `transferFile` | `@mset/provider-long-running` | P1 |
-| Add network requirements to transfer methods | `@mset/provider-long-running` | P1 |
-| Auto-select based on reachability | `@mset/provider-long-running` | P1 |
+---
+
+## File Change List
+
+### Phase 1: Grant System Extension
+
+#### [NEW] `packages/core/grants/src/network.ts`
+New file defining network grant types and requirements.
+
+```typescript
+/**
+ * Network Topology Grants
+ * 
+ * Grants that encode network reachability requirements.
+ */
+
+/** Network requirement types */
+export type NetworkRequirement =
+    | 'direct-ssh'        // Source can SSH directly to dest
+    | 'direct-tcp'        // Source can reach TCP ports on dest
+    | 'controller-proxy'  // Can route through controller machine
+    | 'same-network'      // Hosts are on the same network segment
+    | 'any';              // Any connectivity path exists
+
+declare const __net: unique symbol;
+
+/** Network grant type */
+export type NetGrant<N extends NetworkRequirement> = { readonly [__net]: N };
+
+/** Create a network grant */
+export function netGrant<N extends NetworkRequirement>(requirement: N): NetGrant<N>;
+```
+
+#### [MODIFY] `packages/core/grants/src/types.ts`
+Add `NetGrant` to the union type.
+
+```diff
++declare const __net: unique symbol;
++
++/**
++ * Network Grant - Tracks network reachability requirements
++ * @example NetGrant<'direct-ssh'> | NetGrant<'controller-proxy'>
++ */
++export type NetGrant<N extends string> = { readonly [__net]: N };
++
+ export type Grant =
+     | CapGrant<string>
+     | SecGrant<string>
+     | PlatGrant<string>
+     | TopoGrant<string>
+     | StateGrant<string>
+     | ResourceGrant<string>
+-    | EnvGrant<string>;
++    | EnvGrant<string>
++    | NetGrant<string>;
+```
+
+#### [MODIFY] `packages/core/grants/src/factories.ts`
+Add `netGrant` factory function.
+
+```diff
++declare const __net: unique symbol;
++
++/**
++ * Create a network grant
++ * @example netGrant('direct-ssh'), netGrant('controller-proxy')
++ */
++export function netGrant<N extends string>(requirement: N): NetGrant<N> {
++    return { [Symbol.for('__net')]: requirement } as unknown as NetGrant<N>;
++}
+```
+
+#### [MODIFY] `packages/core/grants/src/info/introspection.ts`
+Add network grant introspection functions.
+
+```diff
++const NET_SYMBOL = Symbol.for('__net');
++
++export function isNetGrant(grant: Grant): boolean {
++    return NET_SYMBOL in (grant as object);
++}
++
++export function getNetValue(grant: Grant): string | undefined {
++    const obj = grant as Record<symbol, string>;
++    return obj[NET_SYMBOL];
++}
++
++export function getNetworkRequirements(grants: readonly Grant[]): string[] {
++    return grants
++        .filter(isNetGrant)
++        .map(g => getNetValue(g))
++        .filter((v): v is string => v !== undefined);
++}
+```
+
+Also update `grantToString` and `hasGrantIn` to handle `NetGrant`.
+
+#### [MODIFY] `packages/core/grants/src/index.ts`
+Export new network grant APIs.
+
+```diff
+ export {
+     capGrant,
+     secGrant,
+     platGrant,
+     topoGrant,
+     stateGrant,
+     resourceGrant,
+     envGrant,
++    netGrant,
+ } from './factories.js';
 
-### Phase 3: Type Safety (3-4 days)
++export type { NetGrant } from './types.js';
+```
+
+---
+
+### Phase 2: Topology Extension
+
+#### [NEW] `packages/core/topology/src/network-config.ts`
+New file defining network segment configuration.
+
+```typescript
+/**
+ * Network Configuration for Topology
+ */
+
+/** Network segment types */
+export type NetworkType = 'lan' | 'tailscale' | 'wireguard' | 'vpn' | 'public';
+
+/** Network segment configuration */
+export interface NetworkConfig {
+    type: NetworkType;
+    subnet?: string;
+    members: string[];
+    directSSH: boolean;
+    directTCP: boolean;
+    description?: string;
+}
+
+/** Extended topology with networks */
+export interface NetworkTopologyConfig {
+    networks: Record<string, NetworkConfig>;
+    hostNetworks: Record<string, string[]>;
+}
+```
+
+#### [NEW] `packages/core/topology/src/reachability.ts`
+New file implementing the ReachabilityGraph.
 
-| Task | Package | Priority |
-|------|---------|----------|
-| Track network context in chain builder | `@mset/client-fluent` | P2 |
-| Add compile-time constraints | `@mset/client-fluent` | P2 |
-| Integration tests | `@mset/client-fluent` | P2 |
+```typescript
+/**
+ * Reachability Graph
+ * 
+ * Computes inter-host connectivity from network topology configuration.
+ */
+
+export interface ReachabilityGraph {
+    canDirectSSH(source: string, dest: string): boolean;
+    canDirectTCP(source: string, dest: string): boolean;
+    hasAnyPath(source: string, dest: string): boolean;
+    suggestTransferMethod(source: string, dest: string): TransferSuggestion;
+    explainFailure(source: string, dest: string, method: string): string;
+}
+
+export interface TransferSuggestion {
+    method: 'rsync' | 'scp' | 'http' | 'controllerRelay';
+    reason: string;
+    warning?: string;
+}
+
+export function buildReachabilityGraph(config: NetworkTopologyConfig): ReachabilityGraph;
+```
+
+#### [MODIFY] `packages/core/topology/src/types.ts`
+Add network types to topology schema.
+
+```diff
++import type { NetworkConfig, NetworkTopologyConfig } from './network-config.js';
++
++export type { NetworkConfig, NetworkType, NetworkTopologyConfig } from './network-config.js';
++
+ export interface TopologyConfig {
+     nodes: Array<{ ... }>;
+     edges: Array<{ ... }>;
++    /** Network segments - enables reachability computation */
++    networks?: Record<string, NetworkConfig>;
++    /** Host-to-network membership mapping */
++    hostNetworks?: Record<string, string[]>;
+ }
+```
+
+#### [MODIFY] `packages/core/topology/src/graph.ts`
+Extend TopologyGraph with reachability methods.
+
+```diff
++import { buildReachabilityGraph, type ReachabilityGraph } from './reachability.js';
++
+ export class TopologyGraph {
+     private nodes: Map<string, GraphNode> = new Map();
+     private edges: Map<string, GraphEdge[]> = new Map();
+     private pathCache: Map<string, GraphPath | null> = new Map();
++    private reachability: ReachabilityGraph | null = null;
++
++    /**
++     * Check if source can directly SSH to dest
++     */
++    canDirectSSH(source: string, dest: string): boolean {
++        if (!this.reachability) return true; // Assume yes if no network config
++        return this.reachability.canDirectSSH(source, dest);
++    }
++
++    /**
++     * Get suggested transfer method for host pair
++     */
++    suggestTransferMethod(source: string, dest: string): TransferSuggestion {
++        if (!this.reachability) return { method: 'rsync', reason: 'default' };
++        return this.reachability.suggestTransferMethod(source, dest);
++    }
++
+     loadFromConfig(config: TopologyConfig): void {
+         // Existing node/edge loading...
++        
++        // NEW: Build reachability graph if networks defined
++        if (config.networks && config.hostNetworks) {
++            this.reachability = buildReachabilityGraph({
++                networks: config.networks,
++                hostNetworks: config.hostNetworks,
++            });
++        }
+     }
+ }
+```
+
+#### [MODIFY] `packages/core/topology/src/index.ts`
+Export new types.
+
+```diff
+ export * from './graph.js';
+ export * from './types.js';
++export * from './network-config.js';
++export * from './reachability.js';
+```
+
+---
+
+### Phase 3: Provider Integration
+
+#### [MODIFY] `packages/providers/provider-long-running/src/file-transfer.ts`
+Add pre-flight connectivity checks and network-aware method selection.
+
+```diff
++import type { ReachabilityGraph } from '@mset/topology';
++
++/**
++ * Pre-flight connectivity check result
++ */
++export interface ConnectivityCheck {
++    directSSH: boolean;
++    directTCP: boolean;
++    recommendedMethod: TransferMethod;
++    warning?: string;
++}
++
++/**
++ * Check connectivity before starting transfer
++ */
++export async function checkConnectivity(
++    execOnSource: (cmd: string) => Promise<ExecutorResult>,
++    destIp: string,
++    timeoutSec = 5
++): Promise<ConnectivityCheck> {
++    const sshTest = await execOnSource(
++        `timeout ${timeoutSec} ssh -o BatchMode=yes -o ConnectTimeout=${timeoutSec} ${destIp} "echo OK" 2>&1`
++    );
++    
++    const directSSH = sshTest.output?.includes('OK') ?? false;
++    const isTailscale = /^100\.\d+\.\d+\.\d+$/.test(destIp);
++    
++    let warning: string | undefined;
++    if (isTailscale && !directSSH) {
++        warning = 'Tailscale IP detected but direct SSH timed out. ' +
++                  'Hosts may be relay-only. Using HTTP transfer.';
++    }
++    
++    return {
++        directSSH,
++        directTCP: directSSH,
++        recommendedMethod: directSSH ? 'rsync' : 'http',
++        warning,
++    };
++}
+
+ export async function transferFile(...): Promise<TransferResult> {
++    // NEW: Pre-flight check for 'auto' mode
++    if (options.method === 'auto' || !options.method) {
++        const connectivity = await checkConnectivity(execOnSource, options.destHost);
++        
++        if (connectivity.warning) {
++            console.warn('⚠️', connectivity.warning);
++        }
++        
++        if (!connectivity.directSSH) {
++            console.log('ℹ️ Direct SSH unavailable, using HTTP transfer');
++            return transferViaHttp(execOnSource, execOnDest, options);
++        }
++    }
+     // Existing logic...
+ }
+```
+
+#### [MODIFY] `packages/providers/provider-long-running/src/index.ts`
+Export new connectivity check.
+
+```diff
+ export {
+     transferFile,
+     transferViaHttp,
+     transferViaScp,
+     transferViaRsync,
++    checkConnectivity,
++    type ConnectivityCheck,
+ } from './file-transfer.js';
+```
+
+---
+
+### Phase 4: Error Guidance
+
+#### [MODIFY] `packages/tooling/middleware-errors/src/enricher.ts`
+Add network connectivity error patterns.
+
+```diff
++// Network connectivity patterns
++{
++    name: 'SSH_DIRECT_UNREACHABLE',
++    match: /Connection timed out|No route to host|Connection refused/i,
++    context: /ssh|scp|rsync/i,
++    suggest: (error) => {
++        const isTailscale = /100\.\d+\.\d+\.\d+/.test(error.message);
++        return [
++            '🔴 Direct SSH connection failed between hosts',
++            '',
++            isTailscale 
++                ? '💡 Tailscale IP detected - hosts may be relay-only via DERP'
++                : '💡 Check network connectivity between hosts',
++            '',
++            '📋 Solutions:',
++            '   1. Use transferViaHttp() for cross-host transfers',
++            '   2. Configure networks in topology with directSSH: false',
++            '   3. Verify firewall rules allow SSH between hosts',
++        ];
++    },
++}
+```
+
+---
+
+### Phase 5: Contrib Facade Updates
+
+#### [MODIFY] `packages/contrib/contrib/src/index.ts`
+Export new network grant APIs for provider authors.
+
+```diff
+ export {
+     secGrant,
+     capGrant,
+     envGrant,
+     platGrant,
++    netGrant,
+     type Grant,
+     type SecGrant,
+     type CapGrant,
+     type EnvGrant,
+     type PlatGrant,
++    type NetGrant,
+ } from '@mset/grants';
+```
+
+---
+
+### Phase 6: Documentation & Tests
+
+#### [NEW] `packages/core/topology/tests/reachability.test.ts`
+Unit tests for ReachabilityGraph.
+
+#### [NEW] `packages/core/grants/tests/network-grants.test.ts`
+Unit tests for NetGrant type and introspection.
+
+#### [NEW] `packages/providers/provider-long-running/tests/connectivity-check.test.ts`
+Unit tests for pre-flight connectivity checks.
+
+#### [MODIFY] `docs/research/17-network-topology-reachability-design.md`
+This document.
+
+---
+
+## Migration Verification
+
+### Build Verification
+```bash
+pnpm build  # All 55 packages must build
+```
+
+### Test Verification
+```bash
+pnpm test   # All tests must pass
+```
+
+### Type Safety Verification
+```typescript
+// This should work (network configured with directSSH: true)
+await chain.transfer({ method: 'rsync', dest: 'server-2' });
+
+// This should warn at runtime (no directSSH, auto-selects HTTP)
+await chain.transfer({ method: 'auto', dest: 'server-2' });
+```
 
 ---
 
 ## Success Criteria
 
-1. ✅ **Invalid operations surface at pre-flight**
-2. ✅ **Clear error messages** with context
-3. ✅ **Actionable suggestions** for alternatives
-4. ✅ **Auto-selection works** based on topology
-5. ✅ **Topology documents reality** accurately
+1. ✅ **Clean break** — No deprecation markers, no legacy APIs
+2. ✅ **All 8 grant types work** — cap, sec, plat, topo, state, resource, env, **net**
+3. ✅ **Topology includes networks** — Schema extended, backward compatible
+4. ✅ **Pre-flight checks fail fast** — Before starting transfer, not after 60 iterations
+5. ✅ **Error guidance works** — Tailscale IPs detected, HTTP suggested
+6. ✅ **Tests pass** — New functionality covered
 
 ---
 
```

</details>

---

### Commit: `741bdf0`

**Message**: docs: add network topology reachability design document

```
Author: Shadow Runner
Date: Mon Jan 5 11:47:16 2026 -0700

docs: add network topology reachability design document

RFC for extending topology and grant systems to model network reachability:
- Network segments in topology schema (lan, tailscale, wireguard)
- netGrant() system for network requirements
- ReachabilityGraph computed from topology
- Pre-flight connectivity checks
- Implementation phases (10-11 days)

Motivation: Case study re-run found rsync/SCP silently failing when
hosts couldn't reach each other directly (Tailscale relay-only).

References K3s Homelab journey, Secrets Bootstrap journey,
Developer Persona Architecture, and Right Tool for Job analysis.


 .../17-network-topology-reachability-design.md     | 317 +++++++++++++++++++++
 1 file changed, 317 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
new file mode 100644
index 0000000..3b6657f
--- /dev/null
+++ b/docs/research/17-network-topology-reachability-design.md
@@ -0,0 +1,317 @@
+# Network Topology and Reachability Architecture
+
+> **Making Invalid States Unrepresentable: Extending the Grant System to Network Semantics**
+
+**Date**: 2026-01-05  
+**Status**: Design Proposal  
+**Authors**: Derived from Silent Failures Remediation Case Study
+
+---
+
+## Executive Summary
+
+During case study re-runs following P0/P1 silent failure remediation, we discovered a critical architectural gap: **the type system does not prevent operations that are logically impossible due to network topology**. Specifically, rsync/SCP transfers between hosts that cannot directly reach each other were silently failing.
+
+This document proposes extending the topology and grant systems to model **network reachability**, allowing the type system to:
+1. **Prevent** impossible operations at compile time
+2. **Guide** developers to correct alternatives
+3. **Auto-select** appropriate transfer methods based on connectivity
+
+---
+
+## Motivation: The Diagnostic Journey
+
+### The Problem That Surfaced
+
+During case study re-run (2026-01-05), we attempted to transfer a 3.4GB Docker image from Proxmox-1 to Proxmox-2:
+
+```typescript
+// This started on P1, attempting to rsync to P2
+const rsyncCmd = `rsync ... root@${p2Ip}:/tmp/file`;
+await mset().ssh(p1).exec(rsyncCmd);
+```
+
+**What happened**:
+- rsync showed "0 MB transferred" for 60+ iterations
+- No error message surfaced
+- Eventually we discovered in logs: `ssh: connect to host 100.107.151.32 port 22: Connection timed out`
+
+**Root cause**: The Tailscale IP (100.107.151.32) was not routable from P1. The 01 Client works because it uses ProxyCommand through the local controller, but commands started on P1 try direct SSH.
+
+### Why This Was So Hard to Debug
+
+| Issue | What Should Have Happened |
+|-------|--------------------------|
+| Silent failure for 60 iterations | Error detected immediately |
+| Had to create debug scripts | Pre-flight check should have caught this |
+| No guidance provided | Should suggest `transferViaHttp` |
+| Type system allowed impossible operation | Should be compile-time error |
+
+### The Architectural Gap
+
+The current system models:
+- ✅ **Host identity** (`topology.hosts`)
+- ✅ **Platform grants** (`platGrant('linux')`, `platGrant('alpine')`)
+- ✅ **Capability grants** (`capGrant('execute')`, `capGrant('file')`)
+- ❌ **Network reachability** (not modeled)
+- ❌ **Inter-host connectivity** (not modeled)
+
+---
+
+## Historical Context
+
+### The Layers Pattern (K3s Homelab Journey)
+
+From the K3s Homelab Implementation Journey:
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  LAYER 3: Professional Tooling (k3sup, Ansible)                         │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 2: Community Scripts (Proxmox VE Helper Scripts)                 │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 1: MSET 01 Client (Orchestration Layer)                          │
+│  Multi-hop SSH, vault secrets, state capture, type safety               │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 0: Bare Infrastructure (Proxmox hosts with SSH)                  │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+**Key insight**: Layer 0 now needs to capture not just "hosts exist" but "how hosts can reach each other."
+
+### Orchestrate, Don't Reinvent (Right Tool for Job Analysis)
+
+> "The 01 client's value is type-safe orchestration of infrastructure tools, not replacement of them."
+
+**Principle applied**: Network topology should inform tool selection, not replace networking tools. When direct SSH is unavailable, the system should suggest HTTP transfer, not try to fix SSH.
+
+### Three Developer Personas (Developer Persona Architecture)
+
+| Persona | How Network Topology Helps |
+|---------|---------------------------|
+| **Scripters** | Auto-selects correct transfer method |
+| **Provider Authors** | `netGrant()` in requirements |
+| **Core Contributors** | Extend topology schema |
+
+### Pit of Success (CONTRIBUTING.md)
+
+> "Make the right thing easy, the wrong thing hard."
+
+**Applied**: Invalid network operations should be compile-time errors, not silent runtime failures.
+
+---
+
+## Design Proposal
+
+### 1. Network Segments in Topology
+
+Extend the topology schema to include network definitions:
+
+```typescript
+interface TopologySchema {
+    // Existing
+    hosts: Record<string, HostConfig>;
+    
+    // NEW: Network segments
+    networks: Record<string, NetworkConfig>;
+    
+    // NEW: Host network membership
+    hostNetworks: Record<string, string[]>;
+}
+
+interface NetworkConfig {
+    /** Network type for context-aware suggestions */
+    type: 'lan' | 'tailscale' | 'wireguard' | 'vpn' | 'public';
+    
+    /** IP subnet for this network (optional) */
+    subnet?: string;
+    
+    /** Hosts that are members of this network */
+    members: string[];
+    
+    /** Can hosts on this network directly SSH to each other? */
+    directSSH: boolean;
+    
+    /** Can hosts on this network reach TCP ports on each other? */
+    directTCP: boolean;
+    
+    /** Description for error messages */
+    description?: string;
+}
+```
+
+**Example configuration**:
+
+```typescript
+const topology = {
+    hosts: {
+        'server-1': { ssh: { host: 'server-1.homelab.example' } },
+        'server-2': { ssh: { host: 'server-2.homelab.example' } },
+        'server-3': { ssh: { host: 'server-3.homelab.example' } },
+    },
+    
+    networks: {
+        'lan-192': {
+            type: 'lan',
+            subnet: '192.168.1.0/24',
+            members: ['server-1', 'server-2', 'server-3'],
+            directSSH: true,
+            directTCP: true,
+        },
+        'tailnet-prod': {
+            type: 'tailscale',
+            members: ['server-1', 'server-2', 'server-3', 'controller'],
+            directSSH: false,  // Relayed via DERP, not reliable for rsync
+            directTCP: false,
+            description: 'Tailscale mesh - connectivity via DERP relay',
+        },
+    },
+    
+    hostNetworks: {
+        'controller': ['tailnet-prod'],
+        'server-1': ['lan-192', 'tailnet-prod'],
+        'server-2': ['lan-192', 'tailnet-prod'],
+        'server-3': ['lan-192', 'tailnet-prod'],
+    },
+};
+```
+
+### 2. Network Grants
+
+Add network-related grants alongside existing platform and capability grants:
+
+```typescript
+// packages/core/grants/src/network.ts
+
+export const netGrant = (requirement: NetworkRequirement) => ({
+    type: 'network' as const,
+    requirement,
+});
+
+type NetworkRequirement =
+    | 'direct-ssh'        // Source can SSH directly to dest
+    | 'direct-tcp'        // Source can reach TCP ports on dest
+    | 'controller-proxy'  // Can route through controller machine
+    | 'same-network'      // Hosts are on the same network segment
+    | 'any';              // Any connectivity path exists
+```
+
+**Usage in providers**:
+
+```typescript
+const transferMethods = {
+    rsync: {
+        name: 'rsync',
+        requires: netGrant('direct-ssh'),
+        description: 'Direct SSH required between source and destination',
+    },
+    scp: {
+        name: 'scp', 
+        requires: netGrant('direct-ssh'),
+        description: 'Direct SSH required between source and destination',
+    },
+    http: {
+        name: 'http',
+        requires: netGrant('direct-tcp'),
+        description: 'TCP connectivity from dest to source required',
+    },
+    controllerRelay: {
+        name: 'controllerRelay',
+        requires: netGrant('controller-proxy'),
+        description: 'Routes data through controller machine',
+    },
+};
+```
+
+### 3. Reachability Graph (Computed)
+
+Generate a reachability graph from topology at initialization:
+
+```typescript
+interface ReachabilityGraph {
+    canDirectSSH(source: string, dest: string): boolean;
+    canDirectTCP(source: string, dest: string): boolean;
+    hasAnyPath(source: string, dest: string): boolean;
+    suggestTransferMethod(source: string, dest: string): TransferMethodSuggestion;
+    explainFailure(source: string, dest: string, method: string): string;
+}
+```
+
+### 4. Pre-Flight Connectivity Checks
+
+Before long-running operations, validate connectivity:
+
+```typescript
+async function checkConnectivity(
+    execOnSource: ExecFn,
+    destIp: string
+): Promise<ConnectivityCheck> {
+    const sshTest = await execOnSource(
+        `timeout 5 ssh -o BatchMode=yes ${destIp} "echo OK" 2>&1`
+    );
+    
+    const directSSH = sshTest.output?.includes('OK') ?? false;
+    const isTailscale = /^100\.\d+\.\d+\.\d+$/.test(destIp);
+    
+    return {
+        directSSH,
+        warning: isTailscale && !directSSH 
+            ? 'Tailscale IP - may be relay-only. Consider HTTP transfer.'
+            : undefined,
+        recommendedMethod: directSSH ? 'rsync' : 'http',
+    };
+}
+```
+
+---
+
+## Implementation Phases
+
+### Phase 1: Foundation (3-4 days)
+
+| Task | Package | Priority |
+|------|---------|----------|
+| Add `networks` to topology schema | `@mset/topology` | P0 |
+| Add `netGrant()` function | `@mset/grants` | P0 |
+| Build `ReachabilityGraph` | `@mset/topology` | P0 |
+| Add network error patterns | `@mset/middleware-errors` | P0 |
+
+### Phase 2: Provider Integration (2-3 days)
+
+| Task | Package | Priority |
+|------|---------|----------|
+| Add pre-flight checks to `transferFile` | `@mset/provider-long-running` | P1 |
+| Add network requirements to transfer methods | `@mset/provider-long-running` | P1 |
+| Auto-select based on reachability | `@mset/provider-long-running` | P1 |
+
+### Phase 3: Type Safety (3-4 days)
+
+| Task | Package | Priority |
+|------|---------|----------|
+| Track network context in chain builder | `@mset/client-fluent` | P2 |
+| Add compile-time constraints | `@mset/client-fluent` | P2 |
+| Integration tests | `@mset/client-fluent` | P2 |
+
+---
+
+## Success Criteria
+
+1. ✅ **Invalid operations surface at pre-flight**
+2. ✅ **Clear error messages** with context
+3. ✅ **Actionable suggestions** for alternatives
+4. ✅ **Auto-selection works** based on topology
+5. ✅ **Topology documents reality** accurately
+
+---
+
+## Related Documents
+
+- Right Tool for the Job Analysis (`docs/research/right-tool-for-the-job-analysis.md`)
+- K3s Homelab Implementation Journey (`packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md`)
+- Secrets Bootstrap Implementation Journey (`packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md`)
+- Developer Persona Architecture (`docs/research/12-developer-persona-architecture.md`)
+- CONTRIBUTING.md (Pit of Success principle)
+
+---
+
+*Generated from Silent Failures Remediation Case Study, 2026-01-05*
```

</details>

---

### Commit: `8b5c211`

**Message**: feat(context): auto-add platGrant when spawning via TopologyExtension

```
Author: Shadow Runner
Date: Sun Jan 4 11:43:59 2026 -0700

feat(context): auto-add platGrant when spawning via TopologyExtension

TopologyExtension.onSpawnRequest now automatically adds platform grants
when spawning to a node. The platform is determined by:

1. metadata.platform - explicit override in topology config
2. Infer from node type - host, lxc, docker, k8s-pod → 'linux'
3. Default to 'linux' for most server infrastructure

This eliminates the need for developers to call claim(platGrant('linux'))
when using providers that require platform grants.


 .../core/context/src/ext/topology/extension.ts     | 33 ++++++++++++++++++++--
 1 file changed, 30 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/context/src/ext/topology/extension.ts b/packages/core/context/src/ext/topology/extension.ts
index b89ab9a..26baf29 100644
--- a/packages/core/context/src/ext/topology/extension.ts
+++ b/packages/core/context/src/ext/topology/extension.ts
@@ -16,10 +16,26 @@
  */
 
 import type { Grant } from '@mset/grants';
-import { topoGrant, envGrant } from '@mset/grants';
+import { topoGrant, envGrant, platGrant } from '@mset/grants';
 import { getTopologyPath } from '@mset/grants/info';
 import type { IContext, IContextExtension, SpawnOptions } from '../../types.js';
-import type { TopologyGraph } from '@mset/topology';
+import type { TopologyGraph, NodeType } from '@mset/topology';
+
+/**
+ * Infer platform from node type.
+ * Most infrastructure nodes are Linux.
+ */
+function inferPlatformFromType(type?: NodeType): string | null {
+    switch (type) {
+        case 'host':
+        case 'lxc':
+        case 'docker':
+        case 'k8s-pod':
+            return 'linux';
+        default:
+            return null;
+    }
+}
 
 /**
  * TopologyExtension implementation.
@@ -54,12 +70,23 @@ export class TopologyExtension implements IContextExtension {
         // Add topo grant for the target node
         newGrants.push(topoGrant(nodeId));
 
-        // Check target node metadata for environment
         const targetNode = this.graph.getNode(nodeId);
+
+        // Add environment grant from metadata
         if (targetNode?.metadata?.env && typeof targetNode.metadata.env === 'string') {
             newGrants.push(envGrant(targetNode.metadata.env));
         }
 
+        // Add platform grant
+        // Priority: metadata.platform > infer from type > default to 'linux'
+        const explicitPlatform = targetNode?.metadata?.platform;
+        const inferredPlatform = inferPlatformFromType(targetNode?.type);
+        const platform = (typeof explicitPlatform === 'string' ? explicitPlatform : null)
+            ?? inferredPlatform
+            ?? 'linux';  // Most server infrastructure is Linux
+
+        newGrants.push(platGrant(platform));
+
         // TODO: We could also add grants for the path (intermediate hops)
         // But for now, we just jump to the target.
 
```

</details>

---

### Commit: `44cec69`

**Message**: docs(topology): add comprehensive README with graph patterns

```
Author: Shadow Runner
Date: Tue Dec 30 19:37:33 2025 -0700

docs(topology): add comprehensive README with graph patterns

Create exceptional README for @mset/topology package including:

Mental Model:
- Visual diagram of infrastructure graph
- BFS pathfinding for multi-hop routing

Core Documentation:
- GraphNode types (host, docker, lxc, k8s-pod)
- GraphEdge with connection methods
- 5 EdgeParams types (SSH, LXC, Docker, K8s, Tailscale)
- TopologyGraph class with path caching

Features:
- BFS shortest path algorithm
- JSON config loading
- Singleton and factory patterns
- addLink convenience method

Patterns:
- Home lab topology (Proxmox + LXC + Docker)
- Multi-cloud with Tailscale overlay
- Kubernetes pod execution
- Test fixtures

Pitfalls:
- Unidirectional edges
- Case-sensitive IDs
- BFS finds fewest hops, not lowest cost
- Cache invalidation timing


 packages/core/topology/README.md | 645 +++++++++++++++++++++++++++++++++++++++
 1 file changed, 645 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/topology/README.md b/packages/core/topology/README.md
new file mode 100644
index 0000000..d540972
--- /dev/null
+++ b/packages/core/topology/README.md
@@ -0,0 +1,645 @@
+# @mset/topology
+
+> **Infrastructure graph with BFS pathfinding for multi-hop command routing**
+
+The topology package provides a graph-based representation of your infrastructure. It models nodes (hosts, containers, pods) and edges (connections like SSH, Docker exec), enabling automatic path discovery for multi-hop command execution.
+
+## Table of Contents
+
+- [Mental Model](#mental-model)
+- [Quick Start](#quick-start)
+- [Graph Nodes](#graph-nodes)
+- [Graph Edges](#graph-edges)
+- [Edge Parameters](#edge-parameters)
+- [Path Finding](#path-finding)
+- [Configuration](#configuration)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Mental Model
+
+Your infrastructure is a **directed graph** where nodes are endpoints and edges are connections:
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│                    Infrastructure Graph                          │
+│  ────────────────────────────────────────────────────────────    │
+│                                                                  │
+│     ┌───────────┐         ┌───────────┐         ┌───────────┐  │
+│     │  local    │──ssh──→ │   jump    │──ssh──→ │   prod    │  │
+│     │  (host)   │         │  (host)   │         │  (host)   │  │
+│     └───────────┘         └───────────┘         └─────┬─────┘  │
+│                                                       │         │
+│                                           ┌───────────┴───────┐ │
+│                                           │     docker        │ │
+│                                           ▼                   │ │
+│                                     ┌───────────┐             │ │
+│                                     │   nginx   │             │ │
+│                                     │ (docker)  │             │ │
+│                                     └───────────┘             │ │
+│                                                                  │
+│  findPath('local', 'nginx'):                                    │
+│  → [ local→jump (ssh), jump→prod (ssh), prod→nginx (docker) ]  │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+**Key Insight**: Given start and end nodes, the graph finds the **shortest path** using BFS. This path is converted to `ChainSteps` by the executor for actual command execution.
+
+---
+
+## Quick Start
+
+```typescript
+import { TopologyGraph, createTopologyGraph } from '@mset/topology';
+
+// Create a graph
+const graph = createTopologyGraph();
+
+// Add nodes
+graph.addNode({ id: 'local', type: 'host' });
+graph.addNode({ id: 'web-1', type: 'host' });
+graph.addNode({ id: 'app', type: 'docker' });
+
+// Add edges
+graph.addEdge({
+    from: 'local',
+    to: 'web-1',
+    method: 'ssh',
+    params: { host: 'web-1.example.com', user: 'deploy' },
+});
+graph.addEdge({
+    from: 'web-1',
+    to: 'app',
+    method: 'docker',
+    params: { container: 'nginx' },
+});
+
+// Find path
+const path = graph.findPath('local', 'app');
+// [
+//   { from: 'local', to: 'web-1', method: 'ssh', ... },
+//   { from: 'web-1', to: 'app', method: 'docker', ... },
+// ]
+```
+
+---
+
+## Graph Nodes
+
+Nodes represent infrastructure endpoints:
+
+```typescript
+interface GraphNode {
+    id: string;                      // Unique identifier
+    type: NodeType;                  // 'host', 'docker', 'lxc', 'k8s-pod', etc.
+    name?: string;                   // Human-readable name
+    parent?: string;                 // Parent node ID (for nesting)
+    metadata?: Record<string, unknown>;  // Custom data
+}
+```
+
+### Node Types
+
+| Type | Description |
+|------|-------------|
+| `'host'` | Physical or virtual machine |
+| `'docker'` | Docker container |
+| `'lxc'` | LXC container |
+| `'k8s-pod'` | Kubernetes pod |
+
+Node types are extensible via module augmentation in `@mset/types`.
+
+### Adding Nodes
+
+```typescript
+// Basic node
+graph.addNode({ id: 'prod-web-1', type: 'host' });
+
+// With metadata
+graph.addNode({
+    id: 'db-primary',
+    type: 'host',
+    name: 'Primary Database',
+    metadata: { datacenter: 'us-east-1', role: 'primary' },
+});
+
+// Nested node (container on a host)
+graph.addNode({
+    id: 'nginx',
+    type: 'docker',
+    parent: 'prod-web-1',  // Runs on prod-web-1
+});
+```
+
+### Querying Nodes
+
+```typescript
+// Get single node
+const node = graph.getNode('prod-web-1');
+
+// Check existence
+if (graph.hasNode('prod-web-1')) { ... }
+
+// Get all nodes
+const allNodes = graph.getAllNodes();
+
+// Get nodes by type
+const hosts = graph.getNodesByType('host');
+const containers = graph.getNodesByType('docker');
+```
+
+---
+
+## Graph Edges
+
+Edges represent connections between nodes:
+
+```typescript
+interface GraphEdge {
+    from: string;              // Source node ID
+    to: string;                // Destination node ID
+    method: ConnectionMethod;  // 'ssh', 'docker', 'lxc', 'k8s-exec', 'tailscale'
+    cost?: number;             // Path cost (default: 1, lower = preferred)
+    params?: EdgeParams;       // Connection-specific parameters
+}
+```
+
+### Connection Methods
+
+| Method | Description | Params Type |
+|--------|-------------|-------------|
+| `'ssh'` | SSH connection | `SshEdgeParams` |
+| `'docker'` | Docker exec | `DockerEdgeParams` |
+| `'lxc'` | LXC attach/pct exec | `LxcEdgeParams` |
+| `'k8s-exec'` | kubectl exec | `K8sExecEdgeParams` |
+| `'tailscale'` | Tailscale SSH | `TailscaleEdgeParams` |
+| `'local'` | Local execution | (none) |
+
+### Adding Edges
+
+```typescript
+// SSH edge with parameters
+graph.addEdge({
+    from: 'local',
+    to: 'jump',
+    method: 'ssh',
+    params: {
+        host: 'jump.example.com',
+        user: 'admin',
+        port: 22,
+        keySecret: 'SSH_KEY',  // Name of secret for key
+    },
+});
+
+// Docker edge
+graph.addEdge({
+    from: 'web-1',
+    to: 'nginx',
+    method: 'docker',
+    params: { container: 'nginx' },
+});
+
+// With cost (for routing preference)
+graph.addEdge({
+    from: 'local',
+    to: 'prod',
+    method: 'ssh',
+    cost: 10,  // High cost = less preferred
+});
+graph.addEdge({
+    from: 'local',
+    to: 'prod',
+    method: 'tailscale',
+    cost: 1,  // Low cost = preferred
+});
+```
+
+### addLink() Convenience Method
+
+Auto-creates nodes if they don't exist:
+
+```typescript
+// Creates both nodes and the edge
+graph.addLink('local', 'prod-web-1', 'ssh', {
+    host: 'prod-web-1.example.com',
+    user: 'deploy',
+});
+```
+
+---
+
+## Edge Parameters
+
+Strongly-typed parameters for each connection method:
+
+### SshEdgeParams
+
+```typescript
+interface SshEdgeParams {
+    host: string;        // SSH host (required)
+    user?: string;       // SSH user (default: current user)
+    port?: number;       // SSH port (default: 22)
+    keySecret?: string;  // Secret name containing SSH key
+}
+```
+
+### LxcEdgeParams
+
+```typescript
+interface LxcEdgeParams {
+    container: string;                // Container ID/name (required)
+    runtime?: 'lxc' | 'proxmox';      // Runtime (default: 'lxc')
+}
+```
+
+### DockerEdgeParams
+
+```typescript
+interface DockerEdgeParams {
+    container: string;               // Container name/ID (required)
+    runtime?: 'docker' | 'podman';   // Runtime (default: 'docker')
+}
+```
+
+### K8sExecEdgeParams
+
+```typescript
+interface K8sExecEdgeParams {
+    namespace: string;    // Kubernetes namespace (required)
+    pod: string;          // Pod name (required)
+    container?: string;   // Container in pod (optional)
+}
+```
+
+### TailscaleEdgeParams
+
+```typescript
+interface TailscaleEdgeParams {
+    hostname: string;        // Tailscale hostname (required)
+    tailscaleSsh?: boolean;  // Use Tailscale SSH (default: false)
+}
+```
+
+---
+
+## Path Finding
+
+The graph uses **BFS (Breadth-First Search)** to find the shortest path:
+
+### findPath()
+
+```typescript
+const path = graph.findPath('local', 'prod-container');
+
+if (path === null) {
+    console.log('No path exists');
+} else if (path.length === 0) {
+    console.log('Same node (no hops needed)');
+} else {
+    console.log(`Path has ${path.length} hops`);
+    for (const edge of path) {
+        console.log(`  ${edge.from} → ${edge.to} via ${edge.method}`);
+    }
+}
+```
+
+### Path Caching
+
+Paths are cached for performance:
+
+```typescript
+// First call: computes path
+graph.findPath('a', 'b');  // ~O(V+E)
+
+// Subsequent calls: cached result
+graph.findPath('a', 'b');  // O(1)
+
+// Cache invalidated on any modification
+graph.addNode({ id: 'c', type: 'host' });
+graph.findPath('a', 'b');  // Recomputes
+```
+
+### Path Cost
+
+When multiple paths exist, BFS finds the **shortest** (fewest hops).
+For cost-weighted routing, set `cost` on edges (lower = preferred):
+
+```typescript
+// Direct but expensive
+graph.addEdge({ from: 'a', to: 'b', method: 'ssh', cost: 100 });
+
+// Indirect but cheap
+graph.addEdge({ from: 'a', to: 'x', method: 'ssh', cost: 1 });
+graph.addEdge({ from: 'x', to: 'b', method: 'ssh', cost: 1 });
+
+// Note: Current BFS finds fewest hops, not lowest cost
+// Cost is metadata for handler use, not routing algorithm
+```
+
+---
+
+## Configuration
+
+### Loading from JSON
+
+```typescript
+import { TopologyConfig, TopologyGraph } from '@mset/topology';
+
+const config: TopologyConfig = {
+    nodes: [
+        { id: 'local', type: 'host' },
+        { id: 'jump', type: 'host', name: 'Jump Server' },
+        { id: 'prod', type: 'host' },
+    ],
+    edges: [
+        { from: 'local', to: 'jump', method: 'ssh', params: { host: 'jump.example.com' } },
+        { from: 'jump', to: 'prod', method: 'ssh', params: { host: '10.0.0.5' } },
+    ],
+};
+
+const graph = new TopologyGraph();
+graph.loadFromConfig(config);
+```
+
+### Global Singleton
+
+A singleton is available for app-wide topology:
+
+```typescript
+import { getTopologyGraph, resetTopologyGraph } from '@mset/topology';
+
+// Get singleton (creates if needed)
+const graph = getTopologyGraph();
+
+// Configure it
+graph.addNode({ id: 'prod', type: 'host' });
+
+// Reset (for testing)
+resetTopologyGraph();
+```
+
+### Independent Instances
+
+For isolation (testing, multiple environments):
+
+```typescript
+import { createTopologyGraph } from '@mset/topology';
+
+const prodGraph = createTopologyGraph();
+const devGraph = createTopologyGraph();
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Home Lab Topology
+
+```typescript
+const graph = createTopologyGraph();
+
+// Proxmox host
+graph.addNode({ id: 'server-1', type: 'host' });
+
+// LXC containers
+graph.addNode({ id: 'docker-host', type: 'lxc', parent: 'server-1' });
+graph.addNode({ id: 'k8s-master', type: 'lxc', parent: 'server-1' });
+
+// Docker containers inside LXC
+graph.addNode({ id: 'nginx', type: 'docker', parent: 'docker-host' });
+graph.addNode({ id: 'postgres', type: 'docker', parent: 'docker-host' });
+
+// Edges
+graph.addEdge({
+    from: 'local',
+    to: 'server-1',
+    method: 'ssh',
+    params: { host: 'proxmox.local', user: 'root' },
+});
+graph.addEdge({
+    from: 'server-1',
+    to: 'docker-host',
+    method: 'lxc',
+    params: { container: '101', runtime: 'proxmox' },
+});
+graph.addEdge({
+    from: 'docker-host',
+    to: 'nginx',
+    method: 'docker',
+    params: { container: 'nginx' },
+});
+```
+
+### Pattern 2: Multi-Cloud
+
+```typescript
+// AWS
+graph.addNode({ id: 'aws-bastion', type: 'host', metadata: { cloud: 'aws' } });
+graph.addNode({ id: 'aws-app', type: 'host', metadata: { cloud: 'aws' } });
+
+// GCP
+graph.addNode({ id: 'gcp-bastion', type: 'host', metadata: { cloud: 'gcp' } });
+graph.addNode({ id: 'gcp-app', type: 'host', metadata: { cloud: 'gcp' } });
+
+// Tailscale as overlay network
+graph.addEdge({
+    from: 'local',
+    to: 'aws-bastion',
+    method: 'tailscale',
+    params: { hostname: 'aws-bastion', tailscaleSsh: true },
+    cost: 1,
+});
+graph.addEdge({
+    from: 'local',
+    to: 'gcp-bastion',
+    method: 'tailscale',
+    params: { hostname: 'gcp-bastion', tailscaleSsh: true },
+    cost: 1,
+});
+```
+
+### Pattern 3: Kubernetes
+
+```typescript
+graph.addNode({ id: 'k8s-cluster', type: 'host' });
+graph.addNode({
+    id: 'api-pod',
+    type: 'k8s-pod',
+    parent: 'k8s-cluster',
+    metadata: { namespace: 'production', pod: 'api-7f8d9-xxxxx' },
+});
+
+graph.addEdge({
+    from: 'k8s-cluster',
+    to: 'api-pod',
+    method: 'k8s-exec',
+    params: {
+        namespace: 'production',
+        pod: 'api-7f8d9-xxxxx',
+        container: 'api',
+    },
+});
+```
+
+### Pattern 4: Test Fixtures
+
+```typescript
+function createTestGraph(): TopologyGraph {
+    const graph = createTopologyGraph();
+    
+    graph.addNode({ id: 'local', type: 'host' });
+    graph.addNode({ id: 'test-host', type: 'host' });
+    graph.addEdge({
```

</details>

---

### Commit: `9612fab`

**Message**: refactor(fluent): unify mset and topology patterns

```
Author: Shadow Runner
Date: Tue Dec 30 18:05:12 2025 -0700

refactor(fluent): unify mset and topology patterns

Replace buildTopologyFromChain() with buildHopsFromChain() to skip
the redundant graph roundtrip:

Before: chain → buildTopology → graph → withTopology.findPath → chain
After:  chain → buildHopsFromChain → hops (direct)

Changes:
- Remove createTopologyGraph and withTopology imports
- Add buildHopsFromChain() that directly constructs topologyPath.hops
- Update executeWithMode to pass topologyPath directly to executors
- Update segmented execution to use same pattern
- Remove withTopology middleware wrapper usage

This reduces code duplication and improves clarity: when we already
have the chain, there's no need to build a graph just to pathfind
back to the same path.

Build: 42 packages | Tests: 82 passing


 packages/client/client-fluent/src/chain-builder.ts | 85 ++++++++++------------
 1 file changed, 39 insertions(+), 46 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 6dbba86..15fb2e1 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -14,11 +14,9 @@
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
-import type { ExecutionMode } from '@mset/executor';
+import type { ExecutionMode, ExecutorOptions } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
-import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
-import { realExecutor, mockExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
-import { withTopology } from '@mset/middleware-topology';
+import { realExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
 import { createContext, type IContext, SecretsExtension } from '@mset/context';
 import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
@@ -196,35 +194,27 @@ export interface RootChainBuilder extends PromotableChainBuilder<RootChainBuilde
 }
 
 /**
- * Build a TopologyGraph from a chain of steps.
+ * Build topologyPath.hops directly from chain steps.
  * 
- * Converts the fluent chain into the graph structure expected by withTopology().
+ * This skips the graph roundtrip: chain → graph → findPath → chain.
+ * Instead, we directly convert ChainStep[] to ExecutorOptions['topologyPath'].
  */
-function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): TopologyGraph {
-    const graph = createTopologyGraph();
-
-    // Always start with local node
-    graph.addNode({ id: 'local', type: 'local', name: 'Local' });
-
+function buildHopsFromChain(chain: ChainStep[]): ExecutorOptions['topologyPath'] | undefined {
     if (chain.length === 0) {
-        return graph;
+        return undefined;
     }
 
-    let previousNodeId = 'local';
+    const hops: NonNullable<ExecutorOptions['topologyPath']>['hops'] = [];
 
     for (const step of chain) {
-        const nodeId = step.target;
-
         switch (step.type) {
             case 'ssh': {
                 const sshStep = step as SshStep;
-                graph.addNode({ id: nodeId, type: 'host', name: nodeId });
-                graph.addEdge({
-                    from: previousNodeId,
-                    to: nodeId,
+                hops.push({
+                    node: step.target,
                     method: 'ssh',
                     params: {
-                        host: sshStep.options?.host || nodeId,
+                        host: sshStep.options?.host || step.target,
                         user: sshStep.options?.user || 'root',
                         keySecret: sshStep.options?.keySecret,
                     },
@@ -233,13 +223,11 @@ function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): Topol
             }
             case 'lxc': {
                 const lxcStep = step as LxcStep;
-                graph.addNode({ id: nodeId, type: 'lxc', name: nodeId });
-                graph.addEdge({
-                    from: previousNodeId,
-                    to: nodeId,
+                hops.push({
+                    node: step.target,
                     method: 'lxc',
                     params: {
-                        container: lxcStep.options?.container || nodeId,
+                        container: lxcStep.options?.container || step.target,
                         runtime: 'proxmox',
                     },
                 });
@@ -247,24 +235,27 @@ function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): Topol
             }
             case 'docker': {
                 const dockerStep = step as DockerStep;
-                graph.addNode({ id: nodeId, type: 'docker', name: nodeId });
-                graph.addEdge({
-                    from: previousNodeId,
-                    to: nodeId,
+                hops.push({
+                    node: step.target,
                     method: 'docker',
                     params: {
-                        container: dockerStep.options?.container || nodeId,
+                        container: dockerStep.options?.container || step.target,
                         runtime: dockerStep.options?.runtime || 'docker',
                     },
                 });
                 break;
             }
         }
+    }
 
-        previousNodeId = nodeId;
+    if (hops.length === 0) {
+        return undefined;
     }
 
-    return graph;
+    return {
+        hops,
+        totalCost: hops.length, // Simple cost model: 1 per hop
+    };
 }
 
 /**
@@ -573,18 +564,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 const realChain = chain.slice(0, realEndIndex);
                 if (realChain.length > 0) {
                     const realTarget = realChain[realChain.length - 1].target;
-                    const graph = buildTopologyFromChain(realChain, options);
-                    const executor = withTopology(realExecutor, {
-                        graph,
-                        verbose: options.trace ?? false,
-                    });
+                    const topologyPath = buildHopsFromChain(realChain);
 
                     try {
                         // Execute a connectivity check on the real segment
-                        const checkResult = await executor.execute('echo "__MSET_CONNECTIVITY_OK__"', {
+                        const checkResult = await realExecutor.execute('echo "__MSET_CONNECTIVITY_OK__"', {
                             target: realTarget,
                             timeoutMs: 30000,
                             secrets,
+                            topologyPath,
                         });
 
                         if (checkResult.error) {
@@ -654,9 +642,17 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         secrets: Map<string, string>,
         traceRecords: MsetTraceRecord[] = []
     ): Promise<ChainExecResult> {
-        const graph = buildTopologyFromChain(chain, options);
+        const topologyPath = buildHopsFromChain(chain);
         const trace = options.trace ? [...traceRecords] : undefined;
 
+        // Common executor options
+        const execOptions: ExecutorOptions = {
+            target,
+            timeoutMs: 30000,
+            secrets,
+            topologyPath,
+        };
+
         // Select executor based on mode
         switch (mode) {
             case 'mock':
@@ -669,17 +665,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     trace,
                 };
             case 'trace':
-                const traceExec = withTopology(traceExecutor, { graph, verbose: true });
-                const traceResult = await traceExec.execute(command, { target, timeoutMs: 30000, secrets });
+                const traceResult = await traceExecutor.execute(command, execOptions);
                 return this.formatResult(traceResult, chain, target, trace);
             case 'dryrun':
-                const dryRunExec = withTopology(dryRunExecutor, { graph, verbose: options.trace ?? false });
-                const dryRunResult = await dryRunExec.execute(command, { target, timeoutMs: 30000, secrets });
+                const dryRunResult = await dryRunExecutor.execute(command, execOptions);
                 return this.formatResult(dryRunResult, chain, target, trace);
             case 'real':
             default:
-                const realExec = withTopology(realExecutor, { graph, verbose: options.trace ?? false });
-                const realResult = await realExec.execute(command, { target, timeoutMs: 30000, secrets });
+                const realResult = await realExecutor.execute(command, execOptions);
                 return this.formatResult(realResult, chain, target, trace);
         }
     }
```

</details>

---

### Commit: `3ad05d6`

**Message**: feat(types): create @mset/types socket, migrate topology

```
Author: Shadow Runner
Date: Tue Dec 30 10:05:27 2025 -0700

feat(types): create @mset/types socket, migrate topology

- Create @mset/types package with augmentable interfaces
  - NodeTypes, ConnectionMethods, AuditEvents, GrantTypes
- Migrate @mset/topology to import from @mset/types
- Delete hardcoded NodeType and ConnectionMethod unions from topology
- All 18 topology tests pass


 packages/topology/package.json |   3 +
 packages/topology/src/types.ts |  15 ++---
 packages/types/package.json    |  30 +++++++++
 packages/types/src/index.ts    | 150 +++++++++++++++++++++++++++++++++++++++++
 packages/types/tsconfig.json   |  10 +++
 5 files changed, 200 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/topology/package.json b/packages/topology/package.json
index a173fdf..6e05d7d 100644
--- a/packages/topology/package.json
+++ b/packages/topology/package.json
@@ -20,6 +20,9 @@
         "clean": "rm -rf dist"
     },
     "license": "MIT",
+    "dependencies": {
+        "@mset/types": "workspace:*"
+    },
     "devDependencies": {
         "typescript": "^5.9.3",
         "vitest": "^3.2.4"
diff --git a/packages/topology/src/types.ts b/packages/topology/src/types.ts
index b8a388a..e9687b9 100644
--- a/packages/topology/src/types.ts
+++ b/packages/topology/src/types.ts
@@ -1,16 +1,15 @@
 /**
  * @mset/topology - Type definitions
+ *
+ * Types are now imported from @mset/types (the "socket") to allow
+ * module augmentation by plugins.
  */
 
-/**
- * Type of infrastructure node
- */
-export type NodeType = 'host' | 'lxc' | 'docker' | 'k8s-pod' | 'tailscale' | 'vm' | 'local';
+// Import from the type socket - these can be extended via module augmentation
+export type { NodeType, ConnectionMethod, ConnectionParams } from '@mset/types';
 
-/**
- * Method used to connect between nodes
- */
-export type ConnectionMethod = 'ssh' | 'lxc' | 'docker' | 'tailscale' | 'k8s-exec' | 'local';
+// Re-import for local use
+import type { NodeType, ConnectionMethod } from '@mset/types';
 
 /**
  * A node in the infrastructure topology
diff --git a/packages/types/package.json b/packages/types/package.json
new file mode 100644
index 0000000..de25733
--- /dev/null
+++ b/packages/types/package.json
@@ -0,0 +1,30 @@
+{
+    "name": "@mset/types",
+    "version": "0.1.0",
+    "description": "Core type definitions for module augmentation - the 'socket' for extensible types",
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
+        "build": "tsup src/index.ts --format esm --dts",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "types",
+        "module-augmentation",
+        "infrastructure"
+    ],
+    "license": "MIT",
+    "devDependencies": {
+        "typescript": "^5.9.3"
+    }
+}
\ No newline at end of file
diff --git a/packages/types/src/index.ts b/packages/types/src/index.ts
new file mode 100644
index 0000000..e51666d
--- /dev/null
+++ b/packages/types/src/index.ts
@@ -0,0 +1,150 @@
+/**
+ * @mset/types - The "Socket" for Module Augmentation
+ *
+ * This package defines empty interfaces that plugins can augment to add
+ * their own types to the MSET ecosystem. By using TypeScript's module
+ * augmentation, plugins can extend these interfaces without modifying core.
+ *
+ * @example
+ * // In @mset/provider-k8s:
+ * declare module '@mset/types' {
+ *     interface NodeTypes {
+ *         'k8s-pod': { namespace: string; pod: string };
+ *     }
+ * }
+ */
+
+// =============================================================================
+// Node Types - What kinds of infrastructure nodes exist
+// =============================================================================
+
+/**
+ * Registry of node types in the infrastructure topology.
+ * Plugins augment this interface to add their own node types.
+ *
+ * @example
+ * // Core types
+ * interface NodeTypes {
+ *     host: {};
+ *     local: {};
+ * }
+ *
+ * // Plugin augmentation
+ * declare module '@mset/types' {
+ *     interface NodeTypes {
+ *         'k8s-pod': { namespace: string; pod: string };
+ *     }
+ * }
+ */
+export interface NodeTypes {
+    /** A bare-metal or VM host */
+    host: {};
+    /** The local machine */
+    local: {};
+    /** An LXC container */
+    lxc: { container: string };
+    /** A Docker container */
+    docker: { container: string };
+    /** A Kubernetes pod */
+    'k8s-pod': { namespace: string; pod: string };
+    /** A Tailscale node */
+    tailscale: { hostname: string };
+    /** A virtual machine */
+    vm: { vmid: number };
+}
+
+/**
+ * Union of all registered node types.
+ * Automatically includes types from augmented interfaces.
+ */
+export type NodeType = keyof NodeTypes;
+
+// =============================================================================
+// Connection Methods - How to connect between nodes
+// =============================================================================
+
+/**
+ * Registry of connection methods for topology edges.
+ * Plugins augment this interface to add their own connection methods.
+ */
+export interface ConnectionMethods {
+    /** SSH connection */
+    ssh: { host: string; user?: string; port?: number; keySecret?: string };
+    /** LXC attach (lxc-attach or pct exec) */
+    lxc: { container: string; runtime?: 'lxc' | 'proxmox' };
+    /** Docker exec */
+    docker: { container: string; runtime?: 'docker' | 'podman' };
+    /** Tailscale SSH */
+    tailscale: { hostname: string; tailscaleSsh?: boolean };
+    /** Kubernetes exec */
+    'k8s-exec': { namespace: string; pod: string; container?: string };
+    /** Local execution (no network hop) */
+    local: {};
+}
+
+/**
+ * Union of all registered connection methods.
+ */
+export type ConnectionMethod = keyof ConnectionMethods;
+
+/**
+ * Get the params type for a specific connection method.
+ */
+export type ConnectionParams<M extends ConnectionMethod> = ConnectionMethods[M];
+
+// =============================================================================
+// Audit Events - What events can be logged
+// =============================================================================
+
+/**
+ * Registry of audit event types.
+ * Plugins augment this interface to add their own event types.
+ */
+export interface AuditEvents {
+    /** Command execution */
+    'exec': { command: string; result: 'success' | 'failure' };
+    /** Grant assertion */
+    'assertGrant': { grant: string; result: 'granted' | 'denied' };
+    /** Secret resolved */
+    'secret:resolved': { key: string; source: string };
+    /** SSH connection established */
+    'ssh:connected': { host: string; user?: string };
+    /** Process spawned */
+    'spawn': { command: string; pid?: number };
+}
+
+/**
+ * Union of all registered audit event types.
+ */
+export type AuditEvent = keyof AuditEvents;
+
+/**
+ * Get the data type for a specific audit event.
+ */
+export type AuditEventData<E extends AuditEvent> = AuditEvents[E];
+
+// =============================================================================
+// Grant Types - What capabilities can be granted
+// =============================================================================
+
+/**
+ * Registry of grant types.
+ * Plugins augment this interface to add their own grant types.
+ */
+export interface GrantTypes {
+    /** Capability grants (execute, mock, trace) */
+    capability: { type: 'execute' | 'mock' | 'trace' };
+    /** Secret grants */
+    secret: { key: string };
+    /** Platform grants */
+    platform: { os: string };
+    /** Topology grants */
+    topology: { region: string };
+    /** Environment grants */
+    environment: { env: 'production' | 'staging' | 'development' };
+}
+
+/**
+ * Union of all registered grant types.
+ */
+export type GrantType = keyof GrantTypes;
diff --git a/packages/types/tsconfig.json b/packages/types/tsconfig.json
new file mode 100644
index 0000000..924b02b
--- /dev/null
+++ b/packages/types/tsconfig.json
@@ -0,0 +1,10 @@
+{
+    "extends": "../../tsconfig.json",
+    "compilerOptions": {
+        "outDir": "./dist",
+        "rootDir": "./src"
+    },
+    "include": [
+        "src/**/*"
+    ]
+}
\ No newline at end of file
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

### Commit: `8c5e2ce`

**Message**: feat(topology): add graph algorithms for infrastructure mapping

```
Author: vanderstack
Date: Sat Dec 27 16:46:14 2025 -0700

feat(topology): add graph algorithms for infrastructure mapping


 packages/topology/package.json        |  27 ++++
 packages/topology/src/graph.ts        | 284 ++++++++++++++++++++++++++++++++++
 packages/topology/src/index.ts        |  23 +++
 packages/topology/src/types.ts        |  70 +++++++++
 packages/topology/tests/graph.test.ts | 224 +++++++++++++++++++++++++++
 packages/topology/tsconfig.json       |  28 ++++
 packages/topology/vitest.config.ts    |   9 ++
 7 files changed, 665 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/topology/package.json b/packages/topology/package.json
new file mode 100644
index 0000000..a173fdf
--- /dev/null
+++ b/packages/topology/package.json
@@ -0,0 +1,27 @@
+{
+    "name": "@mset/topology",
+    "version": "0.1.0",
+    "description": "Infrastructure topology graph with BFS pathfinding",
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
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/topology/src/graph.ts b/packages/topology/src/graph.ts
new file mode 100644
index 0000000..3905e01
--- /dev/null
+++ b/packages/topology/src/graph.ts
@@ -0,0 +1,284 @@
+/**
+ * TopologyGraph - Infrastructure graph with BFS pathfinding
+ */
+
+import type { GraphNode, GraphEdge, GraphPath, ConnectionMethod, TopologyConfig, NodeType } from './types.js';
+
+/**
+ * A graph representing infrastructure topology.
+ * 
+ * Nodes are infrastructure elements (hosts, containers, pods).
+ * Edges are connections between them (ssh, docker exec, kubectl exec).
+ * 
+ * @example
+ * const graph = new TopologyGraph();
+ * graph.addNode({ id: 'local', type: 'host' });
+ * graph.addNode({ id: 'prod-web-1', type: 'host' });
+ * graph.addEdge({ from: 'local', to: 'prod-web-1', method: 'ssh' });
+ * 
+ * const path = graph.findPath('local', 'prod-web-1');
+ * // => [{ from: 'local', to: 'prod-web-1', method: 'ssh' }]
+ */
+export class TopologyGraph {
+    private nodes: Map<string, GraphNode> = new Map();
+    private edges: Map<string, GraphEdge[]> = new Map();
+    private pathCache: Map<string, GraphPath | null> = new Map();
+
+    /**
+     * Add a node to the graph.
+     */
+    addNode(node: GraphNode): void {
+        this.nodes.set(node.id, node);
+        this.invalidateCache();
+    }
+
+    /**
+     * Get a node by ID.
+     */
+    getNode(id: string): GraphNode | undefined {
+        return this.nodes.get(id);
+    }
+
+    /**
+     * Check if a node exists.
+     */
+    hasNode(id: string): boolean {
+        return this.nodes.has(id);
+    }
+
+    /**
+     * Add an edge between two nodes.
+     */
+    addEdge(edge: GraphEdge): void {
+        let nodeEdges = this.edges.get(edge.from);
+        if (!nodeEdges) {
+            nodeEdges = [];
+            this.edges.set(edge.from, nodeEdges);
+        }
+        nodeEdges.push(edge);
+        this.invalidateCache();
+    }
+
+    /**
+     * Get all edges from a node.
+     */
+    getEdges(from: string): GraphEdge[] {
+        return this.edges.get(from) ?? [];
+    }
+
+    /**
+     * Find the shortest path between two nodes using BFS.
+     * Returns null if no path exists.
+     */
+    findPath(startId: string, endId: string): GraphPath | null {
+        // Check cache
+        const cacheKey = `${startId}->${endId}`;
+        if (this.pathCache.has(cacheKey)) {
+            const cached = this.pathCache.get(cacheKey);
+            return cached ?? null;
+        }
+
+        // Validate nodes exist
+        if (!this.nodes.has(startId) || !this.nodes.has(endId)) {
+            this.pathCache.set(cacheKey, null);
+            return null;
+        }
+
+        // Same node = empty path
+        if (startId === endId) {
+            const emptyPath: GraphPath = [];
+            this.pathCache.set(cacheKey, emptyPath);
+            return emptyPath;
+        }
+
+        // BFS
+        const queue: Array<{ id: string; path: GraphPath }> = [
+            { id: startId, path: [] }
+        ];
+        const visited = new Set<string>();
+
+        while (queue.length > 0) {
+            const current = queue.shift()!;
+            const { id, path } = current;
+
+            if (visited.has(id)) {
+                continue;
+            }
+            visited.add(id);
+
+            const neighbors = this.edges.get(id) ?? [];
+            for (const edge of neighbors) {
+                const newPath = [...path, edge];
+
+                if (edge.to === endId) {
+                    this.pathCache.set(cacheKey, newPath);
+                    return newPath;
+                }
+
+                if (!visited.has(edge.to)) {
+                    queue.push({ id: edge.to, path: newPath });
+                }
+            }
+        }
+
+        // No path found
+        this.pathCache.set(cacheKey, null);
+        return null;
+    }
+
+    /**
+     * Get all nodes of a specific type.
+     */
+    getNodesByType(type: NodeType): GraphNode[] {
+        return Array.from(this.nodes.values()).filter(n => n.type === type);
+    }
+
+    /**
+     * Get all nodes.
+     */
+    getAllNodes(): GraphNode[] {
+        return Array.from(this.nodes.values());
+    }
+
+    /**
+     * Get all edges.
+     */
+    getAllEdges(): GraphEdge[] {
+        const allEdges: GraphEdge[] = [];
+        for (const edges of this.edges.values()) {
+            allEdges.push(...edges);
+        }
+        return allEdges;
+    }
+
+    /**
+     * Remove a node and its edges.
+     */
+    removeNode(id: string): boolean {
+        const existed = this.nodes.delete(id);
+        this.edges.delete(id);
+        // Note: We don't remove edges pointing TO this node for performance
+        // The cache invalidation handles correctness
+        this.invalidateCache();
+        return existed;
+    }
+
+    /**
+     * Clear the entire graph.
+     */
+    clear(): void {
+        this.nodes.clear();
+        this.edges.clear();
+        this.invalidateCache();
+    }
+
+    /**
+     * Invalidate the path cache.
+     */
+    private invalidateCache(): void {
+        this.pathCache.clear();
+    }
+
+    /**
+     * Load nodes and edges from a configuration object.
+     */
+    loadFromConfig(config: TopologyConfig): void {
+        for (const node of config.nodes) {
+            this.addNode({
+                id: node.id,
+                type: node.type as NodeType,
+                name: node.name,
+                parent: node.parent,
+                metadata: node.metadata,
+            });
+        }
+
+        for (const edge of config.edges) {
+            this.addEdge({
+                from: edge.from,
+                to: edge.to,
+                method: edge.method as ConnectionMethod,
+                cost: edge.cost,
+                params: edge.params,
+            });
+        }
+    }
+
+    /**
+     * Add a link between two nodes, auto-creating nodes if needed.
+     */
+    addLink(
+        from: string,
+        to: string,
+        method: ConnectionMethod,
+        params?: Record<string, unknown>
+    ): void {
+        // Auto-create nodes if they don't exist
+        if (!this.nodes.has(from)) {
+            this.addNode({ id: from, type: 'host' });
+        }
+        if (!this.nodes.has(to)) {
+            // Infer type from method
+            const type: NodeType = method === 'docker' ? 'docker'
+                : method === 'lxc' ? 'lxc'
+                    : method === 'k8s-exec' ? 'k8s-pod'
+                        : 'host';
+            this.addNode({ id: to, type });
+        }
+
+        this.addEdge({
+            from,
+            to,
+            method,
+            cost: 1,
+            params,
+        });
+    }
+
+    /**
+     * Get the number of nodes.
+     */
+    get nodeCount(): number {
+        return this.nodes.size;
+    }
+
+    /**
+     * Get the number of edges.
+     */
+    get edgeCount(): number {
+        let count = 0;
+        for (const edges of this.edges.values()) {
+            count += edges.length;
+        }
+        return count;
+    }
+}
+
+// Singleton instance
+let instance: TopologyGraph | null = null;
+
+/**
+ * Get the global topology graph singleton.
+ */
+export function getTopologyGraph(): TopologyGraph {
+    if (!instance) {
+        instance = new TopologyGraph();
+    }
+    return instance;
+}
+
+/**
+ * Reset the global topology graph (clear all nodes/edges).
+ */
+export function resetTopologyGraph(): void {
+    if (instance) {
+        instance.clear();
+    }
+}
+
+/**
+ * Create a new independent topology graph.
+ */
+export function createTopologyGraph(): TopologyGraph {
+    return new TopologyGraph();
+}
diff --git a/packages/topology/src/index.ts b/packages/topology/src/index.ts
new file mode 100644
index 0000000..328818e
--- /dev/null
+++ b/packages/topology/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/topology - Public API
+ * 
+ * Infrastructure topology graph with BFS pathfinding.
+ */
+
+// Types
+export type {
+    NodeType,
+    ConnectionMethod,
+    GraphNode,
+    GraphEdge,
+    GraphPath,
+    TopologyConfig,
+} from './types.js';
+
+// Graph
+export {
+    TopologyGraph,
+    getTopologyGraph,
+    resetTopologyGraph,
+    createTopologyGraph,
+} from './graph.js';
diff --git a/packages/topology/src/types.ts b/packages/topology/src/types.ts
new file mode 100644
index 0000000..c6f8307
--- /dev/null
+++ b/packages/topology/src/types.ts
@@ -0,0 +1,70 @@
+/**
+ * @mset/topology - Type definitions
+ */
+
+/**
+ * Type of infrastructure node
+ */
+export type NodeType = 'host' | 'lxc' | 'docker' | 'k8s-pod' | 'tailscale' | 'vm' | 'local';
+
+/**
+ * Method used to connect between nodes
+ */
+export type ConnectionMethod = 'ssh' | 'lxc' | 'docker' | 'tailscale' | 'k8s-exec' | 'local';
+
+/**
+ * A node in the infrastructure topology
+ */
+export interface GraphNode {
+    /** Unique identifier for this node */
+    id: string;
+    /** Type of node */
+    type: NodeType;
+    /** Human-readable name (optional) */
+    name?: string;
+    /** Parent node ID (for nested nodes like containers) */
+    parent?: string;
+    /** Additional metadata */
+    metadata?: Record<string, unknown>;
+}
+
+/**
+ * An edge connecting two nodes
+ */
+export interface GraphEdge {
+    /** Source node ID */
+    from: string;
+    /** Destination node ID */
+    to: string;
+    /** Connection method to use */
+    method: ConnectionMethod;
+    /** Cost for pathfinding (lower = preferred, default: 1) */
+    cost?: number;
+    /** Connection parameters (e.g., port, user) */
+    params?: Record<string, unknown>;
+}
+
+/**
+ * A path through the topology (sequence of edges)
+ */
+export type GraphPath = GraphEdge[];
+
+/**
+ * Configuration for loading a topology from JSON
+ */
+export interface TopologyConfig {
+    nodes: Array<{
+        id: string;
+        type: string;
+        name?: string;
+        parent?: string;
+        metadata?: Record<string, unknown>;
+    }>;
+    edges: Array<{
+        from: string;
+        to: string;
+        method: string;
+        cost?: number;
+        params?: Record<string, unknown>;
+    }>;
+}
diff --git a/packages/topology/tests/graph.test.ts b/packages/topology/tests/graph.test.ts
new file mode 100644
index 0000000..21d63de
--- /dev/null
+++ b/packages/topology/tests/graph.test.ts
@@ -0,0 +1,224 @@
+import { describe, it, expect, beforeEach } from 'vitest';
+import {
+    TopologyGraph,
+    createTopologyGraph,
+    getTopologyGraph,
+    resetTopologyGraph,
+} from '../src/index.js';
+
+describe('TopologyGraph', () => {
+    let graph: TopologyGraph;
+
+    beforeEach(() => {
+        graph = createTopologyGraph();
+    });
+
+    describe('nodes', () => {
+        it('should add and retrieve nodes', () => {
+            graph.addNode({ id: 'node1', type: 'host', name: 'Server 1' });
+
+            const node = graph.getNode('node1');
+            expect(node).toBeDefined();
+            expect(node?.name).toBe('Server 1');
+            expect(node?.type).toBe('host');
+        });
+
+        it('should check node existence', () => {
+            graph.addNode({ id: 'exists', type: 'host' });
+
+            expect(graph.hasNode('exists')).toBe(true);
+            expect(graph.hasNode('missing')).toBe(false);
+        });
+
+        it('should remove nodes', () => {
+            graph.addNode({ id: 'to-remove', type: 'host' });
+            expect(graph.hasNode('to-remove')).toBe(true);
+
+            graph.removeNode('to-remove');
+            expect(graph.hasNode('to-remove')).toBe(false);
+        });
+
+        it('should get nodes by type', () => {
+            graph.addNode({ id: 'h1', type: 'host' });
+            graph.addNode({ id: 'h2', type: 'host' });
+            graph.addNode({ id: 'd1', type: 'docker' });
+
+            const hosts = graph.getNodesByType('host');
+            expect(hosts).toHaveLength(2);
+
+            const containers = graph.getNodesByType('docker');
+            expect(containers).toHaveLength(1);
+        });
+    });
+
+    describe('edges', () => {
+        it('should add and retrieve edges', () => {
+            graph.addNode({ id: 'a', type: 'host' });
+            graph.addNode({ id: 'b', type: 'host' });
+            graph.addEdge({ from: 'a', to: 'b', method: 'ssh' });
+
+            const edges = graph.getEdges('a');
+            expect(edges).toHaveLength(1);
+            expect(edges[0]?.to).toBe('b');
+            expect(edges[0]?.method).toBe('ssh');
+        });
+
```

</details>

---

### Commit: `89a3155`

**Message**: docs: add Feature deep dives - topology and secrets

```
Author: MSET Agent
Date: Sat Dec 27 10:26:56 2025 -0700

docs: add Feature deep dives - topology and secrets

Topology Deep Dive:
- Graph definition and traversal
- Spawning contexts (TopologyExtension)
- Path resolution

Secrets Deep Dive:
- Just-in-Time resolution flow
- Satchel for development
- Provider chain (Env -> Dotenv -> Vault -> Satchel)

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   4 +
 apps/docs/src/components/Layout.tsx                |   2 +
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 +++
 .../src/pages/architecture/SecretsDeepDive.tsx     | 108 ++++++++++++++++++++
 .../src/pages/architecture/TopologyDeepDive.tsx    | 111 +++++++++++++++++++++
 5 files changed, 237 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 4e67b26..095f20e 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -17,6 +17,8 @@ import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
 import { ExecutionDeepDivePage } from './pages/architecture/ExecutionDeepDive'
 import { ExtensionsDeepDivePage } from './pages/architecture/ExtensionsDeepDive'
 import { AuditDeepDivePage } from './pages/architecture/AuditDeepDive'
+import { TopologyDeepDivePage } from './pages/architecture/TopologyDeepDive'
+import { SecretsDeepDivePage } from './pages/architecture/SecretsDeepDive'
 
 function App() {
   return (
@@ -40,6 +42,8 @@ function App() {
           <Route path="architecture/execution" element={<ExecutionDeepDivePage />} />
           <Route path="architecture/extensions" element={<ExtensionsDeepDivePage />} />
           <Route path="architecture/audit" element={<AuditDeepDivePage />} />
+          <Route path="architecture/topology" element={<TopologyDeepDivePage />} />
+          <Route path="architecture/secrets" element={<SecretsDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index a440eda..ce57d9c 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -25,6 +25,8 @@ const architectureItems = [
     { path: '/architecture/execution', label: 'Layer 1: Execution' },
     { path: '/architecture/extensions', label: 'Layer 2: Extensions' },
     { path: '/architecture/audit', label: '@mset/audit' },
+    { path: '/architecture/topology', label: 'Topology & Spawning' },
+    { path: '/architecture/secrets', label: 'Secrets & Satchel' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index d2f9404..12b2907 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -39,6 +39,18 @@ const sections = [
         tagline: 'The extension pattern',
         description: 'How to inject behavior (Topology, Secrets, ProdGuard) without modifying core.',
     },
+    {
+        title: 'Topology & Spawning',
+        path: '/architecture/topology',
+        tagline: 'Navigating the graph',
+        description: 'How spawning works, path resolution, and graph traversal.',
+    },
+    {
+        title: 'Secrets & Satchel',
+        path: '/architecture/secrets',
+        tagline: 'Just-in-time resolution',
+        description: 'Secure secret handling, Satchel for dev, Vault for prod.',
+    },
     {
         title: '@mset/audit Deep Dive',
         path: '/architecture/audit',
diff --git a/apps/docs/src/pages/architecture/SecretsDeepDive.tsx b/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
new file mode 100644
index 0000000..6e53581
--- /dev/null
+++ b/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
@@ -0,0 +1,108 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function SecretsDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Feature Deep Dive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Secrets & Satchel</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Just-in-Time Resolution
+                </p>
+                <p className="text-xl text-slate-400">
+                    Secrets are never stored in the context. They are resolved only when needed,
+                    using a pluggable provider chain.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "A secret should exist in memory for milliseconds. It should be fetched, used, and forgotten.
+                    The context holds the <em>right</em> to access the secret, not the secret itself."
+                </blockquote>
+            </section>
+
+            {/* Resolution Flow */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Resolution Flow</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <ol className="space-y-4 relative border-l border-slate-800 ml-3 pl-8">
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">1</span>
+                                <div>
+                                    <strong className="text-emerald-400">Provider Request</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        A provider (e.g. GitHub) needs an API token. It calls <code className="text-slate-300">ctx.resolveSecret('GITHUB_TOKEN')</code>.
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">2</span>
+                                <div>
+                                    <strong className="text-blue-400">Extension Intercept</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The <code className="text-slate-300">SecretsExtension</code> intercepts the call.
+                                        It checks if the context has the required <code className="text-blue-400">secGrant('GITHUB_TOKEN')</code>.
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">3</span>
+                                <div>
+                                    <strong className="text-purple-400">Provider Chain</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The extension delegates to the configured provider chain (Env Vars → Dotenv → Vault → Satchel).
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">4</span>
+                                <div>
+                                    <strong className="text-emerald-400">Just-in-Time Use</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The secret is returned to the provider, used for the API call, and then discarded.
+                                    </p>
+                                </div>
+                            </li>
+                        </ol>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Satchel */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Satchel</h2>
+                <p className="text-slate-400 mb-6">
+                    Satchel is our secure, local secret store for development. It encrypts secrets at rest
+                    and provides them to the client during development workflows.
+                </p>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Development</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            <p className="mb-2">Uses <strong>SatchelProvider</strong>.</p>
+                            <p>Reads encrypted secrets from <code className="text-slate-300">~/.mset/satchel.json</code>.</p>
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Production</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            <p className="mb-2">Uses <strong>VaultProvider</strong> or <strong>EnvProvider</strong>.</p>
+                            <p>Reads from enterprise secret managers or environment variables.</p>
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/TopologyDeepDive.tsx b/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
new file mode 100644
index 0000000..76bf5e2
--- /dev/null
+++ b/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
@@ -0,0 +1,111 @@
+import { Card, CardContent } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function TopologyDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Feature Deep Dive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Topology & Spawning</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Navigating the Infrastructure Graph
+                </p>
+                <p className="text-xl text-slate-400">
+                    Topology allows the client to understand the relationships between infrastructure nodes.
+                    It enables intuitive navigation like <code className="text-slate-300">ctx.spawn('prod-db')</code>.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "The client shouldn't just be a collection of tools; it should be a map of your world.
+                    You should be able to 'move' to a server and run commands there."
+                </blockquote>
+            </section>
+
+            {/* The Graph */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Topology Graph</h2>
+                <p className="text-slate-400 mb-6">
+                    The graph defines nodes (servers, services, environments) and edges (connections).
+                    It is defined once and injected into the client.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`const graph = new TopologyGraph();
+
+// Define nodes
+graph.addNode({ id: 'local', type: 'laptop' });
+graph.addNode({ id: 'jump-host', type: 'server', metadata: { env: 'prod' } });
+graph.addNode({ id: 'prod-db', type: 'database', metadata: { env: 'prod' } });
+
+// Define connections
+graph.connect('local', 'jump-host'); // Direct access
+graph.connect('jump-host', 'prod-db'); // Access via jump host`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Spawning */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Spawning Contexts</h2>
+                <p className="text-slate-400 mb-6">
+                    The <code className="text-blue-400">spawn()</code> method creates a new context representing a different location.
+                    The <code className="text-emerald-400">TopologyExtension</code> intercepts this call to configure the new context.
+                </p>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                            <code>{`// 1. Start at local
+const local = client.context();
+
+// 2. Move to jump host
+// TopologyExtension finds path: local -> jump-host
+const jump = await local.spawn('jump-host');
+
+// 3. Move to database
+// TopologyExtension finds path: jump-host -> prod-db
+const db = await jump.spawn('prod-db');
+
+// Now commands run on the DB server (via SSH/Tunnel)
+await db.use(shellProvider).exec('ps aux');`}</code>
+                        </pre>
+                        <p className="text-sm text-slate-400 mt-4">
+                            <strong>Note:</strong> Spawning automatically adds <code className="text-emerald-400">topoGrant</code>s
+                            and <code className="text-emerald-400">envGrant</code>s based on the target node's metadata.
+                        </p>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Path Resolution */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Path Resolution</h2>
+                <p className="text-slate-400 mb-6">
+                    The system automatically calculates the shortest path between your current context
+                    and the target. It handles multi-hop jumps transparently.
+                </p>
+                <div className="p-6 bg-slate-900/50 rounded-lg border border-slate-800 font-mono text-sm text-slate-300">
+                    <div className="flex items-center gap-4 mb-4">
+                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">A</div>
+                        <div className="h-0.5 w-12 bg-slate-700"></div>
+                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">B</div>
+                        <div className="h-0.5 w-12 bg-slate-700"></div>
+                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">C</div>
+                    </div>
+                    <p>
+                        <span className="text-blue-400">ctxA</span>.spawn('C')
+                        <span className="text-slate-500"> → resolves path A → B → C → </span>
+                        <span className="text-emerald-400">ctxC</span>
+                    </p>
+                </div>
+            </section>
+        </div>
+    )
+}
```

</details>

---

### Commit: `6265cd2`

**Message**: docs: add architecture section - @mset/client entry + package graph

```
Author: MSET Agent
Date: Sat Dec 27 09:48:45 2025 -0700

docs: add architecture section - @mset/client entry + package graph

Architecture documentation for contributors/architects:
- @mset/client entry point: 4 export layers, auto-configuration, philosophy
- Package dependency graph: ASCII diagram, 33 packages, opt-in rules
- Navigation updated with Architecture section + sidebar

Each page follows structure: philosophy, visual, technical detail


 apps/docs/src/App.tsx                             |   6 +
 apps/docs/src/components/Layout.tsx               |  24 +-
 apps/docs/src/pages/architecture/Architecture.tsx |  64 ++++++
 apps/docs/src/pages/architecture/ClientEntry.tsx  | 260 ++++++++++++++++++++++
 apps/docs/src/pages/architecture/PackageGraph.tsx | 181 +++++++++++++++
 5 files changed, 529 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 5d53758..ea6e0f6 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -7,6 +7,9 @@ import { ContextPage } from './pages/concepts/Context'
 import { GrantsPage } from './pages/concepts/Grants'
 import { ProvidersPage } from './pages/concepts/Providers'
 import { ExecutionModesPage } from './pages/concepts/ExecutionModes'
+import { ArchitecturePage } from './pages/architecture/Architecture'
+import { ClientEntryPage } from './pages/architecture/ClientEntry'
+import { PackageGraphPage } from './pages/architecture/PackageGraph'
 
 function App() {
   return (
@@ -20,6 +23,9 @@ function App() {
           <Route path="concepts/grants" element={<GrantsPage />} />
           <Route path="concepts/providers" element={<ProvidersPage />} />
           <Route path="concepts/execution-modes" element={<ExecutionModesPage />} />
+          <Route path="architecture" element={<ArchitecturePage />} />
+          <Route path="architecture/client" element={<ClientEntryPage />} />
+          <Route path="architecture/packages" element={<PackageGraphPage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 938e7ec..93fa62e 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -5,6 +5,7 @@ import { Separator } from '@/components/ui/separator'
 const navItems = [
     { path: '/getting-started', label: 'Getting Started' },
     { path: '/concepts', label: 'Concepts' },
+    { path: '/architecture', label: 'Architecture' },
 ]
 
 const conceptItems = [
@@ -14,10 +15,20 @@ const conceptItems = [
     { path: '/concepts/execution-modes', label: 'Execution Modes' },
 ]
 
+const architectureItems = [
+    { path: '/architecture/client', label: '@mset/client' },
+    { path: '/architecture/packages', label: 'Package Graph' },
+]
+
 export function Layout() {
     const location = useLocation()
     const isLanding = location.pathname === '/'
     const isConcepts = location.pathname.startsWith('/concepts')
+    const isArchitecture = location.pathname.startsWith('/architecture')
+
+    const sidebarItems = isConcepts ? conceptItems : isArchitecture ? architectureItems : []
+    const sidebarTitle = isConcepts ? 'Core Concepts' : isArchitecture ? 'Architecture' : ''
+    const showSidebar = isConcepts || isArchitecture
 
     return (
         <div className="min-h-screen bg-slate-950 text-white">
@@ -49,18 +60,18 @@ export function Layout() {
 
             {/* Main content */}
             <div className="flex">
-                {/* Sidebar for concepts */}
-                {isConcepts && (
+                {/* Sidebar */}
+                {showSidebar && (
                     <aside className="w-64 border-r border-slate-800 p-6 sticky top-16 h-[calc(100vh-4rem)]">
-                        <h3 className="text-sm font-semibold text-slate-400 mb-4">Core Concepts</h3>
+                        <h3 className="text-sm font-semibold text-slate-400 mb-4">{sidebarTitle}</h3>
                         <nav className="space-y-1">
-                            {conceptItems.map((item) => (
+                            {sidebarItems.map((item) => (
                                 <Link
                                     key={item.path}
                                     to={item.path}
                                     className={`block px-3 py-2 rounded-md text-sm transition-colors ${location.pathname === item.path
-                                            ? 'bg-emerald-500/10 text-emerald-400'
-                                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
+                                        ? 'bg-emerald-500/10 text-emerald-400'
+                                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                         }`}
                                 >
                                     {item.label}
@@ -88,3 +99,4 @@ export function Layout() {
         </div>
     )
 }
+
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
new file mode 100644
index 0000000..a00e793
--- /dev/null
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -0,0 +1,64 @@
+import { Link } from 'react-router-dom'
+import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+const sections = [
+    {
+        title: '@mset/client Entry Point',
+        path: '/architecture/client',
+        tagline: 'Batteries included',
+        description: 'How the main package auto-configures the best experience, and the 4 export layers.',
+    },
+    {
+        title: 'Package Dependency Graph',
+        path: '/architecture/packages',
+        tagline: '33 packages, 4 layers',
+        description: 'Visual overview of all packages and their relationships, plus the opt-in rules.',
+    },
+    {
+        title: 'Grants Deep Dive',
+        path: '/architecture/grants',
+        tagline: 'Coming soon',
+        description: 'The type-state foundation — phantom types for compile-time permissions.',
+    },
+    {
+        title: 'Context Deep Dive',
+        path: '/architecture/context',
+        tagline: 'Coming soon',
+        description: 'The execution environment — immutable, accumulable, extensible.',
+    },
+]
+
+export function ArchitecturePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    For Contributors
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Architecture</h1>
+                <p className="text-xl text-slate-400">
+                    Deep dives into how the system works. For contributors, library authors, and architects.
+                </p>
+            </div>
+
+            <div className="grid gap-6">
+                {sections.map((section) => (
+                    <Link key={section.path} to={section.path}>
+                        <Card className="bg-slate-900/30 border-slate-800 hover:border-blue-500/30 transition-colors">
+                            <CardHeader>
+                                <div className="flex items-center justify-between">
+                                    <CardTitle className="text-xl text-slate-200">{section.title}</CardTitle>
+                                    <span className="text-sm text-blue-400">{section.tagline}</span>
+                                </div>
+                                <CardDescription className="text-slate-400 text-base">
+                                    {section.description}
+                                </CardDescription>
+                            </CardHeader>
+                        </Card>
+                    </Link>
+                ))}
+            </div>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/ClientEntry.tsx b/apps/docs/src/pages/architecture/ClientEntry.tsx
new file mode 100644
index 0000000..ed8fb27
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ClientEntry.tsx
@@ -0,0 +1,260 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
+
+export function ClientEntryPage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Architecture
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/client — The Entry Point</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Batteries included, configured by default
+                </p>
+                <p className="text-xl text-slate-400">
+                    For most users, this is the only package you need to import.
+                    It auto-configures the best experience.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "The default path is the best path. Everything is configured correctly
+                    unless you explicitly need something different."
+                </blockquote>
+                <p className="text-slate-300">
+                    When you import from <code className="text-blue-400">@mset/client</code>,
+                    several things happen automatically:
+                </p>
+                <ul className="mt-4 space-y-2 text-slate-400">
+                    <li className="flex items-start gap-3">
+                        <span className="text-blue-400">●</span>
+                        Built-in extensions are registered for discovery
+                    </li>
+                    <li className="flex items-start gap-3">
+                        <span className="text-blue-400">●</span>
+                        All common functionality is re-exported in one place
+                    </li>
+                    <li className="flex items-start gap-3">
+                        <span className="text-blue-400">●</span>
+                        Rich error handling with agent-friendly diagnostics is available
+                    </li>
+                </ul>
+            </section>
+
+            {/* Auto-Configuration */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">What Gets Auto-Configured</h2>
+                <Card className="bg-slate-900/50 border-slate-800 mb-6">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`// When you import from @mset/client, this runs automatically:
+
+import { registerExtension } from '@mset/extension-registry';
+
+// Built-in extensions are registered
+registerExtension({
+  name: 'topology',
+  description: 'Resolves spawn requests via topology graph',
+  package: '@mset/context-topology',
+  handles: ['spawn'],
+});
+
+registerExtension({
+  name: 'secrets',
+  description: 'Resolves secrets via configured providers',
+  package: '@mset/context-secrets',
+  handles: ['secret'],
+});
+
+registerExtension({
+  name: 'prod-guard',
+  description: 'Blocks dangerous operations in production',
+  package: '@mset/prod-guard',
+  handles: ['beforeUse'],
+});`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+                <p className="text-slate-400">
+                    This means <code className="text-blue-400">listExtensions()</code> returns
+                    useful information immediately, and agents can discover available features
+                    programmatically.
+                </p>
+            </section>
+
+            {/* The Four Layers */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">The Four Export Layers</h2>
+                <Tabs defaultValue="layer0" className="w-full">
+                    <TabsList className="bg-slate-900 border border-slate-800 w-full justify-start">
+                        <TabsTrigger value="layer0">Layer 0</TabsTrigger>
+                        <TabsTrigger value="layer1">Layer 1</TabsTrigger>
+                        <TabsTrigger value="layer2">Layer 2</TabsTrigger>
+                        <TabsTrigger value="layer3">Layer 3</TabsTrigger>
+                    </TabsList>
+
+                    <TabsContent value="layer0">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-blue-400">Layer 0: Primitives</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">The foundational building blocks.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Grant types and factories
+export { capGrant, secGrant, platGrant, topoGrant, ... };
+export type { Grant, CapGrant, SecGrant, Has, Gated };
+
+// Context
+export { createContext, ContextImpl };
+export type { IContext, IContextExtension, IProvider };
+
+// Executor
+export { registerExecutor, selectExecutor };
+export type { IExecutor, ExecutorResult };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/grants, @mset/context, @mset/executor, @mset/grants-info
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="layer1">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-purple-400">Layer 1: Execution Modes</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Different ways to run operations.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Trace (default - logs only)
+export { TraceExecutor, traceExecutor };
+
+// Mock (predictable test responses)
+export { MockExecutor, mockExecutor, configureMock };
+
+// DryRun (validate without executing)
+export { DryRunExecutor, dryRunExecutor };
+
+// Real (actually execute)
+export { RealExecutor, realExecutor };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/exec-trace, @mset/exec-mock, @mset/exec-dryrun, @mset/exec-real
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="layer2">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-yellow-400">Layer 2: Extensions</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Opt-in features that extend core.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Audit (via Visitor pattern)
+export { AuditCollector, AuditVisitor, globalAudit };
+export type { AuditEntry, AuditTrail };
+
+// Provider building (contrib)
+export { defineProvider, authorize, authorizeMock };
+export type { ProviderDefinition, MockFactory };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/audit, @mset/contrib
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="layer3">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">Layer 3: Agent-First</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Features designed for AI agent ergonomics.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Rich diagnostic errors
+export { AgentDiagnosticError };
+export type { AgentDiagnostics };
+
+// Extension discovery
+export { registerExtension, listExtensions };
+export { describeExtension, hasExtension };
+export type { ExtensionMeta };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/agent-errors, @mset/extension-registry
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+                </Tabs>
+            </section>
+
+            {/* When to NOT use @mset/client */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">When NOT To Use @mset/client</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">
+                            Use individual packages directly when:
+                        </p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-yellow-400">⚠</span>
+                                <span>You need <strong>absolute minimal bundle size</strong> and only use a few features</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-yellow-400">⚠</span>
+                                <span>You're <strong>building a library</strong> that shouldn't auto-register extensions</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-yellow-400">⚠</span>
+                                <span>You want to <strong>control exactly what gets configured</strong></span>
+                            </li>
+                        </ul>
+                        <pre className="mt-6 text-sm bg-slate-950 p-4 rounded-lg">
+                            <code>{`// Minimal imports (no auto-configuration)
+import { createContext } from '@mset/context';
+import { capGrant } from '@mset/grants';
+import { AgentDiagnosticError } from '@mset/agent-errors';`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Summary */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Summary</h2>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-blue-400">@mset/client</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Batteries included. Extensions pre-registered. Best for most users.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-400">Individual packages</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Minimal. No side effects. Best for library authors.
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/PackageGraph.tsx b/apps/docs/src/pages/architecture/PackageGraph.tsx
new file mode 100644
index 0000000..24e4d7c
--- /dev/null
+++ b/apps/docs/src/pages/architecture/PackageGraph.tsx
@@ -0,0 +1,181 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function PackageGraphPage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Architecture
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Package Dependency Graph</h1>
+                <p className="text-xl text-slate-400">
+                    33 packages organized into layers. Core has zero optional dependencies.
+                </p>
+            </div>
+
+            {/* The Graph */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">The Dependency Structure</h2>
+                <Card className="bg-slate-950 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-xs md:text-sm overflow-x-auto text-slate-300 leading-relaxed">
+                            <code>{`
+┌─────────────────────────────────────────────────────────────────────────────┐
+│                           @mset/client                                      │
+│                   (batteries included, auto-configures)                     │
+└───────────────────────────────┬─────────────────────────────────────────────┘
+                                │ re-exports all layers
+        ┌───────────────────────┼───────────────────────┬─────────────────────┐
+        │                       │                       │                     │
+        ▼                       ▼                       ▼                     ▼
+┌───────────────┐  ┌────────────────────┐  ┌─────────────────────┐  ┌─────────────────┐
+│   LAYER 0     │  │     LAYER 1        │  │      LAYER 2        │  │    LAYER 3      │
+│  PRIMITIVES   │  │ EXECUTION MODES    │  │    EXTENSIONS       │  │  AGENT-FIRST    │
+├───────────────┤  ├────────────────────┤  ├─────────────────────┤  ├─────────────────┤
+│ @mset/grants  │  │ @mset/exec-trace   │  │ @mset/audit         │  │ @mset/agent-    │
+│ @mset/context │  │ @mset/exec-mock    │  │ @mset/contrib       │  │   errors        │
+│ @mset/executor│  │ @mset/exec-dryrun  │  │ @mset/context-      │  │ @mset/extension-│
+│ @mset/grants- │  │ @mset/exec-real    │  │   topology          │  │   registry      │
+│   info        │  │                    │  │ @mset/context-      │  │                 │
+│               │  │                    │  │   secrets           │  │                 │
+│               │  │                    │  │ @mset/prod-guard    │  │                 │
+└───────┬───────┘  └────────────────────┘  └─────────────────────┘  └─────────────────┘
+        │
+        │ depended on by
+        ▼
+┌─────────────────────────────────────────────────────────────────────────────┐
+│                        PROVIDERS (@mset/provider-*)                         │
+├─────────────────────────────────────────────────────────────────────────────┤
+│ shell │ ssh │ ansible │ docker-compose │ kubernetes │ terraform │          │
+│ tailscale │ satchel │ fs │ json │ claude                                   │
+└─────────────────────────────────────────────────────────────────────────────┘
+                                │
+                                │ also depends on
+                                ▼
+┌─────────────────────────────────────────────────────────────────────────────┐
+│                           SUPPORTING PACKAGES                               │
+├─────────────────────────────────────────────────────────────────────────────┤
+│ @mset/topology │ @mset/secrets │ @mset/spawn │ @mset/preflight │ @mset/ccm │
+└─────────────────────────────────────────────────────────────────────────────┘
+`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Layer Descriptions */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">Layer Descriptions</h2>
+                <div className="space-y-4">
+                    <Card className="bg-slate-900/30 border-l-4 border-l-emerald-400 border-slate-800">
```

</details>

---

### Commit: `9f10271`

**Message**: feat: implement extension patterns for prod-guard, secrets, and topology

```
Author: MSET Agent
Date: Fri Dec 26 12:23:07 2025 -0700

feat: implement extension patterns for prod-guard, secrets, and topology


 docs/opt-in-architecture-walkthrough.md           |  22 +++++
 packages/context-secrets/package.json             |  32 +++++++
 packages/context-secrets/src/extension.ts         |  50 +++++++++++
 packages/context-secrets/src/index.ts             |   5 ++
 packages/context-secrets/tests/extension.test.ts  |  46 ++++++++++
 packages/context-secrets/tsconfig.json            |  26 ++++++
 packages/context-secrets/vitest.config.ts         |   9 ++
 packages/context-topology/package.json            |  34 +++++++
 packages/context-topology/src/extension.ts        |  77 ++++++++++++++++
 packages/context-topology/src/index.ts            |   5 ++
 packages/context-topology/tests/extension.test.ts |  71 +++++++++++++++
 packages/context-topology/tsconfig.json           |  26 ++++++
 packages/context-topology/vitest.config.ts        |   9 ++
 packages/context/src/impl.ts                      |  56 +++++++++++-
 packages/context/src/types.ts                     |  18 +++-
 packages/prod-guard/src/extension.ts              | 104 ++++++++++++++++++++++
 packages/prod-guard/src/index.ts                  |   4 +
 packages/prod-guard/tests/extension.test.ts       |  91 +++++++++++++++++++
 pnpm-lock.yaml                                    |  44 +++++++++
 19 files changed, 725 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/opt-in-architecture-walkthrough.md b/docs/opt-in-architecture-walkthrough.md
index 86685cb..aed8444 100644
--- a/docs/opt-in-architecture-walkthrough.md
+++ b/docs/opt-in-architecture-walkthrough.md
@@ -116,6 +116,25 @@ class TopologyExtension implements IContextExtension {
 const ctx = createContext().extend(new TopologyExtension(graph));
 ```
 
+### 4. Implemented Extensions
+
+We implemented three key extensions to demonstrate the power of the `IContextExtension` interface:
+
+#### ProdGuardExtension (`@mset/prod-guard`)
+-   **Hook:** `beforeUse`
+-   **Function:** Intercepts provider usage to enforce production safety checks.
+-   **Logic:** Checks if the context has `prodAuth` grant before allowing dangerous providers in production environments.
+
+#### SecretsExtension (`@mset/context-secrets`)
+-   **Hook:** `onSecretResolve`
+-   **Function:** Bridges `IContext` with `@mset/secrets`.
+-   **Logic:** Delegates `ctx.resolveSecret(key)` calls to a configured `ISecretProvider` or `SecretProviderChain`.
+
+#### TopologyExtension (`@mset/context-topology`)
+-   **Hook:** `onSpawnRequest`
+-   **Function:** Enables topology-aware spawning.
+-   **Logic:** Intercepts `ctx.spawn(nodeId)`, calculates the path using `@mset/topology` graph, and adds necessary `topoGrant` and `envGrant` to the child context.
+
 ---
 
 ## New Packages
@@ -124,6 +143,9 @@ const ctx = createContext().extend(new TopologyExtension(graph));
 |---------|---------|------|
 | `@mset/grants-info` | Grant introspection (collaborator) | ~186 LOC |
 | `@mset/exec-trace` | TraceExecutor implementation | ~40 LOC |
+| `@mset/prod-guard` | Production safety extension | ~114 LOC |
+| `@mset/context-secrets` | Secrets resolution extension | ~40 LOC |
+| `@mset/context-topology` | Topology-aware spawn extension | ~60 LOC |
 
 ---
 
diff --git a/packages/context-secrets/package.json b/packages/context-secrets/package.json
new file mode 100644
index 0000000..8d69abf
--- /dev/null
+++ b/packages/context-secrets/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/context-secrets",
+    "version": "0.1.0",
+    "description": "Secrets extension for Context - resolves secrets via IContextExtension",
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
+        "@mset/context": "workspace:*",
+        "@mset/secrets": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/context-secrets/src/extension.ts b/packages/context-secrets/src/extension.ts
new file mode 100644
index 0000000..0fe36e5
--- /dev/null
+++ b/packages/context-secrets/src/extension.ts
@@ -0,0 +1,50 @@
+/**
+ * SecretsExtension - Context extension for secret resolution
+ * 
+ * This extension bridges the context system with the secrets system.
+ * It allows contexts to resolve secrets using a configured provider chain.
+ * 
+ * @example
+ * import { SecretsExtension } from '@mset/context-secrets';
+ * import { SecretProviderChain } from '@mset/secrets';
+ * 
+ * const chain = new SecretProviderChain();
+ * const ctx = createContext()
+ *     .extend(new SecretsExtension(chain));
+ * 
+ * const secret = await ctx.resolveSecret('API_KEY');
+ */
+
+import type { IContext, IContextExtension } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import type { ISecretProvider } from '@mset/secrets';
+
+/**
+ * SecretsExtension implementation.
+ * Delegates secret resolution to a SecretProvider (or chain).
+ */
+export class SecretsExtension implements IContextExtension {
+    readonly name = 'secrets';
+
+    constructor(private readonly provider: ISecretProvider) { }
+
+    /**
+     * Resolve a secret using the configured provider.
+     */
+    async onSecretResolve(key: string, ctx: IContext<Grant>): Promise<string | null> {
+        try {
+            const resolution = await this.provider.resolve(key);
+            return resolution?.value ?? null;
+        } catch (error) {
+            // If provider throws (e.g. not found), return null to let other extensions try
+            return null;
+        }
+    }
+}
+
+/**
+ * Factory function for creating a SecretsExtension
+ */
+export function createSecretsExtension(provider: ISecretProvider): SecretsExtension {
+    return new SecretsExtension(provider);
+}
diff --git a/packages/context-secrets/src/index.ts b/packages/context-secrets/src/index.ts
new file mode 100644
index 0000000..4fd7887
--- /dev/null
+++ b/packages/context-secrets/src/index.ts
@@ -0,0 +1,5 @@
+/**
+ * @mset/context-secrets - Public API
+ */
+
+export { SecretsExtension, createSecretsExtension } from './extension.js';
diff --git a/packages/context-secrets/tests/extension.test.ts b/packages/context-secrets/tests/extension.test.ts
new file mode 100644
index 0000000..6ca23af
--- /dev/null
+++ b/packages/context-secrets/tests/extension.test.ts
@@ -0,0 +1,46 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '@mset/context';
+import { createSecretsExtension } from '../src/index.js';
+
+// Mock secret provider
+const mockProvider = {
+    name: 'mock',
+    resolve: async (key: string) => {
+        if (key === 'FOUND') return { value: 'secret-value', source: 'mock' };
+        return null;
+    },
+    exists: async () => true
+} as any;
+
+describe('SecretsExtension', () => {
+    it('should resolve existing secrets', async () => {
+        const ctx = createContext()
+            .extend(createSecretsExtension(mockProvider));
+
+        const secret = await ctx.resolveSecret('FOUND');
+        expect(secret).toBe('secret-value');
+    });
+
+    it('should return undefined for missing secrets', async () => {
+        const ctx = createContext()
+            .extend(createSecretsExtension(mockProvider));
+
+        const secret = await ctx.resolveSecret('MISSING');
+        expect(secret).toBeUndefined();
+    });
+
+    it('should work with multiple extensions', async () => {
+        const otherExt = {
+            name: 'other',
+            onSecretResolve: async (key: string) => key === 'OTHER' ? 'other-value' : null
+        };
+
+        const ctx = createContext()
+            .extend(createSecretsExtension(mockProvider))
+            .extend(otherExt);
+
+        expect(await ctx.resolveSecret('FOUND')).toBe('secret-value');
+        expect(await ctx.resolveSecret('OTHER')).toBe('other-value');
+        expect(await ctx.resolveSecret('MISSING')).toBeUndefined();
+    });
+});
diff --git a/packages/context-secrets/tsconfig.json b/packages/context-secrets/tsconfig.json
new file mode 100644
index 0000000..f4819e3
--- /dev/null
+++ b/packages/context-secrets/tsconfig.json
@@ -0,0 +1,26 @@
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
+        "esModuleInterop": true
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
diff --git a/packages/context-secrets/vitest.config.ts b/packages/context-secrets/vitest.config.ts
new file mode 100644
index 0000000..9ba0d9c
--- /dev/null
+++ b/packages/context-secrets/vitest.config.ts
@@ -0,0 +1,9 @@
+import { defineConfig } from 'vitest/config';
+
+export default defineConfig({
+    test: {
+        globals: true,
+        environment: 'node',
+        include: ['tests/**/*.test.ts'],
+    },
+});
diff --git a/packages/context-topology/package.json b/packages/context-topology/package.json
new file mode 100644
index 0000000..a3bfd2b
--- /dev/null
+++ b/packages/context-topology/package.json
@@ -0,0 +1,34 @@
+{
+    "name": "@mset/context-topology",
+    "version": "0.1.0",
+    "description": "Topology extension for Context - enables spawn-by-node-id",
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
+        "@mset/grants-info": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/topology": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4",
+        "@mset/prod-guard": "workspace:*"
+    }
+}
\ No newline at end of file
diff --git a/packages/context-topology/src/extension.ts b/packages/context-topology/src/extension.ts
new file mode 100644
index 0000000..bde1315
--- /dev/null
+++ b/packages/context-topology/src/extension.ts
@@ -0,0 +1,77 @@
+/**
+ * TopologyExtension - Context extension for topology-aware spawning
+ * 
+ * This extension bridges the context system with the topology graph.
+ * It allows spawning contexts by node ID, automatically resolving
+ * the path and adding necessary grants.
+ * 
+ * @example
+ * import { TopologyExtension } from '@mset/context-topology';
+ * import { getTopologyGraph } from '@mset/topology';
+ * 
+ * const ctx = createContext()
+ *     .extend(new TopologyExtension(getTopologyGraph()));
+ * 
+ * const remoteCtx = await ctx.spawn('prod-web-1');
+ */
+
+import type { Grant } from '@mset/grants';
+import { topoGrant, envGrant } from '@mset/grants';
+import { getTopologyPath } from '@mset/grants-info';
+import type { IContext, IContextExtension, SpawnOptions } from '@mset/context';
+import type { TopologyGraph } from '@mset/topology';
+
+/**
+ * TopologyExtension implementation.
+ * Resolves paths between nodes and configures child contexts.
+ */
+export class TopologyExtension implements IContextExtension {
+    readonly name = 'topology';
+
+    constructor(private readonly graph: TopologyGraph) { }
+
+    /**
+     * Handle spawn request for a node ID.
+     */
+    async onSpawnRequest(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
+        // 1. Determine current location
+        const path = getTopologyPath(ctx.grants);
+        const currentLocation = path.length > 0 ? path[path.length - 1] : 'local';
+
+        // 2. Find path in graph
+        const graphPath = this.graph.findPath(currentLocation, nodeId);
+
+        if (!graphPath) {
+            // If no path found, we can't handle this spawn
+            // Return null to let other extensions try (or fail if none)
+            return null;
+        }
+
+        // 3. Construct grants
+        const newGrants: Grant[] = [];
+
+        // Add topo grant for the target node
+        newGrants.push(topoGrant(nodeId));
+
+        // Check target node metadata for environment
+        const targetNode = this.graph.getNode(nodeId);
+        if (targetNode?.metadata?.env) {
+            newGrants.push(envGrant(targetNode.metadata.env as any));
+        }
+
+        // TODO: We could also add grants for the path (intermediate hops)
+        // But for now, we just jump to the target.
+
+        return {
+            add: newGrants,
+            // We might want to set strategies here if needed
+        };
+    }
+}
+
+/**
+ * Factory function for creating a TopologyExtension
+ */
+export function createTopologyExtension(graph: TopologyGraph): TopologyExtension {
+    return new TopologyExtension(graph);
+}
diff --git a/packages/context-topology/src/index.ts b/packages/context-topology/src/index.ts
new file mode 100644
index 0000000..6787c65
--- /dev/null
+++ b/packages/context-topology/src/index.ts
@@ -0,0 +1,5 @@
+/**
+ * @mset/context-topology - Public API
+ */
+
+export { TopologyExtension, createTopologyExtension } from './extension.js';
diff --git a/packages/context-topology/tests/extension.test.ts b/packages/context-topology/tests/extension.test.ts
new file mode 100644
index 0000000..c24b21a
--- /dev/null
+++ b/packages/context-topology/tests/extension.test.ts
@@ -0,0 +1,71 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '@mset/context';
+import { createTopologyGraph } from '@mset/topology';
+import { isAtLocation, isProductionContext } from '@mset/prod-guard'; // or grants-info
+import { createTopologyExtension } from '../src/index.js';
+
+// Helper to check location
+import { getTopologyPath } from '@mset/grants-info';
+
+describe('TopologyExtension', () => {
+    it('should spawn context on target node', async () => {
+        // Setup graph
+        const graph = createTopologyGraph();
+        graph.addNode({ id: 'local', type: 'host' });
+        graph.addNode({ id: 'remote', type: 'host' });
+        graph.addEdge({ from: 'local', to: 'remote', method: 'ssh' });
+
+        // Setup context
+        const ctx = createContext()
+            .extend(createTopologyExtension(graph));
+
+        // Spawn
+        const remoteCtx = await ctx.spawn('remote');
+
+        // Verify
+        const path = getTopologyPath(remoteCtx.grants);
+        expect(path).toContain('remote');
+        expect(path[path.length - 1]).toBe('remote');
+    });
+
+    it('should add environment grants from metadata', async () => {
+        // Setup graph
+        const graph = createTopologyGraph();
+        graph.addNode({ id: 'local', type: 'host' });
+        graph.addNode({
+            id: 'prod-db',
+            type: 'host',
+            metadata: { env: 'production' }
+        });
+        graph.addEdge({ from: 'local', to: 'prod-db', method: 'ssh' });
+
+        // Setup context
+        const ctx = createContext()
+            .extend(createTopologyExtension(graph));
+
+        // Spawn
+        const prodCtx = await ctx.spawn('prod-db');
+
+        // Verify
+        // We can check grants directly or use helper
+        const isProd = prodCtx.grants.some(g =>
+            (g as any)[Symbol.for('__env')] === 'production'
+        );
+        expect(isProd).toBe(true);
+    });
+
+    it('should fail if no path exists', async () => {
+        // Setup graph
+        const graph = createTopologyGraph();
+        graph.addNode({ id: 'local', type: 'host' });
+        graph.addNode({ id: 'isolated', type: 'host' });
+        // No edge
+
+        // Setup context
+        const ctx = createContext()
+            .extend(createTopologyExtension(graph));
+
+        // Spawn should fail
+        await expect(ctx.spawn('isolated')).rejects.toThrow(/No extension handled spawn request/);
+    });
+});
diff --git a/packages/context-topology/tsconfig.json b/packages/context-topology/tsconfig.json
new file mode 100644
index 0000000..f4819e3
--- /dev/null
+++ b/packages/context-topology/tsconfig.json
@@ -0,0 +1,26 @@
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
+        "esModuleInterop": true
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
diff --git a/packages/context-topology/vitest.config.ts b/packages/context-topology/vitest.config.ts
new file mode 100644
index 0000000..9ba0d9c
--- /dev/null
+++ b/packages/context-topology/vitest.config.ts
@@ -0,0 +1,9 @@
+import { defineConfig } from 'vitest/config';
+
+export default defineConfig({
```

</details>

---

### Commit: `c25b9da`

**Message**: feat: Add @mset/secrets and @mset/topology core packages

```
Author: MSET Agent
Date: Thu Dec 25 21:39:10 2025 -0700

feat: Add @mset/secrets and @mset/topology core packages

Two new core platform packages for foundation completeness:

## @mset/secrets (14 tests)
- ISecretProvider interface for pluggable backends
- SecretProviderChain for priority-ordered resolution
- EnvSecretProvider (process.env)
- LiteralSecretProvider (in-memory for testing)
- createSecretChain() factory

## @mset/topology (18 tests)
- TopologyGraph with BFS pathfinding
- Node types: host, lxc, docker, k8s-pod, tailscale, vm
- Connection methods: ssh, lxc, docker, tailscale, k8s-exec, local
- findPath() for multi-hop route discovery
- loadFromConfig() for JSON topology files
- addLink() with auto-node creation

Total: 19 packages, 207+ tests passing


 packages/secrets/package.json             |  27 +++
 packages/secrets/src/chain.ts             | 123 +++++++++++++
 packages/secrets/src/index.ts             |  21 +++
 packages/secrets/src/providers/env.ts     |  37 ++++
 packages/secrets/src/providers/literal.ts |  66 +++++++
 packages/secrets/src/types.ts             |  55 ++++++
 packages/secrets/tests/providers.test.ts  | 153 ++++++++++++++++
 packages/secrets/tsconfig.json            |  26 +++
 packages/secrets/vitest.config.ts         |   9 +
 packages/topology/package.json            |  27 +++
 packages/topology/src/graph.ts            | 284 ++++++++++++++++++++++++++++++
 packages/topology/src/index.ts            |  23 +++
 packages/topology/src/types.ts            |  70 ++++++++
 packages/topology/tests/graph.test.ts     | 224 +++++++++++++++++++++++
 packages/topology/tsconfig.json           |  26 +++
 packages/topology/vitest.config.ts        |   9 +
 pnpm-lock.yaml                            |  18 ++
 17 files changed, 1198 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/secrets/package.json b/packages/secrets/package.json
new file mode 100644
index 0000000..7a931fd
--- /dev/null
+++ b/packages/secrets/package.json
@@ -0,0 +1,27 @@
+{
+    "name": "@mset/secrets",
+    "version": "0.1.0",
+    "description": "Secret resolution chain - pluggable secret providers",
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
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/secrets/src/chain.ts b/packages/secrets/src/chain.ts
new file mode 100644
index 0000000..f40bf01
--- /dev/null
+++ b/packages/secrets/src/chain.ts
@@ -0,0 +1,123 @@
+/**
+ * SecretProviderChain - Prioritized secret resolution
+ */
+
+import type { ISecretProvider, ISecretProviderChain, SecretResolution } from './types.js';
+
+/**
+ * A chain of secret providers that tries each in order.
+ * 
+ * The first provider that returns a non-null result wins.
+ * 
+ * @example
+ * const chain = new SecretProviderChain([
+ *     new EnvSecretProvider(),
+ *     new LiteralSecretProvider({ FALLBACK_KEY: 'default' }),
+ * ]);
+ * 
+ * // Tries env first, then literal
+ * const secret = await chain.resolve('API_KEY');
+ */
+export class SecretProviderChain implements ISecretProviderChain {
+    readonly name = 'chain';
+    private providers: ISecretProvider[] = [];
+
+    constructor(providers: ISecretProvider[] = []) {
+        this.providers = [...providers];
+    }
+
+    /**
+     * Add a provider to the end of the chain (lowest priority).
+     */
+    addProvider(provider: ISecretProvider): void {
+        this.providers.push(provider);
+    }
+
+    /**
+     * Add a provider to the start of the chain (highest priority).
+     */
+    prependProvider(provider: ISecretProvider): void {
+        this.providers.unshift(provider);
+    }
+
+    /**
+     * Get all providers in the chain.
+     */
+    getProviders(): readonly ISecretProvider[] {
+        return [...this.providers];
+    }
+
+    /**
+     * Resolve a secret, trying each provider in order.
+     */
+    async resolve(key: string): Promise<SecretResolution | null> {
+        for (const provider of this.providers) {
+            const result = await provider.resolve(key);
+            if (result !== null) {
+                return result;
+            }
+        }
+        return null;
+    }
+
+    /**
+     * Check if a secret exists in any provider.
+     */
+    async exists(key: string): Promise<boolean> {
+        for (const provider of this.providers) {
+            if (await provider.exists(key)) {
+                return true;
+            }
+        }
+        return false;
+    }
+
+    /**
+     * Resolve multiple secrets at once.
+     */
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+}
+
+/**
+ * Create a secret provider chain with the given providers.
+ * Convenience function for cleaner API.
+ */
+export function createSecretChain(providers: ISecretProvider[] = []): SecretProviderChain {
+    return new SecretProviderChain(providers);
+}
+
+// Default chain singleton
+let defaultChain: SecretProviderChain | null = null;
+
+/**
+ * Get the default secret chain.
+ * Creates one with EnvSecretProvider if not already set.
+ */
+export function getDefaultSecretChain(): SecretProviderChain {
+    if (!defaultChain) {
+        // Lazy import to avoid circular deps
+        const { EnvSecretProvider } = require('./providers/env.js');
+        defaultChain = new SecretProviderChain([new EnvSecretProvider()]);
+    }
+    return defaultChain;
+}
+
+/**
+ * Set the default secret chain.
+ */
+export function setDefaultSecretChain(chain: SecretProviderChain): void {
+    defaultChain = chain;
+}
+
+/**
+ * Reset the default secret chain (for testing).
+ */
+export function resetDefaultSecretChain(): void {
+    defaultChain = null;
+}
diff --git a/packages/secrets/src/index.ts b/packages/secrets/src/index.ts
new file mode 100644
index 0000000..dbf34bd
--- /dev/null
+++ b/packages/secrets/src/index.ts
@@ -0,0 +1,21 @@
+/**
+ * @mset/secrets - Public API
+ * 
+ * Pluggable secret resolution from various backends.
+ */
+
+// Types
+export type { ISecretProvider, ISecretProviderChain, SecretResolution } from './types.js';
+
+// Chain
+export {
+    SecretProviderChain,
+    createSecretChain,
+    getDefaultSecretChain,
+    setDefaultSecretChain,
+    resetDefaultSecretChain,
+} from './chain.js';
+
+// Providers
+export { EnvSecretProvider } from './providers/env.js';
+export { LiteralSecretProvider } from './providers/literal.js';
diff --git a/packages/secrets/src/providers/env.ts b/packages/secrets/src/providers/env.ts
new file mode 100644
index 0000000..8faea2b
--- /dev/null
+++ b/packages/secrets/src/providers/env.ts
@@ -0,0 +1,37 @@
+/**
+ * EnvSecretProvider - Resolves secrets from environment variables
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Secret provider that reads from process.env.
+ * 
+ * This is the most common provider for production use.
+ */
+export class EnvSecretProvider implements ISecretProvider {
+    readonly name = 'env';
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = process.env[key];
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'env',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return process.env[key] !== undefined;
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+}
diff --git a/packages/secrets/src/providers/literal.ts b/packages/secrets/src/providers/literal.ts
new file mode 100644
index 0000000..39fcfa1
--- /dev/null
+++ b/packages/secrets/src/providers/literal.ts
@@ -0,0 +1,66 @@
+/**
+ * LiteralSecretProvider - In-memory secret storage
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Secret provider that stores secrets in memory.
+ * 
+ * Useful for:
+ * - Testing
+ * - Passing secrets programmatically
+ * - Overriding secrets at runtime
+ */
+export class LiteralSecretProvider implements ISecretProvider {
+    readonly name = 'literal';
+    private secrets: Map<string, string>;
+
+    constructor(secrets: Record<string, string> = {}) {
+        this.secrets = new Map(Object.entries(secrets));
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = this.secrets.get(key);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'literal',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return this.secrets.has(key);
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    /**
+     * Add or update a secret.
+     */
+    set(key: string, value: string): void {
+        this.secrets.set(key, value);
+    }
+
+    /**
+     * Remove a secret.
+     */
+    delete(key: string): boolean {
+        return this.secrets.delete(key);
+    }
+
+    /**
+     * Clear all secrets.
+     */
+    clear(): void {
+        this.secrets.clear();
+    }
+}
diff --git a/packages/secrets/src/types.ts b/packages/secrets/src/types.ts
new file mode 100644
index 0000000..a976bab
--- /dev/null
+++ b/packages/secrets/src/types.ts
@@ -0,0 +1,55 @@
+/**
+ * @mset/secrets - Secret Provider Types
+ */
+
+/**
+ * Result of resolving a secret
+ */
+export interface SecretResolution {
+    /** The secret value */
+    value: string;
+    /** Where this secret came from (e.g., 'env', 'vault', 'literal') */
+    source: string;
+}
+
+/**
+ * A provider that can resolve secrets from a specific backend.
+ * 
+ * Providers are stateless and should be safe to share across contexts.
+ */
+export interface ISecretProvider {
+    /** Name of this provider (for debugging/logging) */
+    readonly name: string;
+
+    /**
+     * Resolve a secret by key.
+     * Returns null if the secret is not found in this provider.
+     */
+    resolve(key: string): Promise<SecretResolution | null>;
+
+    /**
+     * Resolve multiple secrets at once.
+     * Default implementation calls resolve() for each key.
+     */
+    resolveMany?(keys: string[]): Promise<Map<string, SecretResolution | null>>;
+
+    /**
+     * Check if a secret exists without retrieving it.
+     */
+    exists(key: string): Promise<boolean>;
+}
+
+/**
+ * A chain of secret providers that tries each in order.
+ */
+export interface ISecretProviderChain extends ISecretProvider {
+    /**
+     * Add a provider to the end of the chain.
+     */
+    addProvider(provider: ISecretProvider): void;
+
+    /**
+     * Get all providers in the chain.
+     */
+    getProviders(): readonly ISecretProvider[];
+}
diff --git a/packages/secrets/tests/providers.test.ts b/packages/secrets/tests/providers.test.ts
new file mode 100644
index 0000000..c512b2f
--- /dev/null
+++ b/packages/secrets/tests/providers.test.ts
@@ -0,0 +1,153 @@
+import { describe, it, expect, beforeEach } from 'vitest';
+import {
+    SecretProviderChain,
+    EnvSecretProvider,
+    LiteralSecretProvider,
+    createSecretChain,
+} from '../src/index.js';
+
+describe('EnvSecretProvider', () => {
+    const provider = new EnvSecretProvider();
+
+    it('should resolve secrets from process.env', async () => {
+        process.env['TEST_SECRET_KEY'] = 'test-value';
+
+        const result = await provider.resolve('TEST_SECRET_KEY');
+
+        expect(result).not.toBeNull();
+        expect(result?.value).toBe('test-value');
+        expect(result?.source).toBe('env');
+
+        delete process.env['TEST_SECRET_KEY'];
+    });
+
+    it('should return null for missing secrets', async () => {
+        const result = await provider.resolve('DEFINITELY_NOT_SET_12345');
+
+        expect(result).toBeNull();
+    });
+
+    it('should check existence correctly', async () => {
+        process.env['EXISTS_KEY'] = 'yes';
+
+        expect(await provider.exists('EXISTS_KEY')).toBe(true);
+        expect(await provider.exists('DOES_NOT_EXIST')).toBe(false);
+
+        delete process.env['EXISTS_KEY'];
+    });
+});
+
+describe('LiteralSecretProvider', () => {
+    it('should resolve secrets from constructor map', async () => {
+        const provider = new LiteralSecretProvider({
+            API_KEY: '12345',
+            DB_PASS: 'secret',
+        });
+
+        const result = await provider.resolve('API_KEY');
+
+        expect(result?.value).toBe('12345');
+        expect(result?.source).toBe('literal');
+    });
+
+    it('should return null for missing secrets', async () => {
+        const provider = new LiteralSecretProvider({});
+
+        const result = await provider.resolve('MISSING');
+
+        expect(result).toBeNull();
+    });
+
+    it('should allow setting secrets dynamically', async () => {
+        const provider = new LiteralSecretProvider({});
+
+        provider.set('DYNAMIC_KEY', 'dynamic-value');
+        const result = await provider.resolve('DYNAMIC_KEY');
+
+        expect(result?.value).toBe('dynamic-value');
+    });
+
+    it('should allow deleting secrets', async () => {
+        const provider = new LiteralSecretProvider({ TO_DELETE: 'value' });
+
+        expect(await provider.exists('TO_DELETE')).toBe(true);
+        provider.delete('TO_DELETE');
+        expect(await provider.exists('TO_DELETE')).toBe(false);
+    });
+});
+
+describe('SecretProviderChain', () => {
+    it('should try providers in order', async () => {
+        const first = new LiteralSecretProvider({ KEY_A: 'from-first' });
+        const second = new LiteralSecretProvider({ KEY_A: 'from-second', KEY_B: 'only-second' });
+
+        const chain = new SecretProviderChain([first, second]);
+
+        // KEY_A should come from first (priority)
+        const resultA = await chain.resolve('KEY_A');
+        expect(resultA?.value).toBe('from-first');
+
+        // KEY_B should come from second (only place it exists)
+        const resultB = await chain.resolve('KEY_B');
+        expect(resultB?.value).toBe('only-second');
+    });
+
+    it('should return null if no provider has the secret', async () => {
+        const chain = new SecretProviderChain([
+            new LiteralSecretProvider({}),
+            new LiteralSecretProvider({}),
+        ]);
+
+        const result = await chain.resolve('NOWHERE');
+
+        expect(result).toBeNull();
+    });
+
+    it('should allow adding providers dynamically', async () => {
+        const chain = new SecretProviderChain([]);
+
+        chain.addProvider(new LiteralSecretProvider({ ADDED: 'yes' }));
+        const result = await chain.resolve('ADDED');
+
+        expect(result?.value).toBe('yes');
+    });
+
+    it('should allow prepending providers for higher priority', async () => {
+        const chain = new SecretProviderChain([
+            new LiteralSecretProvider({ KEY: 'original' }),
+        ]);
+
+        chain.prependProvider(new LiteralSecretProvider({ KEY: 'override' }));
+        const result = await chain.resolve('KEY');
+
+        expect(result?.value).toBe('override');
+    });
+
+    it('should check existence across all providers', async () => {
+        const chain = new SecretProviderChain([
+            new LiteralSecretProvider({ A: '1' }),
```

</details>

---

### Commit: `08090ba`

**Message**: feat(grants,context): Add topology and grant introspection

```
Author: MSET Agent
Date: Thu Dec 25 14:07:27 2025 -0700

feat(grants,context): Add topology and grant introspection

- Add introspection helpers to @mset/grants:
  - Type checkers: isCapGrant, isSecGrant, isPlatGrant, isTopoGrant, etc.
  - Value extractors: getCapValue, getSecValue, getTopoValue, etc.
  - High-level: getTopologyPath, isAtLocation, getCapabilities, etc.
- Add introspection properties to IContext:
  - ctx.topology - path through infrastructure graph
  - ctx.isAt(location) - check if at specific location
  - ctx.capabilities - list of capability names
  - ctx.secrets - list of secret names
  - ctx.platforms - list of platform names
  - ctx.resources - list of held resources
- 18 grants introspection tests + 10 context introspection tests

Total: 195 tests passing across 16 packages


 packages/context/src/impl.ts                 |  36 +++++
 packages/context/src/types.ts                |  40 ++++++
 packages/context/tests/introspection.test.ts |  94 ++++++++++++++
 packages/grants/src/index.ts                 |  26 ++++
 packages/grants/src/introspection.ts         | 185 ++++++++++++++++++++++++++
 packages/grants/tests/introspection.test.ts  | 188 +++++++++++++++++++++++++++
 6 files changed, 569 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index c3f210c..c2ead8a 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -6,6 +6,14 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants';
 import { AuditCollector, type AuditTrail } from '@mset/audit';
 import type { IContext, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
@@ -137,4 +145,32 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
     [Symbol.asyncDispose]: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
         await this.close();
     };
+
+    // =========================================================================
+    // Introspection Helpers
+    // =========================================================================
+
+    get topology(): readonly string[] {
+        return getTopologyPath(this._grants);
+    }
+
+    isAt(location: string): boolean {
+        return isAtLocation(this._grants, location);
+    }
+
+    get capabilities(): readonly string[] {
+        return getCapabilities(this._grants);
+    }
+
+    get secrets(): readonly string[] {
+        return getSecrets(this._grants);
+    }
+
+    get platforms(): readonly string[] {
+        return getPlatforms(this._grants);
+    }
+
+    get resources(): readonly string[] {
+        return getResources(this._grants);
+    }
 }
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index 28d0ce4..50db5f5 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -115,4 +115,44 @@ export interface IContext<G extends Grant> {
      * Unique identifier for this context (used in audit entries)
      */
     readonly id: string;
+
+    // =========================================================================
+    // Introspection Helpers
+    // =========================================================================
+
+    /**
+     * Get the topology path - where this context is in the infrastructure
+     * @example ctx.topology // ['jump-host', 'prod-web-1', 'docker:app']
+     */
+    readonly topology: readonly string[];
+
+    /**
+     * Check if this context is at a specific location
+     * @example ctx.isAt('prod-web-1') // true
+     */
+    isAt(location: string): boolean;
+
+    /**
+     * Get all capability names on this context
+     * @example ctx.capabilities // ['trace', 'mock', 'execute']
+     */
+    readonly capabilities: readonly string[];
+
+    /**
+     * Get all secret names on this context
+     * @example ctx.secrets // ['SSH_KEY', 'API_TOKEN']
+     */
+    readonly secrets: readonly string[];
+
+    /**
+     * Get all platform names on this context
+     * @example ctx.platforms // ['linux', 'docker']
+     */
+    readonly platforms: readonly string[];
+
+    /**
+     * Get all resources held by this context
+     * @example ctx.resources // ['ssh-connection', 'db-pool']
+     */
+    readonly resources: readonly string[];
 }
diff --git a/packages/context/tests/introspection.test.ts b/packages/context/tests/introspection.test.ts
new file mode 100644
index 0000000..38d794d
--- /dev/null
+++ b/packages/context/tests/introspection.test.ts
@@ -0,0 +1,94 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '../src/factory.js';
+import { capGrant, secGrant, topoGrant, platGrant, resourceGrant } from '@mset/grants';
+
+describe('Context Introspection', () => {
+    describe('topology', () => {
+        it('should return empty array for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.topology).toEqual([]);
+        });
+
+        it('should return topology from grants', () => {
+            const ctx = createContext().spawn({
+                add: [topoGrant('jump-host')],
+            }).spawn({
+                add: [topoGrant('prod-web-1')],
+            });
+
+            expect(ctx.topology).toContain('jump-host');
+            expect(ctx.topology).toContain('prod-web-1');
+        });
+    });
+
+    describe('isAt', () => {
+        it('should check if at location', () => {
+            const ctx = createContext().spawn({
+                add: [topoGrant('prod-web-1')],
+            });
+
+            expect(ctx.isAt('prod-web-1')).toBe(true);
+            expect(ctx.isAt('staging-web-1')).toBe(false);
+        });
+    });
+
+    describe('capabilities', () => {
+        it('should return trace for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.capabilities).toContain('trace');
+        });
+
+        it('should accumulate capabilities', async () => {
+            const ctx = await createContext().assertGrant(capGrant('execute'));
+            expect(ctx.capabilities).toContain('trace');
+            expect(ctx.capabilities).toContain('execute');
+        });
+    });
+
+    describe('secrets', () => {
+        it('should return empty for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.secrets).toEqual([]);
+        });
+
+        it('should return secrets from grants', async () => {
+            const ctx = await createContext()
+                .assertGrant(secGrant('SSH_KEY'))
+                .then(c => c.assertGrant(secGrant('API_TOKEN')));
+
+            expect(ctx.secrets).toContain('SSH_KEY');
+            expect(ctx.secrets).toContain('API_TOKEN');
+        });
+    });
+
+    describe('platforms', () => {
+        it('should return empty for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.platforms).toEqual([]);
+        });
+
+        it('should return platforms from grants', () => {
+            const ctx = createContext().spawn({
+                add: [platGrant('linux'), platGrant('docker')],
+            });
+
+            expect(ctx.platforms).toContain('linux');
+            expect(ctx.platforms).toContain('docker');
+        });
+    });
+
+    describe('resources', () => {
+        it('should return empty for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.resources).toEqual([]);
+        });
+
+        it('should return resources from grants', () => {
+            const ctx = createContext().spawn({
+                add: [resourceGrant('ssh-connection')],
+            });
+
+            expect(ctx.resources).toContain('ssh-connection');
+        });
+    });
+});
diff --git a/packages/grants/src/index.ts b/packages/grants/src/index.ts
index 2b24747..8b2b20b 100644
--- a/packages/grants/src/index.ts
+++ b/packages/grants/src/index.ts
@@ -33,3 +33,29 @@ export {
     getGrantStrategy,
     getRegisteredCategories,
 } from './registry.js';
+
+// Introspection
+export {
+    // Type checkers
+    isCapGrant,
+    isSecGrant,
+    isPlatGrant,
+    isTopoGrant,
+    isStateGrant,
+    isResourceGrant,
+    // Value extractors
+    getCapValue,
+    getSecValue,
+    getPlatValue,
+    getTopoValue,
+    getStateValue,
+    getResourceValue,
+    // High-level helpers
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+    getStateKeys,
+} from './introspection.js';
diff --git a/packages/grants/src/introspection.ts b/packages/grants/src/introspection.ts
new file mode 100644
index 0000000..b67a193
--- /dev/null
+++ b/packages/grants/src/introspection.ts
@@ -0,0 +1,185 @@
+/**
+ * Grant Introspection - Extract values from grant objects
+ * 
+ * These helpers allow runtime inspection of grants to determine
+ * what capabilities, topology, etc. are present on a context.
+ */
+
+import type { Grant } from './types.js';
+
+// Brand symbols used for identifying grant types
+const CAP_SYMBOL = Symbol.for('__cap');
+const SEC_SYMBOL = Symbol.for('__sec');
+const PLAT_SYMBOL = Symbol.for('__plat');
+const TOPO_SYMBOL = Symbol.for('__topo');
+const STATE_SYMBOL = Symbol.for('__state');
+const RESOURCE_SYMBOL = Symbol.for('__resource');
+
+/**
+ * Check if a grant is a capability grant
+ */
+export function isCapGrant(grant: Grant): boolean {
+    return CAP_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a secret grant
+ */
+export function isSecGrant(grant: Grant): boolean {
+    return SEC_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a platform grant
+ */
+export function isPlatGrant(grant: Grant): boolean {
+    return PLAT_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a topology grant
+ */
+export function isTopoGrant(grant: Grant): boolean {
+    return TOPO_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a state grant
+ */
+export function isStateGrant(grant: Grant): boolean {
+    return STATE_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a resource grant
+ */
+export function isResourceGrant(grant: Grant): boolean {
+    return RESOURCE_SYMBOL in (grant as object);
+}
+
+/**
+ * Get the value of a capability grant
+ */
+export function getCapValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[CAP_SYMBOL];
+}
+
+/**
+ * Get the value of a secret grant
+ */
+export function getSecValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[SEC_SYMBOL];
+}
+
+/**
+ * Get the value of a platform grant
+ */
+export function getPlatValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[PLAT_SYMBOL];
+}
+
+/**
+ * Get the value of a topology grant
+ */
+export function getTopoValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[TOPO_SYMBOL];
+}
+
+/**
+ * Get the value of a state grant
+ */
+export function getStateValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[STATE_SYMBOL];
+}
+
+/**
+ * Get the value of a resource grant
+ */
+export function getResourceValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[RESOURCE_SYMBOL];
+}
+
+// =============================================================================
+// High-Level Introspection
+// =============================================================================
+
+/**
+ * Extract all topology locations from a list of grants
+ * Returns the path through the infrastructure graph
+ * 
+ * @example
+ * getTopologyPath(ctx.grants)
+ * // ['jump-host', 'prod-web-1', 'docker:app']
+ */
+export function getTopologyPath(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isTopoGrant)
+        .map(g => getTopoValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Check if context is at a specific location
+ * 
+ * @example
+ * isAtLocation(ctx.grants, 'prod-web-1') // true
+ */
+export function isAtLocation(grants: readonly Grant[], location: string): boolean {
+    return getTopologyPath(grants).includes(location);
+}
+
+/**
+ * Get all capability values from grants
+ */
+export function getCapabilities(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isCapGrant)
+        .map(g => getCapValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all secret names from grants
+ */
+export function getSecrets(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isSecGrant)
+        .map(g => getSecValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all platform values from grants
+ */
+export function getPlatforms(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isPlatGrant)
+        .map(g => getPlatValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all resource values from grants
+ */
+export function getResources(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isResourceGrant)
+        .map(g => getResourceValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all state keys from grants
+ */
+export function getStateKeys(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isStateGrant)
+        .map(g => getStateValue(g))
+        .filter((v): v is string => v !== undefined);
+}
diff --git a/packages/grants/tests/introspection.test.ts b/packages/grants/tests/introspection.test.ts
new file mode 100644
index 0000000..770a775
--- /dev/null
+++ b/packages/grants/tests/introspection.test.ts
@@ -0,0 +1,188 @@
+import { describe, it, expect } from 'vitest';
+import {
+    capGrant,
+    secGrant,
+    platGrant,
+    topoGrant,
+    stateGrant,
+    resourceGrant,
+    // Type checkers
+    isCapGrant,
+    isSecGrant,
+    isPlatGrant,
+    isTopoGrant,
+    isStateGrant,
+    isResourceGrant,
+    // Value extractors
+    getCapValue,
+    getSecValue,
+    getPlatValue,
+    getTopoValue,
+    getStateValue,
+    getResourceValue,
+    // High-level helpers
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+    getStateKeys,
+} from '../src/index.js';
+
+describe('Grant Introspection', () => {
+    describe('Type checkers', () => {
+        it('should identify capability grants', () => {
+            const cap = capGrant('execute');
+            expect(isCapGrant(cap)).toBe(true);
+            expect(isSecGrant(cap)).toBe(false);
+            expect(isTopoGrant(cap)).toBe(false);
+        });
+
+        it('should identify secret grants', () => {
+            const sec = secGrant('SSH_KEY');
+            expect(isSecGrant(sec)).toBe(true);
+            expect(isCapGrant(sec)).toBe(false);
+        });
+
+        it('should identify platform grants', () => {
+            const plat = platGrant('linux');
+            expect(isPlatGrant(plat)).toBe(true);
+            expect(isCapGrant(plat)).toBe(false);
+        });
+
+        it('should identify topology grants', () => {
+            const topo = topoGrant('prod-web-1');
+            expect(isTopoGrant(topo)).toBe(true);
+            expect(isPlatGrant(topo)).toBe(false);
+        });
+
+        it('should identify state grants', () => {
+            const state = stateGrant('git:path');
+            expect(isStateGrant(state)).toBe(true);
+            expect(isTopoGrant(state)).toBe(false);
+        });
+
+        it('should identify resource grants', () => {
+            const res = resourceGrant('ssh-connection');
+            expect(isResourceGrant(res)).toBe(true);
```

</details>

---

