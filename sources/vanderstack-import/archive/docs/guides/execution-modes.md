# Execution Modes

One of the most powerful features of MSET 01 Client is the ability to change **how** code executes without changing the code itself.

## The 5 Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| **Real** | Executes commands on actual infrastructure. | Production, Deployment |
| **Mock** | Returns simulated responses without network calls. | Unit Testing, Offline Dev |
| **Trace** | Logs what *would* happen, returns success. | Debugging logic flow |
| **DryRun** | Validates commands (syntax, connectivity) but skips side-effects. | Pre-flight checks |
| **Interactive** | Opens a session for human control. | Debugging, Manual intervention |

## Setting the Mode

You can set the mode globally or per-step.

### Global Mode

```typescript
// Run everything in mock mode
await mset({ mock: true }).ssh('prod').exec('reboot');
```

### Per-Step Mode

You can mix modes in a single chain. This is incredibly useful for **progressive execution**.

```typescript
await mset()
    .ssh('jump', { mode: 'real' })   // Really connect to jump host
    .ssh('prod', { mode: 'mock' })   // Mock the connection to prod
    .exec('reboot');                 // Mock the reboot command
```

## Mock Mode Details

In mock mode, the system returns default success responses. You can customize these responses for testing.

```typescript
// Configure mock responses
mockExecutor.setMockData('cat /etc/os-release', 'PRETTY_NAME="Ubuntu 24.04"');

// Now this returns your mock data
const result = await mset({ mock: true }).exec('cat /etc/os-release');
```

## Trace Mode Details

Trace mode is like a "dry run" that just logs intent. It's useful for verifying your logic generates the correct sequence of commands.

```typescript
const result = await mset({ trace: true })
    .ssh('host')
    .exec('complex-deploy-script.sh');

// result.chain contains the full path
// result.command is 'complex-deploy-script.sh'
```

## Secure Environment (`secureEnv`)

By default, `RealExecutor` runs in **Secure Environment** mode. This means:

1.  It does **NOT** inherit `process.env` from your local machine.
2.  It only passes explicitly allowed variables (like `PATH`, `TERM`).
3.  It injects only the secrets you explicitly resolved.

This prevents accidental leakage of local API keys or tokens into remote sessions.

```typescript
// Explicitly pass an env var if needed
await ctx.use(ShellProvider).exec('echo $MY_VAR', {
    env: { MY_VAR: 'explicitly-passed' }
});
```
