# Why Not Raw Scripts?

A common question is: *"Why do I need all this structure? Why can't I just write a Python script or a Bash script?"*

## The "Pit of Success"

Raw scripts start fast but degrade quickly as complexity grows. MSET 01 Client is designed to keep you in the "Pit of Success"—making the right thing easy and the wrong thing hard.

## Gap Analysis

| Feature | Raw Script (Bash/Python) | MSET 01 Client |
|---------|--------------------------|----------------|
| **Safety** | ❌ None. `rm -rf /` runs happily. | ✅ **ProdGuard** blocks dangerous ops on prod. |
| **Secrets** | ❌ Env vars (leaky) or hardcoded. | ✅ **Just-In-Time** resolution from Vault. |
| **Typing** | ❌ Stringly typed. | ✅ **Strongly typed**. `ssh('prod')` knows 'prod' exists. |
| **Routing** | ❌ Manual `ssh -t ...` chaining. | ✅ **Graph Routing**. Auto-calculates hops. |
| **Testing** | ❌ Hard to mock subprocesses. | ✅ **Mock/Trace Modes** built-in. |
| **Audit** | ❌ Stdout only. | ✅ **Structured Audit Logs** (JSON). |

## The "Works on My Machine" Problem

**Raw Script:**
- Relies on local SSH config (`~/.ssh/config`).
- Relies on local environment variables.
- Relies on specific versions of tools installed locally.

**MSET Client:**
- **Encapsulated Topology**: Connection details are in the code/config, not user's home dir.
- **Encapsulated Secrets**: Fetched from a shared vault, not user's env.
- **Encapsulated Tools**: Providers adapterize the tools, handling version differences.

## Conclusion

Use **Raw Scripts** for:
- One-off tasks that will never be shared.
- Simple local file manipulations.

Use **MSET Client** for:
- **Shared Infrastructure Automation**: Code that teammates need to run.
- **Production Operations**: Where safety and audit trails matter.
- **Complex Workflows**: Multi-hop, multi-tool orchestration.
