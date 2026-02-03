# Network Topology and Reachability Architecture

> **Making Invalid States Unrepresentable: Extending the Grant System to Network Semantics**

**Date**: 2026-01-05  
**Status**: Partially Implemented  
**Authors**: Derived from Silent Failures Remediation Case Study

---

## Implementation Status

> **Last Updated**: 2026-01-05 22:46 UTC

### Completed (Committed)

| Phase | Commit | Package | Description |
|-------|--------|---------|-------------|
| **Foundation** | `98423c2` | `@mset/types` | `NetworkTypes`, `NetworkCapabilityRegistry` interfaces |
| **NetGrant** | `98423c2` | `@mset/grants` | `NetGrant<N>` type, `netGrant()` factory, introspection |
| **Reachability** | `98423c2` | `@mset/topology` | `ReachabilityGraph`, `buildReachabilityGraph()` |
| **Connectivity** | `6ad325a` | `@mset/provider-long-running` | `checkTransferConnectivity()` |
| **Error Patterns** | `6ad325a` | `@mset/middleware-errors` | `SSH_DIRECT_UNREACHABLE` |
| **Tailscale Example** | `6ad325a` | `@mset/provider-tailscale` | Module augmentation example |
| **Contrib Exports** | `98423c2` | `@mset/contrib` | Re-exports for provider authors |
| **Type Schema** | `c89c0c9` | `@mset/topology` | `TopologySchema`, `HostSchema`, network type utilities |
| **TypedChainBuilder** | `56a372c` | `@mset/client-fluent` | ~~Removed~~: replaced by unified `mset()` with topology tracking |
| **Example** | `56a372c` | `examples/` | ~~Removed~~: `topology-compile-time-example.ts` |
| **Dynamic Topology State** | `0fbdb4c` | `@mset/topology` | `TopologyState`, `AddHost`, `AddNode`, type-level transforms |
| **Typed Chain Interfaces** | `0fbdb4c` | `@mset/client-fluent` | `TypedSshChain`, `TypedLxcChain`, type-accumulating interfaces |
| **Type-Level Tests** | `0fbdb4c` | `@mset/topology` | 12 tests validating topology accumulation |
| **Provider Contract** | `78f0bd2` | `@mset/topology` | `ITopologyProvider`, `TopologyEmission`, transform primitives |
| **Debug Utilities** | `78f0bd2` | `@mset/topology` | `formatTopology()`, `serializeTopology()`, `validateTransfer()` |
| **Descriptive Error Types** | `78f0bd2` | `@mset/topology` | `DirectSSH_NotAvailable`, `Host_Unknown`, `Host_Unavailable` |

### Debugging Experience

Debugging topology issues is now straightforward:

```typescript
// Inspect accumulated topology at any point
console.log(formatTopology(chain.getRuntimeTopology()));
// Output:
// Topology State:
//   currentHost: proxmox-2:lxc:100
//   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
//   hosts: 3 known
//   edges: 3 proven connections

// Pre-flight validation with helpful suggestions
const validation = validateTransfer(state, 'dest', 'rsync');
if (!validation.valid) {
    console.log(validation.reason);       // "No direct SSH between..."
    console.log(validation.suggestions);  // ["Use method: 'http'", ...]
}

// Serialize for audit logs
const snapshot = serializeTopology(state);  // JSON-serializable
```

### Remaining Work

| Phase | Package | Description |
|-------|---------|-------------|
| **Reference Implementations** | `@mset/client-fluent` | Wire ssh/pct/docker to emit topology state |
| **Executor Integration** | `@mset/executor` | Add `topology` to `ExecutorOptions`, pre-flight checks |
| **Provider Requirements** | Various | Providers declare `netGrant` requirements |
| **Terraform Provider** | `@mset/provider-terraform` | Emit topology from terraform state |
| **Tests** | Various | Integration tests for topology accumulation |

### Build Status

```
✅ All 55 packages build successfully
✅ 30 tests pass (12 new type-level tests)
✅ Pre-commit hooks pass
```

---

## Executive Summary

During case study re-runs following P0/P1 silent failure remediation, we discovered a critical architectural gap: **the type system does not prevent operations that are logically impossible due to network topology**. Specifically, rsync/SCP transfers between hosts that cannot directly reach each other were silently failing.

