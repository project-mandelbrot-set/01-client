# Streaming Execution Guide

> Real-time output for long-running commands

This guide covers streaming execution patterns in MSET - how to get real-time output from commands instead of waiting for completion.

---

## Quick Start

### Fluent API (Scripter-Friendly)

```typescript
import { mset } from '@mset/client-fluent';

// AsyncGenerator pattern - maximum control
for await (const chunk of mset().execStream('npm install')) {
    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
}

// Callback pattern - simpler for fire-and-forget
await mset().exec('npm install', {
    onStdout: (data) => console.log(data),
    onStderr: (data) => console.error(data),
    onExit: (code) => console.log('Exit code:', code)
});
```

### Provider-Level

```typescript
import { ShellProvider } from '@mset/provider-shell';

const shell = ShellProvider.attach(ctx);

for await (const chunk of shell.execStream('make build')) {
    if (chunk.type === 'stdout') console.log(chunk.data);
}
```

### Core Executor

```typescript
import { realStreamingExecutor } from '@mset/executor';

for await (const chunk of realStreamingExecutor.executeStream('long-command')) {
    // Handle chunks...
}
```

---

## When to Use Streaming

| Scenario | Buffered `exec()` | Streaming `execStream()` |
|----------|-------------------|--------------------------|
| Quick commands (< 1s) | ✅ Preferred | Overkill |
| Long builds | ❌ No feedback | ✅ Real-time progress |
| AI agent output | ❌ Blocks until done | ✅ Token-by-token |
| Package upgrades | ❌ User waits blindly | ✅ See what's happening |
| Log tailing | ❌ Impossible | ✅ Continuous stream |

---

## Chunk Types

All streaming methods yield `StreamChunk` objects:

```typescript
interface StreamChunk {
    type: 'stdout' | 'stderr' | 'exit';
    data?: string;      // For stdout/stderr
    code?: number;      // For exit (the exit code)
    timestamp: Date;    // When received
}
```

---

## Provider Support

| Provider | Method | Streaming |
|----------|--------|-----------|
| `@mset/executor` | `realStreamingExecutor.executeStream()` | ✅ Real |
| `provider-shell` | `shell.execStream()` | ✅ Real |
| `provider-ssh` | `connection.execStream()` | ✅ Real |
| `provider-proxmox` | `pctExecStream()` | ✅ Real |
| `client-fluent` | `mset().execStream()` | ✅ Real (local) |

---

## Mock Mode

In mock mode, streaming methods yield mock chunks immediately:

```typescript
// Mock mode
const result = mset({ mock: true }).execStream('npm install');
for await (const chunk of result) {
    // chunk.data will be "[MOCK] Executed: npm install"
}
```

---

## Error Handling

```typescript
try {
    for await (const chunk of executor.executeStream('may-fail')) {
        if (chunk.type === 'stderr') {
            console.error('Error output:', chunk.data);
        }
        if (chunk.type === 'exit' && chunk.code !== 0) {
            console.error('Command failed with code:', chunk.code);
        }
    }
} catch (error) {
    console.error('Stream error:', error);
}
```

---

*See also: [Implementation Journey: execStream](../packages/contrib/contrib/docs/implementation-journey-execstream.md)*
