# Pipeline Auditing: Enterprise Guide

> **Compile-time state dependency tracking for compliance and developer safety**

This guide covers the State Auditing Pipeline feature for enterprise deployments requiring audit trails, dependency tracking, and compliance reporting.

---

## Table of Contents

- [Executive Summary](#executive-summary)
- [Quick Start](#quick-start)
- [Core Concepts](#core-concepts)
- [Automatic vs Explicit Capture](#automatic-vs-explicit-capture)
- [Audit Trail Export](#audit-trail-export)
- [Dependency Graph Generation](#dependency-graph-generation)
- [Compliance Integration](#compliance-integration)
- [Provider Integration (Opt-In)](#provider-integration-opt-in)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## Executive Summary

### What is the Audited Pipeline?

The `AuditedPipeline<A>` is a TypeScript class that provides:

1. **Compile-time safety**: Cannot access values that haven't been set
2. **Automatic audit trail**: All state changes logged with timestamps
3. **Dependency graphs**: Know exactly which component produced which value
4. **Compliance export**: JSON format for SOC2, HIPAA, and other standards

### Why Enterprise Needs This

| Requirement | How Pipeline Addresses It |
|-------------|---------------------------|
| **Audit Trail** | Every `set()` and `get()` logged with timestamps |
| **Data Lineage** | Dependency graph shows producer→consumer |
| **Evidence** | Auto-capture via context visitor hooks |
| **Compliance Export** | `exportTrace()` returns structured JSON |
| **Type Safety** | Compile-time guarantees prevent bugs |

---

## Quick Start

### Zero-Configuration Auto-Capture

```typescript
import { setupDefaults, createSession } from '@mset/client';
import { SshProvider } from '@mset/provider-ssh';

// Enable auto-wiring (pipeline registered automatically)
setupDefaults();

const session = createSession();

// All operations captured automatically:
const ssh = SshProvider.attach(session);        // Captured: provider usage
await session.getSecret('SSH_KEY');             // Captured: secret resolution
await session.claim(capGrant('execute')); // Captured: grant claim

// Export audit trail at any time
const ext = session.getExtension<PipelineExtension>('pipeline');
const trace = ext?.exportTrace();
console.log(JSON.stringify(trace, null, 2));
```

### Explicit State Tracking

```typescript
import { createPipeline } from '@mset/client';

// Create a pipeline for explicit state
const pipeline = createPipeline()
    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider')
    .set('ssh:host-fingerprint', 'SHA256:abc...', 'SshProvider');

// Type-safe get (compile error if key not set)
const ip = pipeline.get('tailscale:device-ip', 'DeploymentStep');

// Export trace
const trace = pipeline.exportTrace();
```

---

## Core Concepts

### Phantom Type Tracking

The `AuditedPipeline<Available>` uses TypeScript's type system to track which keys have been set:

```typescript
// Empty pipeline - A is `never`
const p1 = createPipeline();  // AuditedPipeline<never>

// After set - A expands to include 'tailscale:device-ip'
const p2 = p1.set('tailscale:device-ip', '100.64.0.1', 'Provider');
// Type is: AuditedPipeline<'tailscale:device-ip'>

// Type-safe get - only works because key is in A
const ip = p2.get('tailscale:device-ip', 'Consumer');  // ✅ Works

// Compile error - key not in A
const session = p1.get('ssh:session', 'Consumer');  // ❌ Type error!
```

### StateRegistry Module Augmentation

Providers declare their state keys via TypeScript module augmentation:

```typescript
// In your provider or global types
declare module '@mset/types' {
    interface StateRegistry {
        'tailscale:device-ip': string;
        'tailscale:auth-key': string;
        'ssh:session': { host: string; port: number };
        'deployment:result': { success: boolean; logs: string[] };
    }
}
```

This enables:
- Type-safe `set()` with correct value types
- Type-safe `get()` with proper return types
- IDE autocomplete for all registered keys

### Event Types

Every pipeline operation creates an event:

| Event Type | When | Data |
|------------|------|------|
| `VALUE_SET` | `pipeline.set()` called | key, value, source, timestamp |
| `VALUE_READ` | `pipeline.get()` called | key, consumer, timestamp |
| `TRANSFORMATION` | Complex transforms | inputs, output, transformer |

---

## Automatic vs Explicit Capture

### Automatic Capture (Zero Burden)

When using `PipelineExtension` as a context extension, events are captured automatically via `Observer` hooks:

| Context Operation | Captured As |
|-------------------|-------------|
| `session.claim(grant)` | `_internal:grant:...` |
| `SshProvider.attach(session)` | `_internal:provider:ssh` |
| `session.getSecret('KEY')` | `_internal:secret:KEY` |
| `session.fork(...)` | `_internal:fork:childId` |
| `session.close()` | `_internal:close:sessionId` |

**This requires zero changes to existing code.**

### Explicit Capture (Opt-In Enhancement)

For custom state that providers produce, use explicit `set()`/`get()`:

```typescript
// Provider implementation
export const TailscaleProvider = defineProvider('tailscale')
    .requires(capGrant('execute'))
    .withAutoMock()
    .withReal((ctx) => ({
        getDeviceIp: async () => {
            const ip = await fetchTailscaleIp();
            
            // Opt-in: capture for audit
            const ext = ctx.getExtension<PipelineExtension>('pipeline');
            ext?.getPipeline().set('tailscale:device-ip', ip, 'TailscaleProvider');
            
            return ip;
        },
    }))
    .build();
```

---

## Audit Trail Export

### Export Format

```typescript
const trace = pipeline.exportTrace();
```

Returns:

```typescript
interface AuditTrace {
    events: StateEvent[];
    dependencies: Record<string, string[]>;
    summary: {
        totalEvents: number;
        uniqueKeys: number;
        producers: string[];
        consumers: string[];
    };
}
```

### Example Output

```json
{
    "events": [
        {
            "type": "VALUE_SET",
            "key": "tailscale:device-ip",
            "value": "100.64.0.1",
            "source": "TailscaleProvider",
            "timestamp": "2025-12-31T12:00:00.000Z"
        },
        {
            "type": "VALUE_READ",
            "key": "tailscale:device-ip",
            "consumer": "SshProvider",
            "timestamp": "2025-12-31T12:00:01.000Z"
        }
    ],
    "dependencies": {
        "SshProvider": ["TailscaleProvider"]
    },
    "summary": {
        "totalEvents": 2,
        "uniqueKeys": 1,
        "producers": ["TailscaleProvider"],
        "consumers": ["SshProvider"]
    }
}
```

### JSON Serialization

For persistence or logging:

```typescript
const json = JSON.stringify(pipeline.toJSON(), null, 2);
```

---

## Dependency Graph Generation

The pipeline automatically builds a dependency graph from read/write patterns:

```typescript
const pipeline = createPipeline()
    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider')
    .set('tailscale:auth-key', 'tskey-xxx', 'ConfigLoader');

// SshProvider reads device-ip
pipeline.get('tailscale:device-ip', 'SshProvider');

// DeploymentStep reads both
pipeline.get('tailscale:device-ip', 'DeploymentStep');
pipeline.get('tailscale:auth-key', 'DeploymentStep');

const trace = pipeline.exportTrace();

console.log(trace.dependencies);
// {
//   "SshProvider": ["TailscaleProvider"],
//   "DeploymentStep": ["TailscaleProvider", "ConfigLoader"]
// }
```

### Visualization

Export dependencies for visualization tools:

```typescript
// Generate Mermaid diagram
function toMermaid(deps: Record<string, string[]>): string {
    const lines = ['graph LR'];
    for (const [consumer, producers] of Object.entries(deps)) {
        for (const producer of producers) {
            lines.push(`    ${producer} --> ${consumer}`);
        }
    }
    return lines.join('\n');
}

console.log(toMermaid(trace.dependencies));
// graph LR
//     TailscaleProvider --> SshProvider
//     TailscaleProvider --> DeploymentStep
//     ConfigLoader --> DeploymentStep
```

---

## Compliance Integration

### SOC2 Mapping

| SOC2 Requirement | Pipeline Feature |
|------------------|------------------|
| CC6.1 - Logical Access | Grant assertions captured |
| CC7.1 - System Operations | All operations timestamped |
| CC7.2 - Change Management | State changes with sources |
| CC8.1 - Infrastructure | Dependency graph for data flow |

### HIPAA Mapping

| HIPAA Requirement | Pipeline Feature |
|-------------------|------------------|
| §164.312(b) - Audit Controls | Complete event log |
| §164.312(c) - Integrity Controls | Immutable event recording |
| §164.312(d) - Authentication | Source tracking on every set |

### Export for Compliance Tools

```typescript
// Export for SIEM integration
const auditLog = pipeline.exportTrace().events.map(event => ({
    timestamp: event.timestamp.toISOString(),
    action: event.type,
    details: event,
    component: 'mset-pipeline',
}));

// Send to compliance system
await complianceClient.ingest(auditLog);
```

---

## Provider Integration (Opt-In)

### When to Use Explicit State

Use explicit `set()`/`get()` when your provider:

1. **Produces values** other providers consume (e.g., IP addresses, tokens)
2. **Needs audit trail** for its specific operations
3. **Has compliance requirements** for its domain

### Step-by-Step Integration

#### 1. Declare StateRegistry Keys

```typescript
// src/types.ts
declare module '@mset/types' {
    interface StateRegistry {
        'myservice:auth-token': string;
        'myservice:connection-id': string;
    }
}
```

#### 2. Set Values in Provider

```typescript
// src/provider.ts
import { defineProvider, PipelineExtension } from '@mset/contrib';

export const MyServiceProvider = defineProvider('myservice')
    .requires(capGrant('execute'), secGrant('API_KEY'))
    .withAutoMock()
    .withReal((ctx) => {
        // Get pipeline extension (may not be present)
        const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
        
        return {
            connect: async () => {
                const token = await authenticate();
                
                // Capture for audit (if extension present)
                pipeline?.set('myservice:auth-token', token, 'MyServiceProvider');
                
                return token;
            },
        };
    })
    .build();
```

#### 3. Consume Values in Other Providers

```typescript
// Another provider that depends on myservice
const downstream = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
const token = downstream?.get('myservice:auth-token', 'DownstreamProvider');
```

---

## Best Practices

### 1. Use Consistent Key Naming

```typescript
// ✅ Good: namespaced, descriptive
'tailscale:device-ip'
'ssh:host-fingerprint'
'deployment:result'

// ❌ Bad: ambiguous, no namespace
'ip'
'result'
'key'
```

### 2. Always Specify Source/Consumer

```typescript
// ✅ Good: traceable
pipeline.set('value', data, 'MyProviderName');
pipeline.get('value', 'ConsumerStepName');

// ❌ Bad: anonymous
pipeline.set('value', data, 'unknown');
pipeline.get('value', '');
```

### 3. Export Traces at Boundaries

```typescript
// Export at the end of each runbook/operation
try {
    await runDeployment(session);
} finally {
    const trace = session.getExtension<PipelineExtension>('pipeline')?.exportTrace();
    await auditLogger.log(trace);
}
```

### 4. Handle Missing Extension Gracefully

```typescript
// Extension may not be present in all sessions
const ext = session.getExtension<PipelineExtension>('pipeline');
if (ext) {
    ext.getPipeline().set('key', value, 'source');
}
// OR use optional chaining
ext?.getPipeline().set('key', value, 'source');
```

---

## Troubleshooting

### TypeScript Errors

**"Property 'key' does not exist on type 'never'"**

The key hasn't been set on this pipeline. Ensure you're reading from the pipeline returned by `set()`:

```typescript
const p1 = createPipeline();
const p2 = p1.set('key', value, 'source');
p2.get('key', 'consumer');  // ✅ Use p2, not p1
```

**"Argument of type 'string' is not assignable to type 'never'"**

The key isn't in StateRegistry. Add module augmentation:

```typescript
declare module '@mset/types' {
    interface StateRegistry {
        'your-key': YourType;
    }
}
```

### Runtime Issues

**"Extension 'pipeline' not found"**

The PipelineExtension wasn't registered. Either:

1. Call `setupDefaults()` at application start
2. Or manually add the extension:

```typescript
import { createSession } from '@mset/session';
import { PipelineExtension } from '@mset/pipeline';

const session = createSession()
    .extend(new PipelineExtension());
```

---

## API Reference

See [@mset/pipeline README](../../packages/core/pipeline/README.md) for complete API documentation.

| Export | Purpose |
|--------|---------|
| `AuditedPipeline<A>` | Core class with phantom type tracking |
| `createPipeline()` | Factory for empty pipeline |
| `PipelineExtension` | Context extension with auto-capture |
| `createPipelineExtension()` | Factory for extension |
| `StateKey` | Union of all registered state keys |
| `StateValue<K>` | Value type for a specific key |
| `AuditTrace` | Export format for compliance |
| `StateEvent` | Individual event type |

---

*Last updated: 2025-12-31*