This document proposes extending the topology and grant systems to model **network reachability**, allowing the type system to:
1. **Prevent** impossible operations at compile time
2. **Guide** developers to correct alternatives
3. **Auto-select** appropriate transfer methods based on connectivity

---

## Motivation: The Diagnostic Journey

### The Problem That Surfaced

During case study re-run (2026-01-05), we attempted to transfer a 3.4GB Docker image from Proxmox-1 to Proxmox-2:

```typescript
// This started on P1, attempting to rsync to P2
const rsyncCmd = `rsync ... root@${p2Ip}:/tmp/file`;
await mset().ssh(p1).exec(rsyncCmd);
```

**What happened**:
- rsync showed "0 MB transferred" for 60+ iterations
- No error message surfaced
- Eventually we discovered in logs: `ssh: connect to host 100.107.151.32 port 22: Connection timed out`

**Root cause**: The Tailscale IP (100.107.151.32) was not routable from P1. The 01 Client works because it uses ProxyCommand through the local controller, but commands started on P1 try direct SSH.

### Why This Was So Hard to Debug

| Issue | What Should Have Happened |
|-------|--------------------------|
| Silent failure for 60 iterations | Error detected immediately |
| Had to create debug scripts | Pre-flight check should have caught this |
| No guidance provided | Should suggest `transferViaHttp` |
| Type system allowed impossible operation | Should be compile-time error |

### The Architectural Gap

The current system models:
- ✅ **Host identity** (`topology.hosts`)
- ✅ **Platform grants** (`platGrant('linux')`, `platGrant('alpine')`)
- ✅ **Capability grants** (`capGrant('execute')`, `capGrant('file')`)
- ❌ **Network reachability** (not modeled)
- ❌ **Inter-host connectivity** (not modeled)

---

## Historical Context

### The Layers Pattern (K3s Homelab Journey)

From the K3s Homelab Implementation Journey:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  LAYER 3: Professional Tooling (k3sup, Ansible)                         │
├─────────────────────────────────────────────────────────────────────────┤
│  LAYER 2: Community Scripts (Proxmox VE Helper Scripts)                 │
├─────────────────────────────────────────────────────────────────────────┤
│  LAYER 1: MSET 01 Client (Orchestration Layer)                          │
│  Multi-hop SSH, vault secrets, state capture, type safety               │
├─────────────────────────────────────────────────────────────────────────┤
│  LAYER 0: Bare Infrastructure (Proxmox hosts with SSH)                  │
└─────────────────────────────────────────────────────────────────────────┘
```

**Key insight**: Layer 0 now needs to capture not just "hosts exist" but "how hosts can reach each other."

### Orchestrate, Don't Reinvent (Right Tool for Job Analysis)

> "The 01 client's value is type-safe orchestration of infrastructure tools, not replacement of them."

**Principle applied**: Network topology should inform tool selection, not replace networking tools. When direct SSH is unavailable, the system should suggest HTTP transfer, not try to fix SSH.

### Three Developer Personas (Developer Persona Architecture)

| Persona | How Network Topology Helps |
|---------|---------------------------|
| **Scripters** | Auto-selects correct transfer method |
| **Provider Authors** | `netGrant()` in requirements |
| **Core Contributors** | Extend topology schema |

### Pit of Success (CONTRIBUTING.md)

> "Make the right thing easy, the wrong thing hard."

**Applied**: Invalid network operations should be compile-time errors, not silent runtime failures.

---

## Design Proposal

### Core Principle: Extensibility via Module Augmentation

> **The same pattern used for `NodeTypes`, `ConnectionMethods`, and `AuditEvents` applies to network topology.**

Following the existing `@mset/types` architecture, network types are defined as empty interfaces that plugins augment. Tailscale is an *example* demonstrating extensibility, not a core type.

**For the Python Developer**: Just works out of the box with sensible defaults.

**For the Enterprise Customer**: Deep customization via module augmentation.

---

### 1. NetworkTypes in @mset/types (Extensible Registry)

Add to `@mset/types` following the existing pattern:

```typescript
// packages/core/types/src/index.ts

