# Execution Model Design: From Binary to Composable

> Extending the executor architecture beyond authorize/authorizeDryRun to a composable, extensible system.

**Date**: 2025-12-23  
**Author**: Architecture Team  
**Status**: Research / Design Proposal  
**Related**: [unified-grants-migration-plan.md](./unified-grants-migration-plan.md), [progressive-enhancement-case-study.md](./progressive-enhancement-case-study.md)

---

## Executive Summary

The current execution model offers a binary choice:
- `authorize()` → RealExecutor (runs commands)
- `authorizeDryRun()` → DryRunExecutor (logs/mocks)

This document proposes extending to a **composable execution model** with:
1. **TraceExecutor** - Logger that just returns command strings (safe default)
2. **MockerExecutor** - Pattern-matching mock responses
3. **Per-hop execution modes** - Different strategies at different chain steps

---

## Table of Contents

1. [Current Executor Landscape](#1-current-executor-landscape)
2. [The Problems](#2-the-problems)
3. [Proposed Execution Strategies](#3-proposed-execution-strategies)
4. [TraceExecutor Design](#4-traceexecutor-design)
5. [MockerExecutor Design](#5-mockerexecutor-design)
6. [Per-Hop Execution Modes](#6-per-hop-execution-modes)
7. [Grants Integration](#7-grants-integration)
8. [Default Behavior Proposal](#8-default-behavior-proposal)
9. [Implementation Phases](#9-implementation-phases)

---

## 1. Current Executor Landscape

We have **5 executors**, following two patterns:

### Terminal Executors (Source of Truth)

| Executor | Purpose | Returns |
|----------|---------|---------|
| `RealExecutor` | Spawns subprocess, runs commands | Actual output |
| `DryRunExecutor` | Returns receipts or mock strings | Configured mocks |

### Middleware Executors (Wrap Others)

| Executor | Purpose | Pattern |
|----------|---------|---------|
| `LoggingExecutor` | Logs commands + delegates | Wraps any executor |
| `ProductionGuardExecutor` | Blocks dangerous commands on prod | Wraps any executor |
| `TopologyExecutor` | Validates network paths, adds jump hosts | Wraps any executor |

### Current Composition

```
┌─────────────────────────────────────────────────────────────────┐
│                    EXECUTOR STACK                                │
└─────────────────────────────────────────────────────────────────┘

    LoggingExecutor (logs all commands)
        └── ProductionGuardExecutor (blocks dangerous on prod)
                └── TopologyExecutor (validates network paths)
                        └── RealExecutor  ───OR───  DryRunExecutor
                                 │                        │
                              BINARY                   CHOICE
```

---

## 2. The Problems

### Problem 1: Binary Choice

Only two terminal modes:
- **Execute everything** (RealExecutor)
- **Execute nothing** (DryRunExecutor)

No middle ground for:
- "Just tell me what would run" (trace only)
- "Mock some things, run others" (selective)

### Problem 2: DryRunExecutor is a Black Box

Mocking is configured at construction and hardcoded:

```typescript
// Current: inflexible pattern matching
if (this.config.mocks?.[command]) {
    return this.config.mocks[command];
}
// Regex match, then fallback
```

No user extensibility at runtime. No way to say "mock GitHub, real Terraform".

### Problem 3: Global Scope

The executor applies to the **entire command chain**:

```bash
ssh jump-box "ssh target 'command'"
```

No way to have:
- Real execution to jump-box
- Mocked execution from jump-box to target

### Problem 4: Unsafe Default

`createNode()` requires explicit authorization before useful. But:
- Users often forget
- Easy to accidentally run real commands during prototyping

---

## 3. Proposed Execution Strategies

### Strategy Matrix

| Strategy | What Happens | Return Value | Use Case |
|----------|--------------|--------------|----------|
| **trace** | Log command, don't run | Command string | Prototyping, debugging |
| **mock** | Pattern-match, return mock | Mock response | Testing, development |
| **dry-run** | Log + optional mock | Mock or receipt | Current behavior |
| **execute** | Actually run | Real output | Production |

### Pit of Success Ordering

```
SAFEST ──────────────────────────────────────────────► RISKIEST

trace          mock           dry-run         execute
  │              │               │               │
  │  No effect   │  Fake data    │  Hybrid       │  Real effect
  │  on systems  │  for testing  │  (current)    │  on systems
  │              │               │               │
  ▼              ▼               ▼               ▼
DEFAULT      TESTING        VALIDATION     PRODUCTION
```

---

## 4. TraceExecutor Design

### Purpose

Returns the **command string** that would have been executed. No mocking, no side effects.

### Implementation

```typescript
export class TraceExecutor implements IExecutor {
    private trace: TraceEntry[] = [];
    
    async exec(
        command: string, 
        chain: ChainStep[], 
        _secrets: Map<string, SecretValue>,
        _options?: ExecOptions
    ): Promise<string> {
        const fullCommand = this.buildFullCommand(command, chain);
        
        this.trace.push({
            command,
            fullCommand,
            chain: chain.map(s => `${s.type}(${s.target})`),
            timestamp: new Date()
        });
        
        console.log(`[TRACE] ${fullCommand}`);
        return fullCommand;  // Return the command itself
    }
    
    getTrace(): TraceEntry[] {
        return [...this.trace];
    }
    
    clearTrace(): void {
        this.trace = [];
    }
    
    private buildFullCommand(command: string, chain: ChainStep[]): string {
        let result = command;
        for (let i = chain.length - 1; i >= 0; i--) {
            const step = chain[i];
            result = `${step.type} ${step.target} "${result}"`;
        }
        return result;
    }
}

interface TraceEntry {
    command: string;
    fullCommand: string;
    chain: string[];
    timestamp: Date;
}
```

### Usage

```typescript
const node = await createNode().authorizeTrace();

// These DON'T execute, just return the command string
const cmd1 = await node.exec!('rm -rf /');
// Returns: "rm -rf /"
// Console: [TRACE] rm -rf /

const remote = await node.ssh('server').authorizeTrace();
const cmd2 = await remote.exec!('systemctl restart nginx');
// Returns: 'ssh server "systemctl restart nginx"'
// Console: [TRACE] ssh server "systemctl restart nginx"

// Get all traced commands
const trace = node.getExecutor().getTrace();
```

---

## 5. MockerExecutor Design

### Purpose

Pattern-matching mock responses with **user-defined rules**.

### Interface

```typescript
export interface MockRule {
    /** Unique name for debugging */
    name: string;
    
    /** Match condition */
    matches(command: string, chain: ChainStep[]): boolean;
    
    /** Response when matched */
    respond(command: string, chain: ChainStep[]): string | Promise<string>;
}
```

### Implementation

```typescript
export class MockerExecutor implements IExecutor {
    constructor(
        private rules: MockRule[],
        private fallback: 'trace' | 'empty' | 'error' = 'trace'
    ) {}
    
    async exec(
        command: string,
        chain: ChainStep[],
        _secrets: Map<string, SecretValue>,
        _options?: ExecOptions
    ): Promise<string> {
        // Try each rule in order
        for (const rule of this.rules) {
            if (rule.matches(command, chain)) {
                console.log(`[MOCK:${rule.name}] ${command}`);
                return rule.respond(command, chain);
            }
        }
        
        // No match: apply fallback
        switch (this.fallback) {
            case 'trace':
                console.log(`[MOCK:TRACE] ${command}`);
                return command;
            case 'empty':
                console.log(`[MOCK:EMPTY] ${command}`);
                return '';
            case 'error':
                throw new Error(`No mock rule matched: ${command}`);
        }
    }
    
    addRule(rule: MockRule): void {
        this.rules.push(rule);
    }
}
```

### Helper Factories

```typescript
// Pattern-based rule
export function mockPattern(name: string, pattern: RegExp, response: string): MockRule {
    return {
        name,
        matches: (cmd) => pattern.test(cmd),
        respond: () => response
    };
}

// Command-based rule
export function mockCommand(command: string, response: string): MockRule {
    return {
        name: `exact:${command}`,
        matches: (cmd) => cmd === command,
        respond: () => response
    };
}

// Host-based rule
export function mockHost(host: string, response: string): MockRule {
    return {
        name: `host:${host}`,
        matches: (_, chain) => chain.some(s => s.type === 'ssh' && s.target === host),
        respond: () => response
    };
}

// Provider-aware rule
export function mockProvider(provider: string, method: string, response: unknown): MockRule {
    return {
        name: `provider:${provider}.${method}`,
        matches: (cmd) => cmd.includes(`${provider}`) && cmd.includes(`${method}`),
        respond: () => typeof response === 'string' ? response : JSON.stringify(response)
    };
}
```

### Usage

```typescript
const node = await createNode().authorizeMock([
    // Mock tailscale status
    mockPattern('tailscale-status', /tailscale\s+status/, JSON.stringify({
        ipv4: '100.64.0.1',
        backendState: 'Running'
    })),
    
    // Mock kubectl on any k8s host
    mockHost('k8s-master', '{"items": []}'),
    
    // Mock specific command
    mockCommand('whoami', 'mockuser'),
]);

const status = await node.exec!('tailscale status --json');
// Returns: {"ipv4": "100.64.0.1", "backendState": "Running"}
```

---

## 6. Per-Hop Execution Modes

### The Challenge

Current architecture builds **one command** for the whole chain:

```bash
ssh jump-box "ssh target 'actual-command'"
```

Per-hop modes would require intercepting at each hop.

### Option A: Separate Scripts (Recommended)

Keep different execution modes in separate operations:

```typescript
// Script 1: Real execution to jump box
const jumpBox = await createNode().authorize().ssh('jump-box').authorize();
const info = await jumpBox.exec!('hostname');

// Script 2: Mock from jump box to target  
const target = await jumpBox.ssh('target').authorizeMock([...]);
const result = await target.exec!('service status');
```

**Pros**: Simple, clear boundaries, no architecture changes  
**Cons**: More boilerplate

### Option B: Chain Step Modes (Future)

Extend ChainStep to carry execution mode:

```typescript
interface ChainStep {
    type: 'ssh' | 'lxc' | 'docker';
    target: string;
    options?: Record<string, unknown>;
    mode?: 'real' | 'trace' | 'mock' | 'dry-run';  // NEW
}
```

**Pros**: Maximum flexibility  
**Cons**: Complex implementation, unclear semantics

### Option C: Boundary Markers (Future)

Mark where execution mode changes:

```typescript
const node = await createNode()
    .authorize()               // Real from here
    .ssh('jump-box')
    .mockBoundary([...])       // Mock from here
    .ssh('target');
```

**Pros**: Clear mental model  
**Cons**: Requires architecture changes

### Recommendation

**Start with Option A** (separate scripts). Only implement B or C if real use cases emerge.

---

## 7. Grants Integration

### New Capability Grants

```typescript
type CapGrant<'execute'>   // Uses RealExecutor
type CapGrant<'trace'>     // Uses TraceExecutor (NEW)
type CapGrant<'mock'>      // Uses MockerExecutor (NEW)
type CapGrant<'dry-run'>   // Uses DryRunExecutor (existing)
```

### Execution Grant Union

```typescript
type ExecutionGrant = 
    | CapGrant<'execute'>
    | CapGrant<'trace'>
    | CapGrant<'mock'>
    | CapGrant<'dry-run'>;

// exec() is available if ANY execution grant is present
interface INode<G extends Grant> {
    exec: HasAnyGrant<G, ExecutionGrant> extends true
        ? (cmd: string) => Promise<string>
        : undefined;
}
```

### Authorization Methods

```typescript
interface INode<G extends Grant> {
    // Existing
    authorize(): Promise<INode<G | CapGrant<'execute'>>>;
    authorizeDryRun(config?: DryRunConfig): Promise<INode<G | CapGrant<'dry-run'>>>;
    
    // New
    authorizeTrace(): Promise<INode<G | CapGrant<'trace'>>>;
    authorizeMock(rules: MockRule[]): Promise<INode<G | CapGrant<'mock'>>>;
}
```

---

## 8. Default Behavior Proposal

### Current Default: Nothing Works

```typescript
const node = createNode();
// node.exec is undefined - can't do anything
```

### Proposed Default: Trace Mode

```typescript
const node = createNode();  // Implicitly in trace mode
const cmd = await node.exec!('rm -rf /');
// Returns: "rm -rf /" (command string, not executed!)
// Console: [TRACE] rm -rf /
```

**This is the Pit of Success:**
- Safe by default (no accidental execution)
- Useful for prototyping
- Explicit upgrade to real execution

### Implementation

```typescript
export function createNode(): INode<CapGrant<'trace'>> {
    // Start in trace mode - safe default
    return new NodeImpl(new TraceExecutor());
}

// Upgrade to real execution
const realNode = await createNode().authorize();
```

---

## 9. Implementation Phases

### Phase 1: TraceExecutor (1-2 days)

- [ ] Create `src/execution/trace-executor.ts`
- [ ] Add `authorizeTrace()` method to INode
- [ ] Unit tests for TraceExecutor
- [ ] Consider making trace the default

### Phase 2: MockerExecutor (2-3 days)

- [ ] Create `src/execution/mocker-executor.ts`
- [ ] Create helper factories (mockPattern, mockCommand, mockHost)
- [ ] Add `authorizeMock()` method to INode
- [ ] Unit tests for MockerExecutor and rules

### Phase 3: Grants Integration (1 day)

- [ ] Add `CapGrant<'trace'>` and `CapGrant<'mock'>`
- [ ] Update exec gating to accept all execution grants
- [ ] Update type definitions

### Phase 4: Default Behavior (Defer)

- [ ] Evaluate changing default to trace
- [ ] Consider backward compatibility impact
- [ ] Document migration path for existing code

---

## Appendix: Executor Comparison

| Aspect | RealExecutor | DryRunExecutor | TraceExecutor | MockerExecutor |
|--------|--------------|----------------|---------------|----------------|
| **Runs commands** | ✅ Yes | ❌ No | ❌ No | ❌ No |
| **Side effects** | ✅ Real | ❌ None | ❌ None | ❌ None |
| **Returns** | Real output | Mock/receipt | Command string | Rule response |
| **Extensible mocking** | ❌ N/A | ⚠️ Limited | ❌ N/A | ✅ Yes |
| **Use case** | Production | Testing | Debugging | Testing |

---

## Appendix: Migration from Current

### Before (Binary)

```typescript
const node = process.env.DRY_RUN
    ? await createNode().authorizeDryRun()
    : await createNode().authorize();
```

### After (Composable)

```typescript
const node = await createNode()  // Starts in trace mode
    .authorizeMock([               // Add mock rules
        mockPattern('tailscale', /tailscale/, '{"status": "ok"}')
    ]);

// Later, when ready for real execution:
const realNode = await node.authorize();
```

---

*Document Version: 1.0*  
*Last Updated: 2025-12-23*  
*Author: Project-MSET 01 Research*
