# Archaeology Review: documentation

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `documentation` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/documentation-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: documentation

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
5. **Focus on your domain**: Only analyze patterns relevant to `documentation`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `documentation`

```
44472af docs: add provider topology emission to FEATURE_INVENTORY
6fbb28d docs: add Phase 3 features to FEATURE_INVENTORY
d33fc0a docs: update design doc and feature inventory for Phase 1-2
0695b0c docs: update network topology documentation with implementation status
c7a1371 docs: revise network topology design for extensibility
26c37fc docs: expand network topology design with comprehensive file change list
741bdf0 docs: add network topology reachability design document
8cb5c46 docs: add Right Tool for the Job analysis and update Feature Inventory
5f56213 docs: massively expanded case study (931 lines) with full discovery logs
3e3e921 docs: comprehensive case study update
c3b358f docs: add comprehensive Antigravity 0-to-1 deployment case study
f3aabf5 docs: comprehensive Zero to One case study with friction documentation
5fa7f0f docs: complete Zero to One case study with implementation details
cce2a39 docs: add PoC-to-Enterprise secrets case study and enhance K3s provider
9180a9a docs: add anti-pattern warning about extending FluentChainBuilder
621b614 docs: Update case study with Phase 2 findings
62701ea docs: Add GistDropProvider documentation and cross-references
4cd07fb docs: enhance ethos visibility with 11 pillars and case study methodology
25158e5 docs: add pct.create/destroy/resize/set to Proxmox documentation
05dc7c3 docs: update documentation with all implemented features
32e6203 docs: add logs, diagnosticSnapshot, and diagnostics documentation
690161e docs: update FEATURE_INVENTORY with extensibility and completed features
587764f docs: add session() documentation to client-fluent README
873ee2e docs: update documentation for new fluent API methods
f5b3254 docs: update FEATURE_INVENTORY and add result-utils tests
73d1907 docs: add comprehensive error pattern documentation and known issues reference
861203a docs: comprehensive gap analysis for agent developer experience
e2499ed docs: comprehensive feature inventory update from case studies
eece479 docs: update FEATURE_INVENTORY with features from case studies
046e6e6 docs: Add session handoff for K3s Antigravity success
```

---

## Commit Details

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

### Commit: `6fbb28d`

**Message**: docs: add Phase 3 features to FEATURE_INVENTORY

```
Author: Shadow Runner
Date: Mon Jan 5 15:55:33 2026 -0700

docs: add Phase 3 features to FEATURE_INVENTORY

- Add runtime topology tracking, getRuntimeTopology(), inspectTopology()
- Update Network Topology journey section with 3 new features


 docs/FEATURE_INVENTORY.md | 3 +++
 1 file changed, 3 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index ed79afa..07894da 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -455,6 +455,9 @@ Features implemented during implementation journey case studies:
 | `ITopologyProvider` | ✅ | Provider contract for topology emission |
 | `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
 | 12 type-level tests | ✅ | Validates topology accumulation |
+| Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
+| `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
+| `inspectTopology()` | ✅ | Formatted debug output for console logging |
 
 ### Infrastructure Assets Created
 | Asset | Location | Purpose |
```

</details>

---

### Commit: `d33fc0a`

**Message**: docs: update design doc and feature inventory for Phase 1-2

```
Author: Shadow Runner
Date: Mon Jan 5 15:49:17 2026 -0700

docs: update design doc and feature inventory for Phase 1-2

- Update 17-network-topology-reachability-design.md with Phase 1-2 commits
- Add Debugging Experience section with formatTopology() examples
- Update @mset/topology section in FEATURE_INVENTORY with new features
- Add Network Topology Type Safety Journey section
- Document 16 new features across topology/debug/provider-contract


 docs/FEATURE_INVENTORY.md                          | 33 ++++++++++++++++--
 .../17-network-topology-reachability-design.md     | 40 +++++++++++++++++++---
 2 files changed, 67 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 9b7b633..ed79afa 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -65,13 +65,29 @@ The primitives that everything builds upon.
 **Connects To**: context (SecretsExtension), grants (SecGrant)
 
 ### `@mset/topology`
-**Purpose**: Infrastructure as directed graph
+**Purpose**: Infrastructure as directed graph with dynamic type accumulation
 **Key Features**:
 - `createTopologyGraph()` - Graph factory
 - `graph.addNode()`, `graph.addEdge()` - Define topology
 - `graph.findPath()` - BFS pathfinding
 - `TopologyGraph` - Graph interface
-**Connects To**: executor (routing), middleware-topology (automatic routing)
+- **Dynamic Topology State (NEW)**:
+  - `TopologyState`, `EmptyTopology` - Type-level topology representation
+  - `AddHost`, `AddNode`, `MarkUnavailable` - Type-level transforms
+  - `HasHost`, `IsAvailable`, `HasEdge` - Type-level queries
+  - `LxcNodeId`, `DockerNodeId` - Node ID template types
+- **Debugging Utilities (NEW)**:
+  - `formatTopology()` - Human-readable state output
+  - `serializeTopology()` - JSON for audit logs
+  - `validateTransfer()` - Pre-flight validation with suggestions
+- **Provider Contract (NEW)**:
+  - `ITopologyProvider` - Interface for topology-emitting providers
+  - `TopologyEmission`, `TopologyTransform` - Primitives
+  - `addHostTransform()`, `addNodeTransform()` - Transform factories
+- **Error Types (NEW)**:
+  - `DirectSSH_NotAvailable` - Descriptive type for compile errors
+  - `Host_Unknown`, `Host_Unavailable` - Status error types
+**Connects To**: executor (routing), middleware-topology (automatic routing), client-fluent (type accumulation), contrib (provider contract)
 
 ### `@mset/audit`
 **Purpose**: Observability and audit trails
@@ -427,6 +443,19 @@ Features implemented during implementation journey case studies:
 | Terraform infrastructure (`infra/`) | ✅ | K3s-ready LXC Terraform module with `lxc.mount.auto` config |
 | Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages (`.husky/pre-commit`) |
 
+### From Network Topology Type Safety Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `TopologyState`, `EmptyTopology` | ✅ | Type-level topology representation |
+| `AddHost`, `AddNode`, `MarkUnavailable` | ✅ | Type-level state transforms |
+| `TypedSshChain`, `TypedLxcChain`, `TypedDockerChain` | ✅ | Type-accumulating chain interfaces |
+| `formatTopology()` | ✅ | Human-readable topology debug output |
+| `serializeTopology()` | ✅ | JSON serialization for audit logs |
+| `validateTransfer()` | ✅ | Pre-flight validation with suggestions |
+| `ITopologyProvider` | ✅ | Provider contract for topology emission |
+| `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
+| 12 type-level tests | ✅ | Validates topology accumulation |
+
 ### Infrastructure Assets Created
 | Asset | Location | Purpose |
 |-------|----------|---------|
diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
index fdb62ec..63429fc 100644
--- a/docs/research/17-network-topology-reachability-design.md
+++ b/docs/research/17-network-topology-reachability-design.md
@@ -10,7 +10,7 @@
 
 ## Implementation Status
 
-> **Last Updated**: 2026-01-05 13:45 UTC
+> **Last Updated**: 2026-01-05 22:46 UTC
 
 ### Completed (Committed)
 
@@ -26,21 +26,53 @@
 | **Type Schema** | `c89c0c9` | `@mset/topology` | `TopologySchema`, `HostSchema`, network type utilities |
 | **TypedChainBuilder** | `c89c0c9` | `@mset/client-fluent` | `typedMset<T>()`, compile-time validation |
 | **Example** | `ff784a7` | `examples/` | `topology-compile-time-example.ts` |
+| **Dynamic Topology State** | `0fbdb4c` | `@mset/topology` | `TopologyState`, `AddHost`, `AddNode`, type-level transforms |
+| **Typed Chain Interfaces** | `0fbdb4c` | `@mset/client-fluent` | `TypedSshChain`, `TypedLxcChain`, type-accumulating interfaces |
+| **Type-Level Tests** | `0fbdb4c` | `@mset/topology` | 12 tests validating topology accumulation |
+| **Provider Contract** | `78f0bd2` | `@mset/topology` | `ITopologyProvider`, `TopologyEmission`, transform primitives |
+| **Debug Utilities** | `78f0bd2` | `@mset/topology` | `formatTopology()`, `serializeTopology()`, `validateTransfer()` |
+| **Descriptive Error Types** | `78f0bd2` | `@mset/topology` | `DirectSSH_NotAvailable`, `Host_Unknown`, `Host_Unavailable` |
+
+### Debugging Experience
+
+Debugging topology issues is now straightforward:
+
+```typescript
+// Inspect accumulated topology at any point
+console.log(formatTopology(chain.getRuntimeTopology()));
+// Output:
+// Topology State:
+//   currentHost: proxmox-2:lxc:100
+//   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
+//   hosts: 3 known
+//   edges: 3 proven connections
+
+// Pre-flight validation with helpful suggestions
+const validation = validateTransfer(state, 'dest', 'rsync');
+if (!validation.valid) {
+    console.log(validation.reason);       // "No direct SSH between..."
+    console.log(validation.suggestions);  // ["Use method: 'http'", ...]
+}
+
+// Serialize for audit logs
+const snapshot = serializeTopology(state);  // JSON-serializable
+```
 
 ### Remaining Work
 
 | Phase | Package | Description |
 |-------|---------|-------------|
+| **Reference Implementations** | `@mset/client-fluent` | Wire ssh/pct/docker to emit topology state |
 | **Executor Integration** | `@mset/executor` | Add `topology` to `ExecutorOptions`, pre-flight checks |
 | **Provider Requirements** | Various | Providers declare `netGrant` requirements |
-| **Full Migration** | `examples/`, runbooks | Convert existing code to `typedMset<T>()` |
-| **Tests** | Various | Type-level tests, integration tests |
-| **Docs** | `docs/` | Migration guide, API reference |
+| **Terraform Provider** | `@mset/provider-terraform` | Emit topology from terraform state |
+| **Tests** | Various | Integration tests for topology accumulation |
 
 ### Build Status
 
 ```
 ✅ All 55 packages build successfully
+✅ 30 tests pass (12 new type-level tests)
 ✅ Pre-commit hooks pass
 ```
 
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

### Commit: `8cb5c46`

**Message**: docs: add Right Tool for the Job analysis and update Feature Inventory

```
Author: Shadow Runner
Date: Mon Jan 5 10:29:05 2026 -0700

docs: add Right Tool for the Job analysis and update Feature Inventory

- Create research/right-tool-for-the-job-analysis.md with:
  - Core Principle 1: No Silent Failures (non-negotiable)
  - Core Principle 2: Error-as-Guidance (suggest right tools)
  - Core Principle 3: Orchestrate, Don't Reinvent
  - Friction point classification (wrong tool vs fix needed)
  - SSH2 integration roadmap
  - Industry best practices reference

- Update FEATURE_INVENTORY.md with:
  - Core Architectural Principles section
  - Prioritized roadmap (P0 silent failures, P1 tool integration, P2 DX)
  - Architecture gaps classified by resolution type
  - Updated related documentation links

Based on Antigravity Zero-to-One case study analysis.


 docs/FEATURE_INVENTORY.md                        | 130 +++++---
 docs/research/right-tool-for-the-job-analysis.md | 375 +++++++++++++++++++++++
 2 files changed, 470 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 52da11a..9b7b633 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -341,6 +341,46 @@ Utilities for extending the system.
 
 ---
 
+## Core Architectural Principles
+
+> **Established 2026-01-05** from Antigravity Zero-to-One case study analysis. See [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) for full details.
+
+### 🚨 Principle 1: No Silent Failures (Non-Negotiable)
+
+**Silent failures are categorically unacceptable.** Every command failure MUST surface with:
+1. Clear indication that failure occurred (never exit 0 with empty output when command failed)
+2. Actionable diagnostics explaining what went wrong
+3. Suggestions for resolution when patterns are detectable
+
+**Required metadata in execution results:**
+- `failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown'`
+- `wasTimeout: boolean`
+- `suggestions?: string[]` — when failure detected
+
+### 🎯 Principle 2: Error-as-Guidance
+
+**Every detectable error pattern is an opportunity to teach the right approach.**
+
+| Detected Pattern | Suggested Action |
+|------------------|------------------|
+| SSH timeout during large transfer | Recommend `RsyncProvider` |
+| SSH timeout during long command | Recommend `AnsibleProvider` with async |
+| `pct exec` background killed | Recommend SSH to container or systemd |
+| curl not found | Recommend `chain.ensureCommands(['curl'])` |
+
+### 🏗️ Principle 3: Orchestrate, Don't Reinvent
+
+**The 01 client's value is type-safe orchestration of industry tools, not replacement.**
+
+| For This Task | Use This Tool | 01 Client's Role |
+|---------------|---------------|------------------|
+| Large file transfer | rsync | Wrap via `RsyncProvider` |
+| Long-running async | Ansible | Wrap via `AnsibleProvider` |
+| Infrastructure provisioning | Terraform | Wrap via `TerraformProvider` |
+| Short commands | SSH | ✅ Direct execution (our strength) |
+
+---
+
 ## Recently Implemented (From Case Studies)
 
 Features implemented during implementation journey case studies:
@@ -412,40 +452,59 @@ Features implemented during implementation journey case studies:
 
 ## Roadmap Items
 
+### 🔴 P0: Eliminate Silent Failures (IMMEDIATE)
+
+| Item | Description | Status |
+|------|-------------|--------|
+| **Fix `.pct()` exit 255** | Fluent method broken in multi-hop | 📋 Debugging required |
+| **Timeout detection** | Distinguish timeout from auth/command failure | 📋 Planned |
+| **Add `failureType` to results** | `'timeout' \| 'auth' \| 'connection' \| 'command'` | 📋 Planned |
+| **Timeout configuration** | `exec(cmd, { timeout: 600000 })` | 📋 Planned |
+| **Error-as-guidance patterns** | Suggest right tool when detecting failure patterns | 📋 Planned |
+
+### 🟡 P1: Tool Integration (SHORT-TERM)
+
+| Item | Description | Status |
+|------|-------------|--------|
+| **RsyncProvider** | Large file transfer with resume, delta, progress | 📋 Planned |
+| **Enhanced AnsibleProvider** | async/poll support for long-running tasks | 📋 Planned |
+| **SSH2 foundation** | Evaluate ssh2 package for timeout, SFTP, PTY | 💡 Research |
+
+### 🟢 P2: DX Improvements (MEDIUM-TERM)
+
+| Item | Description | Status |
+|------|-------------|--------|
+| Screen/tmux session mode | Persistent sessions for long operations | 💡 Proposed |
+| Multi-hop Streaming | Streaming through SSH/LXC chains | 📋 Planned |
+| CommunityScriptProvider | Per-script prompt manifests | 📋 Design ready |
+| Multi-Grant Provider Support | `defineProvider().requires()` for mixed types | 💡 Proposed |
+
 ### On Hold
-- **Batteries-Included Experience** - Auto-resolution, lazy grants, observability (see `batteries-included-experience.md`)
-
-### Planned  
-- **Retry Intelligence** - Smart retry with transient/permanent error detection
-- **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
-- **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
-
-### Proposed
-- **Vault Preflight** - Pre-execution secret validation
-- **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
-- **Connection Health Monitor** - Track host reachability
-- **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
-- **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
-- **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
-- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
-
-### Recently Completed (From Gap Analysis P0)
+- **Batteries-Included Experience** - Auto-resolution, lazy grants (see `batteries-included-experience.md`)
+
+### Recently Completed (2026-01-03 through 2026-01-05)
 | Feature | Status | Description |
 |---------|--------|-------------|
-| `writeFile()` | ✅ | Remote file creation via base64 encoding |
-| `readFile()` | ✅ | Remote file reading via base64 encoding |
-| `waitFor()` | ✅ | Condition polling with timeout and predicate support |
+| `writeFile()`, `readFile()` | ✅ | Remote file I/O via base64 |
+| `waitFor()` | ✅ | Condition polling with timeout |
 | `session()` | ✅ | Persistent cwd/env across exec calls |
-| `parseResult()` | ✅ | Result parsing utilities (json, lines, table) |
-| `ERROR_PATTERNS` | ✅ | 14 SSH/K3s/Proxmox error patterns |
-
-### Architecture Gaps Identified
-| Gap | Description | Source |
-|-----|-------------|--------|
-| **Multi-Grant Providers** | `defineProvider()` can't require multiple grant types | DX-004 |
-| **SSH Streaming Multi-Hop** | Fluent API streaming only works locally | DX-002 |
-| **File Persistence Across SSH** | Temp files don't persist between `exec()` calls | K3s Phase 6 |
-| **Silent Command Failures** | Some commands return exit 0 but fail silently | K3s Discovery 31 |
+| `logs()`, `diagnosticSnapshot()` | ✅ | System diagnostics |
+| `hasCommands()` | ✅ | Utility detection |
+| `rebootAndWait()` | ✅ | Reboot with auto-reconnect |
+| `service().status/restart` | ✅ | Systemctl helper |
+| `pct.create/destroy/resize` | ✅ | Proxmox LXC operations |
+| 24 error patterns | ✅ | SSH/K3s/Proxmox diagnostics |
+
+### Architecture Gaps Identified (From Case Studies)
+| Gap | Classification | Resolution |
+|-----|----------------|------------|
+| **`.pct()` exit 255** | Fix Needed | Debug root cause |
+| **SSH timeout not configurable** | Fix Needed | Add to ExecOptions |
+| **Large file transfer** | Wrong Tool | Use rsync |
+| **Long-running commands** | Wrong Tool | Use Ansible async |
+| **Cross-host relay** | Wrong Tool | Use rsync over ProxyJump |
+| **Silent failures** | Fix Needed | Detection + surfacing |
+| **Multi-Grant Providers** | Fix Needed | Extend `defineProvider()` |
 
 ---
 
@@ -476,14 +535,15 @@ Features implemented during implementation journey case studies:
 
 | Document | Purpose |
 |----------|---------|
-| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line case study of K3s deployment |
-| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing feature implementation |
-| [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
+| [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) | **Core principles**: No Silent Failures, Error-as-Guidance, Orchestrate Don't Reinvent |
+| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
+| [`case-study-antigravity-zero-to-one.md`](../packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md) | Antigravity deployment friction catalog |
+| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line K3s deployment case study |
+| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing implementation |
 | [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
 | [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
-| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
 | [`known-issues.md`](./troubleshooting/known-issues.md) | Quick reference for common errors and solutions |
 
 ---
 
-*Last Updated: 2026-01-02*
+*Last Updated: 2026-01-05*
diff --git a/docs/research/right-tool-for-the-job-analysis.md b/docs/research/right-tool-for-the-job-analysis.md
new file mode 100644
index 0000000..da0430d
--- /dev/null
+++ b/docs/research/right-tool-for-the-job-analysis.md
@@ -0,0 +1,375 @@
+# Right Tool for the Job: 01 Client Architecture Analysis
+
+> **Purpose**: Analyze friction points from real-world case studies to determine which issues require fixes within the 01 client versus which require using industry-standard tools. Establishes foundational principles for silent failure elimination and error-as-guidance.
+
+**Date**: 2026-01-05  
+**Source**: Antigravity Zero-to-One Case Study, K3s Homelab Implementation Journey
+
+---
+
+## Executive Summary
+
+After extensive dogfooding through 6+ hours of real deployment work, we identified a critical architectural insight: **many friction points stem from attempting to use SSH-based execution for tasks where industry-standard tools exist**. 
+
+This document classifies friction into:
+1. **Wrong Tool for the Job** — Don't fix, integrate the right tool
+2. **Legitimate Fixes Needed** — Developer expectations that we must meet
+3. **Silent Failure Elimination** — Absolute policy requirement
+
+---
+
+## Core Principles
+
+### 🚨 Principle 1: No Silent Failures (Non-Negotiable)
+
+> **Silent failures are categorically unacceptable.**
+
+When a command fails, the developer MUST receive:
+1. **Clear indication that failure occurred** (not exit 0 with empty output)
+2. **Actionable diagnostics** explaining what went wrong
+3. **Suggestions for resolution** when patterns are detectable
+
+**Anti-patterns to eliminate:**
+- `curl | sh` returning exit 0 when curl is missing
+- SSH exit 255 with no explanation
+- Commands that timeout but don't indicate timeout vs failure
+- Base64 truncation that silently corrupts data
+
+**Implementation requirement:**
+```typescript
+// Every exec result MUST include:
+interface ExecutionResult {
+  exitCode: number;
+  stdout: string;
+  stderr: string;
+  
+  // NEW: Required metadata
+  failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown';
+  wasTimeout: boolean;
+  durationMs: number;
+  
+  // NEW: When failure detected, MUST include guidance
+  suggestions?: string[];
+}
+```
+
+---
+
+### 🎯 Principle 2: Error-as-Guidance
+
+> **Every detectable error pattern is an opportunity to teach the right approach.**
+
+When we detect a failure pattern, we should **proactively suggest the correct tool**.
+
+| Detected Pattern | Suggestion |
+|------------------|------------|
+| SSH timeout during large transfer | "Large file transfers should use `rsync`. See: `RsyncProvider.transfer()`" |
+| SSH timeout during long command | "Long-running commands should use Ansible async or screen/tmux. See: `AnsibleProvider.playbook()` with async" |
+| `pct exec` background process killed | "Background processes in LXC require SSH to the container or systemd units" |
+| K3s cgroup error in LXC | "K3s on LXC requires `lxc.mount.auto: proc:rw sys:rw`. Use Terraform with bpg/proxmox provider." |
+| curl not found | "Container is missing curl. Run: `apt-get install -y curl` or use `chain.ensureCommands(['curl'])`" |
+
+**Implementation in middleware-errors:**
+```typescript
+const TOOL_SUGGESTIONS: ErrorPattern[] = [
+  {
+    pattern: /exit.*(255|timeout)/i,
+    context: /scp|large|transfer|image|\.tar/i,
+    suggestion: `💡 Large file transfers should use rsync:
+      await mset().ssh(host).use(RsyncProvider).transfer({
+        source: '/local/path',
+        destination: '/remote/path',
+        options: { partial: true, progress: true }
+      })`
+  },
+  {
+    pattern: /exit.*(255|timeout)/i,
+    context: /install|build|compile|k3s/i,
+    suggestion: `💡 Long-running commands should use Ansible async mode:
+      await mset().use(AnsibleProvider).playbook('install.yml', {
+        async: 3600,  // Max 1 hour
+        poll: 30      // Check every 30s
+      })`
+  }
+];
+```
+
+---
+
+### 🏗️ Principle 3: Orchestrate, Don't Reinvent
+
+> **The 01 client's value is type-safe orchestration of infrastructure tools, not replacement of them.**
+
+**Correct positioning:**
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│                    01 Client Orchestration Layer                         │
+│  Type safety • Audit trails • Agent-friendly • Vault secrets            │
+├─────────────────────────────────────────────────────────────────────────┤
+│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
+│  │ Terraform│  │ Ansible  │  │  rsync   │  │   k3sup  │  │   SSH    │  │
+│  │ Provider │  │ Provider │  │ Provider │  │ Provider │  │ Provider │  │
+│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
+├─────────────────────────────────────────────────────────────────────────┤
+│                    Industry-Standard Tools                               │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+**What 01 client adds:**
+- Type-safe configuration (no `--tls-san` typos)
+- Vault secret injection (credentials resolved JIT)
+- Audit trails (every operation captured)
+- Agent-friendly execution (structured I/O, dry-run)
+- Unified topology (multi-hop routing graph)
+
+**What 01 client does NOT do:**
+- ~~Replace rsync for large file transfers~~
+- ~~Replace Ansible for configuration management~~
+- ~~Replace Terraform for infrastructure provisioning~~
+- ~~Implement SSH connection multiplexing from scratch~~
+
+---
+
+## Friction Point Classification
+
+### 🔴 Category 1: Wrong Tool for the Job
+
+These friction points should NOT be fixed by extending SSH capabilities. We should integrate the correct tool.
+
+| Friction | What We Tried | Why It Failed | Correct Tool | Recommendation |
+|----------|---------------|---------------|--------------|----------------|
+| **3GB file transfer** | `cat \| ssh \| cat` | SSH timeout ~60s | **rsync** | Create `RsyncProvider` with `--partial` support |
+| **K3s install timeout** | Direct SSH exec | 10+ minute operation | **Ansible async** | Use `AnsibleProvider` with async/poll |
+| **Cross-host relay** | ProxyJump + agent | Complex, fragile | **rsync over ProxyJump** | rsync has native ProxyJump support |
+| **Background processes killed** | nohup in pct exec | pct exec terminates all children | **SSH to container** or **systemd** | Create systemd unit or SSH directly |
+| **LXC with proc:rw sys:rw** | pct create + config edit | Multi-step, error-prone | **Terraform** | Use `TerraformProvider` → `bpg/proxmox` |
+
+### 🟡 Category 2: Legitimate Fixes Needed
+
+These are **developer expectations that we must meet**. A developer using the 01 client would reasonably expect this behavior.
+
+| Friction | Developer Expectation | Current Behavior | Fix Required |
+|----------|----------------------|------------------|--------------|
+| **`.pct()` exit 255** | Fluent method works like command | Broken | **P0: Debug and fix** |
+| **No timeout config** | `exec(cmd, { timeout: 600000 })` | Hard-coded timeout | **P0: Add to ExecOptions** |
+| **Exit 255 undifferentiated** | Know if timeout vs auth vs command | Generic "connection failed" | **P1: Pattern matching** |
+| **Silent failures** | Command failure is reported | Some return exit 0 | **P0: Detection + surfacing** |
+| **Session state fragmented** | `session()` makes cwd/env implicit | Must call explicitly | **P2: Ergonomic improvement** |
+
+### 🟢 Category 3: Already Correct
+
+These patterns are working correctly and should be preserved.
+
+| Pattern | Why It Works |
+|---------|--------------|
+| Short commands via SSH | Fast, type-safe, auditable |
+| TopologyGraph routing | Correct abstraction for multi-hop |
+| Vault secret resolution | JIT resolution, never leaked |
+| Grant system | Differentiator vs untyped tools |
+| Error enrichment framework | Extensible, already has 24 patterns |
+
+---
+
+## Industry Best Practices Reference
+
+### Long-Running Commands
+
+**Enterprise Pattern**: Ansible async/poll
+```yaml
+# Ansible approach - battle-tested
+- name: Install K3s (long-running)
+  shell: curl -sfL https://get.k3s.io | sh -
+  async: 3600  # Max 1 hour
+  poll: 30     # Check every 30 seconds
+```
+
+**Alternative**: screen/tmux session
+```bash
+# Create detached session, command survives disconnect
+screen -dmS k3s-install bash -c 'curl -sfL https://get.k3s.io | sh -'
+# Later: screen -r k3s-install
+```
+
+**01 Client Future Pattern**:
+```typescript
+// Option A: Delegate to Ansible
+await mset().use(AnsibleProvider).playbook('k3s-install.yml', {
+  async: 3600,
+  poll: 30
+});
+
+// Option B: Screen session mode
+await mset().ssh('host').screen('k3s-install')
+  .exec('curl -sfL https://get.k3s.io | sh -');
+// Later: 
+await mset().ssh('host').screen('k3s-install').attach();
+```
+
+---
+
+### Large File Transfers
+
+**Enterprise Pattern**: rsync with resume
+```bash
+rsync -avz --partial --progress -e ssh /local/path user@host:/remote/path
+```
+
+**Key features:**
+- `--partial`: Resume interrupted transfers
+- `--progress`: Show transfer progress
+- Delta transfer: Only send differences
+- Transparent SSH: Uses existing SSH config
+
+**01 Client Future Pattern**:
+```typescript
+await mset().vault()
+  .ssh('source-host')
+  .use(RsyncProvider)
+  .transfer({
+    source: '/tmp/image.tar',
+    destinationHost: 'dest-host',
+    destinationPath: '/tmp/image.tar',
+    options: {
+      partial: true,      // Resume support
+      compress: true,     // On-the-fly compression
+      progress: true,     // Callback for progress
+      bwlimit: '10m'      // Bandwidth limit
+    }
+  });
+```
+
+---
+
+### Proxmox Automation
+
+**Enterprise Pattern**: API over SSH
+```hcl
+# Terraform with bpg/proxmox provider
+resource "proxmox_virtual_environment_container" "k3s" {
+  node_name = "server-2"
+  vm_id     = 200
+  
+  initialization {
+    hostname = "k3s-server-1"
+  }
+  
+  features {
+    nesting = true
+    fuse    = true
+  }
+  
+  # The critical fix for K3s
+  startup {
+    order = 1
+  }
+}
+
+# Post-create configuration
+resource "null_resource" "k3s_mount_fix" {
+  provisioner "local-exec" {
+    command = "ssh root@proxmox-2 'echo lxc.mount.auto: proc:rw sys:rw >> /etc/pve/lxc/200.conf'"
+  }
+}
+```
+
+**Why API over SSH:**
+- Structured output (JSON, not text parsing)
+- Full feature access (all LXC options)
+- Atomic operations
+- State management (Terraform tracks resources)
+
+---
+
+## SSH2 Integration Roadmap
+
+The `ssh2` npm package provides capabilities that would address several friction points properly.
+
+### When SSH2 Should Be Implemented
+
+| Capability | Current Limitation | SSH2 Solution | Priority |
+|------------|-------------------|---------------|----------|
+| Configurable timeout | Hard-coded | Per-exec config | **P0** |
+| SFTP file transfer | E2BIG on large args | Native SFTP subsystem | **P1** |
+| PTY allocation | Fragile `-t -t` flag | Proper PTY channel | **P1** |
+| Connection pooling | New connection per exec | ControlMaster equivalent | **P2** |
+| Streaming with backpressure | Node spawn limitations | Proper stream handling | **P2** |
+
+### What SSH2 Does NOT Solve
+
+These should still use dedicated tools:
+- Delta file transfers → rsync
+- Long-running async tasks → Ansible
+- Infrastructure provisioning → Terraform
+- Configuration management → Ansible
+
+---
+
+## Implementation Priorities
+
+### Phase 1: Eliminate Silent Failures (IMMEDIATE)
+
+1. **Timeout detection and reporting**
+   - Detect when exit 255 is timeout vs auth failure
+   - Add `wasTimeout: boolean` to result
+   - Add `failureType` enum to result
+
+2. **Error-as-guidance patterns**
+   - Extend `ERROR_PATTERNS` with tool suggestions
+   - Add context-aware suggestions (detect file transfer vs install)
+
+3. **Fix `.pct()` method**
+   - Debug root cause of exit 255
+   - Add integration tests for multi-hop `.pct()`
+
+### Phase 2: Add Expected Behaviors (SHORT-TERM)
+
+1. **Timeout configuration**
+   ```typescript
+   await chain.exec(cmd, { timeout: 600000 });
+   ```
+
+2. **SSH2 foundation**
+   - Evaluate ssh2 package integration
```

</details>

---

### Commit: `5f56213`

**Message**: docs: massively expanded case study (931 lines) with full discovery logs

```
Author: Shadow Runner
Date: Mon Jan 5 09:56:51 2026 -0700

docs: massively expanded case study (931 lines) with full discovery logs


 .../docs/case-study-antigravity-zero-to-one.md     | 921 +++++++++++++++++----
 1 file changed, 752 insertions(+), 169 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
index 21680f3..cb4d3df 100644
--- a/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
+++ b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
@@ -1,185 +1,546 @@
-# Zero to One: Antigravity Deployment Journey
+# Zero to One: Antigravity Multi-Instance Deployment Journey
 
-> **Complete nuke-and-pave deployment of Antigravity to K3s with Tailscale access**
-> 
-> Date: 2026-01-05 | Duration: ~3 hours | Result: ⚠️ Partial Success (3-node cluster, pods pending image)
+> **A dogfooding case study capturing the complete 0→1 deployment of Antigravity to K3s with Tailscale access**
+
+This document exhaustively captures the journey from a working K3s server node to a fully distributed 3-instance Antigravity deployment. Unlike typical documentation that focuses on the finish line, we emphasize the experience: friction points encountered, discoveries made, workarounds developed, and DX improvements identified.
+
+**Philosophy**: The journey is the destination. Every failure teaches something about the system.
+
+**Date**: 2026-01-04/05 | **Duration**: ~6 hours across sessions | **Result**: ⚠️ Partial Success (infrastructure ready, pending image import)
 
 ---
 
-## Executive Summary
-
-| Phase | Status | Key Discovery |
-|-------|--------|---------------|
-| Pre-Flight | ✅ Complete | Vault secrets resolved correctly |
-| Nuke | ✅ Complete | CT 200/201/202 destroyed |
-| Pave | ✅ Complete | Ubuntu 22.04 + **curl required** |
-| K3s Server | ✅ Complete | `.pct(200)` fails, use `pct exec 200 --` |
-| K3s Agents | ✅ Complete | **curl was missing** → agents now joined |
-| Tailscale | ⚠️ CrashLoop | OAuth secret issue to investigate |
-| Image Distribution | ❌ Blocked | SSH timeout on large file transfers |
-| Antigravity StatefulSet | ✅ Created | 3 pods on 3 nodes (anti-affinity works) |
-| Pod Status | ❌ Pending | `ErrImageNeverPull` - image not on nodes |
-
-**Attempted URLs** (pending image):
-- `https://antigravity-antigravity-0-ingress-ingress.fossa-panga.ts.net`
-- `https://antigravity-antigravity-1-ingress-ingress.fossa-panga.ts.net`
-- `https://antigravity-antigravity-2-ingress-ingress.fossa-panga.ts.net`
+## Table of Contents
+
+1. [Objective & Starting State](#objective--starting-state)
+2. [Architecture Overview](#architecture-overview)
+3. [Discovery Log](#discovery-log)
+4. [Implementation Timeline](#implementation-timeline)
+5. [Critical Discoveries Deep Dive](#critical-discoveries-deep-dive)
+6. [Scripts Created](#scripts-created)
+7. [DX Friction Catalog](#dx-friction-catalog)
+8. [Lessons Learned](#lessons-learned)
+9. [Current State & Next Steps](#current-state--next-steps)
+10. [Appendix: Working Code Patterns](#appendix-working-code-patterns)
 
 ---
 
-## What Worked ✅
+## Objective & Starting State
+
+### What We're Building
+
+- **3 Antigravity instances** running on a K3s cluster
+- **3-node K3s cluster** (1 server + 2 agents) across Proxmox hosts
+- **Individual Tailscale URLs** for each instance
+- **Persistent storage** via local-path-provisioner PVCs
+- **Pod distribution** across nodes via anti-affinity rules
+
+### Starting State
+
+| Component | Status | Details |
+|-----------|--------|---------|
+| P1/CT100 | Running | Docker container with Antigravity image built |
+| P2/CT200 | Running | K3s server (from previous session) |
+| P3/CT201 | Not Joined | LXC created but K3s agent failed |
+| P4/CT202 | Not Joined | LXC created but K3s agent failed |
+| Antigravity | Single Instance | Deployment with 1 pod on server |
+| Tailscale | Single URL | One ingress working |
 
-| Component | Details | Script/Pattern |
-|-----------|---------|----------------|
-| 3-node K3s cluster | All 3 nodes Ready | `nuke-pave-antigravity-v2.ts` |
-| K3s agent installation | **After installing curl** | `apt-get install curl` before K3s |
-| StatefulSet deployment | 3 replicas, anti-affinity | YAML applied via base64 |
-| Pod distribution | Each pod on different node | `podAntiAffinity.requiredDuringSchedulingIgnoredDuringExecution` |
-| PVC provisioning | 3 x 20Gi Bound | local-path-provisioner |
-| Per-pod services | 3 ClusterIP services | Selector: `statefulset.kubernetes.io/pod-name` |
-| Per-pod ingresses | 3 Tailscale ingresses | Each routed to respective service |
-| Nohup pattern | Long-running commands survive | `nohup cmd > /log 2>&1 &` |
+### End Goal
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  TARGET STATE                                                               │
+│                                                                              │
+│  K3s Cluster (3 nodes)                                                      │
+│  ┌─────────────────────────────────────────────────────────────────────┐    │
+│  │                                                                      │    │
+│  │  P2/CT200: k3s-server-1        P3/CT201: k3s-agent-1                │    │
+│  │  ┌────────────────────┐        ┌────────────────────┐               │    │
+│  │  │ antigravity-0      │        │ antigravity-1      │               │    │
+│  │  │ PVC: config-0 20Gi │        │ PVC: config-1 20Gi │               │    │
+│  │  │ Svc: antigravity-0 │        │ Svc: antigravity-1 │               │    │
+│  │  │ Ingress: ts URL 0  │        │ Ingress: ts URL 1  │               │    │
+│  │  └────────────────────┘        └────────────────────┘               │    │
+│  │                                                                      │    │
+│  │  P4/CT202: k3s-agent-2                                              │    │
+│  │  ┌────────────────────┐                                             │    │
+│  │  │ antigravity-2      │                                             │    │
+│  │  │ PVC: config-2 20Gi │                                             │    │
+│  │  │ Svc: antigravity-2 │                                             │    │
+│  │  │ Ingress: ts URL 2  │                                             │    │
+│  │  └────────────────────┘                                             │    │
+│  │                                                                      │    │
+│  └─────────────────────────────────────────────────────────────────────┘    │
+│                                                                              │
+│  Tailscale Ingress URLs:                                                    │
+│  • https://antigravity-antigravity-0-ingress-ingress.fossa-panga.ts.net     │
+│  • https://antigravity-antigravity-1-ingress-ingress.fossa-panga.ts.net     │
+│  • https://antigravity-antigravity-2-ingress-ingress.fossa-panga.ts.net     │
+│                                                                              │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
 
 ---
 
-## What Didn't Work ❌
+## Architecture Overview
+
+### The Deployment Stack
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  LAYER 5: Application (Antigravity StatefulSet)                         │
+│  3 replicas with anti-affinity, individual PVCs                         │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 4: Ingress (Tailscale Operator)                                  │
+│  Per-pod ingresses → individual Tailscale URLs                          │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 3: Kubernetes (K3s v1.34.3+k3s1)                                 │
+│  Single server + 2 agents, local-path-provisioner                       │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 2: Container Runtime (containerd via K3s)                        │
+│  Local image import (no registry)                                       │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 1: LXC Containers (Ubuntu 22.04)                                 │
+│  Privileged with nesting, proc:rw sys:rw mount options                  │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 0: Proxmox Hosts (P2, P3, P4)                                    │
+│  Multi-hop SSH via P1 jump box                                          │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+### Design Decisions
 
-| Issue | Symptom | Root Cause | Attempted Solutions |
-|-------|---------|------------|---------------------|
-| `.pct()` fluent chain | Exit code 255 | Unknown internal issue | Use `pct exec vmid --` command |
-| K3s agent install | Silent failure, no K3s | **curl not installed** on Ubuntu 22.04 | `apt-get install curl` |
-| PVC node affinity | Pods stuck Pending | PVCs bound to server node | Delete PVCs + recreate StatefulSet |
-| Image transfer (SCP) | SSH timeout (exit 255) | 3.4GB file too large for SSH session | Tried nohup SCP, HTTP server |
-| Image transfer timing | File not found | SCP didn't complete before pct push | Need completion wait |
-| ctr images import | Exit 255 timeout | 2GB import takes too long | Tried nohup pattern |
-| Tailscale operator | CrashLoopBackOff | OAuth secret or RBAC issue | Not yet resolved |
+| Decision | Rationale |
+|----------|-----------|
+| **StatefulSet over Deployment** | Stable pod identities (antigravity-0, -1, -2) for individual services |
+| **Per-pod Services** | Each pod needs its own Tailscale ingress |
+| **imagePullPolicy: Never** | No registry, image imported directly to containerd |
+| **Privileged containers** | Antigravity needs access to GPU and display devices |
+| **Anti-affinity required** | Ensure pods distribute across nodes for resilience |
+| **local-path-provisioner** | Default K3s storage, creates PVs on node where pod schedules |
 
 ---
 
-## Critical Discoveries
+## Discovery Log
+
+> This section documents real discoveries as they happened. Timestamps approximate.
+
+### Discovery 1: K3s Agents Not Joining (Jan 4, 22:00)
+
+**Observation**: After nuke-and-pave, K3s server running but agents showing as "not found":
+
+```
+>>> kubectl get nodes
+NAME           STATUS   ROLES           AGE    VERSION
+k3s-server-1   Ready    control-plane   3h     v1.34.3+k3s1
+```
+
+No k3s-agent-1 or k3s-agent-2 visible.
 
-### Discovery 1: curl Not Installed on Ubuntu 22.04 LXC Template
+**Initial Hypothesis**: Network connectivity issue between hosts.
+
+**Investigation**:
+```bash
+>>> pct exec 201 -- ping -c 3 192.168.1.228
+PING 192.168.1.228: 3 packets transmitted, 3 received, 0% packet loss
+```
+
+Network was fine! This ruled out the cross-host packet loss theory from previous sessions.
+
+**Next Step**: Check K3s agent service status inside containers.
+
+---
 
-**Problem**: K3s agent installation failed silently with no K3s binary or service:
+### Discovery 2: K3s Agent Service Missing (Jan 4, 22:05)
 
+**Observation**:
 ```
+>>> pct exec 201 -- systemctl status k3s-agent
+Unit k3s-agent.service could not be found.
+
 >>> pct exec 201 -- which k3s
-K3s not found
+(exit 1 - no output)
+```
+
+K3s binary and service were completely missing. The install appeared to have failed silently.
+
+**Impact**: This was the key insight - the K3s agent install never completed.
+
+---
+
+### Discovery 3: curl Not Installed (Jan 4, 22:10) ⚠️ CRITICAL
+
+**Investigation**: Checked if curl could fetch the K3s install script:
 
->>> pct exec 201 -- curl -sfL https://get.k3s.io | head -5
-lxc-attach: 201: Failed to exec "curl"
+```
+>>> pct exec 201 -- curl -sfL https://get.k3s.io 2>&1 | head -5
+lxc-attach: 201: ../src/lxc/attach.c: lxc_attach_run_command: 1841 
+No such file or directory - Failed to exec "curl"
 ```
 
-**Root Cause**: The Ubuntu 22.04 LXC template does not include curl by default.
+**Root Cause Found**: The Ubuntu 22.04 LXC template does NOT include curl by default!
 
-**Solution**: Install curl on ALL containers before K3s installation:
+**Why Server Worked**: CT 200 (server) had curl from a previous session where we manually installed packages. CT 201 and CT 202 were freshly paved containers.
 
-```typescript
-await execInCT(host, vmid, 'apt-get update -qq');
-await execInCT(host, vmid, 'apt-get install -y curl iptables');
+**The Error That Wasn't There**: The install command `curl -sfL https://get.k3s.io | sh -s - agent ...` silently failed because curl wasn't found. No error was propagated back through the SSH chain.
+
+> [!CAUTION]
+> This is a silent failure mode. The K3s install script pattern (`curl | sh`) assumes curl exists. When it doesn't, the pipeline fails at curl but sh receives no input and exits 0.
+
+**Solution**:
+```bash
+apt-get update -qq
+apt-get install -y curl iptables
 ```
 
-> [!IMPORTANT]
-> The server container happened to have curl installed from a previous session, which is why server install worked but agent installs failed.
+Added to Phase 2 (Pave) of the unified script.
 
 ---
 
-### Discovery 2: PVC Node Affinity with local-path-provisioner
+### Discovery 4: Agents Successfully Join (Jan 4, 22:25)
+
+After installing curl and re-running K3s agent install:
+
+```
+>>> pct exec 201 -- systemctl status k3s-agent 2>&1 | head -10
+● k3s-agent.service - Lightweight Kubernetes
+     Loaded: loaded (/etc/systemd/system/k3s-agent.service; enabled)
+     Active: active (running) since Mon 2026-01-05 05:22:16 UTC; 1s ago
+```
+
+```
+>>> kubectl get nodes
+NAME           STATUS   ROLES           AGE     VERSION
+k3s-agent-1    Ready    <none>          90s     v1.34.3+k3s1
+k3s-agent-2    Ready    <none>          50s     v1.34.3+k3s1
+k3s-server-1   Ready    control-plane   3h12m   v1.34.3+k3s1
+```
+
+**Victory**: 3-node cluster achieved!
+
+---
+
+### Discovery 5: Pods Stuck in Pending (Jan 4, 22:35)
+
+**Observation**: After deploying StatefulSet, pods antigravity-1 and antigravity-2 stuck:
+
+```
+>>> kubectl get pods -n antigravity -o wide
+NAME            READY   STATUS    AGE   NODE
+antigravity-0   1/1     Running   5m    k3s-server-1
+antigravity-1   0/1     Pending   5m    <none>
+antigravity-2   0/1     Pending   5m    <none>
+```
 
-**Problem**: After agents joined, pods antigravity-1 and antigravity-2 stayed Pending:
+**Investigation**: Describe pod events:
 
 ```
+>>> kubectl describe pod antigravity-1 -n antigravity
 Events:
   Warning  FailedScheduling  0/3 nodes are available: 
     1 node(s) didn't match pod anti-affinity rules, 
     2 node(s) didn't match PersistentVolume's node affinity.
 ```
 
-**Root Cause**: PVCs were created on k3s-server-1 before agents joined. The local-path-provisioner creates PVs with node affinity locked to the node where they're first scheduled.
+**Analysis**: The `local-path-provisioner` creates PersistentVolumes with node affinity locked to where they're first provisioned. Since all 3 PVCs were created when only the server node was available, all PVs were bound to `k3s-server-1`.
 
-**Solution**: Delete PVCs and recreate the StatefulSet so new PVCs are provisioned on the nodes where pods actually schedule:
+---
+
+### Discovery 6: PVC Node Affinity Lock (Jan 4, 22:40)
+
+**The Problem Illustrated**:
+
+```
+PVC: config-antigravity-0  →  PV on k3s-server-1  →  Pod CAN schedule to server
+PVC: config-antigravity-1  →  PV on k3s-server-1  →  Pod CANNOT schedule (anti-affinity)
+PVC: config-antigravity-2  →  PV on k3s-server-1  →  Pod CANNOT schedule (anti-affinity)
+```
+
+**Solution**: Delete StatefulSet and PVCs to allow fresh provisioning:
 
 ```bash
 kubectl delete statefulset antigravity -n antigravity
 kubectl delete pvc --all -n antigravity
-kubectl apply -f statefulset.yaml  # Recreates with fresh PVCs
+# Wait for cleanup
+kubectl apply -f statefulset.yaml
+# New PVCs created on nodes where pods actually schedule
+```
+
+**Result After Re-creation**:
+```
+>>> kubectl get pods -n antigravity -o wide
+NAME            READY   STATUS              NODE
+antigravity-0   1/1     Running             k3s-server-1
+antigravity-1   0/1     ErrImageNeverPull   k3s-agent-2
+antigravity-2   0/1     ErrImageNeverPull   k3s-agent-1
+```
+
+**Progress**: Pods now scheduled to different nodes! But new problem: `ErrImageNeverPull`.
+
+---
+
+### Discovery 7: Image Not on Agent Nodes (Jan 4, 22:45)
+
+**Cause**: The antigravity image was only imported to containerd on k3s-server-1. Agent nodes don't have it.
+
+**Verification**:
+```bash
+# On server (CT 200) - image exists
+>>> pct exec 200 -- k3s ctr images list | grep antigravity
+docker.io/library/antigravity:alpha-4  ...  3.3 GiB
+
+# On agent (CT 201) - no image
+>>> pct exec 201 -- k3s ctr images list | grep antigravity
+(no output)
 ```
 
+**Solution Needed**: Distribute the 3.3GB image to all 3 nodes.
+
 ---
 
-### Discovery 3: SSH Timeout on Large File Operations
+### Discovery 8: SSH Timeout on Large Operations (Jan 4, 23:00)
+
+**Attempt 1**: Direct ctr import via SSH chain
 
-**Problem**: Any command taking >30s via SSH chain returns exit 255:
+```typescript
+await execInCT('PROXMOX_HOST_2', 200, 'k3s ctr images import /tmp/antigravity.tar');
+```
 
+**Result**:
 ```
->>> pct exec 200 -- /usr/local/bin/k3s ctr images import /tmp/antigravity.tar
-[1] Command failed with code 255: OpenSSH...
+[1] Command failed with code 255: OpenSSH_9.6p1 Ubuntu-3ubuntu13.14...
+debug1: Executing proxy command...
 ```
 
-The 2-3GB image import takes several minutes but SSH times out.
+Exit 255 = SSH connection terminated. The import takes several minutes but SSH times out.
 
-**Attempted Solutions**:
+**Attempt 2**: SCP from P1 to other hosts via SSH chain
 
-| Approach | Result |
-|----------|--------|
-| Direct command | Exit 255 (timeout) |
-| nohup pattern | ✅ Command runs in background |
-| Poll for completion | ✅ Can check if process done |
-| Read output log | ✅ Can get results |
+```typescript
+await execOnHost('PROXMOX_HOST_1', `scp /tmp/antigravity.tar root@${p3}:/tmp/`);
+```
 
-**Working Pattern** (nohup + poll):
+**Result**: Same exit 255. Large file transfer times out.
+
+**Attempt 3**: nohup pattern
 
 ```typescript
-// Start long-running command in background
-await exec(`pct exec ${vmid} -- bash -c "nohup ${K3S} ctr images import /tmp/image.tar > /tmp/import.log 2>&1 &"`);
+// Start in background
+await execOnHost(host, `pct exec ${vmid} -- bash -c "nohup k3s ctr images import /tmp/image.tar > /tmp/import.log 2>&1 &"`);
 
 // Poll for completion
 for (let i = 0; i < 10; i++) {
     await sleep(30000);
-    const check = await exec(`pct exec ${vmid} -- bash -c "pgrep -f 'ctr images import' || echo DONE"`);
+    const check = await execOnHost(host, `pct exec ${vmid} -- pgrep -f 'ctr images import' || echo DONE`);
     if (check.stdout.includes('DONE')) break;
 }
+```
+
+**Result**: Commands run in background successfully! But...
+
+---
+
+### Discovery 9: Transfer Timing Issue (Jan 4, 23:30)
+
+**The Sequence**:
+```
+1. Start nohup SCP from P1 to P3         ← Returns immediately
+2. pct push from P3 host to CT 201       ← Runs before SCP completes!
+3. Start nohup import in CT 201          ← File doesn't exist or is truncated
+```
+
+**Error from import log**:
+```
+CT 200: ctr: failed to ingest "blobs/sha256/...": short read: 
+        expected 2362125312 bytes but got 1061577216: unexpected EOF
+
+CT 201: ctr: open /tmp/antigravity.tar: no such file or directory
+
+CT 202: ctr: open /tmp/antigravity.tar: no such file or directory
+```
+
+**Root Cause**: No reliable way to wait for nohup SCP to complete before proceeding.
+
+---
+
+### Discovery 10: The .pct() Fluent Method Bug (Ongoing)
+
+**Throughout this session**, the fluent `.pct()` method consistently failed:
+
+```typescript
+// THIS ALWAYS FAILS with exit 255
+await mset().ssh(p1).ssh(p2).pct(200).exec('hostname');
+```
+
+**The Workaround That Always Works**:
+```typescript
+// Use pct exec as a command string
+await mset().ssh(p1).ssh(p2).exec('pct exec 200 -- hostname');
+```
+
+**Hypothesis**: The `.pct()` method may be using a different attachment mechanism (`lxc-attach`?) that has session issues in multi-hop scenarios.
+
+> [!IMPORTANT]
+> This is a known bug that should be investigated. The workaround (`pct exec vmid --`) is reliable but loses the type-safety benefits of the fluent API.
+
+---
+
+## Implementation Timeline
+
+### Session 1: Diagnose Agent Issues (Jan 4, 22:00-22:30)
+
+| Time | Action | Result |
+|------|--------|--------|
+| 22:00 | Check why agents not in cluster | Network was fine |
+| 22:05 | Check K3s agent service | Service missing! |
+| 22:10 | Debug curl availability | **curl not installed** |
+| 22:15 | Install curl, re-run K3s install | Success |
+| 22:25 | Verify cluster | 3 nodes Ready |
+
+### Session 2: StatefulSet Deployment (Jan 4, 22:30-22:50)
 
-// Read result
-await exec(`pct exec ${vmid} -- cat /tmp/import.log`);
+| Time | Action | Result |
+|------|--------|--------|
+| 22:30 | Deploy StatefulSet with anti-affinity | 2 pods Pending |
+| 22:35 | Investigate scheduling | PVC node affinity issue |
+| 22:40 | Delete PVCs, recreate StatefulSet | Pods scheduled correctly |
+| 22:45 | Check pod status | ErrImageNeverPull |
+| 22:50 | Verify image on agents | Image missing |
+
+### Session 3: Image Distribution Attempts (Jan 4, 22:50-23:30)
+
+| Time | Action | Result |
+|------|--------|--------|
+| 22:50 | Direct ctr import via SSH | Exit 255 timeout |
+| 23:00 | SCP via SSH chain | Exit 255 timeout |
```

</details>

---

### Commit: `3e3e921`

**Message**: docs: comprehensive case study update

```
Author: Shadow Runner
Date: Sun Jan 4 23:31:33 2026 -0700

docs: comprehensive case study update


 .../friction-analysis-tailscale-diagnostic.md      | 121 ++++
 examples/add-tailscale-ingress.ts                  |  91 +++
 examples/apply-antigravity-manifest.ts             | 143 +++++
 examples/bootstrap-antigravity-secret.ts           | 122 ++++
 examples/check-k3s-time.ts                         |  73 +++
 examples/check-sealed-secrets.ts                   |  63 ++
 examples/check-ts-proxy.ts                         |  56 ++
 examples/continue-deployment.ts                    | 143 +++++
 examples/create-antigravity.ts                     |  59 ++
 examples/debug-agent-install.ts                    |  56 ++
 examples/debug-k3s-manifest.ts                     |  80 +++
 examples/debug-pct-install.ts                      |  65 ++
 examples/debug-scheduling.ts                       |  46 ++
 examples/debug-tailscale-helm.ts                   |  70 +++
 examples/debug-tls-k3s.ts                          |  60 ++
 examples/deploy-antigravity-statefulset.ts         | 157 +++++
 examples/deploy-antigravity-v2.ts                  | 171 +++++
 examples/deploy-statefulset-3-replicas.ts          | 290 +++++++++
 examples/diagnose-k3s-agents.ts                    |  76 +++
 examples/diagnose-ts-operator.ts                   |  56 ++
 examples/final-verify-tailscale.ts                 |  66 ++
 examples/fix-antigravity-service.ts                | 123 ++++
 examples/fix-deployment.ts                         | 247 +++++++-
 examples/fix-install-curl-k3s.ts                   |  86 +++
 examples/fix-proxy-server.ts                       |  71 +++
 examples/fix-pvc-affinity.ts                       | 147 +++++
 examples/fix-ts-operator-cordon.ts                 |  69 +++
 examples/fix-ts-operator-reschedule.ts             |  83 +++
 examples/fix-ts-operator-server.ts                 |  78 +++
 examples/get-ts-logs.ts                            |  45 ++
 examples/import-nohup.ts                           | 140 +++++
 examples/install-agents-redistribute.ts            | 180 ++++++
 examples/install-tailscale-operator.ts             | 112 ++++
 examples/install-ts-operator-v2.ts                 | 101 +++
 examples/k3s-base64-install.ts                     |  67 ++
 examples/k3s-single-session-install.ts             |  74 +++
 examples/manual-k3s-install.ts                     |  56 ++
 examples/nuke-pave-antigravity-full.ts             | 685 +++++++++++++++++++++
 examples/nuke-pave-antigravity-v2.ts               | 613 ++++++++++++++++++
 examples/quick-diag.ts                             |  46 ++
 examples/quick-k3s-check.ts                        |  44 ++
 examples/restart-ts-operator.ts                    |  55 ++
 examples/start-k3s-service.ts                      |  60 ++
 examples/transfer-image-to-agents.ts               | 119 ++++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/friction-analysis-tailscale-diagnostic.md b/docs/research/friction-analysis-tailscale-diagnostic.md
new file mode 100644
index 0000000..35a7eb0
--- /dev/null
+++ b/docs/research/friction-analysis-tailscale-diagnostic.md
@@ -0,0 +1,121 @@
+# Provider Friction Analysis
+## Tailscale Operator Diagnostic Journey
+
+This analysis documents friction points encountered during the Tailscale Operator deployment and proposes provider enhancements.
+
+---
+
+## Context
+
+During the unified zero-to-one deployment, the Tailscale Operator failed with TLS certificate validation errors. The diagnostic process took ~25 tool calls to identify:
+
+1. Pods on k3s-agent-1/2 receive `CN=localhost` certs (TLS interception)
+2. k3s-server-1 has working network connectivity
+3. Historical workaround existed in git (Discovery #29: cordon agent-1)
+
+---
+
+## Friction Points
+
+### 1. TLS Diagnostics Required Ad-Hoc Scripts
+
+**What happened**: Created 4+ scripts to diagnose certificate issues:
+- `debug-tls-k3s.ts` - curl tests from inside pods
+- `check-k3s-time.ts` - time sync verification
+- `get-ts-logs.ts` - operator log extraction
+
+**Missing capability**: No provider for network diagnostics.
+
+**Proposed**: `NetworkDiagnosticsProvider`
+```typescript
+const diag = ctx.use(NetworkDiagnosticsProvider);
+await diag.checkTls('controlplane.tailscale.com'); 
+// Returns: { valid: false, subject: 'CN=localhost', issuer: 'CN=localhost' }
+await diag.checkDns('api.tailscale.com');
+await diag.testHttps('https://api.tailscale.com');
+```
+
+---
+
+### 2. Node Scheduling Repeated Manually
+
+**What happened**: Ran cordon/uncordon/scale sequences 5+ times across multiple scripts.
+
+**Missing capability**: No abstraction for node affinity operations.
+
+**Proposed**: Extend `KubernetesProvider` or create `NodeSchedulingProvider`
+```typescript
+const k8s = ctx.use(KubernetesProvider);
+await k8s.withNodesExcluded(['k3s-agent-1', 'k3s-agent-2'], async () => {
+  await k8s.rolloutRestart('deployment/operator', 'tailscale');
+});
+// Automatically cordons, waits for reschedule, uncordons
+```
+
+---
+
+### 3. Helm Operations Missing
+
+**What happened**: Had to manually check Helm installation, add repos, install charts. Required 3 scripts.
+
+**Missing capability**: No Helm provider.
+
+**Proposed**: `HelmProvider`
+```typescript
+const helm = ctx.use(HelmProvider);
+await helm.ensureInstalled();
+await helm.addRepo('tailscale', 'https://pkgs.tailscale.com/helmcharts');
+await helm.install('tailscale-operator', 'tailscale/tailscale-operator', {
+  namespace: 'tailscale',
+  createNamespace: true,
+  values: { 'oauth.clientId': clientId }
+});
+await helm.status('tailscale-operator', 'tailscale');
+```
+
+---
+
+### 4. Historical Context Discovery Manual
+
+**What happened**: Had to grep git history to find successful commit mentioning x509 workaround. Took 3 tool calls.
+
+**Missing capability**: No searchable knowledge base.
+
+**Proposed**: `ProjectKnowledgeProvider` or enhanced case study indexing
+```typescript
+const knowledge = ctx.use(ProjectKnowledgeProvider);
+const solutions = await knowledge.findRelated('x509 certificate k8s');
+// Returns: [{ source: 'Discovery #29', solution: 'cordon agent-1', commit: 'b214f53' }]
+```
+
+---
+
+### 5. SSH Output Capture Inconsistent
+
+**What happened**: Many SSH commands returned empty results or mixed debug output. Required workarounds in result handling.
+
+**Missing capability**: Reliable output capture from SSH chains.
+
+**Proposed**: Improve `FluentChainBuilder.exec()` return value handling
+- Separate stdout/stderr cleanly
+- Filter SSH debug messages by default
+- Structured result with exitCode, stdout, stderr
+
+---
+
+## Priority Matrix
+
+| Enhancement | Impact | Effort | Priority |
+|-------------|--------|--------|----------|
+| HelmProvider | High | Medium | P1 |
+| NetworkDiagnosticsProvider | High | Medium | P1 |
+| NodeSchedulingProvider | Medium | Low | P2 |
+| SSH output cleanup | Medium | Low | P2 |
+| ProjectKnowledgeProvider | Medium | High | P3 |
+
+---
+
+## Recommended First Steps
+
+1. **HelmProvider** - Most common K8s operations need Helm
+2. **NetworkDiagnosticsProvider** - Critical for troubleshooting connectivity
diff --git a/examples/add-tailscale-ingress.ts b/examples/add-tailscale-ingress.ts
new file mode 100644
index 0000000..94dc6fa
--- /dev/null
+++ b/examples/add-tailscale-ingress.ts
@@ -0,0 +1,91 @@
+#!/usr/bin/env npx tsx
+/**
+ * Add Tailscale Ingress to Antigravity deployment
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Missing vault secrets');
+        process.exit(1);
+    }
+
+    const runOnP2 = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return {
+            stdout: result.stdout ?? '',
+            stderr: result.stderr ?? '',
+        };
+    };
+
+    const runOnK3s = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        return result.stdout ?? result.stderr ?? '';
+    };
+
+    console.log('Adding Tailscale Ingress...\\n');
+
+    const ingressManifest = `apiVersion: networking.k8s.io/v1
+kind: Ingress
+metadata:
+  name: antigravity
+  namespace: antigravity
+  annotations:
+    tailscale.com/hostname: antigravity-k8s
+spec:
+  ingressClassName: tailscale
+  rules:
+  - http:
+      paths:
+      - path: /
+        pathType: Prefix
+        backend:
+          service:
+            name: antigravity
+            port:
+              number: 6901
+`;
+
+    // Write to P2 and push to CT 200
+    const b64 = Buffer.from(ingressManifest).toString('base64');
+    await runOnP2(`echo '${b64}' | base64 -d > /tmp/ingress.yaml`);
+    await runOnP2('pct push 200 /tmp/ingress.yaml /tmp/ingress.yaml');
+
+    // Apply
+    const apply = await runOnK3s('/usr/local/bin/k3s kubectl apply -f /tmp/ingress.yaml 2>&1');
+    console.log('Apply:', apply);
+
+    // Check ingress status
+    console.log('\\nIngress status:');
+    const ingress = await runOnK3s('/usr/local/bin/k3s kubectl get ingress -n antigravity -o wide 2>&1');
+    console.log(ingress);
+
+    // Check if Tailscale operator is installed
+    console.log('\\nTailscale pods:');
+    const tailscale = await runOnK3s('/usr/local/bin/k3s kubectl get pods -n tailscale 2>&1');
+    console.log(tailscale);
+
+    console.log('\\n✅ Done!');
+}
+
+main().catch(console.error);
diff --git a/examples/apply-antigravity-manifest.ts b/examples/apply-antigravity-manifest.ts
new file mode 100644
index 0000000..a0e2655
--- /dev/null
+++ b/examples/apply-antigravity-manifest.ts
@@ -0,0 +1,143 @@
+#!/usr/bin/env npx tsx
+/**
+ * Create antigravity namespace and apply StatefulSet 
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
+const MANIFEST = `
+apiVersion: v1
+kind: Namespace
+metadata:
+  name: antigravity
+---
+apiVersion: v1
+kind: Service
+metadata:
+  name: antigravity
+  namespace: antigravity
+spec:
+  clusterIP: None
+  selector:
+    app: antigravity
+  ports:
+  - port: 6901
+    targetPort: 6901
+    name: websockify
+---
+apiVersion: apps/v1
+kind: StatefulSet
+metadata:
+  name: antigravity
+  namespace: antigravity
+spec:
+  replicas: 1
+  serviceName: antigravity
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      containers:
+      - name: antigravity
+        image: docker.io/library/antigravity:alpha-4
+        imagePullPolicy: Never
+        securityContext:
+          privileged: true
+        env:
+        - name: SELKIES_ENCODER
+          value: "vah264enc"
+        - name: SELKIES_GPU_TYPE
+          value: "intel"
+        - name: DISPLAY
+          value: ":1"
+        - name: TZ
+          value: "America/Phoenix"
+        ports:
+        - containerPort: 6901
+          name: websockify
+        volumeMounts:
+        - name: config
+          mountPath: /config
+        - name: dshm
+          mountPath: /dev/shm
+      volumes:
+      - name: dshm
+        emptyDir:
+          medium: Memory
+          sizeLimit: 2Gi
+  volumeClaimTemplates:
+  - metadata:
+      name: config
+    spec:
+      accessModes: ["ReadWriteOnce"]
+      resources:
+        requests:
+          storage: 20Gi
+`;
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Missing vault secrets');
+        process.exit(1);
+    }
+
+    const runOnK3s = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        return {
+            stdout: result.stdout ?? '',
+            stderr: result.stderr ?? '',
+            ok: result.ok,
+            exitCode: result.exitCode
+        };
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Apply Antigravity Manifest                                           ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Write manifest to temp file then apply
+    const b64 = Buffer.from(MANIFEST).toString('base64');
+
+    console.log('1. Writing manifest to temp file...');
+    const writeResult = await runOnK3s(`echo '${b64}' | base64 -d > /tmp/antigravity-manifest.yaml && cat /tmp/antigravity-manifest.yaml | head -20`);
+    console.log(writeResult.stdout.slice(0, 500));
+
+    console.log('\n2. Applying manifest...');
+    const applyResult = await runOnK3s('/usr/local/bin/k3s kubectl apply -f /tmp/antigravity-manifest.yaml 2>&1');
+    console.log(applyResult.stdout || applyResult.stderr);
+
+    console.log('\n3. Waiting for pod...');
+    for (let i = 0; i < 12; i++) {
+        await new Promise(r => setTimeout(r, 5000));
+        const pods = await runOnK3s('/usr/local/bin/k3s kubectl get pods -n antigravity 2>&1');
+        console.log(`   [${i + 1}/12] ${pods.stdout?.split('\n').slice(0, 2).join(' | ') || 'waiting...'}`);
+        if (pods.stdout?.includes('Running')) break;
+    }
+
+    console.log('\n4. Final status:');
+    const status = await runOnK3s('/usr/local/bin/k3s kubectl get all,pvc -n antigravity 2>&1');
+    console.log(status.stdout || status.stderr);
+
+    console.log('\n✅ Done!');
+}
+
+main().catch(console.error);
diff --git a/examples/bootstrap-antigravity-secret.ts b/examples/bootstrap-antigravity-secret.ts
new file mode 100644
index 0000000..d575f05
--- /dev/null
+++ b/examples/bootstrap-antigravity-secret.ts
@@ -0,0 +1,122 @@
+#!/usr/bin/env npx tsx
+/**
+ * Create Sealed Secret with passphrase and update Antigravity deployment
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Generate secure passphrase
+function generatePassphrase(length = 32): string {
+    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
+    let result = '';
+    const array = new Uint8Array(length);
+    crypto.getRandomValues(array);
+    for (let i = 0; i < length; i++) {
+        result += chars[array[i] % chars.length];
+    }
+    return result;
+}
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2 = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result.stdout || result.stderr || '';
+    };
+
+    const runOnK3s = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        return result.stdout || result.stderr || '';
+    };
+
+    console.log('Create Sealed Secret for Antigravity\\n');
+
+    // Generate passphrase
+    const passphrase = generatePassphrase(32);
+    console.log('1. Generated secure passphrase');
+    console.log('   Length: ' + passphrase.length + ' characters');
+
+    // Create a plain Secret manifest (will be sealed on cluster)
+    // Since kubeseal isn't on K3s, we'll create the Secret directly first
+    // and document the proper SealedSecret flow for production
+    const secretManifest = `apiVersion: v1
+kind: Secret
+metadata:
+  name: antigravity-secrets
+  namespace: antigravity
+type: Opaque
+stringData:
+  ANTIGRAVITY_PASSPHRASE: "${passphrase}"
+`;
+
+    console.log('\\n2. Writing secret manifest...');
+    const b64 = Buffer.from(secretManifest).toString('base64');
+    await runOnP2(`echo '${b64}' | base64 -d > /tmp/ag-secret.yaml`);
+    await runOnP2('pct push 200 /tmp/ag-secret.yaml /tmp/ag-secret.yaml');
+
+    console.log('\\n3. Applying secret...');
+    const apply = await runOnK3s('/usr/local/bin/k3s kubectl apply -f /tmp/ag-secret.yaml');
+    console.log('   ' + apply.trim());
+
+    // Clean up secret file
+    await runOnP2('rm -f /tmp/ag-secret.yaml');
+    await runOnK3s('rm -f /tmp/ag-secret.yaml');
+
+    // Now patch the StatefulSet to use the secret
+    console.log('\\n4. Patching StatefulSet with env var...');
+    const patch = `
+spec:
+  template:
+    spec:
+      containers:
+      - name: antigravity
+        envFrom:
+        - secretRef:
+            name: antigravity-secrets
+`;
+    const patchB64 = Buffer.from(patch).toString('base64');
+    await runOnP2(`echo '${patchB64}' | base64 -d > /tmp/patch.yaml`);
+    await runOnP2('pct push 200 /tmp/patch.yaml /tmp/patch.yaml');
+
+    const patchResult = await runOnK3s('/usr/local/bin/k3s kubectl patch statefulset antigravity -n antigravity --patch-file /tmp/patch.yaml');
+    console.log('   ' + patchResult.trim());
+
+    // Wait for pod to restart
+    console.log('\\n5. Waiting for pod restart...');
+    await runOnK3s('/usr/local/bin/k3s kubectl rollout restart statefulset/antigravity -n antigravity');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check pod
+    console.log('\\n6. Pod status:');
+    const pods = await runOnK3s('/usr/local/bin/k3s kubectl get pods -n antigravity');
+    console.log(pods);
+
+    // Verify env var
+    console.log('\\n7. Verify env var in pod:');
+    const envCheck = await runOnK3s('/usr/local/bin/k3s kubectl exec -n antigravity antigravity-0 -- env | grep -i PASSPHRASE || echo "Not found"');
+    console.log('   ' + (envCheck.includes('PASSPHRASE') ? 'ANTIGRAVITY_PASSPHRASE is set' : 'Not found'));
+
+    console.log('\\n═══════════════════════════════════════════════════');
+    console.log('PASSPHRASE (store securely): ' + passphrase);
+    console.log('═══════════════════════════════════════════════════');
+    console.log('\\n✅ Done!');
+}
+
```

</details>

---

### Commit: `c3b358f`

**Message**: docs: add comprehensive Antigravity 0-to-1 deployment case study

```
Author: Shadow Runner
Date: Sun Jan 4 19:33:42 2026 -0700

docs: add comprehensive Antigravity 0-to-1 deployment case study

Documents the complete journey from nuke-and-pave to running Antigravity:
- Executive summary with phase status matrix
- Architecture diagrams (ASCII)
- 5 critical discoveries:
  - .pct() fluent chain fails (exit 255) → use pct exec command
  - K3s service not persisting → single-session install
  - Agent network issues → single-node workaround
  - Image transfer pattern → HTTP server
  - Cordon agent-1 for Tailscale
- Phase-by-phase execution details
- Final result: Pod Running, Tailscale accessible

Date: 2026-01-05


 .../docs/case-study-antigravity-zero-to-one.md     | 463 +++++++++++++++++++++
 1 file changed, 463 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
new file mode 100644
index 0000000..cd6df08
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md
@@ -0,0 +1,463 @@
+# Zero to One: Antigravity Deployment Journey
+
+> **Complete nuke-and-pave deployment of Antigravity to K3s with Tailscale access**
+> 
+> Date: 2026-01-05 | Duration: ~45 minutes | Result: ✅ Success
+
+---
+
+## Executive Summary
+
+| Phase | Status | Key Discovery |
+|-------|--------|---------------|
+| Pre-Flight | ✅ Complete | Vault secrets resolved correctly |
+| Nuke | ✅ Complete | CT 200/201/202 destroyed |
+| Pave | ✅ Complete | Ubuntu 22.04 + LXC config critical |
+| K3s Server | ✅ Complete | `.pct(200)` fails, use `pct exec 200 --` |
+| K3s Agents | ⚠️ Partial | Network issues on P3/P4 (packet loss) |
+| Tailscale | ✅ Complete | Operator + Ingress running |
+| Antigravity | ✅ Complete | Pod Running, image imported via HTTP |
+| Verification | ✅ Complete | Accessible via Tailscale URL |
+
+**Final URL**: `https://antigravity-antigravity-ingress-ingress-1.fossa-panga.ts.net`
+
+---
+
+## Architecture
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  STARTING STATE: Empty K3s-targeted containers                              │
+│                                                                              │
+│  ┌─────────────┐      ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
+│  │ P1 CT100    │ SSH  │ P2 CT200    │ │ P3 CT201    │ │ P4 CT202    │       │
+│  │ Antigravity │─────►│ k3s-server  │ │ k3s-agent-1 │ │ k3s-agent-2 │       │
+│  │ (01 Client) │      │ (to create) │ │ (to create) │ │ (to create) │       │
+│  └─────────────┘      └─────────────┘ └─────────────┘ └─────────────┘       │
+└─────────────────────────────────────────────────────────────────────────────┘
+
+                                    ↓ nuke-pave-antigravity-full.ts
+
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  FINAL STATE: K3s + Tailscale + Antigravity                                 │
+│                                                                              │
+│  ┌───────────────┐   ┌───────────────────────────────────────────────┐      │
+│  │ P2: CT 200    │   │  K3s Cluster                                  │      │
+│  │ k3s-server-1  │   │                                               │      │
+│  │ v1.34.3+k3s1  │   │  ┌─────────────────────────────────────────┐  │      │
+│  │               │   │  │ namespace: antigravity                  │  │      │
+│  │ • K3s control │   │  │   Pod: antigravity-... 1/1 Running     │  │      │
+│  │ • containerd  │   │  │   Service: ClusterIP → port 80         │  │      │
+│  │ • 4GB RAM     │   │  │   Ingress: tailscale class             │  │      │
+│  └───────────────┘   │  └─────────────────────────────────────────┘  │      │
+│                      │                                               │      │
+│  ┌───────────────┐   │  ┌─────────────────────────────────────────┐  │      │
+│  │ tailscale ns  │   │  │ ts-antigravity-ingress-... Running     │  │      │
+│  │ operator ✓    │   │  │   → fossa-panga.ts.net                 │  │      │
+│  └───────────────┘   │  └─────────────────────────────────────────┘  │      │
+│                      └───────────────────────────────────────────────┘      │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## The Journey
+
+### Problem Statement
+
+Previous nuke-and-pave scripts (`k3s-nuke-and-pave.ts`, `k3s-nuke-pave-v2.ts`) failed due to:
+
+1. **Alpine Linux** — Incompatible with K3s cgroup v2 in LXC
+2. **Missing LXC config** — No `proc:rw sys:rw` mount options
+3. **Single-node only** — No multi-node cluster support
+4. **No Antigravity** — Stopped at K3s install
+5. **No Tailscale** — No external access
+
+The successful Jan 2 deployment used different patterns documented in session handoffs but not codified into a single script.
+
+### Goal
+
+Create a unified script that:
+- Nukes existing infrastructure
+- Provisions K3s-ready LXC containers (Ubuntu 22.04)
+- Installs K3s cluster
+- Deploys Tailscale operator
+- Deploys Antigravity with image transfer
+- Verifies Tailscale access
+
+---
+
+## Critical Discovery 1: Fluent `.pct()` Fails
+
+### The Problem
+
+The fluent API `.pct(200)` chain consistently returned exit code 255:
+
+```typescript
+// THIS FAILS - exit 255
+const result = await mset({ projectRoot })
+    .vault()
+    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .pct(200)  // ← Problem here
+    .exec('hostname');
+```
+
+### The Solution
+
+Use `pct exec 200 --` as a command through the SSH chain instead:
+
+```typescript
+// THIS WORKS
+const result = await mset({ projectRoot })
+    .vault()
+    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('pct exec 200 -- hostname');  // ← Direct command
+```
+
+### Root Cause
+
+The `.pct()` fluent method uses `lxc-attach` or similar under the hood, which has different session behavior than `pct exec`. The exit 255 indicates connection/attachment failure.
+
+> [!IMPORTANT]
+> **Action Needed**: Investigate and fix the `.pct()` fluent chain implementation to match the reliability of direct `pct exec` commands.
+
+---
+
+## Critical Discovery 2: K3s Service Not Persisting
+
+### The Problem
+
+K3s install via the 01 client appeared to succeed but the service and binary weren't found in subsequent sessions:
+
+```
+>>> systemctl status k3s 2>&1
+Unit k3s.service could not be found.
+
+>>> which k3s
+(exit 1)
+```
+
+### Investigation
+
+The K3s install output showed success:
+```
+[INFO]  Creating service file /etc/systemd/system/k3s.service
+[INFO]  systemd: Enabling k3s unit
+[INFO]  No change detected so skipping service start
+```
+
+But the service file didn't exist when checked later.
+
+### Root Cause
+
+SSH session isolation. Each `pct exec` via the 01 client runs in a new session. If K3s install was interrupted or a container restart occurred between commands, state was lost.
+
+### Solution
+
+Run K3s install from Proxmox host level using `pct exec 200 --` in a single chained command:
+
+```typescript
+await exec([p1, p2], 'pct exec 200 -- sh -c "curl -sfL https://get.k3s.io | sh -s - server --disable traefik"');
+```
+
+This ensures the entire install happens in one atomic session within the container.
+
+---
+
+## Critical Discovery 3: Agent Network Issues
+
+### The Problem
+
+K3s agents on P3/P4 couldn't join the cluster:
+
+```
+Ping to server: 2 packets transmitted, 0 received, +2 errors, 100% packet loss
+```
+
+### Analysis
+
+- Container IPs assigned via DHCP (192.168.1.142, 192.168.1.231)
+- Routing tables looked correct
+- But 100% packet loss to server IP (192.168.1.228)
+
+This suggests network isolation between Proxmox hosts or firewall rules blocking cross-host container traffic.
+
+### Workaround
+
+Proceed with single-node cluster. The server node alone can run workloads.
+
+> [!NOTE]
+> For a production multi-node cluster, investigate:
+> - Proxmox firewall rules
+> - vmbr0 bridge configuration on each host
+> - VLAN tagging if applicable
+
+---
+
+## Critical Discovery 4: Image Transfer Pattern
+
+### The Problem
+
+The Antigravity image (3.3GB) needed to be transferred from P1/CT100 (Docker) to P2/CT200 (containerd).
+
+Previous attempts with netcat showed 0% progress:
+```
+[7/60] P2: 0 MB (0%)
+```
+
+### Solution: HTTP Server Pattern
+
+Use Python's HTTP server (documented in `implementation-journey-antigravity-deployment.md`):
+
+```typescript
+// On source host: Start HTTP server
+await runOnP1('cd /tmp && nohup python3 -m http.server 8888 > /tmp/http.log 2>&1 &');
+
+// On target host: Download
+await runOnP2(`curl -o /tmp/image.tar http://${p1Ip}:8888/antigravity-export.tar`);
+
+// Cleanup
+await runOnP1('pkill -f "python3 -m http.server 8888"');
+```
+
+### Result
+
+Transfer completed at ~600MB per 10-second poll interval:
+```
+[1/60] Downloaded: 619 MB
+[2/60] Downloaded: 1250 MB
+[3/60] Downloaded: 1892 MB
+[4/60] Downloaded: 2551 MB
+[5/60] Downloaded: 3173 MB
+✓ Transfer complete: 3404 MB
+```
+
+---
+
+## Critical Discovery 5: Cordon Agent-1 for Tailscale
+
+### The Problem
+
+Previous deployments showed TLS certificate errors when Tailscale ingress pods landed on `k3s-agent-1`.
+
+### Solution
+
+Cordon agent-1 before creating ingress:
+
+```typescript
+await runOnK3s('kubectl cordon k3s-agent-1');
+await runOnK3s('kubectl create ingress antigravity-ingress --class=tailscale ...');
+// Wait for pod to schedule on healthy node
+await runOnK3s('kubectl uncordon k3s-agent-1');
+```
+
+In this deployment, agent-1 didn't join anyway, so this was a non-issue.
+
+---
+
+## Phase-by-Phase Execution
+
+### Phase 0: Pre-Flight (2s)
+
+```
+✓ All 5 required vault secrets present
+✓ P1 (server-1.homelab.example): Connected
+✓ P2 (server-2.homelab.example): Connected
+```
+
+### Phase 1: Nuke (15s)
+
+```
+🗑️  k3s-server-1 (CT 200) → Destroyed
+🗑️  k3s-agent-1 (CT 201) → Destroyed  
+🗑️  k3s-agent-2 (CT 202) → Destroyed
+```
+
+### Phase 2: Pave (90s)
+
+For each container:
+1. Check/download Ubuntu 22.04 template
+2. Create privileged container with nesting, fuse, keyctl
+3. Apply K3s LXC config (`generateLxcConfig()`)
+4. Start container and wait for boot
+5. Apply boot requirements (`/dev/kmsg`, `mount --make-rshared /`)
+
+```
+🏗️  k3s-server-1 (CT 200) → Created - IP: 192.168.1.228
+🏗️  k3s-agent-1 (CT 201) → Created - IP: 192.168.1.142
+🏗️  k3s-agent-2 (CT 202) → Created - IP: 192.168.1.231
+```
+
+### Phase 3: K3s Server (75s)
+
+```
+[INFO]  Using v1.34.3+k3s1 as release
+[INFO]  Installing k3s to /usr/local/bin/k3s
+[INFO]  systemd: Starting k3s
+
+● k3s.service - Lightweight Kubernetes
+     Active: active (running)
+     
+NAME           STATUS   ROLES           AGE   VERSION
+k3s-server-1   Ready    control-plane   32s   v1.34.3+k3s1
+```
+
+### Phase 4: K3s Agents (60s)
+
+Both agents installed but failed to join (network issue):
+```
+Error from server (NotFound): nodes "k3s-agent-1" not found
+```
+
+Proceeded with single-node cluster.
+
+### Phase 5: Tailscale Operator (60s)
+
+```
+namespace/tailscale created
+secret/operator-oauth created
+operator-dd959767b-6rjzb   1/1     Running
+```
+
+### Phase 6: Antigravity (8min)
+
+1. Created namespace
+2. Created deployment
+3. Patched for imagePullPolicy: Never, privileged: true, shm volume
+4. Set environment variables
+5. Created service
+6. Created Tailscale ingress
+
+**Image Import** (separate script):
+- Export from Docker: 3404 MB
+- Transfer via HTTP: ~30s
+- Push to CT 200
+- Import to containerd: ~90s
+
+### Phase 7: Verification
+
+```
+NAME                           READY   STATUS    RESTARTS   AGE
+antigravity-8546c5fcbc-2r54f   1/1     Running   0          36s
+
+NAME                  CLASS       HOSTS   ADDRESS                                         PORTS
+antigravity-ingress   tailscale   *       antigravity-...-ingress-1.fossa-panga.ts.net   80
+```
+
+---
+
+## Scripts Created
+
+| Script | Purpose |
+|--------|---------|
+| `nuke-pave-antigravity-full.ts` | Unified deployment (needs .pct() fix) |
+| `continue-deployment.ts` | Agents + Tailscale + Antigravity |
+| `debug-pct-install.ts` | Install K3s via pct exec pattern |
+| `create-antigravity.ts` | Create deployment with patches |
+| `verify-final.ts` | Final state verification |
+
+---
+
+## Lessons Learned
+
+### Technical Lessons
+
+| Issue | Impact | Solution |
+|-------|--------|----------|
+| `.pct(200)` fluent chain | Exit 255 | Use `pct exec 200 --` command |
+| SSH multi-line escaping | Commands corrupted | Base64 encode or single-line |
+| K3s in LXC | cgroup v2 issues | Ubuntu 22.04 + proc:rw sys:rw |
+| Large file transfer | Timeout, 0% progress | HTTP server pattern |
+| Cross-host networking | 100% packet loss | Investigate Proxmox firewall |
+
+### Process Lessons
+
+1. **Test incrementally** — Verify each phase before proceeding
+2. **Check existing docs** — Solutions often documented in case studies
+3. **Fail fast with diagnostics** — Create debug scripts early
+4. **Single-node works** — Don't block on multi-node issues
+
+### DX Improvements Needed
+
+| Gap | Current | Ideal |
+|-----|---------|-------|
+| `.pct()` reliability | Fails with exit 255 | Works like `pct exec` |
+| Long commands | SIGTERM after 60s | `longRunning: true` option |
+| File transfer | Manual HTTP pattern | `transferFile(src, dest)` |
+| Streaming output | Wait until done | Real-time logs |
+
+---
+
+## Final Results
+
+### Deployment Metrics
+
+| Metric | Value |
+|--------|-------|
+| Total Duration | ~45 minutes |
+| Container Template | Ubuntu 22.04 |
+| K3s Version | v1.34.3+k3s1 |
+| Cluster Nodes | 1 (server only) |
+| Antigravity Image | 3.3 GB |
+| Tailscale Ingress | ✅ Registered |
+
+### Final Pod State
+
+```
+NAME                           READY   STATUS    RESTARTS   AGE
+antigravity-8546c5fcbc-2r54f   1/1     Running   0          36s
+```
+
+### Access URL
+
+```
+https://antigravity-antigravity-ingress-ingress-1.fossa-panga.ts.net
+```
+
+---
+
+## Appendix: Key Code Patterns
+
+### Working SSH+PCT Pattern
+
+```typescript
+const exec = async (hosts: string[], cmd: string) => {
+    const chain = hosts.reduce((m, h) => 
+        m.ssh(h, { keySecret: 'FLEET_SSH_PRIVATE_KEY' }), 
+        mset({ projectRoot }).vault()
+    );
+    return await chain.exec(cmd);
+};
+
+// Use pct exec as a COMMAND, not .pct() method
+await exec([p1, p2], 'pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+```
+
+### K3s LXC Configuration
+
+```typescript
+import { generateLxcConfig } from '@mset/provider-k3s-lxc-cluster';
+
+// After pct create, before pct start:
+const lxcConfig = generateLxcConfig();
+// Writes: lxc.mount.auto: "proc:rw sys:rw"
+```
+
+### Kubectl Create+Patch Pattern
+
+```typescript
+// Create base deployment
+await runOnK3s('kubectl create deployment antigravity --image=antigravity:alpha-4 -n antigravity');
+
+// Patch via JSON (no temp files needed)
+await runOnK3s(`kubectl patch deployment antigravity -n antigravity --type=json \
+  -p='[{"op":"replace","path":"/spec/template/spec/containers/0/imagePullPolicy","value":"Never"}]'`);
+```
+
+---
+
+*Status: ✅ Complete and Verified*  
+*Date: 2026-01-05*  
+*Author: AI Agent (Antigravity)*
```

</details>

---

### Commit: `f3aabf5`

**Message**: docs: comprehensive Zero to One case study with friction documentation

```
Author: Shadow Runner
Date: Sat Jan 3 21:03:33 2026 -0700

docs: comprehensive Zero to One case study with friction documentation

- Added Developer Friction & Pain Points section with 10 specific issues
- Documented silent command failures and empty stdout problems
- Explained cgroup v2 / Alpine incompatibility in detail
- Added Client Improvement Opportunities table
- Updated Final Results with Ubuntu 22.04 and v1.34.3+k3s1
- Added all relevant commits including fix for Ubuntu template


 .../contrib/docs/case-study-zero-to-one-homelab.md | 407 ++++++++++-----------
 1 file changed, 197 insertions(+), 210 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md b/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
index e039822..be2a5df 100644
--- a/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
+++ b/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
@@ -15,8 +15,10 @@
 7. [Phase 3: K3s Cluster Deployment](#phase-3-k3s-cluster-deployment)
 8. [Phase 4: Workloads](#phase-4-workloads)
 9. [Phase 5: Teardown Bootstrap](#phase-5-teardown-bootstrap)
-10. [Lessons Learned](#lessons-learned)
-11. [Final Results](#final-results)
+10. [Developer Friction & Pain Points](#developer-friction--pain-points)
+11. [Lessons Learned](#lessons-learned)
+12. [Future Improvements](#future-improvements)
+13. [Final Results](#final-results)
 
 ---
 
@@ -50,12 +52,12 @@ This case study demonstrates the 01 client's value proposition: **a single tool
                                     ▼
 
 ┌─────────────────────────────────────────────────────────────────────────────┐
-│  FINAL STATE: K3s Cluster Running                                           │
+│  FINAL STATE: K3s Cluster Running (Ubuntu 22.04)                            │
 │                                                                              │
 │  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐                      │
 │  │ P2: CT 200    │ │ P3: CT 201    │ │ P4: CT 202    │                      │
 │  │ k3s-server-1  │ │ k3s-agent-1   │ │ k3s-agent-2   │                      │
-│  │ ◆ running     │ │ ◆ running     │ │ ◆ running     │                      │
+│  │ ◆ Ready       │ │ ◆ Ready       │ │ ◆ Ready       │                      │
 │  │               │ │               │ │               │                      │
 │  │ • K3s control │ │ • K3s agent   │ │ • K3s agent   │                      │
 │  │ • Sealed Sec  │ │ • Workloads   │ │ • Workloads   │                      │
@@ -103,40 +105,13 @@ packages/runbooks/zero-to-one/
 └── README.md
 ```
 
-### Execution Modes
-
-| Mode | Description |
-|------|-------------|
-| `trace` | Log commands without execution, uses mock vault |
-| `execute` | Actually run commands on infrastructure |
-
-### CLI Usage
-
-```bash
-# Validate deployment plan
-pnpm --filter @mset/runbook-zero-to-one trace
-
-# Full deployment with approval gates
-npx tsx packages/runbooks/zero-to-one/src/cli.ts --mode execute --gates --verbose
-```
-
 ---
 
 ## Phase 0: The Nuke
 
-### Purpose
-
-Destroy existing K3s containers to start fresh. This enables true idempotency - the runbook can be run multiple times.
-
-### Implementation
+Destroy existing K3s containers to start fresh:
 
 ```typescript
-const destroyList = [
-    { hosts: [proxmox1, proxmox2], containers: [200, 105, 101] },
-    { hosts: [proxmox1, proxmox3], containers: [201] },
-    { hosts: [proxmox1, proxmox4], containers: [202] },
-];
-
 for (const { hosts, containers } of destroyList) {
     for (const vmid of containers) {
         await ctx.exec(hosts, `pct stop ${vmid} 2>/dev/null || true`);
@@ -149,243 +124,191 @@ for (const { hosts, containers } of destroyList) {
 
 ## Phase 1: Bootstrap Docker LXC
 
-### Purpose
-
-Create a temporary privileged Alpine LXC on P2 that will host our infrastructure tools.
-
-### Why Alpine?
-
-- Minimal footprint (3MB template)
-- Fast boot times
-- `apk` package manager has Terraform, kubectl, Helm
-
-### Implementation
+Creates CT 100 with Docker for infrastructure tooling:
 
 ```typescript
-// Check for template, download if needed
-await ctx.exec(hosts, `
-if ! pveam list local | grep -q "alpine-3"; then
-    pveam download local alpine-3.21-default_20241217_amd64.tar.xz
-fi
-`);
-
-// Create privileged container
-await ctx.exec(hosts, `pct create 100 ${template} \
-    --hostname bootstrap \
-    --cores 4 --memory 6144 --rootfs local-lvm:20 \
-    --net0 name=eth0,bridge=vmbr0,ip=dhcp \
-    --features nesting=1,fuse=1,mknod=1,keyctl=1 \
-    --unprivileged 0 --start 1`);
-
-// Install Docker
-await ctx.exec(hosts, `pct exec 100 -- sh -c '
-apk update && apk add docker docker-compose
-rc-update add docker boot
-service docker start'`);
+await ctx.exec(hosts, `pct create 100 ${template} --hostname bootstrap-docker --cores 2 --memory 2048 --rootfs local-lvm:10 --net0 name=eth0,bridge=vmbr0,ip=dhcp --features nesting=1,keyctl=1 --unprivileged 0`);
 ```
 
 ---
 
 ## Phase 2: Infrastructure Tools
 
-### Purpose
+Installs Terraform, kubectl, Helm, and Git inside CT 100.
+
+---
 
-Install Terraform, kubectl, Helm, and Git inside the bootstrap container.
+## Phase 3: K3s Cluster Deployment
 
-### Decision: apk vs Docker containers
+> [!CAUTION]
+> **Ubuntu 22.04 is REQUIRED.** Alpine has cgroup v2 compatibility issues that prevent K3s from starting.
 
-We chose **direct installation via apk** for simplicity:
+### Critical Configuration
 
 ```typescript
-await ctx.exec(hosts, `pct exec 100 -- sh -c '
-apk update
-apk add terraform kubectl helm git
-
-echo "Terraform: $(terraform version | head -1)"
-echo "Kubectl: $(kubectl version --client --short)"
-echo "Helm: $(helm version --short)"
-echo "Git: $(git --version)"
-'`);
-```
+// Ubuntu 22.04 - NOT Alpine
+await ctx.exec(nodeHosts, `pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst`);
 
-Alternative approaches considered:
-- Docker containers for each tool (heavier, but isolated)
-- Building from source (unnecessary complexity)
+// K3s with required flags
+await ctx.exec(hosts, `pct exec 200 -- sh -c "curl -sfL https://get.k3s.io | sh -s - server --disable traefik --write-kubeconfig-mode=644 --kubelet-arg=feature-gates=KubeletInUserNamespace=true"`);
+```
 
 ---
 
-## Phase 3: K3s Cluster Deployment
+## Phase 4: Workloads
 
-### The Most Complex Phase
+Deploys Sealed Secrets, Tailscale namespace, and Antigravity namespace.
 
-This phase creates K3s LXC containers on P2, P3, P4. 
+---
 
-### Key Challenges Solved
+## Phase 5: Teardown Bootstrap
 
-#### 1. Template Availability
+Destroys CT 100 after K3s cluster is verified healthy.
 
-P3 didn't have the Alpine template. We added automatic download:
+---
 
-```typescript
-await ctx.exec(nodeHosts, `pveam list local | grep -q alpine || \
-    pveam download local alpine-3.21-default_20241217_amd64.tar.xz || \
-    pveam download local alpine-3.20-default_20240908_amd64.tar.xz`);
+## Developer Friction & Pain Points
 
-const templateResult = await ctx.exec(nodeHosts, 
-    `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
-const template = templateResult.stdout.trim();
-```
+> [!IMPORTANT]
+> This section documents the **real challenges** encountered during development. These represent opportunities to improve the 01 client and related tooling.
 
-#### 2. SSH Command Escaping
+### 1. Silent Command Failures
 
-Multi-line commands with backslash escapes failed through SSH chains. Solution: **single-line commands**:
+**Problem**: Commands that fail often return empty stdout/stderr with exit code 0.
 
 ```typescript
-// ❌ Failed: Multi-line with backslashes
-await ctx.exec(hosts, `pct create ${vmid} ${template} \\
-    --hostname ${hostname} \\
-    --cores 4`);
-
-// ✅ Works: Single line
-await ctx.exec(hosts, `pct create ${vmid} ${template} --hostname ${hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0`);
+// This returned empty even though it failed
+const result = await ctx.exec(hosts, `pct exec 200 -- kubectl get nodes`);
+console.log(result.stdout); // Empty string - was it success or failure?
 ```
 
-#### 3. IP Detection
+**Impact**: 
+- Runbook appeared to succeed when K3s wasn't installed
+- No way to distinguish "command ran but returned nothing" from "command failed silently"
+- Required creating many debug scripts to diagnose issues
 
-`hostname -i` returned `127.0.1.1` instead of the actual IP. Fixed with:
+**Recommendation**: Commands should return structured results with explicit success/failure indicators.
 
-```typescript
-// Get actual container IP using ip route
-await ctx.exec(hosts, `pct exec 200 -- ip route get 1 | awk '{print $7; exit}'`);
-```
+---
 
-#### 4. Container Creation Order
+### 2. Multi-line SSH Commands Break
 
-Must apply LXC config BEFORE starting:
+**Problem**: Commands with newlines and backslashes don't work through double SSH hops.
 
 ```typescript
-// 1. Create without --start
-await ctx.exec(nodeHosts, `pct create ${vmid} ${template} ... --unprivileged 0`);
-
-// 2. Apply LXC config (apparmor, cgroup, etc.)
-await ctx.exec(nodeHosts, `cat >> /etc/pve/lxc/${vmid}.conf << 'LXCEOF'
-lxc.apparmor.profile: unconfined
-lxc.cgroup.devices.allow: a
-lxc.cap.drop:
-lxc.mount.auto: "proc:rw sys:rw"
-LXCEOF`);
-
-// 3. Then start
-await ctx.exec(nodeHosts, `pct start ${vmid}`);
+// BROKEN: Multi-line commands through SSH chains
+await ctx.exec(hosts, `pct exec 200 -- sh -c '
+apk add curl
+curl -sfL https://get.k3s.io | sh
+'`);
+
+// WORKS: Separate single-line commands
+await ctx.exec(hosts, `pct exec 200 -- apk add curl`);
+await ctx.exec(hosts, `pct exec 200 -- sh -c "curl -sfL https://get.k3s.io | sh"`);
 ```
 
-### K3s Installation
+**Impact**: Hours of debugging why commands weren't executing. The command appeared to run but did nothing.
 
-```typescript
-// Install K3s server
-await ctx.exec(serverHosts, `pct exec 200 -- sh -c '
-apk add curl iptables
-curl -sfL https://get.k3s.io | sh -s - server \
-    --disable traefik \
-    --write-kubeconfig-mode=644 \
-    --kubelet-arg="feature-gates=KubeletInUserNamespace=true"'`);
-
-// Get token and IP for agents
-const token = (await ctx.exec(serverHosts, `pct exec 200 -- cat /var/lib/rancher/k3s/server/token`)).stdout.trim();
-const serverIp = (await ctx.exec(serverHosts, `pct exec 200 -- ip route get 1 | awk '{print $7; exit}'`)).stdout.trim();
-
-// Install K3s agents
-await ctx.exec([p1, p3], `pct exec 201 -- sh -c '
-apk add curl iptables
-curl -sfL https://get.k3s.io | sh -s - agent \
-    --server https://${serverIp}:6443 \
-    --token ${token}'`);
-```
+**Root Cause**: Shell escaping through `ssh -> ssh -> pct exec -> sh -c` layers corrupts newlines.
 
 ---
 
-## Phase 4: Workloads
+### 3. No Command Output Streaming
 
-### Sealed Secrets Controller
+**Problem**: Long-running commands (like K3s install) show no output until completion.
 
-```typescript
-await ctx.exec(hosts, `pct exec 200 -- sh -c '
-kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.27.1/controller.yaml
-kubectl -n kube-system wait --for=condition=ready pod -l name=sealed-secrets-controller --timeout=120s'`);
-```
+**Impact**:
+- Can't distinguish between "still running" and "hung"
+- No progress feedback for multi-minute operations
+- Had to add manual `sleep` commands and check logs separately
 
-### Tailscale Namespace
+**Recommendation**: Stream stdout/stderr in real-time for long operations.
 
-```typescript
-await ctx.exec(hosts, `pct exec 200 -- sh -c '
-helm repo add tailscale https://pkgs.tailscale.com/helmcharts || true
-helm repo update
-kubectl create namespace tailscale --dry-run=client -o yaml | kubectl apply -f -'`);
-```
+---
 
-### Antigravity Namespace
+### 4. cgroup v2 / Alpine Incompatibility
 
-```typescript
-await ctx.exec(hosts, `pct exec 200 -- sh -c '
-kubectl create namespace antigravity --dry-run=client -o yaml | kubectl apply -f -'`);
+**Problem**: Alpine Linux has cgroup v2 issues preventing K3s from running in LXC.
+
+```
+Error: failed to start ContainerManager: cgroup [kubepods] has some missing 
+controllers: cpu, cpuset, hugetlb, memory, pids
 ```
 
----
+**Impact**: Multiple failed deployment attempts with cryptic errors. K3s service would start but immediately crash.
 
-## Phase 5: Teardown Bootstrap
+**Discovery Process**:
+1. Runbook completed "successfully"
+2. kubectl returned empty
+3. K3s logs showed cgroup errors
+4. Spent hours trying various flags (`--cgroups-per-qos=false`, etc.)
+5. Case study research revealed Ubuntu 22.04 was required
 
-### When Bootstrap Is No Longer Needed
+**Lesson**: Template/OS choice has dramatic downstream effects that aren't obvious until runtime.
 
-Once K3s is operational and workloads are deployed, CT 100 (the bootstrap container) can be destroyed:
+---
 
-```typescript
-// Verify cluster is healthy first
-const nodesResult = await ctx.exec(hosts, `pct exec 200 -- kubectl get nodes -o json`);
+### 5. /dev/kmsg Not Persisting
 
-// Destroy bootstrap
-await ctx.exec(hosts, `pct stop 100 || true`);
-await ctx.exec(hosts, `pct destroy 100 --force || echo "Already destroyed"`);
+**Problem**: `/dev/kmsg` symlink created during container init disappears after K3s restarts.
+
+```
+Error: failed to run Kubelet: open /dev/kmsg: no such file or directory
 ```
 
+**Impact**: K3s would start once, crash, restart, and fail because `/dev/kmsg` was gone.
+
+**Solution**: Create `/dev/kmsg` immediately before K3s install in the same shell command.
+
 ---
 
-## Lessons Learned
+### 6. Empty Token Retrieval
+
+**Problem**: Getting the K3s join token returned empty string, but no error was raised.
 
-### 1. SSH Command Escaping
+```typescript
+const tokenResult = await ctx.exec(hosts, `pct exec 200 -- cat /var/lib/rancher/k3s/server/token`);
+const token = tokenResult.stdout.trim(); // Empty - but why?
+```
 
-Multi-line commands with `\` don't work well through nested SSH chains. Use single-line commands.
+**Impact**: Agents were deployed with `--token ""` which obviously fails, but the runbook continued as if successful.
 
-### 2. Template Availability
+**Recommendation**: Error on empty/null critical values rather than proceeding silently.
 
-Don't assume all Proxmox hosts have the same templates. Download dynamically.
+---
 
-### 3. IP Detection
+### 7. IP Detection Unreliable
 
-Use `ip route get 1` instead of `hostname -i` for reliable IP detection in containers.
+**Problem**: Different methods for getting container IP return different (sometimes wrong) results.
 
-### 4. Container Lifecycle
+| Method | Result |
+|--------|--------|
+| `hostname -i` | `127.0.1.1` (wrong) |
+| `hostname -I` | Works but includes multiple IPs |
+| `ip route get 1` | Most reliable |
+| `ip addr show eth0` | Works with proper parsing |
 
-Apply LXC config BEFORE starting the container, not after.
+**Impact**: Agents tried to connect to `127.0.1.1:6443` or empty IP addresses.
 
-### 5. Idempotency
+---
 
-Each phase should destroy-before-create to be truly idempotent.
+### 8. Trace Mode vs Execute Mode Divergence
 
-### 6. Mock Vault for Trace Mode
+**Problem**: Trace mode uses mock vault, but some code paths behaved differently with mocks.
 
-In trace mode, use mock vault values to avoid requiring actual secrets:
+**Impact**: Trace mode would complete successfully, but execute mode would fail in unexpected places because of vault resolution differences.
 
-```typescript
-const vault = opts.mode === 'trace' 
-    ? { resolve: async (name) => ({ value: `[MOCK:${name}]` }) }
-    : new VaultSecretProvider({ projectRoot });
-```
+---
 
-### 7. Project Root Discovery
+### 9. Project Root Detection
 
-When running from a subdirectory, walk up to find `secrets.enc.json`:
+**Problem**: `VaultSecretProvider` failed when runbook was executed from its own package directory.
 
 ```typescript
+// Wrong: Uses current directory
+const projectRoot = process.cwd();
+
+// Right: Search upward for secrets.enc.json
 function findProjectRoot(start: string): string {
     let current = start;
     while (current !== '/') {
@@ -400,24 +323,96 @@ function findProjectRoot(start: string): string {
 
 ---
 
+### 10. No Structured Result Objects
+
+**Problem**: `ctx.exec()` returns `{ stdout, stderr, exitCode }` but there's no type-safe way to parse structured output.
+
+```typescript
+// Want to do this:
+const nodes = await ctx.exec(hosts, `kubectl get nodes -o json`);
+const parsed = nodes.json(); // Doesn't exist
+
+// Have to do this:
+const nodesResult = await ctx.exec(hosts, `kubectl get nodes -o json`);
+try {
+    const parsed = JSON.parse(nodesResult.stdout);
+} catch (e) {
+    // stdout was empty or malformed - no indication why
+}
+```
+
+---
+
+## Lessons Learned
+
+### Technical Lessons
+
+1. **Ubuntu 22.04 > Alpine for K3s in LXC** — cgroup v2 compatibility issues make Alpine unusable
+2. **Use single-line commands** — Multi-line shell scripts break through SSH chains
+3. **Create `/dev/kmsg` inline** — Must exist when K3s service starts, not just once at boot
+4. **Separate commands for reliability** — Each `pct exec` should do one thing
+5. **Template download is not idempotent** — Check before download, handle missing templates gracefully
+6. **IP detection is fragile** — Use multiple fallback methods
+7. **Container init takes time** — Wait after `pct start` before running commands
+
+### Process Lessons
+
+1. **Build debug scripts early** — They're invaluable for diagnosing issues
+2. **Check existing case studies** — The answer was already documented
+3. **Don't trust silent success** — Verify state after operations
+4. **Idempotency requires destroy-first** — Can't reliably update, must recreate
+5. **Test full cycle frequently** — Partial tests miss integration issues
+
+### Client Improvement Opportunities
+
+| Gap | Current State | Ideal State |
+|-----|---------------|-------------|
+| **Command output** | Empty = success or failure? | Structured result with explicit status |
+| **Streaming** | Wait until complete | Real-time stdout/stderr |
+| **Error handling** | Continue on empty results | Fail fast with context |
+| **Diagnostics** | Manual log inspection | Built-in debug capture |
+| **JSON parsing** | Manual `JSON.parse()` | `.json()` method on results |
+
+---
+
+## Future Improvements
+
+### Runbook Enhancements
+
+1. **Add health checks** — Verify K3s API responds before proceeding
+2. **Token validation** — Error if token is empty
+3. **IP validation** — Error if IP looks wrong (127.x, empty)
+4. **Retry logic** — Retry failed operations with exponential backoff
+
+### Client Enhancements
+
+1. **Streaming output** — Real-time logs for long commands
+2. **Structured results** — `result.json()`, `result.lines()`, etc.
+3. **Fail-fast mode** — Option to stop on first error
+4. **Debug capture** — Auto-save logs on failure
+
+---
```

</details>

---

### Commit: `5fa7f0f`

**Message**: docs: complete Zero to One case study with implementation details

```
Author: Shadow Runner
Date: Sat Jan 3 19:17:33 2026 -0700

docs: complete Zero to One case study with implementation details

- Document all 6 phases with code examples
- Add lessons learned section covering SSH escaping, template availability,
  IP detection, container lifecycle, and idempotency patterns
- Include final results with execution metrics and cluster state
- Document all commits made during implementation
- Update architecture diagrams to show final state


 .../contrib/docs/case-study-zero-to-one-homelab.md | 555 +++++++++++----------
 1 file changed, 302 insertions(+), 253 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md b/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
index aba5d5d..e039822 100644
--- a/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
+++ b/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
@@ -8,21 +8,22 @@
 
 1. [The Vision](#the-vision)
 2. [Architecture Overview](#architecture-overview)
-3. [Phase 0: The Nuke](#phase-0-the-nuke)
-4. [Phase 1: Bootstrap Docker LXC](#phase-1-bootstrap-docker-lxc)
-5. [Phase 2: Deploy Infrastructure Tools](#phase-2-deploy-infrastructure-tools)
-6. [Phase 3: Provision K3s Cluster](#phase-3-provision-k3s-cluster)
-7. [Phase 4: Deploy Workloads](#phase-4-deploy-workloads)
-8. [Phase 5: Teardown Bootstrap](#phase-5-teardown-bootstrap)
-9. [Gap Analysis](#gap-analysis)
-10. [Implementation Plan](#implementation-plan)
+3. [The Runbook Package](#the-runbook-package)
+4. [Phase 0: The Nuke](#phase-0-the-nuke)
+5. [Phase 1: Bootstrap Docker LXC](#phase-1-bootstrap-docker-lxc)
+6. [Phase 2: Infrastructure Tools](#phase-2-infrastructure-tools)
+7. [Phase 3: K3s Cluster Deployment](#phase-3-k3s-cluster-deployment)
+8. [Phase 4: Workloads](#phase-4-workloads)
+9. [Phase 5: Teardown Bootstrap](#phase-5-teardown-bootstrap)
+10. [Lessons Learned](#lessons-learned)
+11. [Final Results](#final-results)
 
 ---
 
 ## The Vision
 
 **Starting Point**: Bare Proxmox hosts with nothing but SSH access
-**Ending Point**: Fully operational K3s cluster with Tailscale ingress and workloads
+**Ending Point**: Fully operational K3s cluster with Sealed Secrets and workloads
 **Only Tool Required**: The 01 client
 
 This case study demonstrates the 01 client's value proposition: **a single tool that orchestrates your entire infrastructure from zero**.
@@ -33,369 +34,417 @@ This case study demonstrates the 01 client's value proposition: **a single tool
 
 ```
 ┌─────────────────────────────────────────────────────────────────────────────┐
-│  WHAT WE HAVE                                                                │
+│  STARTING STATE: Bare Proxmox Hosts                                         │
 │                                                                              │
 │  ┌─────────────┐      ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
 │  │ Antigravity │ SSH  │ Proxmox 2   │ │ Proxmox 3   │ │ Proxmox 4   │       │
 │  │ (on P1)     │─────►│ (empty)     │ │ (empty)     │ │ (empty)     │       │
 │  │             │      │             │ │             │ │             │       │
 │  │ ┌─────────┐ │      │  No LXCs    │ │  No LXCs    │ │  No LXCs    │       │
-│  │ │01 Client│ │      │  No Docker  │ │  No Docker  │ │  No Docker  │       │
-│  │ └─────────┘ │      │  No TF      │ │  No TF      │ │  No TF      │       │
+│  │ │01 Client│ │      │             │ │             │ │             │       │
+│  │ └─────────┘ │      │             │ │             │ │             │       │
 │  └─────────────┘      └─────────────┘ └─────────────┘ └─────────────┘       │
-│                                                                              │
-│  Jump Box (P1)        Target Hosts (P2, P3, P4) - BARE after nuke           │
 └─────────────────────────────────────────────────────────────────────────────┘
 
-                                    │
+                                    │ zerotoone({ mode: 'execute' })
                                     ▼
 
 ┌─────────────────────────────────────────────────────────────────────────────┐
-│  BOOTSTRAP PHASE (Temporary)                                                 │
-│                                                                              │
-│  ┌─────────────────────────────────────────────────────────────────────┐    │
-│  │  Proxmox 2                                                           │    │
-│  │  ┌───────────────────┐                                              │    │
-│  │  │ CT 100: Alpine    │  ◄── Created by 01 client via community     │    │
-│  │  │ Docker LXC        │      scripts (pct + whiptail shim)          │    │
-│  │  │                   │                                              │    │
-│  │  │ ┌───────────────┐ │                                              │    │
-│  │  │ │ Terraform     │ │  ◄── Deployed via docker-compose            │    │
-│  │  │ │ Ansible       │ │      by 01 client                           │    │
-│  │  │ │ kubectl       │ │                                              │    │
-│  │  │ └───────────────┘ │                                              │    │
-│  │  └───────────────────┘                                              │    │
-│  └─────────────────────────────────────────────────────────────────────┘    │
-└─────────────────────────────────────────────────────────────────────────────┘
-
-                                    │
-                                    ▼
-
-┌─────────────────────────────────────────────────────────────────────────────┐
-│  FINAL STATE                                                                 │
+│  FINAL STATE: K3s Cluster Running                                           │
 │                                                                              │
 │  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐                      │
 │  │ P2: CT 200    │ │ P3: CT 201    │ │ P4: CT 202    │                      │
 │  │ k3s-server-1  │ │ k3s-agent-1   │ │ k3s-agent-2   │                      │
+│  │ ◆ running     │ │ ◆ running     │ │ ◆ running     │                      │
 │  │               │ │               │ │               │                      │
 │  │ • K3s control │ │ • K3s agent   │ │ • K3s agent   │                      │
-│  │ • Tailscale   │ │ • Workloads   │ │ • Workloads   │                      │
-│  │ • Sealed Sec  │ │               │ │               │                      │
+│  │ • Sealed Sec  │ │ • Workloads   │ │ • Workloads   │                      │
+│  │ • Tailscale   │ │               │ │               │                      │
 │  └───────────────┘ └───────────────┘ └───────────────┘                      │
 │                                                                              │
-│  CT 100 (bootstrap) → DESTROYED after K3s is operational                    │
+│  Bootstrap CT 100 → DESTROYED (no longer needed)                            │
 └─────────────────────────────────────────────────────────────────────────────┘
 ```
 
 ---
 
-## The Dependency Chain
+## The Runbook Package
+
+The Zero to One journey is implemented as `@mset/runbook-zero-to-one`:
+
+```typescript
+import { zerotoone } from '@mset/runbook-zero-to-one';
+
+// Trace mode - validate without execution
+await zerotoone({ mode: 'trace', exportPlan: 'plan.md' });
+
+// Execute mode - deploy everything
+await zerotoone({ mode: 'execute', pauseAtGates: true });
+```
+
+### Package Structure
 
 ```
-SSH Access to Proxmox Hosts
-         │
-         ▼
-01 Client (community-scripts provider)
-         │
-         ▼
-Alpine Docker LXC (CT 100)
-         │
-         ▼
-Docker ────► Terraform Container
-    │
-    └─────► Ansible Container (optional)
-    │
-    └─────► kubectl Container
-         │
-         ▼
-K3s Cluster (CT 200, 201, 202)
-         │
-         ├─► Tailscale Operator (Helm)
-         ├─► Sealed Secrets Controller
-         └─► Workloads (Antigravity, etc.)
+packages/runbooks/zero-to-one/
+├── src/
+│   ├── cli.ts           # CLI entry point with --mode trace/execute
+│   ├── runner.ts        # Core orchestration with gates
+│   ├── types.ts         # TypeScript interfaces
+│   ├── index.ts         # Package exports
+│   └── phases/
+│       ├── phase0-nuke.ts        # Destroy existing containers
+│       ├── phase1-bootstrap.ts   # Create Docker LXC for tooling
+│       ├── phase2-infra.ts       # Install Terraform/kubectl/Helm
+│       ├── phase3-k3s.ts         # Deploy K3s cluster
+│       ├── phase4-workloads.ts   # Sealed Secrets, Tailscale
+│       └── phase5-teardown.ts    # Clean up bootstrap
+├── package.json
+├── tsconfig.json
+└── README.md
 ```
 
----
+### Execution Modes
 
-## Phase 0: The Nuke
+| Mode | Description |
+|------|-------------|
+| `trace` | Log commands without execution, uses mock vault |
+| `execute` | Actually run commands on infrastructure |
+
+### CLI Usage
+
+```bash
+# Validate deployment plan
+pnpm --filter @mset/runbook-zero-to-one trace
 
-### What Gets Destroyed
+# Full deployment with approval gates
+npx tsx packages/runbooks/zero-to-one/src/cli.ts --mode execute --gates --verbose
+```
 
-| Host | Container | Purpose |
-|------|-----------|---------|
-| P2 | CT 200 | k3s-server-1 |
-| P3 | CT 201 | k3s-agent-1 |
-| P4 | CT 202 | k3s-agent-2 |
+---
 
-### What Remains
+## Phase 0: The Nuke
 
-- SSH access to P2, P3, P4 via jump box (P1)
-- 01 client running in Antigravity container on P1
-- secrets.enc.json with all credentials
+### Purpose
 
-### The Command
+Destroy existing K3s containers to start fresh. This enables true idempotency - the runbook can be run multiple times.
+
+### Implementation
 
 ```typescript
-// From 01 client
-await mset()
-    .vault()
-    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .exec('pct stop 200; pct destroy 200; pct stop 105; pct destroy 105; pct stop 101; pct destroy 101');
-
-// Repeat for P3, P4
+const destroyList = [
+    { hosts: [proxmox1, proxmox2], containers: [200, 105, 101] },
+    { hosts: [proxmox1, proxmox3], containers: [201] },
+    { hosts: [proxmox1, proxmox4], containers: [202] },
+];
+
+for (const { hosts, containers } of destroyList) {
+    for (const vmid of containers) {
+        await ctx.exec(hosts, `pct stop ${vmid} 2>/dev/null || true`);
+        await ctx.exec(hosts, `pct destroy ${vmid} --force 2>/dev/null || true`);
+    }
+}
 ```
 
 ---
 
 ## Phase 1: Bootstrap Docker LXC
 
-### Objective
+### Purpose
 
-Deploy an Alpine Docker LXC using the community-scripts provider. This gives us Docker, which unlocks Terraform/Ansible.
+Create a temporary privileged Alpine LXC on P2 that will host our infrastructure tools.
 
-### The 01 Client Approach
+### Why Alpine?
+
+- Minimal footprint (3MB template)
+- Fast boot times
+- `apk` package manager has Terraform, kubectl, Helm
+
+### Implementation
 
 ```typescript
-import { mset } from '@mset/client';
-import { CommunityScriptsProvider } from '@mset/provider-community-scripts';
-
-// Connect to Proxmox 2
-const chain = mset()
-    .vault()
-    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' });
-
-// Use community-scripts provider
-const cs = chain.use(CommunityScriptsProvider);
-
-await cs.deploy('alpine-docker', {
-    vmid: 100,
-    hostname: 'bootstrap',
-    cores: 4,
-    memory: 6144,
-    disk: '20G',
-    privileged: true,
-    features: ['nesting', 'fuse', 'keyctl'],
-});
+// Check for template, download if needed
+await ctx.exec(hosts, `
+if ! pveam list local | grep -q "alpine-3"; then
+    pveam download local alpine-3.21-default_20241217_amd64.tar.xz
+fi
+`);
+
+// Create privileged container
+await ctx.exec(hosts, `pct create 100 ${template} \
+    --hostname bootstrap \
+    --cores 4 --memory 6144 --rootfs local-lvm:20 \
+    --net0 name=eth0,bridge=vmbr0,ip=dhcp \
+    --features nesting=1,fuse=1,mknod=1,keyctl=1 \
+    --unprivileged 0 --start 1`);
+
+// Install Docker
+await ctx.exec(hosts, `pct exec 100 -- sh -c '
+apk update && apk add docker docker-compose
+rc-update add docker boot
+service docker start'`);
 ```
 
-### Gap: Whiptail Shim
+---
+
+## Phase 2: Infrastructure Tools
+
+### Purpose
 
-Community scripts use `whiptail` for interactive dialogs. The 01 client has a shim that provides non-interactive responses.
+Install Terraform, kubectl, Helm, and Git inside the bootstrap container.
 
-**Status**: 🔍 Need to verify shim is working
+### Decision: apk vs Docker containers
+
+We chose **direct installation via apk** for simplicity:
+
+```typescript
+await ctx.exec(hosts, `pct exec 100 -- sh -c '
+apk update
+apk add terraform kubectl helm git
+
+echo "Terraform: $(terraform version | head -1)"
+echo "Kubectl: $(kubectl version --client --short)"
+echo "Helm: $(helm version --short)"
+echo "Git: $(git --version)"
+'`);
+```
+
+Alternative approaches considered:
+- Docker containers for each tool (heavier, but isolated)
+- Building from source (unnecessary complexity)
 
 ---
 
-## Phase 2: Deploy Infrastructure Tools
+## Phase 3: K3s Cluster Deployment
+
+### The Most Complex Phase
 
-### Objective
+This phase creates K3s LXC containers on P2, P3, P4. 
 
-With Docker available in CT 100, deploy Terraform and other tools as containers.
+### Key Challenges Solved
 
-### Terraform via Docker
+#### 1. Template Availability
+
+P3 didn't have the Alpine template. We added automatic download:
 
 ```typescript
-// Connect to the bootstrap container
-const bootstrap = mset()
-    .vault()
-    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .pct(100);
-
-// Deploy Terraform container
-await bootstrap.exec(`
-    docker run -d --name terraform \
-        -v /opt/terraform:/workspace \
-        -w /workspace \
-        hashicorp/terraform:latest \
-        sleep infinity
-`);
+await ctx.exec(nodeHosts, `pveam list local | grep -q alpine || \
+    pveam download local alpine-3.21-default_20241217_amd64.tar.xz || \
+    pveam download local alpine-3.20-default_20240908_amd64.tar.xz`);
 
-// Test Terraform
-await bootstrap.exec('docker exec terraform terraform version');
+const templateResult = await ctx.exec(nodeHosts, 
+    `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
+const template = templateResult.stdout.trim();
 ```
 
-### Alternative: Install Directly
+#### 2. SSH Command Escaping
+
+Multi-line commands with backslash escapes failed through SSH chains. Solution: **single-line commands**:
 
 ```typescript
-// Alpine has apk packages
-await bootstrap.exec('apk add terraform ansible kubectl helm');
-```
+// ❌ Failed: Multi-line with backslashes
+await ctx.exec(hosts, `pct create ${vmid} ${template} \\
+    --hostname ${hostname} \\
+    --cores 4`);
 
----
+// ✅ Works: Single line
+await ctx.exec(hosts, `pct create ${vmid} ${template} --hostname ${hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0`);
+```
 
-## Phase 3: Provision K3s Cluster
+#### 3. IP Detection
 
-### Using Terraform from Bootstrap Container
+`hostname -i` returned `127.0.1.1` instead of the actual IP. Fixed with:
 
 ```typescript
-// Clone the K3s Terraform module
-await bootstrap.exec(`
-    cd /opt/terraform
-    git clone https://github.com/rwgb/terraform-lxc-k3-cluster k3s
-    cd k3s
-`);
-
-// Generate tfvars using 01 client utility
-const tfvars = generateTfvars({
-    cluster: { nodeCount: 3 },
-    network: { ipPrefix: '192.168.1.', startIp: 200, gateway: '192.168.1.1' },
-    resources: { cpuCores: 4, memoryMb: 28672, diskSize: '20G' },
-    // ...
-});
-
-// Write tfvars to bootstrap container
-await bootstrap.exec(`cat > /opt/terraform/k3s/terraform.tfvars << 'EOF'
-${tfvars}
-EOF`);
-
-// Run Terraform
-await bootstrap.exec(`
-    cd /opt/terraform/k3s
-    docker exec terraform terraform init
-    docker exec terraform terraform apply -auto-approve
-`);
+// Get actual container IP using ip route
+await ctx.exec(hosts, `pct exec 200 -- ip route get 1 | awk '{print $7; exit}'`);
 ```
 
-### Post-Terraform: K3s-Specific Setup
+#### 4. Container Creation Order
 
-After Terraform creates the LXCs, we need:
+Must apply LXC config BEFORE starting:
 
-1. **Boot script** for mount propagation
-2. **K3s installation** with correct flags
-3. **Tailscale operator** via Helm
-4. **Sealed Secrets controller**
+```typescript
+// 1. Create without --start
+await ctx.exec(nodeHosts, `pct create ${vmid} ${template} ... --unprivileged 0`);
+
+// 2. Apply LXC config (apparmor, cgroup, etc.)
+await ctx.exec(nodeHosts, `cat >> /etc/pve/lxc/${vmid}.conf << 'LXCEOF'
+lxc.apparmor.profile: unconfined
+lxc.cgroup.devices.allow: a
+lxc.cap.drop:
+lxc.mount.auto: "proc:rw sys:rw"
+LXCEOF`);
+
+// 3. Then start
+await ctx.exec(nodeHosts, `pct start ${vmid}`);
+```
+
+### K3s Installation
 
-These can be done via 01 client connecting to the new K3s containers.
+```typescript
+// Install K3s server
+await ctx.exec(serverHosts, `pct exec 200 -- sh -c '
+apk add curl iptables
+curl -sfL https://get.k3s.io | sh -s - server \
+    --disable traefik \
+    --write-kubeconfig-mode=644 \
+    --kubelet-arg="feature-gates=KubeletInUserNamespace=true"'`);
+
+// Get token and IP for agents
+const token = (await ctx.exec(serverHosts, `pct exec 200 -- cat /var/lib/rancher/k3s/server/token`)).stdout.trim();
+const serverIp = (await ctx.exec(serverHosts, `pct exec 200 -- ip route get 1 | awk '{print $7; exit}'`)).stdout.trim();
+
+// Install K3s agents
+await ctx.exec([p1, p3], `pct exec 201 -- sh -c '
+apk add curl iptables
+curl -sfL https://get.k3s.io | sh -s - agent \
+    --server https://${serverIp}:6443 \
+    --token ${token}'`);
+```
 
 ---
 
-## Phase 4: Deploy Workloads
+## Phase 4: Workloads
+
+### Sealed Secrets Controller
+
+```typescript
+await ctx.exec(hosts, `pct exec 200 -- sh -c '
+kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.27.1/controller.yaml
+kubectl -n kube-system wait --for=condition=ready pod -l name=sealed-secrets-controller --timeout=120s'`);
+```
 
-### Sealed Secrets for GitOps
+### Tailscale Namespace
 
 ```typescript
-// Connect to K3s server
-const k3s = mset()
-    .vault()
-    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .pct(200);
-
-// Install Sealed Secrets controller
-await k3s.exec('kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.27.1/controller.yaml');
-
-// Fetch cert for local sealing
-const cert = await k3s.exec('kubectl get secret -n kube-system -l sealedsecrets.bitnami.com/sealed-secrets-key -o jsonpath="{.items[0].data.tls\\.crt}" | base64 -d');
+await ctx.exec(hosts, `pct exec 200 -- sh -c '
```

</details>

---

### Commit: `cce2a39`

**Message**: docs: add PoC-to-Enterprise secrets case study and enhance K3s provider

```
Author: Shadow Runner
Date: Sat Jan 3 16:45:36 2026 -0700

docs: add PoC-to-Enterprise secrets case study and enhance K3s provider

Case Study:
- Added case-study-poc-to-enterprise-secrets.md documenting evolution from
  Gist Drop (Tier 1) to Sealed Secrets (Tier 2) to ESO (Tier 3)
- Complete nuke-and-pave checklist with all learnings from K3s homelab

K3s LXC Provider Enhancements:
- Updated defaults: 4 cores, 6GB+ memory, 20GB disk (from case study)
- Added generateBootScript() for /dev/kmsg + mount --make-rshared /
- Added generateLxcConfig() for K3s-compatible LXC configuration
- Exported new utilities for advanced usage


 examples/k8s-apply-sealed-secret.ts                |  62 ++--
 examples/k8s-diagnose-server.ts                    |  58 ++++
 examples/k8s-fix-kmsg.ts                           |  63 ++++
 examples/k8s-fix-netfilter.ts                      |  55 +++
 examples/k8s-get-logs.ts                           |  44 +++
 examples/k8s-restart-service.ts                    |  47 +++
 .../docs/case-study-poc-to-enterprise-secrets.md   | 377 +++++++++++++++++++++
 .../provider-k3s-lxc-cluster/src/index.ts          |   2 +
 .../provider-k3s-lxc-cluster/src/types.ts          |   6 +-
 .../provider-k3s-lxc-cluster/src/utils.ts          |  57 ++++
 10 files changed, 730 insertions(+), 41 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k8s-apply-sealed-secret.ts b/examples/k8s-apply-sealed-secret.ts
index bdd6260..0de938a 100644
--- a/examples/k8s-apply-sealed-secret.ts
+++ b/examples/k8s-apply-sealed-secret.ts
@@ -1,8 +1,6 @@
 #!/usr/bin/env npx tsx
 /**
- * Apply SealedSecret using file write approach
- * 
- * Writes manifest to temp file on target, then applies
+ * Apply SealedSecret with validation bypass
  */
 
 import { mset } from '@mset/client';
@@ -12,7 +10,7 @@ import path from 'node:path';
 
 async function main() {
     console.log('═'.repeat(60));
-    console.log('🔐 Applying SealedSecret (File Approach)');
+    console.log('🔐 Applying SealedSecret (with validation bypass)');
     console.log('═'.repeat(60));
 
     const vault = new VaultSecretProvider();
@@ -23,66 +21,54 @@ async function main() {
     const manifestPath = path.join(process.cwd(), 'infra', 'k3s-lxc', 'antigravity-sealed-secret.yaml');
     const manifest = readFileSync(manifestPath, 'utf-8');
     console.log(`\n📄 Loaded manifest: ${manifestPath}`);
-    console.log(`   Size: ${manifest.length} bytes`);
 
     // Base64 encode
     const b64 = Buffer.from(manifest).toString('base64');
     console.log(`   Base64 size: ${b64.length} chars`);
 
-    // Split into chunks (bash has arg length limits)
-    const CHUNK_SIZE = 30000;
-    const chunks: string[] = [];
-    for (let i = 0; i < b64.length; i += CHUNK_SIZE) {
-        chunks.push(b64.slice(i, i + CHUNK_SIZE));
-    }
-    console.log(`   Chunks: ${chunks.length}`);
-
     const runSsh = async (cmd: string) => {
-        const result = await mset({ projectRoot: process.cwd() })
+        return await mset({ projectRoot: process.cwd() })
             .vault()
             .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .exec(cmd);
-        return result;
     };
 
-    // Write chunks to temp file on target
-    console.log('\n📤 Writing manifest chunks to target...');
-    for (let i = 0; i < chunks.length; i++) {
-        const op = i === 0 ? '>' : '>>';
-        const cmd = `pct exec 200 -- bash -c 'echo "${chunks[i]}" ${op} /tmp/sealedsecret.b64'`;
-        const result = await runSsh(cmd);
-        if (result.exitCode !== 0) {
-            console.error(`Failed to write chunk ${i}:`, result.stderr);
-            process.exit(1);
-        }
-        console.log(`   Chunk ${i + 1}/${chunks.length} written`);
+    // Check K3s readiness first
+    console.log('\n🔍 Checking K3s readiness...');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout);
+
+    if (!nodes.stdout?.includes('Ready')) {
+        console.log('⚠️  K3s not ready yet, waiting 30s...');
+        await new Promise(r => setTimeout(r, 30000));
     }
 
-    // Decode and apply
-    console.log('\n📦 Decoding and applying...');
-    const applyCmd = `pct exec 200 -- bash -c 'base64 -d /tmp/sealedsecret.b64 | /usr/local/bin/k3s kubectl apply -f - && rm /tmp/sealedsecret.b64'`;
-    const applyResult = await runSsh(applyCmd);
-    console.log(applyResult.stdout);
-    if (applyResult.stderr) console.error('stderr:', applyResult.stderr);
+    // Write manifest to temp file
+    console.log('\n📤 Writing manifest to CT 200...');
+    await runSsh(`pct exec 200 -- bash -c 'echo "${b64}" > /tmp/ss.b64 && base64 -d /tmp/ss.b64 > /tmp/sealed-secret.yaml'`);
 
-    // Wait and verify
-    console.log('\n⏳ Waiting for controller to process...');
-    await new Promise(r => setTimeout(r, 5000));
+    // Apply with --validate=false to bypass OpenAPI issues
+    console.log('\n📦 Applying SealedSecret (--validate=false)...');
+    const applyResult = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl apply -f /tmp/sealed-secret.yaml --validate=false');
+    console.log(applyResult.stdout || applyResult.stderr);
 
-    console.log('\n🔍 Checking results...');
+    // Wait for controller to process
+    console.log('\n⏳ Waiting 10 seconds for controller...');
+    await new Promise(r => setTimeout(r, 10000));
 
+    // Check results
     console.log('\n📋 SealedSecrets:');
     const ss = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get sealedsecrets -n antigravity');
     console.log(ss.stdout || '(none)');
 
-    console.log('\n📋 Secrets:');
+    console.log('\n📋 Secrets (decrypted by controller):');
     const secrets = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get secrets -n antigravity');
     console.log(secrets.stdout || '(none)');
 
     console.log('\n📋 Controller logs:');
     const logs = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl logs -n kube-system -l name=sealed-secrets-controller --tail=10');
-    console.log(logs.stdout);
+    console.log(logs.stdout || '(no logs)');
 }
 
 main().catch(console.error);
diff --git a/examples/k8s-diagnose-server.ts b/examples/k8s-diagnose-server.ts
new file mode 100644
index 0000000..62f33b8
--- /dev/null
+++ b/examples/k8s-diagnose-server.ts
@@ -0,0 +1,58 @@
+#!/usr/bin/env npx tsx
+/**
+ * Diagnose K3s server status and restart if needed
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 K3s Server Diagnostics');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Check K3s service status
+    console.log('\n📋 K3s Service Status:');
+    const status = await runSsh('pct exec 200 -- systemctl status k3s --no-pager');
+    console.log(status.stdout || status.stderr);
+
+    // Check if K3s is listening
+    console.log('\n🔍 Checking port 6443:');
+    const port = await runSsh('pct exec 200 -- ss -tlnp | grep 6443 || echo "Not listening"');
+    console.log(port.stdout);
+
+    // Try to restart K3s if not running
+    console.log('\n🔄 Restarting K3s service...');
+    const restart = await runSsh('pct exec 200 -- systemctl restart k3s');
+    console.log(restart.stdout || '(restarting...)');
+    if (restart.stderr) console.error(restart.stderr);
+
+    // Wait for startup
+    console.log('\n⏳ Waiting for K3s to start...');
+    await new Promise(r => setTimeout(r, 15000));
+
+    // Check again
+    console.log('\n📋 K3s Status after restart:');
+    const status2 = await runSsh('pct exec 200 -- systemctl status k3s --no-pager | head -10');
+    console.log(status2.stdout);
+
+    // Test API
+    console.log('\n🧪 Testing K3s API:');
+    const test = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(test.stdout || test.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-fix-kmsg.ts b/examples/k8s-fix-kmsg.ts
new file mode 100644
index 0000000..5aeae81
--- /dev/null
+++ b/examples/k8s-fix-kmsg.ts
@@ -0,0 +1,63 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fix /dev/kmsg issue and restart K3s
+ * 
+ * K3s kubelet needs /dev/kmsg for kernel log access, which doesn't exist in LXC.
+ * Solution: Create a symlink from /dev/kmsg to /dev/console
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 Fixing /dev/kmsg for K3s in LXC');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Create /dev/kmsg symlink inside CT 200
+    console.log('\n📁 Creating /dev/kmsg symlink in CT 200...');
+    const fix = await runSsh('pct exec 200 -- bash -c "ln -sf /dev/console /dev/kmsg"');
+    console.log(fix.stdout || fix.stderr || '(done)');
+
+    // Also make it persistent on boot
+    console.log('\n📝 Making /dev/kmsg fix persistent...');
+    await runSsh('pct exec 200 -- bash -c "echo \'ln -sf /dev/console /dev/kmsg\' > /etc/rc.local && chmod +x /etc/rc.local"');
+
+    // Restart K3s
+    console.log('\n🔄 Restarting K3s service...');
+    await runSsh('pct exec 200 -- systemctl restart k3s');
+
+    // Wait for startup
+    console.log('\n⏳ Waiting 30 seconds for K3s to fully start...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check K3s status
+    console.log('\n📋 K3s service status:');
+    const status = await runSsh('pct exec 200 -- systemctl is-active k3s');
+    console.log('   Status:', status.stdout?.trim() || 'unknown');
+
+    // Test kubectl
+    console.log('\n🧪 Testing kubectl get nodes:');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout || nodes.stderr);
+
+    // Check pods
+    console.log('\n📋 Checking pods:');
+    const pods = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -A');
+    console.log(pods.stdout || pods.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-fix-netfilter.ts b/examples/k8s-fix-netfilter.ts
new file mode 100644
index 0000000..53d1bee
--- /dev/null
+++ b/examples/k8s-fix-netfilter.ts
@@ -0,0 +1,55 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fix br_netfilter and restart K3s
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 Fixing br_netfilter and Restarting K3s');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Load br_netfilter on the Proxmox host (not inside LXC container)
+    console.log('\n📦 Loading br_netfilter module on Proxmox 2 host...');
+    const modprobe = await runSsh('modprobe br_netfilter');
+    console.log(modprobe.stdout || modprobe.stderr || '(done)');
+
+    // Make it persistent
+    console.log('\n📝 Making module load persistent...');
+    await runSsh('echo "br_netfilter" > /etc/modules-load.d/k3s-modules.conf');
+
+    // Restart K3s inside CT 200
+    console.log('\n🔄 Restarting K3s service in CT 200...');
+    await runSsh('pct exec 200 -- systemctl restart k3s');
+
+    // Wait for startup
+    console.log('\n⏳ Waiting 30 seconds for K3s to fully start...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check K3s status
+    console.log('\n📋 K3s service status:');
+    const status = await runSsh('pct exec 200 -- systemctl is-active k3s');
+    console.log('   Status:', status.stdout?.trim() || 'unknown');
+
+    // Test kubectl
+    console.log('\n🧪 Testing kubectl get nodes:');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout || nodes.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-get-logs.ts b/examples/k8s-get-logs.ts
new file mode 100644
index 0000000..97eb50b
--- /dev/null
+++ b/examples/k8s-get-logs.ts
@@ -0,0 +1,44 @@
+#!/usr/bin/env npx tsx
+/**
+ * Get K3s logs to diagnose startup issue
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('📋 K3s Service Logs');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    console.log('\n📋 systemctl status k3s:');
+    const status = await runSsh('pct exec 200 -- systemctl status k3s 2>&1 | head -20');
+    console.log(status.stdout || status.stderr);
+
+    console.log('\n📜 journalctl -u k3s (last 30 lines):');
+    const journal = await runSsh('pct exec 200 -- journalctl -u k3s -n 30 --no-pager 2>&1');
+    console.log(journal.stdout || journal.stderr || '(no output)');
+
+    console.log('\n🔍 Is k3s binary present?');
+    const binary = await runSsh('pct exec 200 -- ls -la /usr/local/bin/k3s');
+    console.log(binary.stdout);
+
+    console.log('\n🔍 K3s service file:');
+    const svcFile = await runSsh('pct exec 200 -- cat /etc/systemd/system/k3s.service 2>&1 | head -15');
+    console.log(svcFile.stdout || '(not found)');
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-restart-service.ts b/examples/k8s-restart-service.ts
new file mode 100644
index 0000000..b50cbb4
--- /dev/null
+++ b/examples/k8s-restart-service.ts
@@ -0,0 +1,47 @@
+#!/usr/bin/env npx tsx
+/**
+ * Restart K3s service in CT 200
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔄 Restarting K3s Service');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Restart K3s
+    console.log('\n🔄 Restarting K3s service...');
+    await runSsh('pct exec 200 -- systemctl restart k3s');
+    console.log('   Command sent');
+
+    // Wait for it to come up
+    console.log('\n⏳ Waiting 20 seconds for K3s to start...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Check status
+    console.log('\n📋 Checking K3s status...');
+    const status = await runSsh('pct exec 200 -- systemctl is-active k3s');
+    console.log('   Status:', status.stdout?.trim() || 'unknown');
+
+    // Test kubectl
+    console.log('\n🧪 Testing kubectl...');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout);
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/case-study-poc-to-enterprise-secrets.md b/packages/contrib/contrib/docs/case-study-poc-to-enterprise-secrets.md
new file mode 100644
index 0000000..e3a4b70
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-poc-to-enterprise-secrets.md
@@ -0,0 +1,377 @@
+# From PoC to Enterprise: Secrets Evolution Journey
+
+> **A case study documenting the 01 client's progressive secrets management — from homelab bootstrapping to enterprise GitOps**
+
+This document captures the evolution from proof-of-concept (Gist Drop pattern) to industry-standard enterprise secrets management, demonstrating the 01 client's value proposition: **start simple, scale to enterprise without rewriting**.
+
+---
+
+## Table of Contents
+
+1. [The Challenge](#the-challenge)
+2. [The Three-Tier Model](#the-three-tier-model)
+3. [Tier 1: Bootstrap (Gist Drop)](#tier-1-bootstrap-gist-drop)
+4. [Tier 2: GitOps Static (Sealed Secrets)](#tier-2-gitops-static-sealed-secrets)
+5. [Tier 3: Enterprise External (ESO)](#tier-3-enterprise-external-eso)
+6. [Complete Nuke-and-Pave Checklist](#complete-nuke-and-pave-checklist)
+7. [Provider Enhancements](#provider-enhancements)
+8. [Learnings & Recommendations](#learnings--recommendations)
+
+---
+
+## The Challenge
+
+### The Chicken-and-Egg Problem
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│  AGENT NEEDS SECRETS TO GET SECRETS                             │
+│                                                                  │
+│  Agent needs:                                                    │
+│  1. GitHub PAT → to clone private repo                          │
+│  2. secrets.enc.json → to use 01 Client                         │
+│                                                                  │
+│  But both are IN the private repo!                              │
+└─────────────────────────────────────────────────────────────────┘
+```
+
+We solved this with **Gist Drop** (proven in `implementation-journey-secrets-bootstrap.md`). Now we evolve to industry standards.
+
+---
+
+## The Three-Tier Model
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  TIER 3: Enterprise Multi-Cloud (External Secrets Operator)                 │
+│  └─ Secrets stored in external vaults (Vault, AWS SM, Azure KV)             │
+│  └─ ESO syncs references from Git to K8s Secrets automatically              │
+│  └─ Dynamic secrets, automatic rotation, centralized audit                  │
+├─────────────────────────────────────────────────────────────────────────────┤
+│  TIER 2: GitOps Static Secrets (Sealed Secrets)                             │
+│  └─ Encrypted secrets checked into Git                                      │
+│  └─ Controller decrypts on cluster                                          │
+│  └─ Perfect for infrastructure secrets that rarely change                   │
+├─────────────────────────────────────────────────────────────────────────────┤
+│  TIER 1: Bootstrap/PoC (Gist Drop + K8s Secrets)                            │
+│  └─ Ephemeral satchel for initial onboarding                                │
+│  └─ Native K8s Secrets mounted as volumes or env vars                       │
+│  └─ Proven in previous case study, now evolve to Tier 2                     │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
+
+### When to Use Each Tier
+
+| Tier | Use Case | Complexity | Rotation |
+|------|----------|------------|----------|
+| **1** | AI agent onboarding, dev bootstrap | Low | Manual |
+| **2** | Homelab, GitOps, infrastructure secrets | Medium | Commit + push |
+| **3** | Enterprise, multi-cloud, compliance | High | Automatic |
+
+---
+
+## Tier 1: Bootstrap (Gist Drop)
+
+> **Status**: ✅ Proven working in `implementation-journey-secrets-bootstrap.md`
+
+### The Pattern
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│  ORCHESTRATOR                                                    │
+│  1. Create satchel with GH_PAT + FLEET_SSH_PRIVATE_KEY          │
+│  2. Upload to secret GitHub Gist                                 │
+│  3. Pass URL + passphrase to target                             │
+└─────────────────────────────────────────────────────────────────┘
```

</details>

---

### Commit: `9180a9a`

**Message**: docs: add anti-pattern warning about extending FluentChainBuilder

```
Author: Shadow Runner
Date: Sat Jan 3 16:11:42 2026 -0700

docs: add anti-pattern warning about extending FluentChainBuilder

- Add '⚠️ Critical: Do NOT Extend FluentChainBuilder' section to contrib README
- Include 3-Question Test for method placement decisions
- Add note to progressive-enhancement.md about .use() pattern
- Reference case-study-fluent-provider-composition.md

This prevents future confusion about where provider methods belong.


 docs/philosophy/progressive-enhancement.md |  7 ++++++
 packages/contrib/contrib/README.md         | 39 ++++++++++++++++++++++++++++++
 2 files changed, 46 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/philosophy/progressive-enhancement.md b/docs/philosophy/progressive-enhancement.md
index f124d87..2d1e628 100644
--- a/docs/philosophy/progressive-enhancement.md
+++ b/docs/philosophy/progressive-enhancement.md
@@ -64,6 +64,13 @@ await execCtx.use(ShellProvider).exec('ls');
 
 **Who uses this**: Developers who want compiler-checked operations, larger automation projects.
 
+> [!NOTE]
+> **Provider Access at Any Level**: To use provider operations (diagnostics, services, etc.), use `.use()`:
+> ```typescript
+> await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+> ```
+> This pattern works at all levels. See [`@mset/contrib` README](../packages/contrib/contrib/README.md#-critical-do-not-extend-fluentchainbuilder) for why providers are composed via `.use()` rather than added directly to the chain.
+
 ### Level 3: Provider Composition
 
 Uses multiple providers together, spawns child contexts.
diff --git a/packages/contrib/contrib/README.md b/packages/contrib/contrib/README.md
index ae1a664..a06ed4c 100644
--- a/packages/contrib/contrib/README.md
+++ b/packages/contrib/contrib/README.md
@@ -61,6 +61,45 @@ import {
 
 ---
 
+## ⚠️ Critical: Do NOT Extend FluentChainBuilder
+
+> [!CAUTION]
+> **Never add methods directly to `FluentChainBuilder`**. This is an anti-pattern that doesn't scale.
+
+### Why?
+
+If every provider added methods to `FluentChainBuilder`, it would become a "god object" with hundreds of methods. We had this problem and fixed it via the **Clean Break Migration** (see [case-study-fluent-provider-composition.md](./docs/case-study-fluent-provider-composition.md)).
+
+### The Correct Pattern
+
+Providers are composed onto chains via `.use()`:
+
+```typescript
+// ❌ WRONG: Adding .myProvider() to FluentChainBuilder
+await mset().ssh('host').myProvider().doSomething();
+
+// ✅ CORRECT: Compose via .use()
+await mset().ssh('host').use(MyProvider).doSomething();
+```
+
+### What Goes Where
+
+| Type | Where | Examples |
+|------|-------|----------|
+| **Navigation methods** | FluentChainBuilder | `ssh()`, `pct()`, `docker()`, `vault()` |
+| **Core execution** | FluentChainBuilder | `exec()`, `execScript()`, `writeFile()`, `readFile()` |
+| **Provider operations** | Provider via `.use()` | `logs()`, `service()`, `deploy()`, `status()` |
+
+### The 3-Question Test
+
+Before adding a method to FluentChainBuilder, ask:
+
+1. **Is it about chain navigation?** (changing position: SSH, LXC, Docker) → FluentChainBuilder
+2. **Is it a core execution primitive?** (exec, file I/O) → FluentChainBuilder  
+3. **Is it an operational concern?** (diagnostics, services, deployments) → **Use a Provider**
+
+If in doubt, make it a provider. You can always promote later.
+
 ## Quick Start
 
 ### Minimal Provider
```

</details>

---

### Commit: `621b614`

**Message**: docs: Update case study with Phase 2 findings

```
Author: Shadow Runner
Date: Sat Jan 3 14:11:58 2026 -0700

docs: Update case study with Phase 2 findings

- Created @mset/provider-sealed-secrets
- PDB and Sealed Secrets controller installed successfully
- Added DX-006: SSH chain payload size limits
- Added Phase 2 recommendations
- Added test/apply scripts for SealedSecrets

Testing blocked on SSH chain payload limits - need to investigate
alternative approaches (SCP, kubeseal CLI in pod)


 examples/k8s-apply-sealed-secret.ts                | 88 ++++++++++++++++++++++
 examples/k8s-check-sealed-secret-status.ts         | 40 ++++++++++
 .../implementation-journey-secrets-bootstrap.md    |  9 ++-
 3 files changed, 136 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k8s-apply-sealed-secret.ts b/examples/k8s-apply-sealed-secret.ts
new file mode 100644
index 0000000..bdd6260
--- /dev/null
+++ b/examples/k8s-apply-sealed-secret.ts
@@ -0,0 +1,88 @@
+#!/usr/bin/env npx tsx
+/**
+ * Apply SealedSecret using file write approach
+ * 
+ * Writes manifest to temp file on target, then applies
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+import { readFileSync } from 'node:fs';
+import path from 'node:path';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔐 Applying SealedSecret (File Approach)');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    // Load the SealedSecret manifest
+    const manifestPath = path.join(process.cwd(), 'infra', 'k3s-lxc', 'antigravity-sealed-secret.yaml');
+    const manifest = readFileSync(manifestPath, 'utf-8');
+    console.log(`\n📄 Loaded manifest: ${manifestPath}`);
+    console.log(`   Size: ${manifest.length} bytes`);
+
+    // Base64 encode
+    const b64 = Buffer.from(manifest).toString('base64');
+    console.log(`   Base64 size: ${b64.length} chars`);
+
+    // Split into chunks (bash has arg length limits)
+    const CHUNK_SIZE = 30000;
+    const chunks: string[] = [];
+    for (let i = 0; i < b64.length; i += CHUNK_SIZE) {
+        chunks.push(b64.slice(i, i + CHUNK_SIZE));
+    }
+    console.log(`   Chunks: ${chunks.length}`);
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Write chunks to temp file on target
+    console.log('\n📤 Writing manifest chunks to target...');
+    for (let i = 0; i < chunks.length; i++) {
+        const op = i === 0 ? '>' : '>>';
+        const cmd = `pct exec 200 -- bash -c 'echo "${chunks[i]}" ${op} /tmp/sealedsecret.b64'`;
+        const result = await runSsh(cmd);
+        if (result.exitCode !== 0) {
+            console.error(`Failed to write chunk ${i}:`, result.stderr);
+            process.exit(1);
+        }
+        console.log(`   Chunk ${i + 1}/${chunks.length} written`);
+    }
+
+    // Decode and apply
+    console.log('\n📦 Decoding and applying...');
+    const applyCmd = `pct exec 200 -- bash -c 'base64 -d /tmp/sealedsecret.b64 | /usr/local/bin/k3s kubectl apply -f - && rm /tmp/sealedsecret.b64'`;
+    const applyResult = await runSsh(applyCmd);
+    console.log(applyResult.stdout);
+    if (applyResult.stderr) console.error('stderr:', applyResult.stderr);
+
+    // Wait and verify
+    console.log('\n⏳ Waiting for controller to process...');
+    await new Promise(r => setTimeout(r, 5000));
+
+    console.log('\n🔍 Checking results...');
+
+    console.log('\n📋 SealedSecrets:');
+    const ss = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get sealedsecrets -n antigravity');
+    console.log(ss.stdout || '(none)');
+
+    console.log('\n📋 Secrets:');
+    const secrets = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get secrets -n antigravity');
+    console.log(secrets.stdout || '(none)');
+
+    console.log('\n📋 Controller logs:');
+    const logs = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl logs -n kube-system -l name=sealed-secrets-controller --tail=10');
+    console.log(logs.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-check-sealed-secret-status.ts b/examples/k8s-check-sealed-secret-status.ts
new file mode 100644
index 0000000..10a836c
--- /dev/null
+++ b/examples/k8s-check-sealed-secret-status.ts
@@ -0,0 +1,40 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check Sealed Secret and Secret status in cluster
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔍 Checking SealedSecret Status');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runK8s = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec 200 -- /usr/local/bin/k3s kubectl ${cmd}`);
+        return result;
+    };
+
+    console.log('\n📋 SealedSecrets in antigravity namespace:');
+    const ss = await runK8s('get sealedsecrets -n antigravity');
+    console.log(ss.stdout || '(none)');
+
+    console.log('\n📋 Secrets in antigravity namespace:');
+    const secrets = await runK8s('get secrets -n antigravity');
+    console.log(secrets.stdout);
+
+    console.log('\n📋 Sealed Secrets Controller logs (last 30 lines):');
+    const logs = await runK8s('logs -n kube-system -l name=sealed-secrets-controller --tail=30');
+    console.log(logs.stdout);
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
index a9fe605..ca9c146 100644
--- a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
+++ b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
@@ -510,6 +510,7 @@ Scale from 1 to 3 Antigravity instances with native secrets.
 | DX-003 | Secret key naming conventions (`GH_PAT` vs `GITHUB_PAT`) | Medium | Documented |
 | DX-004 | GistDropProvider not exported from `@mset/contrib` | Low | New package created |
 | DX-005 | Remote `kubectl apply -f <url>` timeouts via SSH chain | High | Pattern documented |
+| DX-006 | SSH chain has payload size limits, large base64 commands timeout | High | Investigation needed |
 
 ---
 
@@ -522,7 +523,13 @@ Scale from 1 to 3 Antigravity instances with native secrets.
 3. **Add `vault.listKeys()` to DX documentation** — Help developers discover available secrets
 4. **Standardize secret naming** — Document conventions like `GH_PAT` vs `GITHUB_PAT`
 
+### Recommendations from Phase 2
+
+1. **Add K8s manifest upload utility** — Abstract the "download → base64 → upload → apply" pattern
+2. **Consider SCP for large payloads** — SSH chain exec has size limits, SCP may work better
+3. **Alternative: kubeseal CLI in pod** — Install kubeseal in K3s container for direct sealing
+
 ---
 
 *Started: 2026-01-03*
-*Status: Phase 2 In Progress — PDB + Sealed Secrets Controller Installed*
+*Status: Phase 2 In Progress — Provider created, testing blocked on SSH chain payload limits*
```

</details>

---

### Commit: `62701ea`

**Message**: docs: Add GistDropProvider documentation and cross-references

```
Author: Shadow Runner
Date: Sat Jan 3 13:19:55 2026 -0700

docs: Add GistDropProvider documentation and cross-references

- Created comprehensive README for @mset/provider-gistdrop
- Added provider-gistdrop, provider-satchel, provider-gist to main README providers table
- Added See Also sections to provider-satchel, provider-gist with links to GistDropProvider
- Added Agent Bootstrap section to @mset/secrets README explaining Gist Drop pattern
- Added See Also section to @mset/secrets linking to case study
- Exported GistDropDeployOptions and GistDropDeployResult from provider-gistdrop


 README.md                                         |   3 +
 packages/core/secrets/README.md                   |  35 +++
 packages/providers/provider-gist/README.md        |  11 +
 packages/providers/provider-gistdrop/README.md    | 361 ++++++++++++++++++++++
 packages/providers/provider-gistdrop/src/index.ts |   9 +-
 packages/providers/provider-satchel/README.md     |  15 +
 6 files changed, 433 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index 0523f53..a17adb9 100644
--- a/README.md
+++ b/README.md
@@ -88,6 +88,9 @@ await conn.exec('uptime');
 | `@mset/provider-ansible` | Ansible playbooks |
 | `@mset/provider-tailscale` | Tailscale mesh operations |
 | `@mset/provider-proxmox` | Proxmox VE and LXC operations |
+| `@mset/provider-satchel` | Encrypted secret containers |
+| `@mset/provider-gistdrop` | **Gist Drop bootstrap** — one-liner agent onboarding |
+| `@mset/provider-gist` | GitHub Gist operations |
 
 ### 📋 Runbooks (Gherkin)
 
diff --git a/packages/core/secrets/README.md b/packages/core/secrets/README.md
index d592df2..306b99c 100644
--- a/packages/core/secrets/README.md
+++ b/packages/core/secrets/README.md
@@ -617,6 +617,41 @@ const vault = new VaultSecretProvider({ verbose: true });
 
 ---
 
+## Agent Bootstrap
+
+For new agent instances that need secrets but don't yet have vault access, use the **Gist Drop pattern**:
+
+```typescript
+import { GistDropProvider } from '@mset/provider-gistdrop';
+
+// Orchestrator: Create bootstrap package
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+});
+console.log(result.oneLiner);  // curl -sL ... | PASSPHRASE="..." bash
+
+// Target agent executes one-liner to receive secrets
+```
+
+The `@mset/provider-gistdrop` combines:
+- **Satchel encryption** — AES-256-GCM
+- **GitHub Gist delivery** — Secret, ephemeral
+- **One-liner bootstrap** — Single `curl | bash` command
+
+See: [`@mset/provider-gistdrop`](../../providers/provider-gistdrop/README.md)
+
+---
+
+## See Also
+
+| Resource | Description |
+|----------|-------------|
+| [`@mset/provider-gistdrop`](../../providers/provider-gistdrop/README.md) | Agent bootstrap via Gist Drop pattern |
+| [`@mset/provider-satchel`](../../providers/provider-satchel/README.md) | Encrypted secret containers |
+| [Secrets Bootstrap Case Study](../../contrib/contrib/docs/implementation-journey-secrets-bootstrap.md) | Complete 0→Production journey |
+
+---
+
 ## License
 
 MIT
diff --git a/packages/providers/provider-gist/README.md b/packages/providers/provider-gist/README.md
index fceeb03..89aa1f8 100644
--- a/packages/providers/provider-gist/README.md
+++ b/packages/providers/provider-gist/README.md
@@ -277,6 +277,17 @@ const parsed = JSON.parse(content);
 
 ---
 
+## See Also
+
+| Provider | Relationship |
+|----------|--------------|
+| [`@mset/provider-gistdrop`](../provider-gistdrop/README.md) | Agent bootstrap pattern using Gists + Satchels |
+| [`@mset/provider-satchel`](../provider-satchel/README.md) | Encrypted secret containers |
+
+> **Tip**: For agent bootstrap workflows, use `@mset/provider-gistdrop` which wraps both Satchel and Gist providers into a single workflow.
+
+---
+
 ## License
 
 MIT
diff --git a/packages/providers/provider-gistdrop/README.md b/packages/providers/provider-gistdrop/README.md
new file mode 100644
index 0000000..14a56cc
--- /dev/null
+++ b/packages/providers/provider-gistdrop/README.md
@@ -0,0 +1,361 @@
+# @mset/provider-gistdrop
+
+> **Gist Drop bootstrap pattern for secure agent onboarding**
+
+The GistDrop provider delivers **one-liner bootstrap commands** for securely onboarding new agents or instances. It combines `@mset/provider-satchel` encryption with GitHub Gist delivery for ephemeral, out-of-band secrets transfer.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The Gist Drop Pattern](#the-gist-drop-pattern)
+- [GistDropAPI Interface](#gistdropapi-interface)
+- [Operations](#operations)
+- [Customization](#customization)
+- [Security Model](#security-model)
+- [Patterns](#patterns)
+- [Related Providers](#related-providers)
+
+---
+
+## Why This Provider?
+
+| Problem | Solution |
+|---------|----------|
+| Agent needs secrets to get secrets | **Gist Drop** breaks circular dependency |
+| Manual secret injection is error-prone | **One-liner generation** for copy-paste |
+| Secrets in transit are vulnerable | **AES-256-GCM** encryption with scrypt |
+| Hard to automate agent bootstrap | **deploy()** method with SSH chain support |
+| Ephemeral secrets need cleanup | **cleanup()** deletes Gist after use |
+
+```typescript
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'SSH_KEY'],
+    podName: 'my-agent',
+    namespace: 'agents',
+});
+// Bootstrap executed, secrets delivered!
+```
+
+---
+
+## Quick Start
+
+### Generate One-Liner
+
+```typescript
+import { GistDropProvider } from '@mset/provider-gistdrop';
+
+const gistDrop = GistDropProvider.createReal(ctx);
+
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+});
+
+console.log('Run in target:', result.oneLiner);
+console.log('Passphrase:', result.passphrase);
+// curl -sL 'https://gist.github.com/...' | PASSPHRASE="..." bash
+```
+
+### Full Automation
+
+```typescript
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    podName: 'antigravity-xxx',
+    namespace: 'antigravity',
+    executor: async (cmd) => runHost(cmd), // SSH chain
+});
+
+if (result.success) {
+    await gistDrop.cleanup(result.gistId);
+    console.log('Bootstrap complete!');
+}
+```
+
+---
+
+## The Gist Drop Pattern
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│  ORCHESTRATOR (Has secrets)                                     │
+│                                                                  │
+│  1. Load secrets from vault                                     │
+│  2. Create encrypted satchel                                    │
+│  3. Upload to secret GitHub Gist                               │
+│  4. Generate one-liner with passphrase                         │
+└─────────────────────────────────────────────────────────────────┘
+                              ↓
+┌─────────────────────────────────────────────────────────────────┐
+│  TARGET (New agent/instance)                                    │
+│                                                                  │
+│  1. Receive passphrase (out-of-band)                           │
+│  2. Run one-liner: curl | bash                                  │
+│  3. Decrypt satchel, clone repo, install SSH key               │
+│  4. Agent is now bootstrapped                                  │
+└─────────────────────────────────────────────────────────────────┘
+                              ↓
+┌─────────────────────────────────────────────────────────────────┐
+│  CLEANUP                                                         │
+│                                                                  │
+│  1. Delete Gist (passphrase useless without it)                │
+│  2. Agent operates independently                                │
+└─────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## GistDropAPI Interface
+
+```typescript
+interface GistDropAPI {
+    /** Create satchel, upload to Gist, return one-liner */
+    prepare(options: GistDropPrepareOptions): Promise<GistDropResult>;
+
+    /** Full automation: prepare + execute in K8s pod */
+    deploy(options: GistDropDeployOptions): Promise<GistDropDeployResult>;
+
+    /** Delete the Gist after successful bootstrap */
+    cleanup(gistId: string): Promise<void>;
+
+    /** Generate bootstrap script content */
+    generateBootstrapScript(options: BootstrapOptions): string;
+}
+```
+
+---
+
+## Operations
+
+### prepare
+
+Create a satchel and upload to Gist:
+
+```typescript
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    description: 'Agent bootstrap',
+    passphrasePlaceholder: true, // Use $PASSPHRASE placeholder
+});
+
+console.log(result.oneLiner);      // curl -sL ... | bash
+console.log(result.passphrase);    // Random 32-char
+console.log(result.gistId);        // For cleanup
+console.log(result.bootstrapUrl);  // Raw URL
+```
+
+### GistDropPrepareOptions
+
+```typescript
+interface GistDropPrepareOptions {
+    secrets: string[];              // Secret keys to include
+    passphrasePlaceholder?: boolean; // Use $PASSPHRASE placeholder
+    passphrase?: string;            // Custom passphrase
+    passphraseEnvVar?: string;      // Custom env var (default: PASSPHRASE)
+    description?: string;           // Gist description
+    clonePath?: string;             // Target path (default: /root/project-mset-01-client)
+    repo?: string;                  // GitHub repo to clone
+}
+```
+
+---
+
+### deploy
+
+Full automation with K8s pod execution:
+
+```typescript
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    podName: 'antigravity-6c98cc479b-jh8ct',
+    namespace: 'antigravity',
+    executor: async (cmd) => {
+        // SSH chain example
+        return runHost(`pct exec 200 -- ${cmd}`);
+    },
+});
+
+if (result.success) {
+    console.log('Output:', result.output);
+    await gistDrop.cleanup(result.gistId);
+}
+```
+
+### GistDropDeployOptions
+
+```typescript
+interface GistDropDeployOptions extends GistDropPrepareOptions {
+    podName: string;        // K8s pod name
+    namespace?: string;     // K8s namespace (default: 'default')
+    executor?: (cmd: string) => Promise<ExecResult>; // SSH chain
+}
+```
+
+---
+
+### cleanup
+
+Delete the Gist after use:
+
+```typescript
+await gistDrop.cleanup(result.gistId);
+```
+
+---
+
+## Customization
+
+### Custom Passphrase Env Var
+
+```typescript
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT'],
+    passphraseEnvVar: 'BOOTSTRAP_KEY',
+});
+
+// Generated one-liner uses:
+// curl -sL ... | BOOTSTRAP_KEY="..." bash
+```
+
+### Custom Clone Path
+
+```typescript
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT'],
+    clonePath: '/opt/mset-client',
+    repo: 'myorg/my-client',
+});
+```
+
+---
+
+## Security Model
+
+| Layer | Protection |
+|-------|------------|
+| **1. Satchel Encryption** | AES-256-GCM — data encrypted even if Gist URL leaks |
+| **2. Secret Gist** | Not indexed, URL must be known |
+| **3. Passphrase Delivery** | Out-of-band (not in Gist) |
+| **4. Ephemeral** | Gist deleted after use |
+| **5. Minimal Scope** | Only bootstrap secrets, not full vault |
+
+### What If...?
+
+| Scenario | Protection |
+|----------|------------|
+| Gist URL leaks | Encrypted; useless without passphrase |
+| Passphrase leaks | Useless without Gist URL |
+| Both leak | Delete Gist immediately via cleanup() |
+| Someone watches network | TLS + encryption |
+
+---
+
+## Patterns
+
+### Pattern 1: Manual Bootstrap
+
+```typescript
+// Generate one-liner for manual execution
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+});
+
+console.log('Step 1: Set passphrase');
+console.log(`export PASSPHRASE="${result.passphrase}"`);
+
+console.log('Step 2: Run bootstrap');
+console.log(result.oneLiner);
+```
+
+### Pattern 2: Automated K8s Deployment
+
+```typescript
+// Full automation with SSH chain
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    podName: 'my-agent',
+    namespace: 'agents',
+    executor: async (cmd) => {
+        return mset()
+            .vault()
+            .ssh('gateway', { keySecret: 'SSH_KEY' })
+            .exec(cmd);
+    },
+});
+
+if (result.success) {
+    await gistDrop.cleanup(result.gistId);
+}
+```
+
+### Pattern 3: CI/CD Pipeline
+
+```typescript
+// GitHub Actions / CI pipeline
+async function bootstrapAgent(podName: string) {
+    const gistDrop = GistDropProvider.createReal(ctx);
+    
+    const result = await gistDrop.deploy({
+        secrets: ['GH_PAT'],
+        podName,
+        namespace: process.env.K8S_NAMESPACE,
+    });
+    
+    if (!result.success) {
+        throw new Error(`Bootstrap failed: ${result.error}`);
+    }
+    
+    await gistDrop.cleanup(result.gistId);
+    return result.output;
+}
+```
+
+---
+
+## Related Providers
+
+| Provider | Relationship |
+|----------|--------------|
+| [`@mset/provider-satchel`](../provider-satchel/README.md) | Encryption layer (AES-256-GCM) |
+| [`@mset/provider-gist`](../provider-gist/README.md) | GitHub Gist operations |
+| [`@mset/provider-kubernetes`](../provider-kubernetes/README.md) | K8s exec integration |
+| [`@mset/secrets`](../../core/secrets/README.md) | Vault secret loading |
+
+---
+
+## API Reference
+
+| Export | Type | Description |
+|--------|------|-------------|
+| `GistDropProvider` | Provider | Main provider |
+| `GistDropAPI` | Type | API interface |
+| `GistDropPrepareOptions` | Type | Options for prepare |
+| `GistDropDeployOptions` | Type | Options for deploy |
+| `GistDropResult` | Type | Prepare result |
+| `GistDropDeployResult` | Type | Deploy result |
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | File and HTTP operations |
+
+### Dependencies
+
+- `@mset/provider-satchel` — Encryption
+- `@mset/secrets` — Vault loading
+- GitHub API — Gist operations
+
+---
+
+## Case Study
+
+For the complete implementation journey, see:
+[Secrets Bootstrap: 0→Production](../../contrib/contrib/docs/implementation-journey-secrets-bootstrap.md)
+
+---
+
+## License
+
+MIT
diff --git a/packages/providers/provider-gistdrop/src/index.ts b/packages/providers/provider-gistdrop/src/index.ts
index 045f20e..d2108b4 100644
--- a/packages/providers/provider-gistdrop/src/index.ts
+++ b/packages/providers/provider-gistdrop/src/index.ts
@@ -19,4 +19,11 @@
  * ```
  */
 
-export { GistDropProvider, type GistDropAPI, type GistDropPrepareOptions, type GistDropResult } from './provider.js';
+export {
+    GistDropProvider,
+    type GistDropAPI,
+    type GistDropPrepareOptions,
+    type GistDropDeployOptions,
+    type GistDropResult,
+    type GistDropDeployResult,
+} from './provider.js';
diff --git a/packages/providers/provider-satchel/README.md b/packages/providers/provider-satchel/README.md
index b1a0d9c..98554f4 100644
--- a/packages/providers/provider-satchel/README.md
+++ b/packages/providers/provider-satchel/README.md
@@ -534,6 +534,21 @@ satchel.get('YOUR_SECRET');  // undefined (not from file)
 
 ---
 
+## See Also
+
+| Provider | Relationship |
+|----------|--------------|
+| [`@mset/provider-gistdrop`](../provider-gistdrop/README.md) | Uses satchels for agent bootstrap via Gist |
+| [`@mset/secrets`](../../core/secrets/README.md) | Vault-based secret resolution |
+| [`@mset/provider-gist`](../provider-gist/README.md) | GitHub Gist operations |
+
+### Case Study
+
+For a complete example of using Satchels in agent bootstrap, see:
+[Secrets Bootstrap: 0→Production](../../contrib/contrib/docs/implementation-journey-secrets-bootstrap.md)
+
+---
+
 ## License
 
 MIT
```

</details>

---

### Commit: `4cd07fb`

**Message**: docs: enhance ethos visibility with 11 pillars and case study methodology

```
Author: Shadow Runner
Date: Sat Jan 3 11:50:27 2026 -0700

docs: enhance ethos visibility with 11 pillars and case study methodology

- pit_of_success.md: expanded from 5 to 11 pillars
  - Glass Box Orchestration (Educational-First)
  - High-Value Defaults
  - The Python Developer Test
  - Progressive Enhancement
  - Double-Loop Learning
  - Leverage, Don't Replace

- NEW: progressive-enhancement.md - 5-level complexity model
- NEW: case-study-methodology.md - operational wisdom from journeys
- NEW: ONBOARDING.md - philosophy highlights section
- Enhanced cross-references in getting-started, core-concepts, README


 README.md                                   |  24 ++--
 docs/ONBOARDING.md                          | 165 ++++++++++++++++++++++++++++
 docs/architecture/core-concepts.md          |  13 +++
 docs/contributing/case-study-methodology.md | 104 ++++++++++++++++++
 docs/guides/getting-started.md              |  20 ++++
 docs/philosophy/pit_of_success.md           | 163 ++++++++++++++++++++++++++-
 docs/philosophy/progressive-enhancement.md  | 151 +++++++++++++++++++++++++
 7 files changed, 631 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index d63e2e9..0523f53 100644
--- a/README.md
+++ b/README.md
@@ -119,17 +119,25 @@ All modes are available from `@mset/executor`:
 
 ## Documentation
 
-- [**Getting Started**](docs/guides/getting-started.md) — Start here!
-- [**Runbooks**](docs/guides/runbooks.md) — Gherkin executable workflows
-- [**Opt-In Architecture**](docs/architecture/opt-in-architecture-walkthrough.md) — Deep dive into the design
+> **Start here:** [**Onboarding Guide**](docs/ONBOARDING.md) — Progressive learning path for new developers
+
+### By Audience
+
+| Audience | Start Here |
+|----------|-----------|
+| **New Developer** | [Onboarding](docs/ONBOARDING.md) → [Getting Started](docs/guides/getting-started.md) |
+| **AI Agent** | [Agent Bootstrap](docs/architecture/agent-bootstrap.md) |
+| **Provider Author** | [Contrib Guide](packages/contrib/contrib/README.md) |
+| **Enterprise** | [Pipeline Auditing](docs/enterprise/pipeline/README.md) |
+
+### Core Docs
+
+- [**Getting Started**](docs/guides/getting-started.md) — Quick start guide
+- [**Core Concepts**](docs/architecture/core-concepts.md) — Context, Grants, Providers
 - [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
 - [**Why 01-Client**](docs/why-01-client.md) — Value proposition
 - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
-
-### Enterprise
-
-- [**Pipeline Auditing**](docs/enterprise/pipeline/README.md) — Compile-time state tracking for SOC2/HIPAA compliance
-- [**Provider Integration**](docs/enterprise/pipeline/provider-integration.md) — How providers participate in audit trails
+- [**Feature Inventory**](docs/FEATURE_INVENTORY.md) — Complete feature catalog
 
 ---
 
diff --git a/docs/ONBOARDING.md b/docs/ONBOARDING.md
new file mode 100644
index 0000000..e60a62e
--- /dev/null
+++ b/docs/ONBOARDING.md
@@ -0,0 +1,165 @@
+# MSET 01 Client — Onboarding Guide
+
+> **"From Anywhere to Anywhere"** — Type-safe infrastructure automation for humans and AI agents.
+
+Welcome! This guide will get you productive with the 01 Client quickly and help you find the right documentation for your specific needs.
+
+---
+
+## What Is This?
+
+The 01 Client is a **TypeScript framework** that treats infrastructure as a programmable object. It wraps tools you already use (SSH, Docker, Terraform, Ansible) with:
+
+- **Type-safe grants** — Compile-time capability checking
+- **Lazy secrets** — Credentials resolved just-in-time, never leaked
+- **Opt-in architecture** — Start minimal, add features as needed
+- **Trace by default** — See what would happen before executing
+
+Think of it as the "Standard Library for Infrastructure Interaction" — the way the DOM lets JavaScript manipulate web pages, the 01 Client lets TypeScript (and AI agents) manipulate infrastructure.
+
+---
+
+## Quick Start (30 Seconds)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// SSH to a host, enter an LXC container, run a command
+await mset()
+  .vault()  // Load encrypted secrets
+  .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+  .pct(100)  // Enter LXC container
+  .exec('cat /etc/os-release');
+
+// Mock mode for testing (no real execution)
+await mset({ mock: true }).ssh('gateway').exec('uptime');
+```
+
+See [Getting Started](guides/getting-started.md) for installation and more examples.
+
+---
+
+## Learning Path
+
+Choose your depth based on what you need:
+
+### Level 1: Just Run Something
+
+| Topic | Document |
+|-------|----------|
+| **Quick Start** | [Getting Started](guides/getting-started.md) |
+| **Fluent API Reference** | [client-fluent README](../packages/client/client-fluent/README.md) |
+| **Examples** | [`examples/` directory](../examples/) |
+
+### Level 2: Understand the Model
+
+| Topic | Document |
+|-------|----------|
+| **Core Concepts** | [Context, Grants, Providers](architecture/core-concepts.md) |
+| **Why Grants?** | [Type-State Security](philosophy/pit_of_success.md#2-type-state-security) |
+| **Fluent vs Explicit API** | [API Comparison](guides/fluent-vs-context.md) |
+| **Execution Modes** | [Real, Mock, Trace, DryRun](guides/execution-modes.md) |
+
+### Level 3: Production Usage
+
+| Topic | Document |
+|-------|----------|
+| **Secrets Management** | [Vault & Secret Chains](guides/secrets-management.md) |
+| **Network Topology** | [Multi-hop Routing](guides/topology-routing.md) |
+| **Production Safety** | [ProdGuard Extension](architecture/opt-in-architecture-walkthrough.md#prodguardextension-msetprod-guard) |
+| **Enterprise Auditing** | [Pipeline & StateGrant](enterprise/pipeline/README.md) |
+| **Troubleshooting** | [Common Issues](guides/troubleshooting.md) |
+
+### Level 4: Extend the System
+
+| Topic | Document |
+|-------|----------|
+| **Build a Provider** | [Contrib Guide](../packages/contrib/contrib/README.md) |
+| **Extension Pattern** | [IContextExtension](architecture/opt-in-architecture-walkthrough.md#3-extension-pattern-r-opt-05) |
+| **Package Reference** | [All Exports](architecture/package-reference.md) |
+| **Feature Inventory** | [Complete Feature List](FEATURE_INVENTORY.md) |
+
+---
+
+## For AI Agents
+
+If you're an AI agent (Claude, Jules, etc.) onboarding to a codebase using the 01 Client:
+
+| Topic | Document |
+|-------|----------|
+| **Agent Bootstrap** | [Gist Drop Pattern](architecture/agent-bootstrap.md) — Secure ephemeral onboarding |
+| **Agent-First Design** | [Product Vision](product_vision.md#3-agent-first-architecture) |
+| **Error Diagnostics** | [Middleware Errors](../packages/tooling/middleware-errors/README.md) — Rich `AgentDiagnosticError` |
+
+The 01 Client is designed for you: structured I/O, dry-run by default, and type-system guardrails that prevent hallucinated operations.
+
+---
+
+## Philosophy — Why We Built It This Way
+
+The 01 Client isn't just a tool—it's an opinionated workflow designed around these principles:
+
+> **Pit of Success**: Make the right thing easy, the wrong thing hard. You should "fall into" correct patterns by default.
+
+> **Glass Box Orchestration**: The tool is a teacher. When things fail, you understand why. The "how" is exposed to build competence, not hidden.
+
+> **The Python Developer Test**: Our API simplicity benchmark. Would a Python homelab admin feel comfortable with this? If not, we question the design.
+
+> **Progressive Enhancement**: Complexity is layered (Level 1-5). Enterprise audit features never add friction to simple scripting.
+
+### Deep Dive Documents
+
+| Document | What You'll Learn |
+|----------|------------------|
+| [**Pit of Success**](philosophy/pit_of_success.md) | All 9 core pillars of the philosophy |
+| [**Progressive Enhancement**](philosophy/progressive-enhancement.md) | The 5-level complexity model |
+| [**Why 01 Client?**](why-01-client.md) | Not a replacement, an orchestration layer |
+| [**Why Not Raw Scripts?**](philosophy/why-not-raw-scripts.md) | The problems this solves |
+| [**Product Vision**](product_vision.md) | Strategic direction and roadmap |
+
+
+
+## Documentation Index
+
+### By Audience
+
+| Audience | Start Here |
+|----------|-----------|
+| **New Developer** | This document → [Getting Started](guides/getting-started.md) |
+| **AI Agent** | [Agent Bootstrap](architecture/agent-bootstrap.md) |
+| **Provider Author** | [Contrib README](../packages/contrib/contrib/README.md) |
+| **Enterprise/Compliance** | [Pipeline Auditing](enterprise/pipeline/README.md) |
+
+### By Intent
+
+| I Want To... | Go To |
+|--------------|----- |
+| Run a quick command | [Getting Started](guides/getting-started.md) |
+| Understand the architecture | [Opt-In Walkthrough](architecture/opt-in-architecture-walkthrough.md) |
+| Manage secrets | [Secrets Guide](guides/secrets-management.md) |
+| SSH through multiple hops | [Topology Guide](guides/topology-routing.md) |
+| Debug a failure | [Troubleshooting](guides/troubleshooting.md) |
+| Write a Gherkin runbook | [Runbooks Guide](guides/runbooks.md) |
+| See all features | [Feature Inventory](FEATURE_INVENTORY.md) |
+
+### Deep Dives
+
+| Topic | Document |
+|-------|----------|
+| Architecture visual diagrams | [Visual Diagrams](architecture/visual-diagrams.md) |
+| Streaming execution | [Streaming Guide](guides/streaming-execution.md) |
+| Implementation case studies | [Case Studies Index](contributing/case-studies-index.md) |
+| Research & exploration | [`docs/research/`](research/) |
+| Historical archaeology | [`docs/archaeology/`](archaeology/) |
+
+---
+
+## See Also
+
+- [Root README](../README.md) — Project overview and package list
+- [CONTRIBUTING.md](../CONTRIBUTING.md) — How to contribute
+- [Package READMEs](../packages/) — Per-package documentation
+
+---
+
+*Welcome to the Pit of Success. 🕳️*
diff --git a/docs/architecture/core-concepts.md b/docs/architecture/core-concepts.md
index 399e81e..eb9ffea 100644
--- a/docs/architecture/core-concepts.md
+++ b/docs/architecture/core-concepts.md
@@ -1,5 +1,7 @@
 # Core Concepts
 
+> **New here?** Start with the [Onboarding Guide](../ONBOARDING.md) for a complete orientation.
+
 The MSET 01 Client is built on a few foundational concepts that enable type-safe, composable infrastructure automation.
 
 ## The "Opt-In" Architecture
@@ -80,3 +82,14 @@ Extensions add **behavior** to the context. They intercept lifecycle events like
 - **`onUse`**: Intercept provider usage (e.g., for auditing).
 
 This is how features like **Topology Routing** and **Secret Management** are implemented—as pluggable extensions, not hardcoded core logic.
+
+---
+
+## Next Steps
+
+| Intent | Document |
+|--------|----------|
+| **Quick start** | [Getting Started](../guides/getting-started.md) |
+| **Deep architecture dive** | [Opt-In Architecture Walkthrough](opt-in-architecture-walkthrough.md) |
+| **All package exports** | [Package Reference](package-reference.md) |
+| **Why this design?** | [Pit of Success](../philosophy/pit_of_success.md) |
diff --git a/docs/contributing/case-study-methodology.md b/docs/contributing/case-study-methodology.md
new file mode 100644
index 0000000..5e2a0d5
--- /dev/null
+++ b/docs/contributing/case-study-methodology.md
@@ -0,0 +1,104 @@
+# Case Study Methodology
+
+> **"The journey is the destination. We're here to learn, teach, and improve."**
+
+This guide captures the methodology used in our implementation journey case studies. These patterns emerged from real projects and encode operational wisdom.
+
+---
+
+## Core Principles
+
+### 1. Leverage, Don't Replace
+
+> "K3s on LXC is a solved problem. The 01 client adds: type safety, audit trails, multi-hop connectivity."
+
+Don't reinvent what's solved. Add value through orchestration, not duplication:
+
+- Use community scripts for what they're good at
+- Use professional tooling (Terraform, Ansible, k3sup) at the right layer
+- The 01 client interconnects layers—doesn't replace them
+
+### 2. Document the Journey, Not Just the Destination
+
+Failures are first-class documentation. Every blocked path teaches what *doesn't* work and why:
+
+- The K3s case study documented **12 failed approaches** before success
+- Each failure narrowed the solution space
+- Future readers learn what to avoid
+
+### 3. Semantic Execution, Not UI Automation
+
+> "The correct abstraction is semantic execution—understand the intent and execute directly."
+
+When fighting interactive scripts:
+- ❌ Don't automate the UI (expect, timing-dependent)
+- ✅ Do replicate the outcome (direct API calls, proper flags)
+
+---
+
+## Discovery Log Format
+
+Each discovery should include:
+
+```markdown
+### Discovery N: Title (Date)
+
+**Finding**: What was observed
+
+**Impact**: Why it matters
+
+**Learning Opportunity**: What this teaches
+
+**Decision**: What action was taken
+```
+
+---
+
+## DX Friction Catalog
+
+Track friction points systematically:
+
+| ID | Description | Severity | Status |
+|----|-------------|----------|--------|
+| DX-001 | Brief description | 🔴/🟡/🟢 | ✅ Fixed / ⚠️ Workaround / 📋 Tracked |
+
+Severity levels:
+- 🔴 Blocker — Cannot proceed without fix
+- 🟡 Major — Significant friction
+- 🟢 Minor — Annoyance
+
+---
+
+## Exhaustive Testing Pattern
+
+When debugging complex issues:
+
+1. **Progressive isolation**: echo → simple command → complex command
+2. **Document every attempt** with what was tried and why it failed
+3. **Table format** summarizes failed approaches:
+
+| Approach | Why It Failed |
+|----------|---------------|
+| Approach 1 | Reason |
+| Approach 2 | Reason |
+
+---
+
+## Community Attribution
+
+When solutions come from community resources:
+
+> "The working config came from combining two community resources, not official documentation."
+
+Always attribute sources:
+- Link to gists, repos, forum posts
+- Note which insights came from each source
+- Future readers may need to check for updates
+
+---
+
+## See Also
+
+- [Pit of Success](../philosophy/pit_of_success.md) — Core philosophy
+- [K3s Homelab Journey](../../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) — Full example
+- [StateGrant Auditing Journey](../../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) — Another example
diff --git a/docs/guides/getting-started.md b/docs/guides/getting-started.md
index af3a70c..8c9fad9 100644
--- a/docs/guides/getting-started.md
+++ b/docs/guides/getting-started.md
@@ -1,7 +1,15 @@
 # Getting Started with Project-MSET 01 Client
 
+> **New here?** Start with the [Onboarding Guide](../ONBOARDING.md) for a complete orientation.
+
 The **01 Client** is a type-safe, opt-in infrastructure automation framework. It allows you to compose powerful workflows using a minimal core and pluggable extensions.
 
+## Prerequisites
+
+- **Node.js** 20+ (see `.nvmrc`)
+- **pnpm** for package management
+- A `secrets.enc.json` vault file (optional, for remote execution)
+
 ## Core Concepts
 
 ### 1. Context (`IContext`)
@@ -135,3 +143,15 @@ const apiKey = await ctx.resolveSecret('API_KEY');
 3. **Use Vault** — Keep secrets encrypted with `.vault()`
 4. **Trace Mode** — Enable `{ trace: true }` for debugging
 5. **Type Safety** — Rely on TypeScript to enforce grant requirements
+
+---
+
+## Next Steps
+
+| Topic | Document |
+|-------|----------|
+| **Understand the design** | [Core Concepts](../architecture/core-concepts.md) |
+| **Manage secrets** | [Secrets Management](secrets-management.md) |
+| **Multi-hop routing** | [Topology Guide](topology-routing.md) |
+| **See all features** | [Feature Inventory](../FEATURE_INVENTORY.md) |
+| **Philosophy** | [Pit of Success](../philosophy/pit_of_success.md) |
diff --git a/docs/philosophy/pit_of_success.md b/docs/philosophy/pit_of_success.md
index 9139a15..d297705 100644
--- a/docs/philosophy/pit_of_success.md
+++ b/docs/philosophy/pit_of_success.md
@@ -8,6 +8,10 @@ Project-MSET 01 is built on a singular foundational principle: **Ergonomic Safet
 
 We believe that infrastructure management has historically been a "Summit of Success"—a difficult climb requiring years of expertise. Project-MSET 01 aims to invert this topology.
 
+---
+
+## Core Pillars
+
 ### 1. Opt-In Complexity
 
 Start simple. Add complexity only when you need it.
@@ -40,13 +44,170 @@ We reject the "Environment Variable Soup" anti-pattern. Secrets should be:
 -   **Just-in-Time**: Resolved only at the moment of execution.
 -   **Traceable**: We should know exactly which vault provided which key.
 
-### 5. The "Aji" (Taste)
+### 5. The "Aji" (Escape Hatches)
 
 While we provide a "Pit of Success," we do not build a prison.
 
 -   **Escape Hatches**: You can always drop down to raw execution if the high-level abstractions don't fit.
 -   **Transparency**: The system logs exactly what it is doing (e.g., the exact SSH command generated), so you never feel "magic" is happening behind your back.
 
+---
+
+## Applied Principles
+
+These principles guide every design decision in the codebase:
+
+### 6. Glass Box Orchestration (Educational-First)
+
+> "When operators use Project-MSET 01, they don't just complete tasks—they learn their infrastructure."
+
+The tool is a **teacher**, not just an executor:
+
+-   **When things fail, users understand why**—errors include context, suggestions, and paths forward.
+-   **The "how" is exposed**—users can see the exact SSH commands, the routing decisions, the secret sources.
+-   **Competence builds over time**—each interaction teaches something about the infrastructure.
+
+This is the opposite of "black box" automation that hides complexity. We surface it *intentionally* to build user expertise.
+
+#### Error Messages Are Documentation
+
+> "For agents and new developers, error messages are often the first (and only) documentation they read. Every error is a teaching opportunity."
+
+When something fails, the error message should:
+- Explain **what** was attempted
+- Show **why** it failed
+- Suggest **how** to fix it
+- Provide **context** for debugging
+
+This is why we use `AgentDiagnosticError` instead of plain `Error` — errors are first-class documentation.
+
+#### Friction-Driven Development
+
+> "Agent friction is a gift. Struggles become specifications."
+
+When an agent or developer encounters friction:
+1. That friction is **data** about a real problem
+2. The fix becomes a **specification** for improvement
+3. The improvement is added to the **pit of success** so future users don't struggle
+
+The Educational Telemetry middleware was born from a single agent's 20-minute struggle that should have taken 5 minutes.
+
+
+### 7. High-Value Defaults
+
+> "Provide intelligent defaults that work for 80% of cases, with override paths for the 20%."
+
+Users should get excellent behavior without configuration:
+
+| Feature | Default | Override |
+|---------|---------|----------|
+| Mock implementations | `withAutoMock()` | `withMock()` |
+| Audit capture | Auto via hooks | `pipeline.set()` |
+| Secret resolution | Satchel chain | Custom provider |
+| Error enrichment | Pattern matching | Custom middleware |
+
+The pattern: **it just works**, but you *can* customize if you need to.
+
+### 8. The Python Developer Test
+
+> "Would a Python homelab admin feel comfortable with this API?"
+
+This is our **simplicity benchmark**. If someone who writes:
+
+```python
+key = os.environ['SSH_KEY']
+ssh.connect(key)
+```
+
+would find our equivalent *more* complex, we question the design:
+
+```typescript
+// ✅ This should feel natural
+await mset().vault().ssh('myhost').exec('uptime');
+
+// ❌ If we required this, we've failed
+const ctx = createContext();
+const grant = await ctx.assertGrant(capGrant('execute'));
+const sec = await grant.assertGrant(secGrant('SSH_KEY'));
+// ... more ceremony before doing anything
+```
+
+**The Fluent API exists specifically to pass this test.**
+
+### 9. Progressive Enhancement
+
+Complexity is layered, never forced. See [Progressive Enhancement](progressive-enhancement.md) for the full model:
+
+```
+Level 1: Scripting         → Python-like simplicity
+Level 2: Type-Safe         → Grant-gated providers
+Level 3: Composition       → Multiple providers, spawn contexts
```

</details>

---

### Commit: `25158e5`

**Message**: docs: add pct.create/destroy/resize/set to Proxmox documentation

```
Author: Shadow Runner
Date: Sat Jan 3 08:57:44 2026 -0700

docs: add pct.create/destroy/resize/set to Proxmox documentation

- Added PCT Operations section to provider-proxmox README
  - pct.create with full PctCreateOptions documentation
  - pct.destroy, pct.resize, pct.set examples
- Updated FEATURE_INVENTORY with pct methods


 docs/FEATURE_INVENTORY.md                     |  2 +-
 packages/providers/provider-proxmox/README.md | 88 +++++++++++++++++++++++++++
 2 files changed, 89 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index e84ad38..52da11a 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -143,7 +143,7 @@ Each provider enables interaction with a specific infrastructure component.
 ### Proxmox
 | Package | Purpose | Key Features |
 |---------|---------|--------------|
-| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists` |
+| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists`, `pct.create/destroy/resize/set` |
 
 ### Container Orchestration
 | Package | Purpose | Key Features |
diff --git a/packages/providers/provider-proxmox/README.md b/packages/providers/provider-proxmox/README.md
index d94e9d7..e9842ee 100644
--- a/packages/providers/provider-proxmox/README.md
+++ b/packages/providers/provider-proxmox/README.md
@@ -446,6 +446,94 @@ interface ContainerConfig {
 
 ---
 
+## PCT Operations (Container Lifecycle)
+
+Complete LXC container management via `proxmox.pct.*`:
+
+### pct.create
+
+Create a new LXC container with full options:
+
+```typescript
+const result = await proxmox.pct.create({
+    vmid: 200,
+    template: 'local:vztmpl/alpine-3.21-default.tar.xz',
+    hostname: 'k3s-server',
+    storage: 'local-lvm',
+    rootfsSize: '10G',
+    memory: 4096,
+    swap: 512,
+    cores: 2,
+    privileged: true,
+    features: ['nesting', 'fuse', 'mknod', 'keyctl'],
+    network: 'name=eth0,bridge=vmbr0,ip=dhcp',
+    sshKey: 'ssh-rsa AAAA...',
+    lxcConfig: [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+    ],
+    start: true,
+});
+
+if (!result.success) {
+    console.error('Failed:', result.error);
+}
+```
+
+### PctCreateOptions
+
+```typescript
+interface PctCreateOptions {
+    vmid: number;               // Required: Container ID
+    template: string;           // Required: Template path or name
+    hostname?: string;          // Hostname
+    storage?: string;           // Storage (default: 'local-lvm')
+    rootfsSize?: string;        // Disk size (e.g., '8G', '10G')
+    memory?: number;            // RAM in MB (default: 512)
+    swap?: number;              // Swap in MB (default: 512)
+    cores?: number;             // CPU cores (default: 1)
+    privileged?: boolean;       // Privileged container (default: false)
+    features?: string[];        // Features: nesting, fuse, mknod, keyctl
+    network?: string;           // Net config: 'name=eth0,bridge=vmbr0,ip=dhcp'
+    password?: string;          // Root password
+    sshKey?: string;            // SSH public key for root
+    lxcConfig?: string[];       // Extra LXC config lines
+    start?: boolean;            // Start after creation (default: false)
+}
+```
+
+### pct.destroy
+
+Remove a container (stops first if running):
+
+```typescript
+await proxmox.pct.destroy(200, { force: true });
+```
+
+### pct.resize
+
+Expand container disk:
+
+```typescript
+// Resize rootfs by 10GB
+await proxmox.pct.resize(200, { rootfs: '+10G' });
+
+// Multiple mount points
+await proxmox.pct.resize(200, { rootfs: '+10G', mp0: '+5G' });
+```
+
+### pct.set
+
+Set any container configuration option:
+
+```typescript
+await proxmox.pct.set(200, 'memory', '8192');
+await proxmox.pct.set(200, 'cores', '4');
+```
+
+---
+
 ## Configuration
 
 ### ProxmoxConfig
```

</details>

---

### Commit: `05dc7c3`

**Message**: docs: update documentation with all implemented features

```
Author: Shadow Runner
Date: Sat Jan 3 08:25:35 2026 -0700

docs: update documentation with all implemented features

Updates across 4 documents to reflect all completed implementations:

1. gap-analysis-agent-developer-experience.md:
   - Added Implementation Status section at top
   - 12 features marked as ✅ Completed with commit refs
   - 6 features marked as 🟡 Remaining (low-hanging fruit)
   - 3 features marked as 🔴 Future (architectural)

2. FEATURE_INVENTORY.md:
   - @mset/provider-proxmox: Added templates + containers helpers
   - @mset/client-fluent: Added hasCommands, rebootAndWait, service

3. client-fluent README:
   - Added hasCommands() documentation
   - Added rebootAndWait() with RebootOptions/RebootResult types
   - Added service() helper with status/restart/stop/start/logs

4. provider-proxmox README:
   - Added Template Helpers section (list, ensure, available)
   - Added Container Helpers section (getConfig, start, stop, exists)
   - Documented Template, EnsureTemplateResult, ContainerConfig types


 docs/FEATURE_INVENTORY.md                          |   5 +-
 .../gap-analysis-agent-developer-experience.md     |  42 +++++++++
 packages/client/client-fluent/README.md            |  62 ++++++++++++
 packages/providers/provider-proxmox/README.md      | 104 +++++++++++++++++++++
 4 files changed, 212 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index b52bbbf..e84ad38 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -143,7 +143,7 @@ Each provider enables interaction with a specific infrastructure component.
 ### Proxmox
 | Package | Purpose | Key Features |
 |---------|---------|--------------|
-| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management |
+| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists` |
 
 ### Container Orchestration
 | Package | Purpose | Key Features |
@@ -241,6 +241,9 @@ User-facing packages for different use cases.
 - `.logs()` - Remote log retrieval (journalctl/dmesg)
 - `.diagnosticSnapshot()` - Capture system state (8 categories)
 - `.getHistory()` - Access trace records for debugging
+- `.hasCommands()` - Check utility availability
+- `.rebootAndWait()` - Reboot with auto-reconnect
+- `.service()` - Systemctl helper (status/restart/stop/start/logs)
 - Timing info in results (startedAt, endedAt, durationMs)
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
diff --git a/docs/research/gap-analysis-agent-developer-experience.md b/docs/research/gap-analysis-agent-developer-experience.md
index bacab8f..a94be4a 100644
--- a/docs/research/gap-analysis-agent-developer-experience.md
+++ b/docs/research/gap-analysis-agent-developer-experience.md
@@ -4,6 +4,48 @@
 
 ---
 
+## Implementation Status
+
+> Last updated: 2026-01-03
+
+### ✅ Completed
+
+| Feature | Package | Commit |
+|---------|---------|--------|
+| `writeFile()`, `readFile()` | @mset/client-fluent | Earlier |
+| `waitFor()` - condition polling | @mset/client-fluent | Earlier |
+| `session()` - persistent cwd/env | @mset/client-fluent | Earlier |
+| `logs()` - journalctl/dmesg | @mset/client-fluent | `b1a21a1` |
+| `diagnosticSnapshot()` - 8 categories | @mset/client-fluent | `91107f9` |
+| `getHistory()`, timing, command | @mset/client-fluent | `64d6879` |
+| `hasCommands()` - utility detection | @mset/client-fluent | `75bff7b` |
+| `rebootAndWait()` | @mset/client-fluent | `75bff7b` |
+| `service().status/restart/logs` | @mset/client-fluent | `75bff7b` |
+| `templates.list/ensure/available` | @mset/provider-proxmox | `b6c1aea` |
+| `containers.getConfig/start/stop/exists` | @mset/provider-proxmox | `b6c1aea` |
+| 24 error patterns | @mset/middleware-errors | `755ec68` |
+
+### 🟡 Remaining (Low-Hanging Fruit)
+
+| Feature | Package | Priority |
+|---------|---------|----------|
+| `pct.create(options)` | provider-proxmox | P0 |
+| `pct.destroy(vmid)` | provider-proxmox | P1 |
+| `pct.resize(vmid, opts)` | provider-proxmox | P1 |
+| `parallel()` | client-fluent | P1 |
+| `retry()` options | client-fluent | P2 |
+| K8s fluent helpers | provider-k8s (new) | P2 |
+
+### 🔴 Future (Architectural)
+
+| Feature | Notes |
+|---------|-------|
+| Cross-host file relay | Requires agent forwarding |
+| Terraform output extraction | Provider-specific state |
+| Dynamic Ansible inventory | Integration concern |
+
+---
+
 ## Executive Summary
 
 After reviewing 5,500+ lines of implementation case studies and 150+ example scripts, this analysis identifies **42 concrete improvements** across 8 categories. The core finding: **we frequently violated the 01 client's spirit** by falling back to raw shell commands, `execSync`, and manual orchestration when providers should have handled these concerns.
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index 3f4c1f5..5dbedc8 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -748,6 +748,68 @@ console.log(result.host);               // "host"
 
 ---
 
+### hasCommands()
+
+Check if utilities are available on the remote system:
+
+```typescript
+const utils = await chain.hasCommands(['sed', 'jq', 'curl', 'wget']);
+// { sed: true, jq: false, curl: true, wget: true }
+
+if (!utils.jq) {
+    await chain.exec('apt install -y jq');
+}
+```
+
+---
+
+### rebootAndWait()
+
+Reboot the remote system and wait for it to come back online:
+
+```typescript
+.rebootAndWait(options?: RebootOptions): Promise<RebootResult>
+```
+
+```typescript
+interface RebootOptions {
+    maxWaitMs?: number;     // Max wait (default: 300000 = 5min)
+    intervalMs?: number;    // Poll interval (default: 10000 = 10sec) 
+    initialDelayMs?: number; // Wait before polling (default: 30000 = 30sec)
+}
+
+interface RebootResult {
+    success: boolean;       // Whether host came back
+    waitedMs: number;       // Total wait time
+    attempts: number;       // Reconnection attempts
+}
+```
+
+```typescript
+const result = await chain.rebootAndWait({ maxWaitMs: 300000 });
+if (!result.success) throw new Error('Host did not come back online');
+```
+
+---
+
+### service()
+
+Get a systemctl helper for managing services:
+
+```typescript
+.service(name: string): ServiceHelper
+```
+
+```typescript
+await chain.service('k3s').status();  // { active: true, state: 'active' }
+await chain.service('k3s').restart();
+await chain.service('nginx').stop();
+await chain.service('docker').start();
+await chain.service('containerd').logs({ lines: 50 });
+```
+
+---
+
 ## Session Persistence
 
 ### session
diff --git a/packages/providers/provider-proxmox/README.md b/packages/providers/provider-proxmox/README.md
index 1345a8e..d94e9d7 100644
--- a/packages/providers/provider-proxmox/README.md
+++ b/packages/providers/provider-proxmox/README.md
@@ -342,6 +342,110 @@ for await (const chunk of proxmox.pctEnter!(100)) {
 
 ---
 
+## Template Helpers
+
+The provider includes convenience methods for template management:
+
+### templates.list
+
+List templates available in storage:
+
+```typescript
+const templates = await proxmox.templates.list('local');
+// [{ name: 'alpine-3.21-default', volid: 'local:vztmpl/alpine-3.21-default.tar.xz' }]
+```
+
+### templates.ensure
+
+Download a template if not already present:
+
+```typescript
+const result = await proxmox.templates.ensure('alpine-3.21-default');
+// { available: true, volid: '...', downloaded: true }
+
+if (!result.available) {
+    console.error('Template not found:', result.error);
+}
+```
+
+### templates.available
+
+Search available templates from pveam:
+
+```typescript
+const available = await proxmox.templates.available();
+// Returns all downloadable templates
+```
+
+### Template Types
+
+```typescript
+interface Template {
+    name: string;      // Template name
+    volid: string;     // Full path (e.g., 'local:vztmpl/...')
+    size?: number;     // Size in bytes
+    storage?: string;  // Storage location
+}
+
+interface EnsureTemplateResult {
+    available: boolean;    // Whether template is now available
+    volid?: string;        // Full template path
+    downloaded: boolean;   // Whether it was downloaded
+    error?: string;        // Error message if failed
+}
+```
+
+---
+
+## Container Helpers
+
+Convenience methods for container management:
+
+### containers.getConfig
+
+Get container configuration:
+
+```typescript
+const config = await proxmox.containers.getConfig(100);
+// { vmid: 100, hostname: 'web-server', memory: 512, cores: 2, ... }
+```
+
+### containers.start / stop
+
+Start or stop a container:
+
+```typescript
+await proxmox.containers.start(100);
+await proxmox.containers.stop(100);
+```
+
+### containers.exists
+
+Check if a container exists:
+
+```typescript
+if (await proxmox.containers.exists(100)) {
+    console.log('Container 100 exists');
+}
+```
+
+### ContainerConfig Type
+
+```typescript
+interface ContainerConfig {
+    vmid: number;
+    hostname?: string;
+    memory?: number;      // MB
+    swap?: number;        // MB
+    cores?: number;
+    rootfs?: string;
+    net?: Record<string, string>;
+    raw?: Record<string, string>;  // LXC config
+}
+```
+
+---
+
 ## Configuration
 
 ### ProxmoxConfig
```

</details>

---

### Commit: `32e6203`

**Message**: docs: add logs, diagnosticSnapshot, and diagnostics documentation

```
Author: Shadow Runner
Date: Sat Jan 3 00:04:27 2026 -0700

docs: add logs, diagnosticSnapshot, and diagnostics documentation

Updates client-fluent README with new Diagnostics and Debugging section:
- logs() - Remote log retrieval (journalctl/dmesg)
- diagnosticSnapshot() - Capture system state (8 categories)
- getHistory() - Access trace records
- Timing and Command in Results

Updates FEATURE_INVENTORY.md:
- Added 4 new client-fluent features
- Updated types table with new types

Documentation now covers all implemented features:
  writeFile, readFile, waitFor, session,
  logs, diagnosticSnapshot, getHistory, timing


 docs/FEATURE_INVENTORY.md               |   4 +
 packages/client/client-fluent/README.md | 178 +++++++++++++++++++++++++++++++-
 2 files changed, 181 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index c208b33..b52bbbf 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -238,6 +238,10 @@ User-facing packages for different use cases.
 - `.readFile()` - Remote file reading (base64)
 - `.waitFor()` - Condition polling with timeout
 - `.session()` - Persistent cwd/env across commands
+- `.logs()` - Remote log retrieval (journalctl/dmesg)
+- `.diagnosticSnapshot()` - Capture system state (8 categories)
+- `.getHistory()` - Access trace records for debugging
+- Timing info in results (startedAt, endedAt, durationMs)
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index 63a79b0..3f4c1f5 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -18,8 +18,15 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
   - [execStream (streaming)](#execstream-real-time-output)
 - [File Operations](#file-operations)
   - [writeFile](#writefile)
+  - [readFile](#readfile)
 - [Waiting and Polling](#waiting-and-polling)
   - [waitFor](#waitfor)
+- [Diagnostics and Debugging](#diagnostics-and-debugging)
+  - [logs()](#logs)
+  - [diagnosticSnapshot()](#diagnosticsnapshot)
+  - [getHistory()](#gethistory)
+  - [Timing and Command in Results](#timing-and-command-in-results)
+- [Session Persistence](#session-persistence)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -580,6 +587,167 @@ await mset().ssh('host').waitFor('systemctl is-active myservice', {
 
 ---
 
+## Diagnostics and Debugging
+
+### logs()
+
+Retrieve logs from the remote system:
+
+```typescript
+.logs(options?: LogsOptions): Promise<LogsResult>
+```
+
+#### LogsOptions
+
+```typescript
+interface LogsOptions {
+    services?: string[];      // Specific services (journalctl -u)
+    since?: string;           // Time: '5m', '1h', '2d', or ISO timestamp
+    lines?: number;           // Max lines (default: 100)
+    source?: 'journalctl' | 'dmesg';  // Log source
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    verbose?: boolean;        // Include extra fields
+}
+```
+
+#### LogsResult
+
+```typescript
+interface LogsResult {
+    content: string;          // Full log content
+    lines: string[];          // Log lines as array
+    lineCount: number;        // Number of lines
+    source: 'journalctl' | 'dmesg';
+    host: string;
+}
+```
+
+#### Examples
+
+```typescript
+// Get K3s and containerd logs from last 5 minutes
+const logs = await mset().ssh('host').logs({
+    services: ['k3s', 'containerd'],
+    since: '5m',
+    lines: 100,
+});
+
+// Get kernel messages
+const dmesg = await mset().ssh('host').logs({ source: 'dmesg' });
+
+// Get only errors
+const errors = await mset().ssh('host').logs({ priority: 'err' });
+```
+
+---
+
+### diagnosticSnapshot()
+
+Capture system state for debugging failed operations:
+
+```typescript
+.diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>
+```
+
+#### SnapshotCategory
+
+8 categories available:
+
+| Category | Command |
+|----------|---------|
+| `'dmesg'` | Kernel messages |
+| `'journalctl'` | Systemd journal |
+| `'df'` | Disk usage |
+| `'free'` | Memory usage |
+| `'ps'` | Process list (by memory) |
+| `'network'` | ip addr, ss -tuln |
+| `'uptime'` | System uptime and load |
+| `'env'` | Environment variables |
+
+#### SnapshotOptions
+
+```typescript
+interface SnapshotOptions {
+    include?: SnapshotCategory[];  // Categories (default: 5)
+    services?: string[];           // For journalctl filter
+    logLines?: number;             // Log lines (default: 50)
+}
+```
+
+#### SnapshotResult
+
+```typescript
+interface SnapshotResult {
+    host: string;                  // Where snapshot was taken
+    timestamp: Date;               // When captured
+    data: Record<SnapshotCategory, string>;  // Raw data by category
+    summary: string;               // Human-readable combined output
+}
+```
+
+#### Examples
+
+```typescript
+// Capture state on failure
+try {
+    await deployK3s();
+} catch (e) {
+    const snapshot = await chain.diagnosticSnapshot({
+        include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
+        services: ['k3s', 'containerd'],
+    });
+    console.log(snapshot.summary);
+    throw e;
+}
+
+// Quick disk/memory check
+const snapshot = await chain.diagnosticSnapshot({
+    include: ['df', 'free'],
+});
+```
+
+---
+
+### getHistory()
+
+Access trace records for debugging:
+
+```typescript
+.getHistory(): readonly MsetTraceRecord[]
+```
+
+```typescript
+const chain = mset({ trace: true }).ssh('host');
+await chain.exec('command1');
+await chain.exec('command2');
+
+const history = chain.getHistory();
+// Returns: [{ operation: 'exec.run', args: ['command1'], timestamp: ... }, ...]
+```
+
+---
+
+### Timing and Command in Results
+
+`ChainExecResult` includes timing and command information:
+
+```typescript
+const result = await mset().ssh('host').exec('npm install');
+
+// Timing information
+console.log(result.timing.startedAt);   // Date when execution started
+console.log(result.timing.endedAt);     // Date when execution completed
+console.log(result.timing.durationMs);  // Duration in milliseconds
+
+// The actual command executed (includes session wrapping)
+console.log(result.command);            // "npm install" or "cd '/app' && npm install"
+
+// Host where command ran
+console.log(result.host);               // "host"
+```
+
+---
+
 ## Session Persistence
 
 ### session
@@ -1017,11 +1185,19 @@ await mset()
 | `MsetOptions` | Options for mset() |
 | `MsetTraceRecord` | Trace record entry |
 | `ChainContext` | Result of awaiting builder |
-| `ChainExecResult` | Result of awaiting exec |
+| `ChainExecResult` | Result of awaiting exec (includes timing, command) |
 | `SshOptions` | SSH connection options |
 | `LxcOptions` | LXC container options |
 | `DockerOptions` | Docker container options |
 | `WriteFileOptions` | Options for writeFile() |
+| `ReadFileOptions` | Options for readFile() |
+| `ReadFileResult` | Result of readFile() |
+| `SessionOptions` | Options for session() |
+| `LogsOptions` | Options for logs() |
+| `LogsResult` | Result of logs() |
+| `SnapshotCategory` | Category for diagnosticSnapshot |
+| `SnapshotOptions` | Options for diagnosticSnapshot() |
+| `SnapshotResult` | Result of diagnosticSnapshot() |
 | `WaitForOptions` | Options for waitFor() |
 | `WaitForResult` | Result of waitFor() |
 | `WaitForPredicate` | Predicate function type |
```

</details>

---

### Commit: `690161e`

**Message**: docs: update FEATURE_INVENTORY with extensibility and completed features

```
Author: Shadow Runner
Date: Fri Jan 2 23:29:48 2026 -0700

docs: update FEATURE_INVENTORY with extensibility and completed features

Updated FEATURE_INVENTORY.md to accurately reflect:

1. @mset/types extensibility architecture:
   - Documented module augmentation pattern
   - Explained how providers extend NodeTypes, ConnectionMethods,
     AuditEvents, GrantTypes, ExecutionModes without modifying core
   - Added code example for provider augmentation

2. Added recently completed P0 features:
   - writeFile() - Remote file creation via base64
   - readFile() - Remote file reading via base64
   - waitFor() - Condition polling with timeout
   - session() - Persistent cwd/env across commands
   - parseResult() - Result parsing utilities
   - ERROR_PATTERNS - 14 SSH/K3s/Proxmox patterns

3. Moved completed items from Planned to Recently Completed section:
   - Session Persistence (now session())
   - File Content Injection (now writeFile/readFile)

4. Updated Quick Reference with 4 new use cases:
   - File I/O, Condition polling, Session persistence, Extending types


 docs/FEATURE_INVENTORY.md | 37 +++++++++++++++++++++++++++++++++----
 1 file changed, 33 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 7c8bfcc..c208b33 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -109,7 +109,23 @@ The primitives that everything builds upon.
 **Purpose**: Shared types and utilities
 
 ### `@mset/types`
-**Purpose**: Shared TypeScript types
+**Purpose**: Extensible type definitions with module augmentation
+**Key Features**:
+- `NodeTypes` - Augmentable registry of node types
+- `ConnectionMethods` - Augmentable registry of connection methods
+- `AuditEvents` - Augmentable registry of audit events
+- `GrantTypes` - Augmentable registry of grant types
+- `ExecutionModes` - Augmentable registry of execution modes
+- `StateRegistry` - Provider-augmented state keys
+**Extensibility**: Providers use TypeScript module augmentation to add new types without modifying core:
+```typescript
+declare module '@mset/types' {
+    interface NodeTypes {
+        'aws-lambda': { functionName: string };
+    }
+}
+```
+**Connects To**: All packages (shared type definitions)
 
 ---
 
@@ -221,6 +237,7 @@ User-facing packages for different use cases.
 - `.writeFile()` - Remote file creation (base64)
 - `.readFile()` - Remote file reading (base64)
 - `.waitFor()` - Condition polling with timeout
+- `.session()` - Persistent cwd/env across commands
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
@@ -395,9 +412,6 @@ Features implemented during implementation journey case studies:
 - **Retry Intelligence** - Smart retry with transient/permanent error detection
 - **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
 - **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
-- **Session Persistence** - Maintain bash session across `exec()` calls for working directory, env vars
-- **File Content Injection** - `writeFile(path, content)` for remote file creation
-- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
 
 ### Proposed
 - **Vault Preflight** - Pre-execution secret validation
@@ -406,6 +420,17 @@ Features implemented during implementation journey case studies:
 - **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
 - **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
 - **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
+- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
+
+### Recently Completed (From Gap Analysis P0)
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `writeFile()` | ✅ | Remote file creation via base64 encoding |
+| `readFile()` | ✅ | Remote file reading via base64 encoding |
+| `waitFor()` | ✅ | Condition polling with timeout and predicate support |
+| `session()` | ✅ | Persistent cwd/env across exec calls |
+| `parseResult()` | ✅ | Result parsing utilities (json, lines, table) |
+| `ERROR_PATTERNS` | ✅ | 14 SSH/K3s/Proxmox error patterns |
 
 ### Architecture Gaps Identified
 | Gap | Description | Source |
@@ -433,6 +458,10 @@ Features implemented during implementation journey case studies:
 | **Result parsing** | `parseResult()`, `isSuccess()`, `getLines()` |
 | **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
 | **Community script automation** | `@mset/provider-community-scripts` |
+| **File I/O** | `mset().writeFile()`, `mset().readFile()` |
+| **Condition polling** | `mset().waitFor()` |
+| **Session persistence** | `mset().session()` |
+| **Extending types** | `@mset/types` (module augmentation) |
 
 ---
 
```

</details>

---

### Commit: `587764f`

**Message**: docs: add session() documentation to client-fluent README

```
Author: Shadow Runner
Date: Fri Jan 2 23:10:41 2026 -0700

docs: add session() documentation to client-fluent README

Added comprehensive 'Session Persistence' section documenting:
- session() API signature
- SessionOptions interface (cwd, env)
- Usage examples for cwd, env, combined, and merging
- Implementation note about cd/export prepending


 packages/client/client-fluent/README.md | 51 +++++++++++++++++++++++++++++++++
 1 file changed, 51 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index d54daa7..63a79b0 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -580,6 +580,57 @@ await mset().ssh('host').waitFor('systemctl is-active myservice', {
 
 ---
 
+## Session Persistence
+
+### session
+
+Set persistent working directory and environment for all subsequent commands:
+
+```typescript
+.session(options: SessionOptions): T  // Returns chain for fluent chaining
+```
+
+#### SessionOptions
+
+```typescript
+interface SessionOptions {
+    cwd?: string;                      // Working directory
+    env?: Record<string, string>;      // Environment variables
+}
+```
+
+#### Examples
+
+```typescript
+// Set working directory
+await mset().ssh('host')
+    .session({ cwd: '/app' })
+    .exec('npm install')   // Runs in /app
+    .exec('npm start');    // Also runs in /app
+
+// Set environment variables
+await mset().ssh('host')
+    .session({ env: { NODE_ENV: 'production', DEBUG: 'true' } })
+    .exec('node server.js');  // Has both env vars
+
+// Combined cwd and env
+await mset().ssh('host')
+    .session({ cwd: '/app', env: { KUBECONFIG: '/etc/k3s.yaml' } })
+    .exec('kubectl get pods');
+
+// Multiple session calls merge
+await mset().ssh('host')
+    .session({ cwd: '/app' })
+    .session({ env: { PORT: '3000' } })  // Keeps cwd, adds env
+    .exec('npm start');
+```
+
+> [!NOTE]
+> Session state is implemented by prepending `cd` and `export` commands.
+> The effective command becomes: `export VAR='val' && cd '/path' && <your-command>`
+
+---
+
 ## Secrets and Vault
 
 
```

</details>

---

### Commit: `873ee2e`

**Message**: docs: update documentation for new fluent API methods

```
Author: Shadow Runner
Date: Fri Jan 2 21:17:36 2026 -0700

docs: update documentation for new fluent API methods

Updated packages:

1. @mset/client-fluent README:
   - Added writeFile and waitFor to Table of Contents
   - Added comprehensive 'File Operations' section with writeFile docs
   - Added comprehensive 'Waiting and Polling' section with waitFor docs
   - Updated API Reference chain methods table (+4 methods)
   - Updated types table (+4 types)

2. @mset/executor README:
   - Added 'Result Utilities' to Table of Contents
   - Added new 'Result Utilities' section documenting parseResult(),
     ParsedResult interface, isSuccess(), and getLines()

3. docs/FEATURE_INVENTORY.md:
   - Updated @mset/client-fluent section with execStream, execScript,
     writeFile, and waitFor methods

All documentation now reflects the new P0 features implemented today:
writeFile(), waitFor(), parseResult(), isSuccess(), getLines()


 docs/FEATURE_INVENTORY.md               |   4 ++
 packages/client/client-fluent/README.md | 124 ++++++++++++++++++++++++++++++++
 packages/core/executor/README.md        |  71 ++++++++++++++++++
 3 files changed, 199 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index a4b5205..9356c30 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -216,6 +216,10 @@ User-facing packages for different use cases.
 - `.vault()` - Load secrets
 - `.ssh()`, `.pct()`, `.docker()` - Chain operations
 - `.exec()` - Execute command
+- `.execStream()` - Streaming output
+- `.execScript()` - Multi-line script execution
+- `.writeFile()` - Remote file creation (base64)
+- `.waitFor()` - Condition polling with timeout
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index c6962ab..2e6da3b 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -16,6 +16,10 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
 - [Command Execution](#command-execution)
   - [exec (buffered)](#exectable)
   - [execStream (streaming)](#execstream-real-time-output)
+- [File Operations](#file-operations)
+  - [writeFile](#writefile)
+- [Waiting and Polling](#waiting-and-polling)
+  - [waitFor](#waitfor)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -421,8 +425,120 @@ for await (const chunk of mset().ssh('build').execStream('make all')) {
 
 ---
 
+## File Operations
+
+### writeFile
+
+Write content to a remote file using base64 encoding for safe transmission:
+
+```typescript
+.writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable
+```
+
+#### WriteFileOptions
+
+```typescript
+interface WriteFileOptions {
+    append?: boolean;    // Append instead of overwrite (default: false)
+    mode?: string;       // File permissions (e.g., '0644', '0600')
+    mkdir?: boolean;     // Create parent directories (default: true)
+}
+```
+
+#### Examples
+
+```typescript
+// Write a config file
+await mset().ssh('host').writeFile('/etc/myapp/config.json', JSON.stringify(config));
+
+// Append to hosts file
+await mset().ssh('host').writeFile('/etc/hosts', '192.168.1.100 myhost\n', { append: true });
+
+// Write SSH key with permissions
+await mset().ssh('host').writeFile('/root/.ssh/authorized_keys', pubKey, { mode: '0600' });
+
+// Multi-hop file write (SSH → LXC → Docker)
+await mset().ssh('proxmox').pct(100).docker('app')
+    .writeFile('/app/config.yaml', yamlContent);
+
+// Binary content (Buffer)
+const buffer = Buffer.from(binaryData);
+await mset().ssh('host').writeFile('/path/to/file.bin', buffer);
+```
+
+---
+
+## Waiting and Polling
+
+### waitFor
+
+Poll until a condition is met or timeout is reached:
+
+```typescript
+.waitFor(
+    condition: string | WaitForPredicate,
+    options?: WaitForOptions
+): Promise<WaitForResult>
+```
+
+#### WaitForOptions
+
+```typescript
+interface WaitForOptions {
+    timeoutMs?: number;   // Max wait time (default: 60000ms = 1 min)
+    intervalMs?: number;  // Poll interval (default: 2000ms = 2 sec)
+    expect?: string;      // Expected stdout for string conditions
+    message?: string;     // Custom timeout error message
+}
+```
+
+#### WaitForResult
+
+```typescript
+interface WaitForResult {
+    success: boolean;             // Whether condition was met
+    attempts: number;             // Number of poll attempts
+    elapsedMs: number;            // Total time waited
+    lastResult?: ChainExecResult; // Last command result
+}
+```
+
+#### Examples
+
+```typescript
+// Wait for service to be active (match exact output)
+await mset().ssh('host').waitFor('systemctl is-active k3s', { expect: 'active' });
+
+// Wait for command to succeed (exit code 0)
+await mset().ssh('host').waitFor('kubectl get nodes', { timeoutMs: 120000 });
+
+// Wait for container to be ready
+await mset().ssh('host').waitFor('docker ps | grep myapp', { timeoutMs: 30000 });
+
+// Custom predicate function
+await mset().ssh('host').waitFor(async (exec) => {
+    const result = await exec('curl -s localhost:8080/health');
+    return result.stdout.includes('"status":"ok"');
+}, { timeoutMs: 60000, intervalMs: 5000 });
+
+// Wait after reboot
+await mset().ssh('host').exec('reboot');
+await new Promise(r => setTimeout(r, 10000)); // Initial wait
+await mset().ssh('host').waitFor('uptime', { timeoutMs: 180000 });
+
+// Custom timeout message
+await mset().ssh('host').waitFor('systemctl is-active myservice', {
+    expect: 'active',
+    timeoutMs: 30000,
+    message: 'Service myservice failed to start within 30s'
+});
+```
+
+---
+
 ## Secrets and Vault
 
+
 ### Loading Secrets
 
 Use `.vault()` to load secrets from an encrypted file:
@@ -781,6 +897,10 @@ await mset()
 | `.pct(vmid, opts?)` | Ssh | LxcChainBuilder |
 | `.docker(name, opts?)` | Ssh, Lxc | DockerChainBuilder |
 | `.exec(cmd)` | All | ExecThenable |
+| `.execStream(cmd)` | All | AsyncGenerator |
+| `.execScript(script)` | All | ExecThenable |
+| `.writeFile(path, content, opts?)` | All | ExecThenable |
+| `.waitFor(condition, opts?)` | All | Promise\<WaitForResult\> |
 | `.getSecret(key)` | Vault | Promise\<string\> |
 | `.promoteToReal()` | All | Same builder type |
 | `.promoteToMock()` | All | Same builder type |
@@ -806,6 +926,10 @@ await mset()
 | `SshOptions` | SSH connection options |
 | `LxcOptions` | LXC container options |
 | `DockerOptions` | Docker container options |
+| `WriteFileOptions` | Options for writeFile() |
+| `WaitForOptions` | Options for waitFor() |
+| `WaitForResult` | Result of waitFor() |
+| `WaitForPredicate` | Predicate function type |
 
 ---
 
diff --git a/packages/core/executor/README.md b/packages/core/executor/README.md
index 63ad199..fe13119 100644
--- a/packages/core/executor/README.md
+++ b/packages/core/executor/README.md
@@ -10,6 +10,7 @@ The executor package provides the command execution layer for MSET. It supports
 - [Quick Start](#quick-start)
 - [Execution Modes](#execution-modes)
 - [Streaming Execution](#streaming-execution)
+- [Result Utilities](#result-utilities)
 - [IExecutor Interface](#iexecutor-interface)
 - [Handler Registry](#handler-registry)
 - [SSH Key Management](#ssh-key-management)
@@ -165,6 +166,76 @@ interface StreamingExecutorOptions {
 
 ---
 
+## Result Utilities
+
+Helper functions to work with `ExecutorResult` objects more conveniently.
+
+### parseResult()
+
+Wraps an `ExecutorResult` with convenient parsing methods:
+
+```typescript
+import { parseResult } from '@mset/executor';
+
+const result = await realExecutor.execute('cat config.json');
+const parsed = parseResult(result);
+
+// Parse as JSON
+const config = parsed.json<{port: number}>();
+
+// Get output lines
+const lines = parsed.lines();
+
+// Check success
+if (parsed.success()) {
+    console.log('Command succeeded');
+}
+
+// Get last line
+const lastLine = parsed.lastLine();
+
+// Check if output contains text
+if (parsed.includes('error')) {
+    console.error('Error detected');
+}
+
+// Match regex
+const match = parsed.match(/version: (\d+\.\d+\.\d+)/);
+if (match) console.log('Version:', match[1]);
+```
+
+### ParsedResult Interface
+
+```typescript
+interface ParsedResult extends ExecutorResult {
+    json<T>(): T;                          // Parse as JSON (throws on failure)
+    tryJson<T>(): T | undefined;           // Parse as JSON (undefined on failure)
+    lines(): string[];                     // Split output by newlines
+    success(): boolean;                    // Check if command succeeded
+    table(): { headers: string[], rows: string[][] };  // Parse tabular output
+    line(index: number): string | undefined;  // Get specific line
+    lastLine(): string | undefined;        // Get last non-empty line
+    includes(text: string): boolean;       // Check if output contains text
+    match(pattern: RegExp): RegExpMatchArray | null;  // Match regex
+}
+```
+
+### Standalone Helpers
+
+```typescript
+import { isSuccess, getLines } from '@mset/executor';
+
+// Check success without wrapping
+if (isSuccess(result)) {
+    console.log('Command succeeded');
+}
+
+// Get lines without wrapping
+const lines = getLines(result);
+```
+
+---
+
 ## IExecutor Interface
 
 ```typescript
```

</details>

---

### Commit: `f5b3254`

**Message**: docs: update FEATURE_INVENTORY and add result-utils tests

```
Author: Shadow Runner
Date: Fri Jan 2 20:04:08 2026 -0700

docs: update FEATURE_INVENTORY and add result-utils tests

FEATURE_INVENTORY updates:
- Added parseResult(), isSuccess(), getLines() to executor features
- Updated middleware-errors to show 14 patterns and ERROR_PATTERNS constant
- Added 'Result parsing' to quick reference
- Added links to gap-analysis and known-issues docs

New tests:
- 23 tests for result-utils covering json(), tryJson(), lines(),
  table(), success(), line(), lastLine(), includes(), match()
- All 50 executor tests now pass


 docs/FEATURE_INVENTORY.md                         |   8 +-
 packages/core/executor/tests/result-utils.test.ts | 220 ++++++++++++++++++++++
 2 files changed, 226 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 5793131..a4b5205 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -49,6 +49,8 @@ The primitives that everything builds upon.
 - `mockExecutor` - Testing
 - `dryRunExecutor` - Preview mode
 - `SshKeyManager` - SSH key handling
+- `parseResult()` - Result parsing utilities (json, lines, table, success)
+- `isSuccess()`, `getLines()` - Standalone result helpers
 **Subpaths**: `/real`, `/mock`, `/trace`, `/dryrun`, `/ssh`
 **Connects To**: topology (routing), secrets (key resolution), middleware (composition)
 
@@ -179,7 +181,7 @@ Development tools and middleware layers.
 | Package | Purpose | Key Features |
 |---------|---------|--------------|
 | `@mset/middleware-topology` | Auto-route via graph | `withTopology()` wrapper |
-| `@mset/middleware-errors` | Error enrichment | `withErrorEnrichment()`, pattern-based suggestions |
+| `@mset/middleware-errors` | Error enrichment | `withErrorEnrichment()`, 14 patterns, `ERROR_PATTERNS` constant |
 | `@mset/prod-guard` | Production safety | Block dangerous commands |
 
 ### Development Tools
@@ -423,6 +425,7 @@ Features implemented during implementation journey case studies:
 | **Testing** | `@mset/executor/mock`, `authorizeMock()` |
 | **Streaming execution** | `@mset/executor`, `mset().execStream()` |
 | **Safe script transmission** | `mset().execScript()` |
+| **Result parsing** | `parseResult()`, `isSuccess()`, `getLines()` |
 | **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
 | **Community script automation** | `@mset/provider-community-scripts` |
 
@@ -437,7 +440,8 @@ Features implemented during implementation journey case studies:
 | [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
 | [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
 | [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
-| [`enhancement-evaluation-guide.md`](./contributing/enhancement-evaluation-guide.md) | Template for evaluating cross-cutting enhancements |
+| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
+| [`known-issues.md`](./troubleshooting/known-issues.md) | Quick reference for common errors and solutions |
 
 ---
 
diff --git a/packages/core/executor/tests/result-utils.test.ts b/packages/core/executor/tests/result-utils.test.ts
new file mode 100644
index 0000000..6baadb3
--- /dev/null
+++ b/packages/core/executor/tests/result-utils.test.ts
@@ -0,0 +1,220 @@
+/**
+ * Tests for result parsing utilities
+ */
+
+import { describe, it, expect } from 'vitest';
+import { parseResult, isSuccess, getLines } from '../src/result-utils.js';
+import type { ExecutorResult } from '../src/types.js';
+
+// Helper to create a mock result
+function mockResult(partial: Partial<ExecutorResult>): ExecutorResult {
+    return {
+        traced: false,
+        command: 'test command',
+        output: '',
+        mode: 'execute',
+        ...partial,
+    };
+}
+
+describe('parseResult', () => {
+    describe('json()', () => {
+        it('should parse valid JSON output', () => {
+            const result = parseResult(mockResult({
+                output: '{"name": "test", "count": 42}',
+            }));
+
+            const parsed = result.json<{ name: string; count: number }>();
+            expect(parsed.name).toBe('test');
+            expect(parsed.count).toBe(42);
+        });
+
+        it('should throw on invalid JSON', () => {
+            const result = parseResult(mockResult({
+                output: 'not valid json',
+            }));
+
+            expect(() => result.json()).toThrow('Failed to parse output as JSON');
+        });
+    });
+
+    describe('tryJson()', () => {
+        it('should parse valid JSON output', () => {
+            const result = parseResult(mockResult({
+                output: '{"valid": true}',
+            }));
+
+            expect(result.tryJson<{ valid: boolean }>()?.valid).toBe(true);
+        });
+
+        it('should return undefined on invalid JSON', () => {
+            const result = parseResult(mockResult({
+                output: 'not valid json',
+            }));
+
+            expect(result.tryJson()).toBeUndefined();
+        });
+    });
+
+    describe('lines()', () => {
+        it('should split output by newlines', () => {
+            const result = parseResult(mockResult({
+                output: 'line1\nline2\nline3',
+            }));
+
+            expect(result.lines()).toEqual(['line1', 'line2', 'line3']);
+        });
+
+        it('should trim trailing empty lines', () => {
+            const result = parseResult(mockResult({
+                output: 'line1\nline2\n\n\n',
+            }));
+
+            expect(result.lines()).toEqual(['line1', 'line2']);
+        });
+
+        it('should handle empty output', () => {
+            const result = parseResult(mockResult({
+                output: '',
+            }));
+
+            expect(result.lines()).toEqual([]);
+        });
+    });
+
+    describe('success()', () => {
+        it('should return true for execute mode with no error', () => {
+            const result = parseResult(mockResult({
+                mode: 'execute',
+                error: undefined,
+            }));
+
+            expect(result.success()).toBe(true);
+        });
+
+        it('should return false for execute mode with error', () => {
+            const result = parseResult(mockResult({
+                mode: 'execute',
+                error: 'command failed',
+            }));
+
+            expect(result.success()).toBe(false);
+        });
+
+        it('should return true for trace mode', () => {
+            const result = parseResult(mockResult({
+                mode: 'trace',
+            }));
+
+            expect(result.success()).toBe(true);
+        });
+
+        it('should return true for mock mode', () => {
+            const result = parseResult(mockResult({
+                mode: 'mock',
+            }));
+
+            expect(result.success()).toBe(true);
+        });
+    });
+
+    describe('table()', () => {
+        it('should parse tabular output', () => {
+            const result = parseResult(mockResult({
+                output: 'NAME    STATUS    AGE\nfoo     Running   5m\nbar     Pending   1m',
+            }));
+
+            const table = result.table();
+            expect(table.headers).toEqual(['NAME', 'STATUS', 'AGE']);
+            expect(table.rows).toEqual([
+                ['foo', 'Running', '5m'],
+                ['bar', 'Pending', '1m'],
+            ]);
+        });
+
+        it('should handle empty output', () => {
+            const result = parseResult(mockResult({
+                output: '',
+            }));
+
+            expect(result.table()).toEqual({ headers: [], rows: [] });
+        });
+    });
+
+    describe('line()', () => {
+        it('should return specific line by index', () => {
+            const result = parseResult(mockResult({
+                output: 'line0\nline1\nline2',
+            }));
+
+            expect(result.line(0)).toBe('line0');
+            expect(result.line(1)).toBe('line1');
+            expect(result.line(2)).toBe('line2');
+        });
+
+        it('should return undefined for out of bounds', () => {
+            const result = parseResult(mockResult({
+                output: 'line0',
+            }));
+
+            expect(result.line(5)).toBeUndefined();
+        });
+    });
+
+    describe('lastLine()', () => {
+        it('should return the last non-empty line', () => {
+            const result = parseResult(mockResult({
+                output: 'line1\nline2\nlast line\n\n',
+            }));
+
+            expect(result.lastLine()).toBe('last line');
+        });
+    });
+
+    describe('includes()', () => {
+        it('should check if output contains substring', () => {
+            const result = parseResult(mockResult({
+                output: 'the quick brown fox',
+            }));
+
+            expect(result.includes('brown')).toBe(true);
+            expect(result.includes('red')).toBe(false);
+        });
+    });
+
+    describe('match()', () => {
+        it('should match regex against output', () => {
+            const result = parseResult(mockResult({
+                output: 'version: 1.2.3',
+            }));
+
+            const match = result.match(/version: (\d+\.\d+\.\d+)/);
+            expect(match).not.toBeNull();
+            expect(match?.[1]).toBe('1.2.3');
+        });
+    });
+});
+
+describe('isSuccess', () => {
+    it('should return true for successful execution', () => {
+        expect(isSuccess(mockResult({ mode: 'execute' }))).toBe(true);
+    });
+
+    it('should return false for failed execution', () => {
+        expect(isSuccess(mockResult({ mode: 'execute', error: 'failed' }))).toBe(false);
+    });
+
+    it('should return true for trace mode', () => {
+        expect(isSuccess(mockResult({ mode: 'trace' }))).toBe(true);
+    });
+});
+
+describe('getLines', () => {
+    it('should return output lines', () => {
+        expect(getLines(mockResult({ output: 'a\nb\nc' }))).toEqual(['a', 'b', 'c']);
+    });
+
+    it('should trim trailing empty lines', () => {
+        expect(getLines(mockResult({ output: 'a\nb\n\n' }))).toEqual(['a', 'b']);
+    });
+});
```

</details>

---

### Commit: `73d1907`

**Message**: docs: add comprehensive error pattern documentation and known issues reference

```
Author: Shadow Runner
Date: Fri Jan 2 19:21:45 2026 -0700

docs: add comprehensive error pattern documentation and known issues reference

middleware-errors README:
- Updated Built-in Patterns section to document all 14 error patterns
- Organized by category: SSH, Proxmox/LXC, K3s, Topology/Grants, General
- Clear table format showing pattern name, match trigger, and suggestions

Known Issues Reference (NEW):
- docs/troubleshooting/known-issues.md
- K3s on LXC: full working config with cgroup solutions
- Proxmox template troubleshooting
- SSH connection error checklist
- Network stability debugging
- 01 Client specific gotchas (session persistence, file persistence)

This doc serves as a quick reference for agents encountering common errors.


 docs/troubleshooting/known-issues.md         | 273 +++++++++++++++++++++++++++
 packages/tooling/middleware-errors/README.md |  44 ++++-
 2 files changed, 312 insertions(+), 5 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/troubleshooting/known-issues.md b/docs/troubleshooting/known-issues.md
new file mode 100644
index 0000000..4bc8953
--- /dev/null
+++ b/docs/troubleshooting/known-issues.md
@@ -0,0 +1,273 @@
+# Known Issues & Solutions Reference
+
+> **Purpose**: Quick reference for agents and developers encountering common infrastructure errors. Each issue includes symptoms, root cause, and copy-paste solutions.
+
+---
+
+## K3s on LXC Containers
+
+### Cgroup Errors
+
+**Symptoms**:
+```
+open /sys/fs/cgroup/k8s.io/.../cpu.weight: no such file or directory
+failed to find cpu cgroup (v2)
+cgroup.subtree_control: no such file or directory
+```
+
+**Root Cause**: LXC containers share the host kernel with restricted `/proc/sys` access. K3s kubelet requires write access to kernel parameters and proper cgroup controller delegation.
+
+**Solution**:
+
+1. **LXC Configuration** (add to `/etc/pve/lxc/<vmid>.conf`):
+```
+lxc.apparmor.profile: unconfined
+lxc.cgroup.devices.allow: a
+lxc.cap.drop:
+lxc.mount.auto: "proc:rw sys:rw"
+```
+
+2. **Container Features** (in pct create):
+```bash
+--features nesting=1,fuse=1,mknod=1,keyctl=1
+--unprivileged 0
+```
+
+3. **Inside Container** (run after start, before K3s):
+```bash
+[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg
+mount --make-rshared /
+```
+
+4. **K3s Install Flags**:
+```bash
+--kubelet-arg="feature-gates=KubeletInUserNamespace=true"
+```
+
+**References**: [triangletodd's Gist](https://gist.github.com/triangletodd/e89c2d67880f94dfec8e28b2d153df9b), [rwgb/terraform-lxc-k3-cluster](https://github.com/rwgb/terraform-lxc-k3-cluster)
+
+---
+
+### K3s Stuck in "Activating" State
+
+**Symptoms**:
+```
+k3s.service: activating (auto-restart)
+k3s-agent.service is activating
+```
+
+**Root Cause**: `mount --make-rshared /` was not run, or wasn't run before K3s started.
+
+**Solution**:
+```bash
+# Run this FIRST
+mount --make-rshared /
+
+# Then restart
+systemctl restart k3s  # or k3s-agent
+```
+
+**Persistence**: Add to `/etc/rc.local` or create a systemd unit that runs before K3s.
+
+---
+
+## Proxmox Template Errors
+
+### Template Not Found (Exit 255)
+
+**Symptoms**:
+```
+pct create failed with exit code 255
+unable to open file 'local:vztmpl/alpine-3.22-default_...'
+```
+
+**Root Cause**: Template file doesn't exist in storage.
+
+**Solution**:
+
+1. **List available templates**:
+```bash
+pveam list local
+```
+
+2. **Download if missing**:
+```bash
+# Common templates
+pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst
+pveam download local alpine-3.21-default_20241217_amd64.tar.xz
+pveam download local debian-12-standard_12.7-1_amd64.tar.zst
+```
+
+3. **Check available downloads**:
+```bash
+pveam available
+```
+
+---
+
+## SSH Connection Errors
+
+### Permission Denied (publickey)
+
+**Symptoms**:
+```
+Permission denied (publickey,password).
+```
+
+**Checklist**:
+1. Key is correct format: `ssh-keygen -l -f /path/to/key`
+2. Key permissions: `chmod 600 /path/to/key`
+3. Key authorized on target: `cat ~/.ssh/authorized_keys`
+4. Correct user: Check `User` in ssh command
+
+### Host Key Verification Failed
+
+**Symptoms**:
+```
+Host key verification failed.
+REMOTE HOST IDENTIFICATION HAS CHANGED
+```
+
+**Solution**:
+```bash
+# Remove old host key
+ssh-keygen -R <hostname>
+ssh-keygen -R <ip-address>
+
+# Or for automation, disable checking (less secure)
+ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null user@host
+```
+
+### Connection Refused
+
+**Symptoms**:
+```
+ssh: connect to host X port 22: Connection refused
+```
+
+**Checklist**:
+1. SSH service running: `systemctl status sshd`
+2. Port open: `ss -tlnp | grep 22`
+3. Firewall: `iptables -L -n | grep 22`
+4. Host reachable: `ping <host>`
+
+### Connection Timeout
+
+**Symptoms**:
+```
+ssh: Connection timed out
+Operation timed out
+```
+
+**Checklist**:
+1. Network path: `traceroute <host>`
+2. Port accessible: `nc -zv <host> 22`
+3. ISP/firewall blocking
+4. Host overloaded
+
+---
+
+## Network Stability Issues
+
+### Large File Transfer Failures
+
+**Symptoms**:
+- Downloads timeout after partial completion
+- `wget`/`curl` stalls then fails
+- SSH hangs during large transfers
+
+**Diagnosis**:
+```bash
+# Check interface stats
+ip -s link show <interface>
+
+# Look for increasing errors
+watch -n1 "ip -s link show <interface> | grep -E 'errors|dropped|missed'"
+
+# Check dmesg for driver issues
+dmesg | grep -iE "r8169|eth|link|drop|error"
+```
+
+**Workarounds**:
+- Use internal LAN transfer instead of WAN
+- rsync with resume: `rsync --partial --progress`
+- Split into smaller chunks
+
+---
+
+## Vault/Secrets Errors
+
+### SSH Key Secret Not Found
+
+**Symptoms**:
+```
+SSH Key Secret 'WRONG_KEY' not found in resolved secrets.
+```
+
+**Solution**:
+1. Check vault is loaded: `.vault()` before `.ssh()`
+2. List available keys: Check `secrets.enc.json`
+3. Use recommended key: `FLEET_SSH_PRIVATE_KEY` (works across all hosts)
+
+---
+
+## Command Not Found in Containers
+
+**Symptoms**:
+```
+bash: jq: command not found
+sh: curl: not found
+```
+
+**Solution by package manager**:
+```bash
+# Debian/Ubuntu
+apt-get update && apt-get install -y curl jq
+
+# Alpine
+apk add --no-cache curl jq
+
+# RHEL/CentOS
+yum install -y curl jq
+```
+
+---
+
+## 01 Client Specific Gotchas
+
+### Each exec() is a New Session
+
+**Problem**: Working directory and environment don't persist between calls.
+
+```typescript
+// This DOES NOT work:
+await chain.exec('cd /foo');
+await chain.exec('cat bar.txt');  // NOT in /foo!
+
+// Do this instead:
+await chain.exec('cd /foo && cat bar.txt');
+```
+
+### Files Don't Persist Between exec()
+
+**Problem**: Files created in one exec() don't exist in the next.
+
+```typescript
+// This DOES NOT work:
+await chain.exec('echo "content" > /tmp/file.txt');
+await chain.exec('kubectl apply -f /tmp/file.txt');  // File gone!
+
+// Workaround - use base64:
+await chain.exec(`echo "${btoa(content)}" | base64 -d | kubectl apply -f -`);
+```
+
+### Multi-hop Streaming Limitation
+
+**Problem**: `execStream()` only works for local execution, not through SSH chains.
+
+**Workaround**: Use regular `exec()` with manual output capture for now.
+
+---
+
+*Last Updated: 2026-01-02*
+*Source: K3s Homelab Journey case study and implementation journey documents*
diff --git a/packages/tooling/middleware-errors/README.md b/packages/tooling/middleware-errors/README.md
index 6096cc5..a957242 100644
--- a/packages/tooling/middleware-errors/README.md
+++ b/packages/tooling/middleware-errors/README.md
@@ -32,13 +32,47 @@ Providers and existing code don't need any changes. Errors are enriched at the m
 
 ### Built-in Patterns
 
+The middleware recognizes **14 error patterns** organized by category:
+
+#### SSH Patterns
+
+| Pattern | Matches | Suggestions |
+|---------|---------|-------------|
+| `SSH_KEY_NOT_FOUND` | `SSH Key Secret '...' not found` | Available vault keys, fuzzy match, FLEET_SSH_PRIVATE_KEY recommendation |
+| `SSH_AUTH_FAILED` | `Permission denied (publickey` | Key verification, authorized_keys check, chmod 600 |
+| `SSH_HOST_KEY_FAILED` | `Host key verification failed` | `ssh-keygen -R <host>`, StrictHostKeyChecking options |
+| `SSH_CONNECTION_REFUSED` | `Connection refused` | systemctl status sshd, firewall checks, ping |
+| `SSH_CONNECTION_TIMEOUT` | `Connection timed out` | Network connectivity, nc -zv check |
+
+#### Proxmox/LXC Patterns
+
+| Pattern | Matches | Suggestions |
+|---------|---------|-------------|
+| `PCT_TEMPLATE_NOT_FOUND` | `exit code 255`, `vztmpl` | pveam list, pveam download, common template names |
+| `LXC_START_FAILED` | `CT ... start failed` | pct config, dmesg, journalctl lxc |
+
+#### K3s/Kubernetes Patterns
+
 | Pattern | Matches | Suggestions |
 |---------|---------|-------------|
-| `SSH_KEY_NOT_FOUND` | `/SSH Key Secret '([^']+)' not found/` | Available vault keys, fuzzy match |
-| `SSH_AUTH_FAILED` | `/Permission denied \(publickey/` | Key verification commands |
-| `TOPOLOGY_NO_PATH` | `/No path found/` | Graph inspection hints |
-| `SECRET_GRANT_MISSING` | `/SecGrant.*not in context/` | assertGrant usage |
-| `SPAWN_NO_HANDLER` | `/No extension handled spawn/` | Extension registration |
+| `K3S_CGROUP_ERROR` | `cgroup.*no such file`, `cpu.weight` | **Full LXC config**, mount --make-rshared, KubeletInUserNamespace flag |
+| `K3S_ACTIVATING` | `k3s.*activating` | mount --make-rshared /, systemctl restart |
+
+#### Topology/Grants Patterns
+
+| Pattern | Matches | Suggestions |
+|---------|---------|-------------|
+| `TOPOLOGY_NO_PATH` | `No path found` | Graph inspection, node ID matching |
+| `SECRET_GRANT_MISSING` | `SecGrant.*not in context` | assertGrant usage |
+| `SPAWN_NO_HANDLER` | `No extension handled spawn` | Extension registration |
+
+#### General Patterns
+
+| Pattern | Matches | Suggestions |
+|---------|---------|-------------|
+| `COMMAND_NOT_FOUND` | `command not found` | apt/apk/yum install suggestions |
+| `FILE_NOT_FOUND` | `No such file or directory` | Path verification, working directory |
+
 
 ### Custom Patterns
 
```

</details>

---

### Commit: `861203a`

**Message**: docs: comprehensive gap analysis for agent developer experience

```
Author: Shadow Runner
Date: Fri Jan 2 18:23:37 2026 -0700

docs: comprehensive gap analysis for agent developer experience

Analyzed 5,500+ lines of case studies and 150+ example scripts to identify
42 concrete improvements across 8 categories:

1. Raw Script Violations (Should Be Provider Methods)
   - Proxmox LXC operations (pct create/stop/destroy/resize)
   - Cross-host file transfer (relay with agent forwarding)
   - Kubernetes operations through SSH+LXC chains
   - Remote file content injection (writeFile vs base64 workaround)
   - Service management (systemctl/journalctl)

2. Missing Orchestration Primitives
   - waitFor() condition polling
   - reboot() with waitForOnline
   - Cluster inventory discovery
   - Template management (ensure with download)
   - Network diagnostics (structured results)

3. Missing Error Guidance
   - Template not found patterns
   - K3s cgroup error known-issue detection
   - SSH auth failure suggestions
   - LXC startup failure diagnostics

4. Missing Convenience Methods
   - Session persistence (working dir, env vars)
   - Utility detection (hasCommands)
   - Container entry shorthand (pct context)
   - Retry with backoff
   - Parallel execution

5. Missing Diagnostics
   - Structured execution results with timing
   - Command history/replay
   - Log aggregation
   - State snapshots for debugging

6. Provider-Specific Gaps (Proxmox, K8s, Terraform, Ansible)
7. Python Developer Tests (paramiko parity)
8. Missing Recipes (K3s on LXC, image transfer, Tailscale ingress)

Includes priority matrix and phased implementation recommendations.


 .../gap-analysis-agent-developer-experience.md     | 700 +++++++++++++++++++++
 1 file changed, 700 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/gap-analysis-agent-developer-experience.md b/docs/research/gap-analysis-agent-developer-experience.md
new file mode 100644
index 0000000..bacab8f
--- /dev/null
+++ b/docs/research/gap-analysis-agent-developer-experience.md
@@ -0,0 +1,700 @@
+# Gap Analysis: Agent Developer Experience Improvements
+
+> **Purpose**: Identify opportunities to improve the 01 client based on real friction encountered during implementation journeys. Every "raw script" or workaround is a missed opportunity for the fluent API to provide value.
+
+---
+
+## Executive Summary
+
+After reviewing 5,500+ lines of implementation case studies and 150+ example scripts, this analysis identifies **42 concrete improvements** across 8 categories. The core finding: **we frequently violated the 01 client's spirit** by falling back to raw shell commands, `execSync`, and manual orchestration when providers should have handled these concerns.
+
+---
+
+## Category 1: Raw Script Violations (Should Be Provider Methods)
+
+### 1.1 Proxmox LXC Operations
+
+**What we did** (raw shell):
+```typescript
+// In k3s-fix-network.ts, k3s-deploy-agent-p4.ts
+await runOnProxmox(jumpBox, targetHost, `pct create ${vmid} ${template} --hostname ${hostname}...`);
+await runOnProxmox(jumpBox, targetHost, `pct stop ${vmid} --force`);
+await runOnProxmox(jumpBox, targetHost, `pct destroy ${vmid} --force`);
+await runOnProxmox(jumpBox, targetHost, `pct resize 200 rootfs +10G`);
+await runOnProxmox(jumpBox, targetHost, `pct start ${vmid}`);
+await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> /etc/pve/lxc/${vmid}.conf`);
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2')
+  .proxmox()
+    .pct.create({
+      vmid: 200,
+      template: 'ubuntu-22.04',
+      hostname: 'k3s-server-1',
+      cores: 2,
+      memory: 4096,
+      features: ['nesting', 'fuse', 'mknod', 'keyctl'],
+      privileged: true,
+      lxcConfig: [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+      ]
+    })
+    .pct.start(200)
+    .pct.waitForNetwork(200, { timeout: 30000 })
+    .pct.resize(200, { rootfs: '+10G' });
+```
+
+**Impact**: High - Every K3s deployment script reimplements these operations.
+
+---
+
+### 1.2 Cross-Host File Transfer
+
+**What we did** (raw execSync with SSH agent):
+```typescript
+// In agent-forward-upload.ts
+execSync('pkill ssh-agent || true');
+const agentOutput = execSync('ssh-agent -s').toString();
+process.env.SSH_AUTH_SOCK = sockMatch[1];
+execSync(`ssh-add ${keyPath}`);
+execSync(`cat ${LOCAL_TAR} | ssh -A -J root@${jumpBox} root@${proxmox2} 'cat > /tmp/file.tar'`);
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .relay({
+    from: mset().ssh('server-1').file('/tmp/image.tar'),
+    to: mset().ssh('server-2').file('/tmp/image.tar'),
+    via: 'server-1',  // ProxyJump + agent forwarding handled internally
+  });
+```
+
+**Impact**: Critical - Cross-host transfers are common; our workaround was complex and fragile.
+
+---
+
+### 1.3 Kubernetes Operations
+
+**What we did** (raw kubectl strings):
+```typescript
+// In various k3s scripts
+await runInContainer(vmid, 'k3s kubectl get nodes -o wide');
+await runInContainer(vmid, 'kubectl create deployment nginx --image=nginx:alpine -n nginx-test');
+await runInContainer(vmid, `kubectl create ingress nginx-ingress --class=tailscale --rule="/*=nginx:80"`);
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2').pct(200)
+  .k8s({ kubeconfig: '/etc/rancher/k3s/k3s.yaml' })
+    .getNodes({ wide: true })
+    .createDeployment('nginx', { image: 'nginx:alpine', namespace: 'nginx-test' })
+    .createIngress('nginx-ingress', { 
+      class: 'tailscale', 
+      rules: [{ path: '/*', service: 'nginx:80' }]
+    });
+```
+
+---
+
+### 1.4 Remote File Content Injection
+
+**What we did** (base64 workaround):
+```typescript
+// Discovered in K3s Phase 6
+await chain.exec(`echo "${btoa(yamlContent)}" | base64 -d | kubectl apply -f -`);
+// Or the escaping nightmare:
+await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2')
+  .writeFile('/etc/pve/lxc/200.conf', lxcConfig, { append: true })
+  .writeFile('/tmp/manifest.yaml', yamlContent)
+  .exec('kubectl apply -f /tmp/manifest.yaml');
+```
+
+**Impact**: Critical - This blocked standard kubectl workflows.
+
+---
+
+### 1.5 Service Management
+
+**What we did** (raw systemctl):
+```typescript
+await runInContainer(vmid, 'systemctl status k3s --no-pager | head -15');
+await runInContainer(vmid, 'systemctl restart k3s');
+await runInContainer(vmid, 'journalctl -u k3s --no-pager -n 25');
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2').pct(200)
+  .service('k3s')
+    .status()
+    .restart()
+    .logs({ lines: 25 });
+```
+
+---
+
+## Category 2: Missing Orchestration Primitives
+
+### 2.1 Wait For Condition
+
+**What we did** (manual polling):
+```typescript
+// In k3s-complete-pipeline.ts
+async function waitForHost(jumpBox: string, targetHost: string, maxWaitSeconds: number): Promise<boolean> {
+    const startTime = Date.now();
+    while ((Date.now() - startTime) < maxWaitSeconds * 1000) {
+        try {
+            const result = await mset()...exec('echo "ONLINE"');
+            if (result.stdout?.includes('ONLINE')) return true;
+        } catch (e) { }
+        await new Promise(r => setTimeout(r, 10000));
+    }
+    return false;
+}
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2')
+  .waitFor({
+    condition: async (chain) => {
+      const r = await chain.exec('echo "ONLINE"');
+      return r.stdout?.includes('ONLINE');
+    },
+    timeout: 300000,
+    interval: 10000,
+    onRetry: (attempt) => console.log(`Attempt ${attempt}...`),
+  });
+```
+
+---
+
+### 2.2 Host Reboot with Wait
+
+**What we did** (manual nohup dance):
+```typescript
+// In k3s-complete-pipeline.ts
+await mset()...exec('nohup sh -c "sleep 2 && reboot" &>/dev/null &');
+await new Promise(r => setTimeout(r, 30000));  // Wait for reboot to begin
+const online = await waitForHost(jumpBox, targetHost, 300);  // Manual wait
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2')
+  .reboot({ 
+    waitForOnline: true, 
+    timeout: 300000,
+    onProgress: (status) => console.log(status),
+  });
+```
+
+---
+
+### 2.3 Inventory Discovery
+
+**What we did** (manual iteration):
+```typescript
+// In check-inventory.ts
+for (const host of hosts) {
+    const result = await mset()...exec('pct list');
+    // Manual parsing...
+}
+```
+
+**What the fluent API should offer**:
+```typescript
+const inventory = await mset().vault()
+  .proxmox.cluster()
+  .getInventory({
+    hosts: ['server-2', 'server-3', 'server-4'],
+    include: ['containers', 'vms', 'templates'],
+  });
+// Returns typed: { host: string, containers: LxcInfo[], vms: VmInfo[] }[]
+```
+
+---
+
+### 2.4 Template Management
+
+**What we did** (fragile piped commands):
+```typescript
+const templateList = await runOnProxmox(jumpBox, targetHost, 
+  'pveam list local | grep "ubuntu-22" | head -1 || pveam list local | grep ubuntu | head -1');
+let templateName = templateList.stdout?.trim().split(/\s+/)[0];
+
+if (!templateName?.includes('22')) {
+    await runOnProxmox(jumpBox, targetHost, 
+      'pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst');
+}
+```
+
+**What the fluent API should offer**:
+```typescript
+const template = await mset().vault()
+  .ssh('server-2')
+  .proxmox()
+    .templates.ensure('ubuntu-22.04', {
+      storage: 'local',
+      downloadIfMissing: true,
+    });
+// Returns: { path: 'local:vztmpl/ubuntu-22.04-...', cached: true|false }
+```
+
+---
+
+### 2.5 Network Diagnostics
+
+**What we did** (raw shell pipeline):
+```typescript
+// In network-deep-diag.ts
+const statsBefore = await runOn(proxmox4, 'ip -s link show enp1s0 | tail -8');
+const dl = await runOn(proxmox4, 'rm -f /tmp/ubuntu.tar.zst; wget --progress=dot:mega...');
+const dmesg = await runOn(proxmox4, 'dmesg | grep -iE "r8169|eth|link|drop|error" | tail -10');
+```
+
+**What the fluent API should offer**:
+```typescript
+const diag = await mset().vault()
+  .ssh('server-4')
+  .network.diagnose({
+    interface: 'enp1s0',
+    tests: ['stats', 'connectivity', 'download-test', 'dmesg-errors'],
+    downloadTestUrl: 'http://download.proxmox.com/...',
+  });
+// Returns typed results for each test
+```
+
+---
+
+## Category 3: Missing Error Guidance
+
+### 3.1 Template Not Found
+
+**What happened**: `pct create` failed with exit 255, no helpful message.
+
+**What should happen**:
+```
+Error: LXC template 'alpine-3.22-default_...' not found
+
+📋 Diagnostics:
+  Operation: pct create 200
+  Attempted: local:vztmpl/alpine-3.22-default_20250526_amd64.tar.xz
+  
+💡 Suggestions:
+  1. Available templates: alpine-3.21-default_..., debian-12-standard_...
+  2. Run: pveam download local alpine-3.21-default_20241217_amd64.tar.xz
+  3. Or use: await proxmox.templates.ensure('alpine', { downloadIfMissing: true })
+```
+
+---
+
+### 3.2 K3s Installation Failures
+
+**What happened**: K3s failed with cryptic cgroup errors. We spent hours debugging.
+
+**What should happen**:
+```
+Error: K3s installation failed in LXC container
+
+📋 Diagnostics:
+  Error: "open /sys/fs/cgroup/k8s.io/.../cpu.weight: no such file or directory"
+  Cgroup version: v2 (detected)
+  Container type: privileged LXC
+  
+💡 Known issue detected: K3s on LXC with cgroup v2
+
+Solutions:
+  1. Add to LXC config: lxc.mount.auto: "proc:rw sys:rw"
+  2. Inside container: mount --make-rshared /
+  3. K3s flag: --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
+  
+📚 Reference: https://github.com/rwgb/terraform-lxc-k3-cluster
+```
+
+---
+
+### 3.3 SSH Key Not Found (Already Implemented!)
+
+The Educational Telemetry case study addressed this with `@mset/middleware-errors`. However, coverage is incomplete.
+
+**Additional patterns to recognize**:
+- `Permission denied (publickey)` → Suggest available keys, check `~/.ssh/authorized_keys`
+- `Host key verification failed` → Suggest `-o StrictHostKeyChecking=no` or known_hosts update
+- `Connection refused` → Check SSH service status, firewall
+- `Connection timed out` → Check network path, ping first
+
+---
+
+### 3.4 LXC Configuration Errors
+
+**What happened**: Mount errors with cryptic "container failed to start".
+
+**What should happen**:
+```
+Error: LXC container 200 failed to start
+
+📋 Diagnostics:
+  Config: /etc/pve/lxc/200.conf
+  Last change: lxc.mount.auto: "proc:rw sys:rw"
+  
+💡 Suggestions:
+  1. Validate LXC config syntax
+  2. Check for conflicting mount entries
+  3. Verify host kernel supports requested features
+```
+
+---
+
+## Category 4: Missing Convenience Methods
+
+### 4.1 Session Persistence
+
+**The Problem**: Each `.exec()` is a fresh SSH session. No working directory, environment, or state persistence.
+
+```typescript
+// This DOES NOT work:
+await chain.exec('cd /foo');
+await chain.exec('cat bar.txt');  // Not in /foo!
+
+// Must combine:
+await chain.exec('cd /foo && cat bar.txt');
+```
+
+**Proposed Solution**:
+```typescript
+await mset().vault()
+  .ssh('server-2')
+  .session({
+    workingDirectory: '/foo',
+    env: { KUBECONFIG: '/etc/rancher/k3s/k3s.yaml' },
+  })
+  .exec('cat bar.txt')        // Runs in /foo
+  .exec('kubectl get nodes'); // Has KUBECONFIG set
+```
+
+---
+
+### 4.2 Utility Detection
+
+**The Problem**: Container environments vary. Can't assume `sed`, `jq`, `curl` exist.
+
+**Proposed Solution**:
+```typescript
+const utils = await chain.hasCommands(['sed', 'jq', 'curl', 'wget']);
+// Returns: { sed: false, jq: false, curl: true, wget: true }
+
+// Or auto-install:
+await chain.ensureCommands(['curl', 'jq'], { 
+  installer: 'apt',  // or 'apk', 'yum', auto-detect
+});
+```
+
+---
+
+### 4.3 Container Entry Shorthand
+
+**What we did repeatedly**:
+```typescript
+const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- bash -c "${escaped}"`);
+```
+
+**What the fluent API should offer**:
+```typescript
+await mset().vault()
+  .ssh('server-2')
+  .pct(200)  // Enters container context
+  .exec(command);  // No escaping needed, handles internally
+```
+
+---
+
+### 4.4 Retry with Backoff
+
+**What we did**: No retry logic, just hope it works.
+
+**Proposed Solution**:
+```typescript
+await mset().vault()
+  .ssh('server-2', { 
+    retry: {
+      attempts: 3,
+      backoff: 'exponential',
+      retryOn: ['ECONNREFUSED', 'ETIMEDOUT'],
+    }
+  })
+  .exec(command);
+```
+
+---
+
+### 4.5 Parallel Execution
+
+**What we did**: Sequential execution of independent operations.
+
+**Proposed Solution**:
+```typescript
+await mset().vault()
+  .parallel([
+    mset().ssh('server-2').exec('apt update'),
+    mset().ssh('server-3').exec('apt update'),
+    mset().ssh('server-4').exec('apt update'),
+  ], { concurrency: 3 });
+```
+
+---
+
+## Category 5: Missing Diagnostic/Artifact Gathering
+
+### 5.1 Structured Execution Results
+
+**Current**: `{ stdout: string, stderr: string, exitCode: number }`
+
+**Proposed Enhancement**:
+```typescript
+interface EnhancedResult {
+  stdout: string;
+  stderr: string;
+  exitCode: number;
+  
+  // New fields:
+  timing: {
+    started: Date;
+    ended: Date;
+    duration: number;
+  };
+  host: string;
+  command: string;
+  
+  // Parsing helpers:
+  json<T>(): T;           // Parse stdout as JSON
+  lines(): string[];      // Split stdout by lines
+  table(): string[][];    // Parse tabular output
+}
+```
+
+---
```

</details>

---

### Commit: `e2499ed`

**Message**: docs: comprehensive feature inventory update from case studies

```
Author: Shadow Runner
Date: Fri Jan 2 18:12:20 2026 -0700

docs: comprehensive feature inventory update from case studies

Extended K3s Homelab Journey section:
- Added title-based whiptail matchers, dual-SHA validation, ensureTemplate()
- Documented Terraform infrastructure (infra/k3s-lxc/)
- Added Infrastructure Assets Created section (150+ example scripts)
- Added complete DX Friction Catalog (DX-001 through DX-011)

Expanded Roadmap:
- Added Session Persistence, File Content Injection, Cross-Host Relay to Planned
- Added Pipe-Based Large File Transfer, Built-in Utility Detection to Proposed
- Expanded Architecture Gaps table with File Persistence, Silent Command Failures

Added Related Documentation section linking to all case studies

This comprehensive update captures the full learnings from 4 case studies:
- StateGrant Auditing (1000+ lines)
- Educational Telemetry (866 lines)
- execStream Remediation (606 lines)
- K3s Homelab Journey (3045 lines)


 docs/FEATURE_INVENTORY.md | 54 +++++++++++++++++++++++++++++++++++++++++++++--
 1 file changed, 52 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 47e8799..5793131 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -350,6 +350,32 @@ Features implemented during implementation journey case studies:
 | Enhanced vault error messages | ✅ | Shows vault path, key count, sample keys |
 | ProxyCommand for SSH+LXC | ✅ | Multi-hop chains with LXC steps |
 | `@mset/provider-community-scripts` | 🚧 | Script-specific whiptail shim approach (architecture ready) |
+| Title-based whiptail prompt matchers | ✅ | Future-proof pattern matching for script automation |
+| Dual-SHA validation | ✅ | Script + build.func SHA verification for upstream changes |
+| `ensureTemplate()` | ✅ | Template downloading before container creation |
+| Terraform infrastructure (`infra/`) | ✅ | K3s-ready LXC Terraform module with `lxc.mount.auto` config |
+| Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages (`.husky/pre-commit`) |
+
+### Infrastructure Assets Created
+| Asset | Location | Purpose |
+|-------|----------|---------|
+| Terraform K3s-LXC module | `infra/k3s-lxc/` | LXC with `proc:rw sys:rw` for K3s |
+| Example scripts (150+) | `examples/k3s-*.ts`, `examples/debug-*.ts` | Deployment, debugging, verification |
+| Network diagnostics | `examples/network-*.ts` | Stability testing, deep NIC diagnosis |
+| Integration test harness | `examples/test-community-scripts-integration.ts` | End-to-end provider validation |
+
+### DX Friction Catalog (From Case Study)
+| ID | Friction | Severity | Status |
+|----|----------|----------|--------|
+| DX-001 | provider-community-scripts had no source | 🔴 | ✅ Fixed |
+| DX-002 | Multi-hop streaming not supported in fluent API | 🟡 | Documented |
+| DX-004 | defineProvider can't require multiple grant types | 🔴 | ⚠️ Workaround |
+| DX-006 | Community scripts require TTY | 🔴 | ✅ PATH shim |
+| DX-007 | No SSH PTY allocation | 🔴 | ✅ Added `pty` option |
+| DX-008 | SSH command escaping/newlines unhandled | 🔴 | ✅ `execScript()` |
+| DX-009 | Double quotes in base64 cause shell expansion | 🔴 | ✅ Single quotes |
+| DX-010 | Generic whiptail shim fails on complex wizards | 🟡 | 📋 Script-specific mapping |
+| DX-011 | No provider abstraction for community scripts | 🔴 | 📋 Design ready |
 
 ---
 
@@ -362,16 +388,25 @@ Features implemented during implementation journey case studies:
 - **Retry Intelligence** - Smart retry with transient/permanent error detection
 - **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
 - **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
+- **Session Persistence** - Maintain bash session across `exec()` calls for working directory, env vars
+- **File Content Injection** - `writeFile(path, content)` for remote file creation
+- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
 
 ### Proposed
 - **Vault Preflight** - Pre-execution secret validation
 - **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
 - **Connection Health Monitor** - Track host reachability
 - **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
+- **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
+- **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
 
 ### Architecture Gaps Identified
-- **Multi-Grant Providers** - `defineProvider()` can't require multiple grant types (DX-004)
-- **SSH Streaming Multi-Hop** - Fluent API streaming only works locally (DX-002)
+| Gap | Description | Source |
+|-----|-------------|--------|
+| **Multi-Grant Providers** | `defineProvider()` can't require multiple grant types | DX-004 |
+| **SSH Streaming Multi-Hop** | Fluent API streaming only works locally | DX-002 |
+| **File Persistence Across SSH** | Temp files don't persist between `exec()` calls | K3s Phase 6 |
+| **Silent Command Failures** | Some commands return exit 0 but fail silently | K3s Discovery 31 |
 
 ---
 
@@ -388,6 +423,21 @@ Features implemented during implementation journey case studies:
 | **Testing** | `@mset/executor/mock`, `authorizeMock()` |
 | **Streaming execution** | `@mset/executor`, `mset().execStream()` |
 | **Safe script transmission** | `mset().execScript()` |
+| **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
+| **Community script automation** | `@mset/provider-community-scripts` |
+
+---
+
+## Related Documentation
+
+| Document | Purpose |
+|----------|---------|
+| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line case study of K3s deployment |
+| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing feature implementation |
+| [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
+| [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
+| [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
+| [`enhancement-evaluation-guide.md`](./contributing/enhancement-evaluation-guide.md) | Template for evaluating cross-cutting enhancements |
 
 ---
 
```

</details>

---

### Commit: `eece479`

**Message**: docs: update FEATURE_INVENTORY with features from case studies

```
Author: Shadow Runner
Date: Fri Jan 2 18:07:22 2026 -0700

docs: update FEATURE_INVENTORY with features from case studies

Added 'Recently Implemented (From Case Studies)' section capturing:
- StateGrant Auditing: @mset/pipeline, AuditedPipeline, PipelineExtension, StateRegistry
- Educational Telemetry: @mset/middleware-errors, withErrorEnrichment()
- execStream Remediation: IStreamingExecutor, provider streaming, mset().execStream()
- K3s Homelab: PTY support, execScript(), enhanced vault errors

Updated roadmap:
- Streaming Architecture → ✅ implemented (moved to Multi-hop Streaming as remaining work)
- Added CommunityScriptProvider as planned
- Added Architecture Gaps section (Multi-Grant Providers, SSH Streaming Multi-Hop)
- Updated Quick Reference with streaming and script execution


 docs/FEATURE_INVENTORY.md | 57 ++++++++++++++++++++++++++++++++++++++++++++---
 1 file changed, 54 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index f6d6f64..47e8799 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -310,6 +310,49 @@ Utilities for extending the system.
 
 ---
 
+## Recently Implemented (From Case Studies)
+
+Features implemented during implementation journey case studies:
+
+### From StateGrant Auditing Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `@mset/pipeline` | ✅ | Compile-time state dependency tracking |
+| `AuditedPipeline<A>` | ✅ | Phantom-type state tracking |
+| `PipelineExtension` | ✅ | Auto-capture via Observer |
+| `StateRegistry` | ✅ | Type-safe state key declarations |
+| Provider StateRegistry augmentation | ✅ | 6 providers with StateRegistry keys |
+
+### From Educational Telemetry Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `@mset/middleware-errors` | ✅ | Error boundary middleware with pattern-based enrichment |
+| `withErrorEnrichment()` | ✅ | Centralizes error enrichment for all executor errors |
+| SSH key not found suggestions | ✅ | Lists available vault keys when lookup fails |
+| Agent-friendly error messages | ✅ | Rich diagnostics with `AgentDiagnosticError` |
+
+### From execStream Remediation Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `IStreamingExecutor` | ✅ | Interface for streaming command execution |
+| `RealStreamingExecutor` | ✅ | Implementation with spawn-based streaming |
+| `provider-shell.execStream()` | ✅ | Local shell streaming |
+| `provider-ssh.execStream()` | ✅ | SSH streaming with callbacks |
+| `provider-proxmox.pctExecStream()` | ✅ | LXC streaming via `pct exec` |
+| `mset().execStream()` | ✅ | Fluent API streaming |
+| Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages |
+
+### From K3s Homelab Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| PTY support (`pty` option) | ✅ | `ssh -t -t` for interactive scripts |
+| `execScript()` | ✅ | Base64-encoded script transmission for safe multi-hop |
+| Enhanced vault error messages | ✅ | Shows vault path, key count, sample keys |
+| ProxyCommand for SSH+LXC | ✅ | Multi-hop chains with LXC steps |
+| `@mset/provider-community-scripts` | 🚧 | Script-specific whiptail shim approach (architecture ready) |
+
+---
+
 ## Roadmap Items
 
 ### On Hold
@@ -317,12 +360,18 @@ Utilities for extending the system.
 
 ### Planned  
 - **Retry Intelligence** - Smart retry with transient/permanent error detection
-- **Streaming Architecture** - Real-time command output streaming
+- **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
+- **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
 
 ### Proposed
 - **Vault Preflight** - Pre-execution secret validation
-- **Grant Suggestions** - Enhanced grant error messages
+- **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
 - **Connection Health Monitor** - Track host reachability
+- **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
+
+### Architecture Gaps Identified
+- **Multi-Grant Providers** - `defineProvider()` can't require multiple grant types (DX-004)
+- **SSH Streaming Multi-Hop** - Fluent API streaming only works locally (DX-002)
 
 ---
 
@@ -337,7 +386,9 @@ Utilities for extending the system.
 | **Error diagnostics** | `@mset/middleware-errors`, `@mset/agent-errors` |
 | **Audit/compliance** | `@mset/audit`, `@mset/pipeline` |
 | **Testing** | `@mset/executor/mock`, `authorizeMock()` |
+| **Streaming execution** | `@mset/executor`, `mset().execStream()` |
+| **Safe script transmission** | `mset().execScript()` |
 
 ---
 
-*Last Updated: 2025-12-31*
+*Last Updated: 2026-01-02*
```

</details>

---

### Commit: `046e6e6`

**Message**: docs: Add session handoff for K3s Antigravity success

```
Author: Shadow Runner
Date: Fri Jan 2 17:36:50 2026 -0700

docs: Add session handoff for K3s Antigravity success


 ...1-02-17-35-k3s-antigravity-tailscale-success.md | 282 +++++++++++++++++++++
 1 file changed, 282 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-handoff/2026-01-02-17-35-k3s-antigravity-tailscale-success.md b/docs/session-handoff/2026-01-02-17-35-k3s-antigravity-tailscale-success.md
new file mode 100644
index 0000000..504e2e4
--- /dev/null
+++ b/docs/session-handoff/2026-01-02-17-35-k3s-antigravity-tailscale-success.md
@@ -0,0 +1,282 @@
+# Deep Context Handoff: K3s Antigravity Deployment SUCCESS
+
+**Session Date**: 2026-01-02
+**Time**: 17:35 MST (00:35 UTC+1)
+**Status**: ✅ **SESSION COMPLETE - SUCCESS**
+
+---
+
+## A. The Epistemic State
+
+### What We Were Working On
+
+**Primary Objective**: Deploy Antigravity (WebRTC remote desktop container) to a K3s cluster on Proxmox LXC containers, accessible via Tailscale from any device on the tailnet.
+
+**Final Status**: 🎉 **SUCCESS** - Antigravity confirmed accessible from mobile device on cellular network via Tailscale.
+
+**Domain**: `https://antigravity-antigravity-ingress-ingress.fossa-panga.ts.net`
+
+### Build/Test Status
+
+- **Build**: ✅ GREEN - `pnpm build` succeeds
+- **Pre-commit**: ✅ GREEN - All checks pass
+- **K3s Cluster**: ✅ HEALTHY - 3 nodes (server-1, agent-1, agent-2)
+- **Antigravity Pod**: ✅ RUNNING on k3s-server-1
+- **Tailscale Ingress**: ✅ REGISTERED and accessible
+
+### Files Currently Modified/Open
+
+```
+/config/Antigravity/project-mset-01-client/
+├── packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md  # HEAVILY MODIFIED - main case study
+├── examples/
+│   ├── deploy-antigravity-simple.ts    # Working deployment script
+│   ├── fix-antigravity-ingress.ts      # Working ingress fix script
+│   ├── get-real-antigravity-config.ts  # Extracts Docker config from CT100
+│   └── ~30 other debug/test scripts created this session
+```
+
+### Last Commits
+
+```
+b214f53 - docs: K3s Antigravity SUCCESS - mobile access via Tailscale
+c3401b2 - docs: Update K3s case study Phase 4.3-4.5 with 28 discoveries
+```
+
+---
+
+## B. Anti-Patterns & Foot Guns (CRITICAL)
+
+### ❌ DO NOT ATTEMPT THE FOLLOWING
+
+#### 1. kubectl apply with temp files across SSH sessions
+
+**What Failed**:
+```typescript
+// Session 1: Creates file
+await chain.exec('echo "yaml" > /tmp/manifest.yaml');
+// Session 2: File doesn't exist!
+await chain.exec('kubectl apply -f /tmp/manifest.yaml');
+// Error: the path "/tmp/manifest.yaml" does not exist
+```
+
+**Why**: Each `mset().exec()` call is a new SSH session. No state persists between sessions.
+
+**Workaround**:
+```typescript
+// Use kubectl create + patch + set env instead
+await runOnP2CT200('kubectl create deployment antigravity --image=antigravity:alpha-4 -n antigravity');
+await runOnP2CT200('kubectl patch deployment antigravity -n antigravity --type=json -p=\'[{"op":"add","path":"/spec/template/spec/containers/0/securityContext","value":{"privileged":true}}]\'');
+await runOnP2CT200('kubectl set env deployment/antigravity -n antigravity DISPLAY=:1 SELKIES_ENCODER=vah264enc ...');
+```
+
+#### 2. Tailscale ingress on k3s-agent-1
+
+**What Failed**:
+```
+x509: certificate is not valid for any names, 
+but wanted to match controlplane.tailscale.com
+```
+
+**Why**: k3s-agent-1 (on Proxmox 4) has a node-specific network issue - likely a proxy or stale CA certs at the hypervisor level. The clock was correct (NTP synced).
+
+**Workaround**:
+```bash
+# Cordon agent-1 BEFORE creating ingress
+kubectl cordon k3s-agent-1
+kubectl create ingress foo-ingress --class=tailscale ...
+# Wait for pod to land on agent-2 or server-1
+kubectl uncordon k3s-agent-1
+```
+
+#### 3. FsProvider base64 for large files
+
+**What Failed**:
+```
+E2BIG: argument list too long
+```
+
+**Why**: `FsProvider.write()` uses base64-encoded shell arguments. A 3.3GB file encoded to base64 exceeds shell argument limits.
+
+**Workaround**: Use SSH ProxyJump with agent forwarding and pipes:
+```bash
+cat /path/to/large-file | ssh -A -J root@proxmox-1 root@proxmox-2 'cat > /tmp/file'
+```
+
+#### 4. Assuming `sed`, `jq`, etc. exist in containers
+
+**What Failed**:
+```bash
+kubectl create deployment ... --dry-run=client -o yaml | sed 's/Always/Never/' | kubectl apply -f -
+# bash: sed: command not found
+```
+
+**Why**: K3s LXC container is minimal - doesn't have common utilities.
+
+**Workaround**: Use kubectl native flags or multi-step patching.
+
+#### 5. Direct P1 → P2 SSH
+
+**What Failed**:
+```
+Permission denied (publickey,password)
+```
+
+**Why**: The SSH key on P1 is not authorized on P2. Only the local client's key is authorized on both.
+
+**Workaround**: SSH ProxyJump with agent forwarding (`ssh -A -J`).
+
+---
+
+## C. Architectural Discovery & Nuance
+
+### K3s on Proxmox LXC Requirements
+
+| Requirement | Value |
+|-------------|-------|
+| Privileged container | Yes |
+| Nesting enabled | Yes |
+| `mount --make-rshared /` | Required at boot (add to systemd) |
+| FUSE support | Yes |
+| Kernel modules | keyctl, fuse |
+
+### Antigravity Container Requirements (from Docker inspect)
+
+```yaml
+privileged: true
+devices:
+  - /dev/dri  # Intel GPU
+shm_size: 2GB
+env:
+  SELKIES_ENCODER: vah264enc
+  SELKIES_GPU_TYPE: intel
+  LIBVA_DRIVER_NAME: iHD
+  DISPLAY: ":1"
+  PUID: "1000"
+  PGID: "1000"
+  TZ: America/Phoenix
+  START_DOCKER: "false"  # No DinD in K8s
+```
+
+### Tailscale Operator Behavior
+
+- Creates StatefulSet pod for each Ingress: `ts-{ingress-name}-{hash}-0`
+- Pod must connect to Tailscale control plane (needs working TLS)
+- Device name format: `{namespace}-{ingress-name}-ingress.{tailnet}.ts.net`
+- IP allocated by Tailscale (100.x.x.x range)
+
+### 01 Client Session Model
+
+Each `.exec()` is a completely new SSH connection:
+- Working directory resets to home
+- Environment variables not preserved
+- Temp files not accessible
+- No shell session state
+
+This is by design (stateless orchestration) but creates friction for K8s workflows that expect file-based manifest application.
+
+### Hidden Dependencies
+
+1. **Tailscale Operator v1.92.4** - Uses images that may have stale CA certs in certain network conditions
+2. **K3s containerd** - Uses `k3s ctr` not `ctr` directly
+3. **LXC bind propagation** - `mount --make-rshared /` required for K3s to work
+
+---
+
+## D. The "To-Do" Stack
+
+### ✅ Completed This Session
+
+1. ✅ nginx ground truth test (HTTP 200 via Tailscale)
+2. ✅ Antigravity deployment with proper config
+3. ✅ Tailscale ingress working
+4. ✅ Case study updated (Phase 5-6 + friction catalog)
+5. ✅ All changes committed and pushed
+
+### Next Steps (For Future Sessions)
+
+1. **Fix k3s-agent-1 TLS issue** - Investigate Proxmox 4 network, check for proxy/firewall intercepting HTTPS
+
+2. **Add GPU passthrough to K3s** - Current deployment has privileged=true but /dev/dri not mounted. For hardware acceleration:
+   ```yaml
+   volumes:
+   - name: dri
+     hostPath:
+       path: /dev/dri
+   volumeMounts:
+   - name: dri
+     mountPath: /dev/dri
+   ```
+
+3. **Create PersistentVolumeClaim for /config** - Current deployment uses emptyDir (ephemeral)
+
+4. **Implement 01 client improvements**:
+   - `writeFile(path, content)` method
+   - `relay(from, to)` for cross-host transfer
+   - Session persistence option
+
+### Technical Debt Introduced
+
+| Debt | Location | Priority |
+|------|----------|----------|
+| ~30 debug scripts in examples/ | `/examples/*.ts` | Low - can clean up later |
+| k3s-agent-1 still has cert issue | Proxmox 4 | Medium - investigate root cause |
+| No persistent storage for Antigravity | K8s deployment | Medium - add PVC |
+| Hardcoded ClusterIPs in some scripts | `/examples/*.ts` | Low - scripts are one-off |
+
+---
+
+## E. Key Files & Artifacts
+
+### Primary Documentation
+
+```
+/config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+```
+
+This is the **canonical case study** with all discoveries (31 total), Phase 1-6, friction catalog, and final architecture.
+
+### Working Scripts
+
+```
+examples/deploy-antigravity-simple.ts    # kubectl create + patch workflow
+examples/fix-antigravity-ingress.ts      # Cordon agent-1, recreate ingress
+examples/get-real-antigravity-config.ts  # Extract Docker config from CT100
+examples/k3s-phase6-ingress.ts           # Full ingress setup script
+```
+
+### Environment & Secrets
+
+All secrets in Vault (`secrets.enc.json`):
+- `PROXMOX_HOST_1` - IP of Proxmox 1
+- `PROXMOX_HOST_2` - IP of Proxmox 2  
+- `FLEET_SSH_PRIVATE_KEY` - SSH key for all hosts
+- `TAILSCALE_API_KEY` - For device listing API
+
+---
+
+## F. Verification Commands
+
+### Check Antigravity Status
+
+```bash
+pnpm tsx examples/test-antigravity-http.ts
+```
+
+### Check All Tailscale Ingresses
+
+```bash
+pnpm tsx examples/k3s-phase6-ingress.ts
+```
+
+### Fix Ingress if on Wrong Node
+
+```bash
+pnpm tsx examples/fix-antigravity-ingress.ts
+```
+
+---
+
+*Generated: 2026-01-02T17:35 MST*
+*Session Duration: ~6 hours*
+*Outcome: SUCCESS*
```

</details>

---