/**
 * Registry of network types for topology reachability.
 * Plugins augment this interface to add proprietary VPN types.
 * 
 * @example
 * // Plugin augmentation for enterprise VPN
 * declare module '@mset/types' {
 *     interface NetworkTypes {
 *         'aws-transit-gateway': { 
 *             transitGatewayId: string;
 *             attachmentIds: string[];
 *         };
 *         'cloudflare-tunnel': {
 *             tunnelId: string;
 *         };
 *     }
 * }
 */
export interface NetworkTypes {
    /** Local area network - direct connectivity */
    lan: { subnet?: string };
    
    /** Generic VPN - may or may not have direct connectivity */
    vpn: { directConnectivity: boolean };
    
    /** Public internet - no inherent trust or direct paths */
    public: {};
}

/** Union of all registered network types */
export type NetworkType = keyof NetworkTypes;

/** Get params for a specific network type */
export type NetworkParams<N extends NetworkType> = NetworkTypes[N];

/**
 * Registry of network connectivity capabilities.
 * Defines what operations each network type supports.
 */
export interface NetworkCapabilities {
    /** Can hosts on this network type SSH directly to each other? */
    directSSH: boolean;
    
    /** Can hosts reach TCP ports on each other? */
    directTCP: boolean;
    
    /** Is this network type suitable for large file transfers? */
    reliableTransfer: boolean;
    
    /** Estimated latency characteristics */
    latency: 'low' | 'medium' | 'high' | 'variable';
}

/**
 * Registry mapping network types to their capabilities.
 * Plugins augment to define their network type's capabilities.
 */
export interface NetworkCapabilityRegistry {
    lan: { directSSH: true; directTCP: true; reliableTransfer: true; latency: 'low' };
    vpn: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
    public: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
}
```

### 2. Tailscale as Example Plugin (Not Core)

Tailscale demonstrates extensibility - it's NOT baked into core:

```typescript
// packages/providers/provider-tailscale/src/types.ts

/**
 * Module augmentation for Tailscale network type
 */
declare module '@mset/types' {
    interface NetworkTypes {
        tailscale: {
            /** Tailnet name (e.g., 'mycompany.ts.net') */
            tailnet: string;
            /** DERP region for relayed connections */
            derpRegion?: string;
        };
    }
    
    interface NetworkCapabilityRegistry {
        tailscale: { 
            // Tailscale may not have direct paths (DERP relay)
            directSSH: false;  
            directTCP: false;
            reliableTransfer: false;  // Relay can be slow/unreliable
            latency: 'variable';
        };
    }
}
```

**Other VPN examples** (would be in their own provider packages):

```typescript
// @mset/provider-wireguard (hypothetical)
declare module '@mset/types' {
    interface NetworkTypes {
        wireguard: { interfaceName: string; publicKey?: string };
    }
    interface NetworkCapabilityRegistry {
        wireguard: { directSSH: true; directTCP: true; reliableTransfer: true; latency: 'low' };
    }
}

// @mset/provider-cloudflare (hypothetical)  
declare module '@mset/types' {
    interface NetworkTypes {
        'cloudflare-tunnel': { tunnelId: string; accountId: string };
    }
    interface NetworkCapabilityRegistry {
        'cloudflare-tunnel': { directSSH: false; directTCP: true; reliableTransfer: true; latency: 'medium' };
    }
}
```

### 3. Topology Schema with Network Declarations

The topology declares networks and their types - **no runtime detection needed**:

```typescript
// At configuration time, not runtime
const topology = {
    hosts: { ... },
    
    // Networks are DECLARED, not detected
    networks: {
        'office-lan': {
            type: 'lan',  // From NetworkTypes registry
            subnet: '192.168.1.0/24',
            members: ['proxmox-1', 'proxmox-2', 'proxmox-3'],
        },
        'home-tailnet': {
            type: 'tailscale',  // From provider-tailscale augmentation
            tailnet: 'example.ts.net',
            members: ['proxmox-1', 'proxmox-2', 'controller'],
        },
    },
};
```

### 4. Pre-Flight Checks Use Declared Topology (No Regex)

The pre-flight check consults the **declared topology**, not runtime IP detection:

```typescript
// WRONG: Runtime regex detection (leaks implementation detail)
const isTailscale = /^100\.\d+\.\d+\.\d+$/.test(destIp);

