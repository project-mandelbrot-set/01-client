# Implementation Journey: Educational Telemetry

> **A case study born from real agent friction, documenting the path to a white-glove developer experience**

This document captures the complete journey from an AI agent's first-contact experience with the 01 client through to the design of an Educational Telemetry system. It demonstrates how we use real pain points to drive architectural improvements while honoring our core principles.

---

## Table of Contents

1. [The Catalyst: A Real Agent Experience](#1-the-catalyst-a-real-agent-experience)
2. [Discovery Phase](#2-discovery-phase)
3. [Existing Integration Points](#3-existing-integration-points)
4. [The Gap Analysis](#4-the-gap-analysis)
5. [The Three Options](#5-the-three-options)
6. [Architectural Design](#6-architectural-design)
7. [Audience Considerations](#7-audience-considerations)
8. [Implementation Plan](#8-implementation-plan)
9. [Key Learnings](#9-key-learnings)

---

## 1. The Catalyst: A Real Agent Experience

### The Task

On 2025-12-31, an AI agent was given what seemed like a simple task:

> "Determine which LXC containers are currently running on Proxmox-2 using Proxmox-1 as a jump box."

The agent had:
- Access to the 01 client codebase
- A populated vault with 22 secrets
- Working SSH infrastructure
- Comprehensive documentation

**Expected time**: 5-10 minutes
**Actual time**: 20+ minutes with significant friction

### The Journey (Condensed)

#### Phase 1: Documentation Research (5 minutes)
The agent reviewed:
- `README.md` - Package architecture and quick start
- `docs/product_vision.md` - Core pillars and philosophy
- `packages/providers/provider-ssh/README.md` - SSH patterns
- `packages/providers/provider-proxmox/README.md` - Proxmox integration
- `examples/ssh-to-proxmox.ts` and `examples/lxc-probe.ts` - Proven patterns

#### Phase 2: First Attempt - Fluent API (Failed)

Based on documentation showing:
```typescript
await mset().vault().ssh('host', { keySecret: 'PROXMOX_KEY_PROXMOX_1' }).exec('pct list');
```

The agent wrote similar code. **Result**:
```
SSH Key Secret 'PROXMOX_KEY_PROXMOX_1' not found in resolved secrets.
```

**What the agent knew**: The vault was loading 22 secrets successfully.
**What the agent didn't know**: The fluent API wasn't passing secrets to the executor.

#### Phase 3: Pivoting to Explicit API (Partial Success)

Following `ssh-to-proxmox.ts` pattern with explicit TopologyGraph:
```typescript
const executor = withTopology(realExecutor, { graph });
await executor.execute('pct list', { target: 'proxmox-2', secrets: allSecrets });
```

**Result**: SSH connection succeeded to proxmox-1, but authentication to proxmox-2 failed.

#### Phase 4: The Key Discovery (User Intervention Required)

The user intervened: "Check the vault for keys without the term PROXMOX."

The agent discovered `FLEET_SSH_PRIVATE_KEY` — the unified key that works across all hosts.

**Final working code**:
```typescript
graph.addEdge({
    from: 'local', to: 'proxmox-1', method: 'ssh',
    params: { host: proxmox1Host, user: 'root', keySecret: 'FLEET_SSH_PRIVATE_KEY' }
});
```

### The Friction Points Catalog

| ID | Friction Point | Severity | Root Cause |
|----|---------------|----------|------------|
| F1 | Fluent API secrets not passed to executor | 🔴 Critical | Implementation bug |
| F2 | Wrong key name in all examples | 🔴 Critical | Documentation drift |
| F3 | No vault introspection guidance | 🟠 Major | Missing feature |
| F4 | Error message lacked context | 🟠 Major | Plain Error instead of AgentDiagnosticError |
| F5 | No key discovery mechanism | 🟡 Minor | Missing feature |
| F6 | Stale example imports | 🟡 Minor | No example CI validation |

---

## 2. Discovery Phase

### Step 1: Check for Existing Error Infrastructure

```bash
grep -r "DiagnosticError" packages/
grep -r "Observer" packages/
grep -r "onError" packages/core/
```

**Major Discovery**: `AgentDiagnosticError` already exists!

```typescript
// packages/tooling/agent-errors/src/diagnostic-error.ts
export class AgentDiagnosticError extends Error {
    public readonly diagnostics: AgentDiagnostics;

    constructor(message: string, diagnostics: AgentDiagnostics) {
        super(AgentDiagnosticError.format(message, diagnostics));
        // ...
    }
}

export interface AgentDiagnostics {
    operation: string;
    attempted: string[];
    suggestions: string[];
    context?: Record<string, unknown>;
}
```

And it's already being used in `Session.getSecret()`:
```typescript
// packages/core/context/src/impl.ts
throw new AgentDiagnosticError(`SecGrant<'${key}'> not in context`, {
    operation: 'getSecret',
    attempted: [key],
    suggestions: [
        `Call assertGrant(secGrant('${key}')) before using this secret`,
        `Check that the provider requires this secret`,
    ],
    context: {
        availableSecrets: this.secrets,
        contextId: this.id,
    },
});
```

### Step 2: Find Where Errors Are NOT Enriched

The error that blocked the agent came from:
```typescript
// packages/core/executor/src/ssh/ssh-key-manager.ts:40
throw new Error(`SSH Key Secret '${secretName}' not found in resolved secrets.`);
```

**This is a plain Error** — no diagnostics, no suggestions, no context about vault state.

### Step 3: Identify Visitor Pattern Coverage

Current `Observer` hooks:
- `onAssertGrant` - Grant added ✅
- `onSpawn` - Child context created ✅
- `onUse` - Provider attached ✅
- `onClose` - Context closed ✅
- `onSecretResolve` - Secret accessed ✅

**Missing hooks**:
- `onError` - When an error occurs ❌
- `onSecretMiss` - When secret lookup fails ❌
- `onExecutionStart` / `onExecutionComplete` - Command lifecycle ❌

---

## 3. Existing Integration Points

### 3.1 AgentDiagnosticError (Already Exists)

**Location**: `@mset/agent-errors`
**Purpose**: Rich errors with operation, attempted, suggestions, context
**Current usage**: `Session.getSecret()`, fork failures

**Interface**:
```typescript
interface AgentDiagnostics {
    operation: string;      // What was being attempted
    attempted: string[];    // What was tried
    suggestions: string[];  // How to fix
    context?: Record<string, unknown>; // State for debugging
}
```

### 3.2 Observer (Already Exists)

**Location**: `@mset/context`
**Purpose**: Observe context events without coupling
**Pattern**: Visitor pattern, inherited by child contexts

**Current hooks**:
```typescript
interface Observer {
    onAssertGrant?(contextId: string, grant: Grant): void;
    onSpawn?(parentId: string, childId: string): void;
    onUse?(contextId: string, providerName: string): void;
    onClose?(contextId: string): void;
    onSecretResolve?(contextId: string, key: string): void;
}
```

### 3.3 AuditCollector.captureEvidence (Already Exists)

**Location**: `@mset/audit`
**Purpose**: StateGrant-style evidence capture
**Events**: `secret:resolved`, `secret:missed`, `provider:invoked`, `command:executed`, etc.

```typescript
collector.captureEvidence('secret:missed', {
    name: 'PROXMOX_KEY_PROXMOX_1',
    availableKeys: ['FLEET_SSH_PRIVATE_KEY', ...],
}, 'SshKeyManager');
```

### 3.4 VaultSecretProvider (Has State, Doesn't Share)

**Location**: `@mset/secrets`
**Problem**: The vault knows all keys but doesn't expose them for error enrichment

```typescript
// Has this:
vault.listKeys(): string[]

// Could provide:
vault.suggestKey(pattern: string): string[]
vault.describeKey(name: string): KeyMetadata
```

---

## 4. The Gap Analysis

### What Exists vs What's Missing

```
┌─────────────────────────────────────────────────────────────────┐
│  EXISTING INFRASTRUCTURE                                        │
│  ──────────────────────────────────────────────────────────     │
│  ✅ AgentDiagnosticError   - Rich error class                   │
│  ✅ Observer        - Observation hooks                  │
│  ✅ AuditCollector         - Evidence capture                   │
│  ✅ VaultSecretProvider    - Knows all keys                     │
├─────────────────────────────────────────────────────────────────┤
│  THE GAP                                                        │
│  ──────────────────────────────                                 │
│  ❌ SshKeyManager uses plain Error                              │
│  ❌ No Observer.onError hook                             │
│  ❌ Vault state not passed to error context                     │
│  ❌ FluentChainBuilder doesn't pass secrets                     │
│  ❌ No "what keys are available" in errors                      │
└─────────────────────────────────────────────────────────────────┘
```

### The Agent Would Have Been Unblocked If:

The error message had been:
```
SSH Key Secret 'PROXMOX_KEY_PROXMOX_1' not found in resolved secrets.

📋 Diagnostics:
  Operation: SSH key resolution
  Attempted: PROXMOX_KEY_PROXMOX_1
  Context: {"secretsMapSize":0,"vaultLoaded":true,"vaultKeyCount":22}

💡 Suggestions:
  - Available keys in vault: FLEET_SSH_PRIVATE_KEY, PROXMOX_KEY_PROXMOX_2, ...
  - Try: keySecret: 'FLEET_SSH_PRIVATE_KEY'
  - If using fluent API, ensure .vault() is called before .ssh()
  - Executor secrets map is empty - verify secrets are being passed
```

---

## 5. The Three Options

### Option A: Point Fix (Minimal Effort)

Convert `SshKeyManager` errors to `AgentDiagnosticError`:

```typescript
// Before
throw new Error(`SSH Key Secret '${secretName}' not found in resolved secrets.`);

// After
throw new AgentDiagnosticError(`SSH Key Secret '${secretName}' not found`, {
    operation: 'SSH key resolution',
    attempted: [secretName],
    suggestions: [
        `Available secrets: ${Array.from(secrets.keys()).join(', ')}`,
        `Check keySecret parameter matches a vault key`,
    ],
    context: {
        secretsMapSize: secrets.size,
        requestedKey: secretName,
    },
});
```

**Pros**: Fast, directly fixes the agent's problem
**Cons**: Piecemeal, doesn't establish a pattern for others

**Verdict**: ⚠️ Necessary but insufficient

---

### Option B: Visitor DomainExtension (Moderate Effort)

Add `onError` hook to `Observer`:

```typescript
interface Observer {
    // ... existing hooks ...
    
    /** Called when an error occurs during context operations */
    onError?(contextId: string, error: Error, operation: string): void;
}
```

Plus create an `EducationalVisitor` that enriches errors:

```typescript
class EducationalVisitor implements Observer {
    constructor(private vault: VaultSecretProvider) {}
    
    onError(contextId: string, error: Error, operation: string): void {
        if (error.message.includes('not found in resolved secrets')) {
            const availableKeys = this.vault.listKeys();
            // Enhance error with suggestions
        }
    }
}
```

**Pros**: Uses existing patterns, opt-in
**Cons**: Errors already thrown can't be enhanced; requires catching upstream

**Verdict**: ⚠️ Pattern is sound but needs Error wrapping strategy

---

### Option C: Telemetry DomainExtension (Chosen)

Create a unified `TelemetryExtension` that:
1. Implements `Observer` for observation
2. Provides `enrichError()` utility for error enhancement
3. Integrates with `VaultSecretProvider` for key suggestions
4. Auto-wires via high-value defaults (like `PipelineExtension`)

```typescript
class TelemetryExtension implements DomainExtension, Observer {
    readonly name = 'telemetry';
    
    constructor(private options: TelemetryOptions) {}
    
    // Observation
    onSecretResolve(contextId: string, key: string): void { /* log */ }
    
    // Error enrichment utility
    enrichError(error: Error, context: ErrorContext): AgentDiagnosticError {
        return new AgentDiagnosticError(error.message, {
            operation: context.operation,
            attempted: context.attempted,
            suggestions: this.generateSuggestions(error, context),
            context: this.gatherContext(context),
        });
    }
    
    // Intelligent suggestions based on error type
    private generateSuggestions(error: Error, context: ErrorContext): string[] {
        if (error.message.includes('not found in resolved secrets')) {
            return [
                `Available vault keys: ${this.vault?.listKeys().join(', ')}`,
                `Try: FLEET_SSH_PRIVATE_KEY (commonly used for fleet-wide access)`,
                `Check that .vault() was called before .ssh() in fluent chain`,
            ];
        }
        // ... other error patterns
    }
}
```

**Pros**: 
- Unified solution for all error enhancement
- Uses existing patterns (DomainExtension, Visitor)
- Auto-wired like PipelineExtension
- Provider authors don't need to change

**Cons**: 
- Requires upstream error handling to call enrichError
- Need to identify all error sites

**Verdict**: ✅ Best of both worlds - pattern + immediate fixes

---

### Option D: Error Boundary Middleware (Zero Implementation Burden)

The insight: **Errors flow up through the middleware stack**. We can catch and enrich them at a single point, requiring **zero changes to individual implementations**.

```typescript
// Single point of integration - no per-implementation changes
function withErrorEnrichment(
    inner: IExecutor,
    context: ErrorEnrichmentContext
): IExecutor {
    return {
        async execute(command, options) {
            try {
                return await inner.execute(command, options);
            } catch (error) {
                throw enrichError(error as Error, {
                    operation: `Execute: ${command.slice(0, 50)}`,
                    target: options?.target,
                    vault: context.vault,
                    secretsMap: options?.secrets,
                });
            }
        }
    };
}

// Usage - ONE line added to executor stack
const executor = withErrorEnrichment(
    withProdCommands(withTopology(realExecutor, { graph })),
    { vault }
);
```

The `enrichError` function examines the error message and generates appropriate suggestions:

```typescript
function enrichError(error: Error, ctx: EnrichmentContext): AgentDiagnosticError {
    const suggestions: string[] = [];
    const contextData: Record<string, unknown> = {};
    
    // Pattern: SSH key not found
    if (error.message.includes('not found in resolved secrets')) {
        const match = error.message.match(/Secret '([^']+)'/);
        const requestedKey = match?.[1];
        
        contextData.requestedKey = requestedKey;
        contextData.secretsMapSize = ctx.secretsMap?.size ?? 0;
        
        if (ctx.vault) {
            const allKeys = ctx.vault.listKeys();
            const sshKeys = allKeys.filter(k => 
                k.toLowerCase().includes('key') || 
                k.toLowerCase().includes('ssh')
            );
            
            contextData.availableKeys = allKeys;
            suggestions.push(`Available SSH keys: ${sshKeys.join(', ')}`);
            
            // Fuzzy match suggestion
            if (requestedKey) {
                const similar = allKeys.find(k => 
                    k.includes(requestedKey.split('_').pop()!)
                );
                if (similar) {
                    suggestions.push(`Did you mean: '${similar}'?`);
                }
            }
            
            if (sshKeys.includes('FLEET_SSH_PRIVATE_KEY')) {
                suggestions.push(`Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts`);
            }
        }
        
        if (ctx.secretsMap?.size === 0) {
            suggestions.push(`Secrets map is empty - ensure vault secrets are loaded`);
            suggestions.push(`If using fluent API, call .vault() before .ssh()`);
        }
    }
    
    // Pattern: SSH auth failure
    if (error.message.includes('Permission denied (publickey')) {
        suggestions.push(`SSH key was presented but rejected by host`);
        suggestions.push(`Verify the key is authorized on the target host`);
        suggestions.push(`Check if the key matches: ssh-keygen -l -f /path/to/key`);
    }
    
    // Pattern: Topology routing
    if (error.message.includes('No path found')) {
        suggestions.push(`Topology graph doesn't contain a route to target`);
        suggestions.push(`Check graph.addNode() and graph.addEdge() calls`);
    }
    
    return new AgentDiagnosticError(error.message, {
        operation: ctx.operation,
        attempted: ctx.target ? [ctx.target] : [],
        suggestions,
        context: contextData,
    });
}
```

**Why this is the best approach:**

| Aspect | Option C (Per-site) | Option D (Middleware) |
|--------|--------------------|-----------------------|
| Implementation sites to change | Many (SshKeyManager, ChainBuilder, etc.) | **One** |
| Provider author burden | Must use AgentDiagnosticError | **Zero** |
| Coverage | Only where we remember to add it | **All errors through executor** |
| Future-proof | New code must follow pattern | **Automatic coverage** |
| Maintenance | Distributed | **Centralized** |

**The key architectural insight:**

```
┌─────────────────────────────────────────────────────────────────┐
│  EXECUTOR MIDDLEWARE STACK                                      │
│                                                                  │
│  ┌───────────────────────────┐                                  │
│  │  withErrorEnrichment ◄────┼── Catches ALL errors here        │
│  │  (Error Boundary)         │                                  │
│  └───────────┬───────────────┘                                  │
│              │                                                   │
│  ┌───────────▼───────────────┐                                  │
│  │  withProdCommands         │                                  │
│  └───────────┬───────────────┘                                  │
│              │                                                   │
│  ┌───────────▼───────────────┐                                  │
│  │  withTopology             │                                  │
│  └───────────┬───────────────┘                                  │
│              │                                                   │
│  ┌───────────▼───────────────┐                                  │
│  │  realExecutor             │◄── Errors thrown here...         │
│  │   └─► SshKeyManager       │                                  │
│  │   └─► CommandRunner       │                                  │
│  └───────────────────────────┘                                  │
└─────────────────────────────────────────────────────────────────┘
```

Errors bubble up naturally and are enriched at the boundary before reaching user code.

**Verdict**: ✅ **Chosen approach** - Centralized, zero-burden, complete coverage

---

## 6. Architectural Design

### 6.1 Error Enhancement Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  ERROR ENHANCEMENT FLOW                                         │
│                                                                  │
│  ┌─────────┐     ┌─────────────┐     ┌──────────────────────┐  │
│  │ Error   │ ──► │ Telemetry   │ ──► │ AgentDiagnosticError │  │
│  │ (raw)   │     │ DomainExtension   │     │ (enriched)           │  │
│  └─────────┘     └─────────────┘     └──────────────────────┘  │
│                        │                                        │
│                        ▼                                        │
│               ┌─────────────────┐                               │
│               │ Context Sources │                               │
│               ├─────────────────┤                               │
│               │ • Vault state   │                               │
│               │ • Topology      │                               │
│               │ • Secrets map   │                               │
│               │ • Extensions    │                               │
│               └─────────────────┘                               │
└─────────────────────────────────────────────────────────────────┘
```

### 6.2 DomainExtension Interface

```typescript
// packages/core/telemetry/src/extension.ts

export interface TelemetryOptions {
    /** Enable verbose logging */
    verbose?: boolean;
    /** Vault provider for key suggestions */
    vault?: VaultSecretProvider;
    /** Custom suggestion generators */
    suggestionGenerators?: SuggestionGenerator[];
}

export interface SuggestionGenerator {
    pattern: RegExp;
    generate(error: Error, context: ErrorContext): string[];
}

export class TelemetryExtension implements DomainExtension, Observer {
    readonly name = 'telemetry';
    private vault: VaultSecretProvider | null = null;
    
    constructor(private options: TelemetryOptions = {}) {
        this.vault = options.vault ?? null;
    }
    
    // DomainExtension: Wire into secret resolution for vault access
    async onSecretResolve(key: string, ctx: Session<Grant>): Promise<string | null> {
        // Don't handle - just observe
        return null;
    }
    
    // Observer: Observe events
    onSecretResolve(contextId: string, key: string): void {
        if (this.options.verbose) {
            console.log(`[telemetry] Secret '${key}' resolved in context ${contextId}`);
        }
    }
    
    // Error enrichment
    enrichError(error: Error, context: ErrorContext): AgentDiagnosticError {
        const suggestions = this.generateSuggestions(error, context);
        
        return new AgentDiagnosticError(error.message, {
            operation: context.operation ?? 'unknown',
            attempted: context.attempted ?? [],
            suggestions,
            context: {
                ...context.extra,
                vaultKeys: this.vault?.listKeys(),
                contextId: context.contextId,
            },
        });
    }
    
    private generateSuggestions(error: Error, ctx: ErrorContext): string[] {
        // Built-in patterns
        const patterns: SuggestionGenerator[] = [
            {
                pattern: /SSH Key Secret '([^']+)' not found/,
                generate: (err, c) => {
                    const keys = this.vault?.listKeys() ?? [];
                    const sshKeys = keys.filter(k => k.includes('KEY') || k.includes('SSH'));
                    return [
                        `Available SSH keys: ${sshKeys.join(', ') || 'none found'}`,
                        `Secrets map has ${c.secretsMapSize ?? 0} entries`,
                        sshKeys.includes('FLEET_SSH_PRIVATE_KEY') 
                            ? `Recommended: Use 'FLEET_SSH_PRIVATE_KEY' for fleet-wide access`
                            : `No fleet key found - check vault configuration`,
                    ];
                },
            },
            // ... more patterns
        ];
        
        for (const gen of [...patterns, ...(this.options.suggestionGenerators ?? [])]) {
            if (gen.pattern.test(error.message)) {
                return gen.generate(error, ctx);
            }
        }
        
        return [];
    }
}
```

### 6.3 Integration Points

#### Point 1: SshKeyManager Enhancement

```typescript
// packages/core/executor/src/ssh/ssh-key-manager.ts

import { AgentDiagnosticError } from '@mset/agent-errors';

// In withKeys():
if (!secretValue) {
    throw new AgentDiagnosticError(
        `SSH Key Secret '${secretName}' not found in resolved secrets`,
        {
            operation: 'SSH key resolution',
            attempted: [secretName],
            suggestions: [
                `Secrets map contains ${secrets.size} entries: ${Array.from(secrets.keys()).slice(0, 5).join(', ')}...`,
                `If using fluent API, ensure .vault() is called before .ssh()`,
                `For explicit API, verify allSecrets map is populated from vault.listKeys()`,
            ],
            context: {
                requestedKey: secretName,
                secretsMapSize: secrets.size,
                availableKeys: Array.from(secrets.keys()),
            },
        }
    );
}
```

#### Point 2: FluentChainBuilder Fix

The secrets map is not being populated. Fix in `chain-builder.ts`:

```typescript
// Before exec(), resolve all needed secrets from vault into the secrets map
private async resolveChainSecrets(): Promise<void> {
    if (!this.secretProvider) return;
    
    for (const step of this.steps) {
        if (step.type === 'ssh' && step.options?.keySecret) {
            const key = step.options.keySecret;
            if (!this.secrets.has(key)) {
                const resolution = await this.secretProvider.resolve(key);
                if (resolution) {
                    this.secrets.set(key, resolution.value);
                }
            }
        }
    }
}
```

---

## 7. Audience Considerations

### The Progressive Enhancement Test

```
Level 1 (Scripting):    mset().vault().ssh('host').exec('cmd')
                        ↓ Error occurs
                        AgentDiagnosticError with rich context
                        (no change to user code required)

Level 2 (Providers):    Using TelemetryExtension for debugging
                        ctx.extend(new TelemetryExtension({ verbose: true }))

Level 5 (Enterprise):   Full audit trail with error capture
                        Compliance reporting on failures
```

### The Python Developer Test

Python error:
```python
ssh.connect('host', key='wrong_key')
# paramiko.ssh_exception.AuthenticationException: Authentication failed.
```

MSET error (after enhancement):
```
SSH Key Secret 'PROXMOX_KEY_PROXMOX_1' not found in resolved secrets

📋 Diagnostics:
  Operation: SSH key resolution
  Attempted: PROXMOX_KEY_PROXMOX_1
  Context: {"secretsMapSize":0,"availableKeys":["FLEET_SSH_PRIVATE_KEY",...]}

💡 Suggestions:
  - Available SSH keys: FLEET_SSH_PRIVATE_KEY, PROXMOX_KEY_PROXMOX_2
  - Secrets map is empty - ensure .vault() is called before .ssh()
  - Recommended: Use 'FLEET_SSH_PRIVATE_KEY' for fleet-wide access
```

**Assessment**: MSET provides significantly better guidance than Python raw errors.

### Provider Author Burden

**Zero burden** — the telemetry extension auto-wires and enriches errors without provider changes. Providers that want custom suggestions can register `SuggestionGenerator` patterns.

---

## 8. Implementation Plan

### Phase 1: Error Boundary Middleware (Primary - Zero Burden)

| File | Change | Effort |
|------|--------|--------|
| `packages/tooling/middleware-errors/` | **NEW**: `withErrorEnrichment` middleware | Medium |
| `middleware-errors/src/enricher.ts` | Pattern-based suggestion generators | Medium |
| `middleware-errors/src/patterns/` | SSH, Topology, Secrets pattern matchers | Low |
| `@mset/client` | Auto-include in `setupDefaults()` executor | Low |

**Key design**: The middleware intercepts ALL errors from the executor stack and enriches them with `AgentDiagnosticError` using pattern matching. No changes to SshKeyManager, providers, or existing code.

### Phase 2: Fluent API Error Boundary (Complete Coverage)

| File | Change | Effort |
|------|--------|--------|
| `chain-builder.ts` | Wrap `exec()` with try/catch + enrichError | Low |
| `chain-builder.ts` | Also fix: populate secrets map before execution | Medium |

This ensures the fluent API also benefits from error enrichment.

### Phase 3: Pattern Library (Extensible)

| Pattern | Matches | Suggestions Generated |
|---------|---------|----------------------|
| `SSH_KEY_NOT_FOUND` | `/Secret '([^']+)' not found/` | Vault keys, fuzzy match, fleet key hint |
| `SSH_AUTH_FAILED` | `/Permission denied \(publickey/` | Key verification commands, host check |
| `TOPOLOGY_NO_PATH` | `/No path found/` | Graph inspection, node check |
| `SECRET_GRANT_MISSING` | `/SecGrant.*not in context/` | assertGrant hint, provider requires |
| `SPAWN_NO_HANDLER` | `/No extension handled fork/` | DomainExtension registration hint |

| Change | Purpose |
|--------|---------|
| Add `onSecretMiss` hook | Capture failed secret lookups |
| Add `onExecutionStart/Complete` | Track command lifecycle |
| Add `onError` hook | Unified error observation |

### Phase 4: Vault Metadata (Longer-term)

| Feature | Purpose |
|---------|---------|
| `vault.describeKey(name)` | Return key type, usage hints |
| `vault.keyFor(host)` | Suggest key based on host pattern |
| Key metadata in `secrets.enc.json` | Store type, description, hosts |

---

## 9. Key Learnings

### Learning 1: Existing Infrastructure Was There

The `AgentDiagnosticError` class was already built and working. The problem was inconsistent adoption across the codebase.

### Learning 2: Point Fixes Enable Pattern Discovery

While Option A (point fix) was dismissed as insufficient, it's actually the **first step**. By fixing the immediate error, we discovered the pattern for the broader solution.

### Learning 3: Agent Friction Is a Gift

This entire case study exists because an agent struggled. That friction became the specification for Educational Telemetry.

### Learning 4: High-Value Defaults Are Non-Negotiable

The TelemetryExtension must auto-wire like PipelineExtension. If users have to remember to enable it, they won't get the benefit when they need it most—during first-contact confusion.

### Learning 5: The Error Message IS Documentation

For agents and new developers, error messages are often the first (and only) documentation they read. Every error is a teaching opportunity.

---

## Appendix: Files to Change

### New Files
```
packages/core/telemetry/
├── package.json
├── README.md
├── src/
│   ├── index.ts
│   ├── extension.ts
│   └── suggestions.ts
└── tests/
    └── extension.test.ts
```

### Modified Files
```
packages/core/executor/src/ssh/ssh-key-manager.ts  # AgentDiagnosticError
packages/client/client-fluent/src/chain-builder.ts  # Fix secrets passthrough
packages/client/client/src/index.ts  # Auto-register telemetry
examples/*.ts  # Update key names
```

---

*This document is a living case study. It will be extended as implementation progresses.*

*Created: 2025-12-31*
*Status: Discovery Complete, Awaiting Implementation*
