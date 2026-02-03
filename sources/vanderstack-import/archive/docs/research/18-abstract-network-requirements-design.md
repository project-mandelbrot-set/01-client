# Network Requirement Type Constraints Design

> **RFC Status**: Draft  
> **Created**: 2026-01-05  
> **Author**: Agent (via nuke-pave remediation journey)

## Core Principle: Abstract Named Networks

Networks are **arbitrary string identifiers**, not hardcoded concepts. The type system tracks which networks hosts belong to without privileging any specific technology.

```typescript
// All of these are valid - no Tailscale bias
requiresNetwork<'tailnet'>()        // Tailscale VPN
requiresNetwork<'docker-bridge'>()  // Docker internal network
requiresNetwork<'k8s-pod'>()        // K8s pod network
requiresNetwork<'vlan-42'>()        // Enterprise VLAN
requiresNetwork<'wireguard-mesh'>() // WireGuard
requiresNetwork<'lan'>()            // Physical LAN
```

## Design Goals

1. **Technology agnostic** - No built-in knowledge of Tailscale, Docker, etc.
2. **User-defined networks** - Operators define their topology's networks
3. **Compile-time validation** - Type errors for unreachable networks
4. **Runtime fallback** - Helpful errors for dynamic cases

---

## Network Emission Pattern

Providers emit network membership when creating edges/nodes:

```typescript
// SSH provider - declares LAN network
ssh('host', { network: 'lan' })

// Tailscale provider - declares tailnet network  
tailscale.up({ network: 'tailnet' })

// Docker provider - declares container network
docker.create({ network: 'my-bridge' })

// K3s provider - declares pod network
k3s.deploy({ network: 'k8s-pod' })
```

## Topology Edge with Network

```typescript
interface TopologyEdge {
    from: string;
    to: string;
    network: string;  // User-defined network name
    cost?: number;    // Optional for routing decisions
}
```

## Type-Level Constraint

```typescript
type HasNetwork<T extends RuntimeTopologyState, N extends string> =
    T['edges'] extends Array<{ network: N }> ? true : false;

// Validates at compile time that path includes network
chain
    .ssh('jump-box', { network: 'lan' })
    .tailscale.up({ network: 'tailnet' })
    .requiresNetwork<'tailnet'>()  // ✓ Compiles
    .exec('tailscale status')

chain
    .ssh('jump-box', { network: 'lan' })
    .requiresNetwork<'tailnet'>()  // ✗ Type error: 'tailnet' not in path
```

## Runtime Assertion

For dynamic cases where types aren't sufficient:

```typescript
assertNetwork(network: string): void {
    const hasNetwork = getEdges(this.topology)
        .some(e => e.network === network);
    
    if (!hasNetwork) {
        throw new TopologyRequirementError(
            `Operation requires '${network}' network.\n` +
            `Current path: ${compactTopology(this.topology)}\n` +
            `Available networks: ${this.getNetworks().join(', ')}`
        );
    }
}
```

---

## Example: Multi-Network Topology

```typescript
const topology = {
    hosts: {
        'jump-box':    { networks: ['lan'] },
        'proxmox-2':   { networks: ['lan', 'tailnet'] },
        'k3s-server':  { networks: ['tailnet', 'k8s-pod'] },
        'nginx-pod':   { networks: ['k8s-pod'] },
    }
};

// Valid: reaches k8s-pod network via tailnet
chain
    .ssh('jump-box', { network: 'lan' })
    .ssh('proxmox-2', { network: 'lan' })
    .tailscale.join({ network: 'tailnet' })
    .k8s.exec('nginx-pod', { network: 'k8s-pod' })
    .requiresNetwork<'k8s-pod'>()  // ✓
```

---

## Implementation Steps

1. Add optional `network?: string` to `SshOptions`, `LxcOptions`, etc.
2. Thread network through topology edge emission
3. Add `requiresNetwork<N>()` to FluentChainBuilder interface
4. Add `assertNetwork()` runtime method
5. Update providers (Tailscale, Docker, K3s) to emit their networks

## Non-Goals

- No hardcoded list of network types
- No special treatment for any VPN product
- No routing/reachability inference (leave to user/operator)

---

## Related Documents

- [Network Topology Reachability Design](./17-network-topology-reachability-design.md)
- [Topology Package README](../../packages/core/topology/README.md)

---

*Status: Design document for future implementation*  
*Principle: Networks are user-defined labels, not product names*