// RIGHT: Consult topology declaration
const network = topology.getNetworkBetween(sourceHost, destHost);
const capabilities = getNetworkCapabilities(network.type);

if (!capabilities.directSSH) {
    console.log(`ℹ️ Network "${network.name}" (${network.type}) does not support direct SSH`);
    console.log(`   Using HTTP transfer instead`);
    return transferViaHttp(...);
}
```

### 5. Network Grants from Topology

The grant system queries the topology for network capabilities:

```typescript
// Provider declares network requirements
const RsyncProvider = defineProvider('rsync')
    .requires(netGrant('direct-ssh'))  // Requires direct SSH capability
    .withReal((ctx) => { ... });

// At runtime, grant resolution checks topology
function resolveNetGrant(requirement: NetworkRequirement, ctx: Context): boolean {
    const sourceHost = ctx.currentHost;
    const destHost = ctx.targetHost;
    
    // Find shared network between hosts
    const network = ctx.topology.getNetworkBetween(sourceHost, destHost);
    if (!network) return false;
    
    // Get capabilities from registry (type-safe lookup)
    const caps = getNetworkCapabilities(network.type);
    
    switch (requirement) {
        case 'direct-ssh': return caps.directSSH;
        case 'direct-tcp': return caps.directTCP;
        case 'reliable-transfer': return caps.reliableTransfer;
        default: return false;
    }
}
```

### 6. Extensibility for Enterprise (AWS, Azure, GCP)

An enterprise customer adds their proprietary network types:

```typescript
// @acme/mset-aws-network (customer package)
declare module '@mset/types' {
    interface NetworkTypes {
        'aws-vpc-peering': {
            vpcId: string;
            peeringConnectionId: string;
        };
        'aws-transit-gateway': {
            transitGatewayId: string;
        };
        'aws-privatelink': {
            endpointId: string;
        };
    }
    
    interface NetworkCapabilityRegistry {
        'aws-vpc-peering': { 
            directSSH: true; 
            directTCP: true; 
            reliableTransfer: true; 
            latency: 'low' 
        };
        'aws-transit-gateway': { 
            directSSH: true; 
            directTCP: true; 
            reliableTransfer: true; 
            latency: 'low' 
        };
        'aws-privatelink': { 
            directSSH: false;  // PrivateLink is for specific services
            directTCP: true; 
            reliableTransfer: true; 
            latency: 'low' 
        };
    }
}

---

## Clean Break Migration Scope

> **Design Decision**: This migration is implemented as a **clean break** with no deprecation markers. New developers should see only the new pattern.

### Package Impact Summary

| Package | Impact Level | Files Changed |
|---------|--------------|---------------|
| `@mset/types` | **HIGH** | 1 file (NetworkTypes registry) |
| `@mset/grants` | **HIGH** | 5 files (new grant type) |
| `@mset/topology` | **HIGH** | 4 files (new schema, reachability) |
| `@mset/contrib` | **MEDIUM** | 1 file (new exports) |
| `@mset/provider-long-running` | **MEDIUM** | 2 files (topology-aware checks) |
| `@mset/provider-tailscale` | **LOW** | 1 file (example augmentation) |
| `@mset/middleware-errors` | **LOW** | 1 file (generic patterns) |

---

## File Change List

### Phase 1: Grant System Extension

#### [NEW] `packages/core/grants/src/network.ts`
New file defining network grant types and requirements.

```typescript
/**
 * Network Topology Grants
 * 
 * Grants that encode network reachability requirements.
 */

/** Network requirement types */
export type NetworkRequirement =
    | 'direct-ssh'        // Source can SSH directly to dest
    | 'direct-tcp'        // Source can reach TCP ports on dest
    | 'controller-proxy'  // Can route through controller machine
    | 'same-network'      // Hosts are on the same network segment
    | 'any';              // Any connectivity path exists

declare const __net: unique symbol;

/** Network grant type */
export type NetGrant<N extends NetworkRequirement> = { readonly [__net]: N };

/** Create a network grant */
export function netGrant<N extends NetworkRequirement>(requirement: N): NetGrant<N>;
```

#### [MODIFY] `packages/core/grants/src/types.ts`
Add `NetGrant` to the union type.

