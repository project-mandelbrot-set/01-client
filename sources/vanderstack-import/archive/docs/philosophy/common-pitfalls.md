# Common Pitfalls & Anti-Patterns

In analyzing the codebase, we found several recurring patterns that indicate "fighting the system" rather than using it. Here is how to avoid them.

## 1. The "Trust Gap" (Manual Verification)

**Anti-Pattern**: Writing scripts to manually `echo $(hostname)` to verify you are on the right server.

```typescript
// ❌ Don't do this manually everywhere
await ssh.exec('hostname'); 
```

**Better Way**: Trust the **Topology Graph**. If you defined the edge `jump -> prod`, the system *guarantees* the path. Use **Trace Mode** to verify the routing logic once, then trust it.

```typescript
// ✅ Use Trace Mode to verify logic
await mset({ trace: true }).ssh('prod').exec('...');
```

## 2. The "Hardcoded IP" Trap

**Anti-Pattern**: Hardcoding IPs in scripts.

```typescript
// ❌ Brittle
const lxcIp = '192.168.1.69';
```

**Better Way**: Use **Node IDs** in the topology.

```typescript
// ✅ Robust
const ctx = await ctx.spawn('prod-k3s-01'); // Resolves to IP from config
```

## 3. The "Secret Peek"

**Anti-Pattern**: Printing secrets to console to debug them.

```typescript
// ❌ Security Risk
console.log(await ctx.resolveSecret('KEY'));
```

**Better Way**: Use `listKeys()` to verify *existence* without revealing *value*.

```typescript
// ✅ Safe
const keys = vault.listKeys();
console.log(keys.includes('KEY'));
```

## 4. The "Happy Path" Assumption

**Anti-Pattern**: Assuming `apt-get install` will always work.

**Better Way**: Build **Resilience**. Expect locks, network flakes, and timeouts. Wrap critical setup steps in retry logic or use idempotent providers (like the Ansible or Terraform providers) which handle this for you.
