# mset.config.ts Convention

This document describes the recommended pattern for configuring MSET in your project using a `mset.config.ts` file.

## Quick Start

Create a `mset.config.ts` file in your project root:

```typescript
// mset.config.ts
import { configure, profile } from '@mset/client-fluent';
import { TransferProvider } from '@mset/provider-transfer';
import { DeploymentProvider } from '@mset/provider-deployment';
import type { HomeTopology } from './types/topology';

export const mset = configure({
    extends: profile.power,
    topology: {} as HomeTopology,
    providers: [TransferProvider, DeploymentProvider],
});

// Re-export for usage
export { mset };
```

## Usage

```typescript
// scripts/deploy.ts
import { mset } from '../mset.config';

await mset().profile
    .use(...mset().providers)
    .ssh('proxmox-1')           // ✓ Validated against HomeTopology
    .relay(...)                  // ✓ Available from TransferProvider
    .deploy(...)                 // ✓ Available from DeploymentProvider
    .exec('systemctl restart');
```

## Profile Selection Guide

| Profile | Use Case | Default Mode | Providers |
|---------|----------|--------------|-----------|
| `minimal` | Full control | `trace` | None (you wire them) |
| `debug` | Troubleshooting | `trace` | Diagnostics, System, Network |
| `power` | Scripting | `trace` | Transfer, Deployment, FS, Shell, System |
| `enterprise` | Production | `real` | All + Audit |
| `test` | CI/CD | `mock` | None |

## Topology Type Safety

Define your infrastructure topology for compile-time host validation:

```typescript
// types/topology.ts
import type { TopologySchema } from '@mset/topology';

export interface HomeTopology extends TopologySchema {
    hosts: {
        'proxmox-1': { networks: readonly ['home-tailnet'] };
        'proxmox-2': { networks: readonly ['home-tailnet'] };
        'k3s-server': { networks: readonly ['home-tailnet'] };
    };
    networks: {
        'home-tailnet': { type: 'tailscale' };
    };
}
```

Then pass to configure:

```typescript
export const mset = configure({
    topology: {} as HomeTopology,
    // ...
});

// Type-safe usage
mset().profile.ssh('proxmox-1');  // ✓ Valid
mset().profile.ssh('unknown');     // ✗ Type error!
```

## Environment Variables

Override configuration at runtime:

- `MSET_MODE` - Override execution mode (`trace`, `real`, `mock`)

```bash
# Force trace mode in production (for debugging)
MSET_MODE=trace node scripts/deploy.js
```

## Recommended Directory Structure

```
my-project/
├── mset.config.ts          # Project configuration
├── types/
│   └── topology.ts         # Infrastructure topology
├── scripts/
│   ├── deploy.ts           # Deployment scripts
│   └── diagnose.ts         # Diagnostic scripts
└── runbooks/
    └── k3s-setup.ts        # Infrastructure runbooks
```