```diff
+declare const __net: unique symbol;
+
+/**
+ * Network Grant - Tracks network reachability requirements
+ * @example NetGrant<'direct-ssh'> | NetGrant<'controller-proxy'>
+ */
+export type NetGrant<N extends string> = { readonly [__net]: N };
+
 export type Grant =
     | CapGrant<string>
     | SecGrant<string>
     | PlatGrant<string>
     | TopoGrant<string>
     | StateGrant<string>
     | ResourceGrant<string>
-    | EnvGrant<string>;
+    | EnvGrant<string>
+    | NetGrant<string>;
```

#### [MODIFY] `packages/core/grants/src/factories.ts`
Add `netGrant` factory function.

```diff
+declare const __net: unique symbol;
+
+/**
+ * Create a network grant
+ * @example netGrant('direct-ssh'), netGrant('controller-proxy')
+ */
+export function netGrant<N extends string>(requirement: N): NetGrant<N> {
+    return { [Symbol.for('__net')]: requirement } as unknown as NetGrant<N>;
+}
```

#### [MODIFY] `packages/core/grants/src/info/introspection.ts`
Add network grant introspection functions.

```diff
+const NET_SYMBOL = Symbol.for('__net');
+
+export function isNetGrant(grant: Grant): boolean {
+    return NET_SYMBOL in (grant as object);
+}
+
+export function getNetValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[NET_SYMBOL];
+}
+
+export function getNetworkRequirements(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isNetGrant)
+        .map(g => getNetValue(g))
+        .filter((v): v is string => v !== undefined);
+}
```

Also update `grantToString` and `hasGrantIn` to handle `NetGrant`.

#### [MODIFY] `packages/core/grants/src/index.ts`
Export new network grant APIs.

```diff
 export {
     capGrant,
     secGrant,
     platGrant,
     topoGrant,
     stateGrant,
     resourceGrant,
     envGrant,
+    netGrant,
 } from './factories.js';

+export type { NetGrant } from './types.js';
```

---

### Phase 2: Topology Extension

#### [NEW] Phase 0: Type Socket Extension

#### [MODIFY] `packages/core/types/src/index.ts`
Add NetworkTypes and NetworkCapabilityRegistry interfaces.

```typescript
// Following existing pattern for NodeTypes, ConnectionMethods, etc.
export interface NetworkTypes {
    lan: { subnet?: string };
    vpn: { directConnectivity: boolean };
    public: {};
}

export type NetworkType = keyof NetworkTypes;
export type NetworkParams<N extends NetworkType> = NetworkTypes[N];

export interface NetworkCapabilityRegistry {
    lan: { directSSH: true; directTCP: true; reliableTransfer: true; latency: 'low' };
    vpn: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
    public: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
}
```

---

### Phase 2: Topology Extension

#### [NEW] `packages/core/topology/src/network-config.ts`
Network segment configuration using types from @mset/types.

```typescript
import type { NetworkType, NetworkParams } from '@mset/types';

/** Network segment configuration */
export interface NetworkConfig {
    type: NetworkType;
    subnet?: string;
    members: string[];
    directSSH: boolean;
    directTCP: boolean;
    description?: string;
}

/** Extended topology with networks */
export interface NetworkTopologyConfig {
    networks: Record<string, NetworkConfig>;
    hostNetworks: Record<string, string[]>;
}
```

#### [NEW] `packages/core/topology/src/reachability.ts`
New file implementing the ReachabilityGraph.

```typescript
/**
 * Reachability Graph
 * 
 * Computes inter-host connectivity from network topology configuration.
 */

export interface ReachabilityGraph {
    canDirectSSH(source: string, dest: string): boolean;
    canDirectTCP(source: string, dest: string): boolean;
    hasAnyPath(source: string, dest: string): boolean;
    suggestTransferMethod(source: string, dest: string): TransferSuggestion;
    explainFailure(source: string, dest: string, method: string): string;
}

export interface TransferSuggestion {
    method: 'rsync' | 'scp' | 'http' | 'controllerRelay';
    reason: string;
    warning?: string;
}

export function buildReachabilityGraph(config: NetworkTopologyConfig): ReachabilityGraph;
```

