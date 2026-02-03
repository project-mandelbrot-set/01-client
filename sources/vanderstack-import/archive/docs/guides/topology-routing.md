# Topology & Routing

MSET 01 Client treats your infrastructure as a **Graph**. Nodes are hosts/containers, and edges are connection methods (SSH, Docker, LXC).

> "The graph knows how to reach any node—operators don't need to remember the path."
>
> — *Founding principle, commit 6917f4c*

This is the **Living Graph Engine** philosophy: your infrastructure topology is a first-class citizen, not an afterthought.

## The Problem: Jump Hosts

Connecting to a deep resource usually requires a chain of commands:

```bash
# The hard way
ssh -t jump-host ssh -t prod-host docker exec -it app-container bash
```

This is brittle. If `prod-host` moves behind a different jump host, your script breaks.

## The Solution: Graph Routing

You define the **Topology Graph**, and the client finds the path.

```typescript
// Define the graph
const graph = createTopologyGraph();

graph.addNode({ id: 'jump', type: 'host' });
graph.addNode({ id: 'prod', type: 'host' });
graph.addNode({ id: 'app', type: 'docker', parent: 'prod' });

graph.addEdge({ from: 'local', to: 'jump', method: 'ssh' });
graph.addEdge({ from: 'jump', to: 'prod', method: 'ssh' });
graph.addEdge({ from: 'prod', to: 'app', method: 'docker' });

// Register the extension
ctx.extend(new TopologyExtension(graph));
```

## Automatic Routing

Now you just ask for the destination. The system calculates the hops.

```typescript
// Automatically hops local -> jump -> prod -> app
const appCtx = await ctx.spawn('app');

await appCtx.use(ShellProvider).exec('ls /app');
```

## Fluent API & Topology

The Fluent API builds a linear topology graph automatically as you chain methods.

```typescript
// Builds graph: local -> jump -> prod -> container
await mset()
    .ssh('jump')
    .ssh('prod')
    .docker('container')
    .exec('ls');
```

This allows the `exec` command to know exactly how to route execution through the chain, handling all the SSH tunneling and command wrapping for you.

## Troubleshooting

### "I can't connect to a private IP"

If you see timeouts connecting to a private IP (e.g., `192.168.x.x`), you likely forgot to tell the system *how* to get there.

**Bad:**
```typescript
// System tries to connect directly from your laptop -> fail
mset().ssh('192.168.1.69');
```

**Good:**
```typescript
// System hops through the public jump host -> success
mset().ssh('jump-host').ssh('192.168.1.69');
```

### Debugging Routing

Use **Trace Mode** to see exactly what the system is doing.

```typescript
// Will print: [SSH] jump-host -> [SSH] 192.168.1.69
mset({ trace: true }).ssh('jump-host').ssh('192.168.1.69');
```
