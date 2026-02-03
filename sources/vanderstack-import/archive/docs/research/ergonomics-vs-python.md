# Research: mset Ergonomics vs. Python Scripting

## Overview
This document captures the comparative analysis of using the `@mset/client-fluent` library versus traditional Python scripting for infrastructure deployment and management.

## Ergonomic Advantages of mset

### 1. Topology as Code (The "Fluent" Win)
In Python, navigating from **Local → SSH → LXC → Docker** usually involves nested `subprocess` calls, complex string interpolation, or managing multiple connection objects. 
With `mset`, the topology is expressed linearly:
```typescript
const chain = mset()
    .ssh(HOST)
    .pct(LXC_ID)
    .docker(CONTAINER);
```
This maps perfectly to how we think about the infrastructure. The "ceremony" of establishing tunnels or managing state between hops is handled entirely by the middleware.

### 2. Progressive Execution (The "Safety" Win)
The implementation of `mock`, `trace`, and `real` modes is a first-class citizen. 
- **Python**: Requires custom "dry-run" logic (e.g., `if dry_run: print(cmd) else: run(cmd)`).
- **mset**: Allows verifying the *entire* logic in `mock` mode, seeing exact commands in `trace`, and flipping to `real` with a single flag. Granular promotion (e.g., `promoteToReal()` for just the SSH step) provides high confidence before execution.

### 3. Integrated Secrets & Types
Using `.vault()` to automatically inject secrets based on the target host is cleaner than managing `.env` files or `os.environ.get()` calls. TypeScript's type safety prevents common errors like missing required options or incorrect container targeting.

### 4. Ecosystem Synergy
For TypeScript/Vite projects like `antigravity-manager`, a TypeScript deployment script allows:
- Shared types between app and deployer.
- Direct import of build metadata.
- Reduced context-switching tax.

---

## The "Upfront Setup" vs. Python's Implicits

### mset Upfront Setup (Current State)
Currently, `mset` requires some architectural scaffolding:
1. **Middleware Stack**: Defining how the chain resolves (Topology, Vault).
2. **Executor Interface**: Handling `Real`, `Mock`, `Trace`, and `DryRun` logic.
3. **Encrypted Vault**: Structured secret store (`secrets.enc.json`) and master key.
4. **Type Definitions**: Explicit options for SSH, LXC, and Docker.

### Python's Approach (Implicit)
Python avoids this by relying on system-level implicits:
- **The "String-Bash" Shortcut**: Handing a long string to the system shell and assuming SSH keys/permissions are set up in the background.
- **No Abstraction Layer**: Assuming execution is always real on the local shell.
- **Global State**: Relying on global environment variables or local files.

---

## Roadmap to "Zero-Config" Ergonomics

To make `mset` as easy to jump into as Python (or easier), the following "Standard Library" features are planned:

1. **Ambient Vault**: Automatically looking for `MSET_KEY` or a local `.mset.key` file.
2. **Local-First Chain**: Defaulting to a local shell (`LocalExecutor`) so `mset().exec('cmd')` works out of the box.
3. **Declarative Sudo/Env**: Handling `sudo` prompts and environment propagation through the chain (e.g., `.sudo().env({...})`).
4. **Path Resolution**: Smart project root discovery for consistent relative path resolution.

## Conclusion
The ergonomics of `mset` trade a small amount of initial complexity for a massive increase in **observability, safety, and composability**. By moving from a "configurable library" to a "pre-configured client," `mset` will provide the simplicity of a script with the power of a distributed topology.