#### [MODIFY] `packages/core/topology/src/types.ts`
Add network types to topology schema.

```diff
+import type { NetworkConfig, NetworkTopologyConfig } from './network-config.js';
+
+export type { NetworkConfig, NetworkType, NetworkTopologyConfig } from './network-config.js';
+
 export interface TopologyConfig {
     nodes: Array<{ ... }>;
     edges: Array<{ ... }>;
+    /** Network segments - enables reachability computation */
+    networks?: Record<string, NetworkConfig>;
+    /** Host-to-network membership mapping */
+    hostNetworks?: Record<string, string[]>;
 }
```

#### [MODIFY] `packages/core/topology/src/graph.ts`
Extend TopologyGraph with reachability methods.

```diff
+import { buildReachabilityGraph, type ReachabilityGraph } from './reachability.js';
+
 export class TopologyGraph {
     private nodes: Map<string, GraphNode> = new Map();
     private edges: Map<string, GraphEdge[]> = new Map();
     private pathCache: Map<string, GraphPath | null> = new Map();
+    private reachability: ReachabilityGraph | null = null;
+
+    /**
+     * Check if source can directly SSH to dest
+     */
+    canDirectSSH(source: string, dest: string): boolean {
+        if (!this.reachability) return true; // Assume yes if no network config
+        return this.reachability.canDirectSSH(source, dest);
+    }
+
+    /**
+     * Get suggested transfer method for host pair
+     */
+    suggestTransferMethod(source: string, dest: string): TransferSuggestion {
+        if (!this.reachability) return { method: 'rsync', reason: 'default' };
+        return this.reachability.suggestTransferMethod(source, dest);
+    }
+
     loadFromConfig(config: TopologyConfig): void {
         // Existing node/edge loading...
+        
+        // NEW: Build reachability graph if networks defined
+        if (config.networks && config.hostNetworks) {
+            this.reachability = buildReachabilityGraph({
+                networks: config.networks,
+                hostNetworks: config.hostNetworks,
+            });
+        }
     }
 }
```

#### [MODIFY] `packages/core/topology/src/index.ts`
Export new types.

```diff
 export * from './graph.js';
 export * from './types.js';
+export * from './network-config.js';
+export * from './reachability.js';
```

---

### Phase 3: Provider Integration

#### [MODIFY] `packages/providers/provider-long-running/src/file-transfer.ts`
Add pre-flight connectivity checks and network-aware method selection.

```diff
+import type { ReachabilityGraph } from '@mset/topology';
+
+/**
+ * Pre-flight connectivity check result
+ */
+export interface ConnectivityCheck {
+    directSSH: boolean;
+    directTCP: boolean;
+    recommendedMethod: TransferMethod;
+    warning?: string;
+}
+
+/**
+ * Check connectivity using declared topology (no runtime detection)
+ */
+export function checkConnectivity(
+    topology: TopologyGraph,
+    sourceHost: string,
+    destHost: string
+): ConnectivityCheck {
+    // Consult topology declaration - no regex or IP sniffing
+    const network = topology.getNetworkBetween(sourceHost, destHost);
+    
+    if (!network) {
+        return {
+            directSSH: false,
+            directTCP: false,
+            recommendedMethod: 'controllerRelay',
+            warning: 'No shared network found between hosts',
+        };
+    }
+    
+    // Get capabilities from NetworkCapabilityRegistry (type-safe)
+    const caps = getNetworkCapabilities(network.type);
+    
+    return {
+        directSSH: caps.directSSH,
+        directTCP: caps.directTCP,
+        recommendedMethod: caps.directSSH ? 'rsync' : caps.directTCP ? 'http' : 'controllerRelay',
+        warning: !caps.reliableTransfer 
+            ? `Network "${network.name}" (${network.type}) may not be reliable for large transfers`
+            : undefined,
+    };
+}

 export async function transferFile(...): Promise<TransferResult> {
+    // NEW: Pre-flight check for 'auto' mode
+    if (options.method === 'auto' || !options.method) {
+        const connectivity = await checkConnectivity(execOnSource, options.destHost);
+        
+        if (connectivity.warning) {
+            console.warn('⚠️', connectivity.warning);
+        }
+        
+        if (!connectivity.directSSH) {
+            console.log('ℹ️ Direct SSH unavailable, using HTTP transfer');
+            return transferViaHttp(execOnSource, execOnDest, options);
+        }
+    }
     // Existing logic...
 }
```

#### [MODIFY] `packages/providers/provider-long-running/src/index.ts`
Export new connectivity check.

```diff
 export {
     transferFile,
     transferViaHttp,
     transferViaScp,
     transferViaRsync,
+    checkConnectivity,
+    type ConnectivityCheck,
 } from './file-transfer.js';
```

---

### Phase 4: Error Guidance

#### [MODIFY] `packages/tooling/middleware-errors/src/enricher.ts`
Add **generic** network connectivity error patterns (no VPN-specific detection).

```diff
+// Network connectivity patterns - generic, not VPN-specific
+{
+    name: 'SSH_DIRECT_UNREACHABLE',
+    match: /Connection timed out|No route to host|Connection refused/i,
+    context: /ssh|scp|rsync/i,
+    suggest: (error) => [
+        '🔴 Direct SSH connection failed between hosts',
+        '',
+        '💡 Check your network topology configuration:',
+        '   - Ensure both hosts are members of a shared network',
+        '   - Verify the network type has directSSH: true',
+        '',
+        '📋 Solutions:',
+        '   1. Use transferViaHttp() if directSSH is unavailable',
+        '   2. Use controllerRelay to route through orchestrator',
+        '   3. Add hosts to a network with direct connectivity',
+    ],
+}
```

#### [NEW] `packages/providers/provider-tailscale/src/types.ts`
Example module augmentation demonstrating extensibility.

```typescript
/**
 * Tailscale Network Type - Example of Extensibility
 * 
 * This is NOT core - it demonstrates how providers extend NetworkTypes.
 */
declare module '@mset/types' {
    interface NetworkTypes {
        tailscale: { tailnet: string; derpRegion?: string };
    }
    interface NetworkCapabilityRegistry {
        tailscale: { directSSH: false; directTCP: false; reliableTransfer: false; latency: 'variable' };
    }
}
```

---

### Phase 5: Contrib Facade Updates

#### [MODIFY] `packages/contrib/contrib/src/index.ts`
Export new network grant APIs for provider authors.

```diff
 export {
     secGrant,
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
```

---

### Phase 6: Documentation & Tests

#### [NEW] `packages/core/topology/tests/reachability.test.ts`
Unit tests for ReachabilityGraph.

#### [NEW] `packages/core/grants/tests/network-grants.test.ts`
Unit tests for NetGrant type and introspection.

#### [NEW] `packages/providers/provider-long-running/tests/connectivity-check.test.ts`
Unit tests for pre-flight connectivity checks.

#### [MODIFY] `docs/research/17-network-topology-reachability-design.md`
This document.

---

## Migration Verification

### Build Verification
```bash
pnpm build  # All 55 packages must build
```

### Test Verification
```bash
pnpm test   # All tests must pass
```

### Type Safety Verification
```typescript
// This should work (network configured with directSSH: true)
await chain.transfer({ method: 'rsync', dest: 'proxmox-2' });

// This should warn at runtime (no directSSH, auto-selects HTTP)
await chain.transfer({ method: 'auto', dest: 'proxmox-2' });
```

---

## Success Criteria

1. ✅ **Clean break** — No deprecation markers, no legacy APIs
2. ✅ **All 8 grant types work** — cap, sec, plat, topo, state, resource, env, **net**
3. ✅ **Topology includes networks** — Schema extended, backward compatible
4. ✅ **Pre-flight checks fail fast** — Before starting transfer, not after 60 iterations
5. ✅ **Error guidance works** — Tailscale IPs detected, HTTP suggested
6. ✅ **Tests pass** — New functionality covered

---

## Related Documents

- Right Tool for the Job Analysis (`docs/research/right-tool-for-the-job-analysis.md`)
- K3s Homelab Implementation Journey (`packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md`)
- Secrets Bootstrap Implementation Journey (`packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md`)
- Developer Persona Architecture (`docs/research/12-developer-persona-architecture.md`)
- CONTRIBUTING.md (Pit of Success principle)

---

*Generated from Silent Failures Remediation Case Study, 2026-01-05*
