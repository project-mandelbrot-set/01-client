# DX Friction Points - Debugging Session 2025-12-31

Friction points discovered while testing multi-hop SSH to proxmox-3/4.

## 1. Silent Vault Resolution Failure

**Problem**: When `mset().vault()` uses wrong `projectRoot` (e.g., cwd = examples/), the vault appears to load but contains no secrets. Error only surfaces at `getSecret()` time with generic message.

**Current Error**: `Secret 'X' not found in vault. Tip: Check that the secret exists in your vault file`

**Better Error Would Be**:
```
Secret 'FLEET_SSH_PRIVATE_KEY' not found.
Vault loaded from: /path/to/examples/secrets.enc.json (0 keys)
Did you mean to use projectRoot? Try: mset({ projectRoot: '/path/to/project' })
Available keys in /path/to/project/secrets.enc.json: [22 keys]
```

## 2. SSH Hostname Resolution Buried in stderr

**Problem**: DNS failure (`Could not resolve hostname proxmox-1`) returns as exitCode=1 with error in stderr, not surfaced as thrown error.

**DX Issue**: Agent had to dump full result JSON to see the actual error message buried in stderr.

**Better Behavior**: Executor should detect SSH-specific failures and throw `AgentDiagnosticError` with:
- Clear message: "SSH connection to 'proxmox-1' failed: hostname not resolvable"
- Suggestion: "Use FQDN (e.g., server-1.homelab.example) or check DNS"
- Context: Host looked up, error type

## 3. projectRoot Defaulting to cwd

**Problem**: `mset().vault()` defaults `projectRoot` to `process.cwd()`, which breaks when running from subdirectories.

**Better Default**: Look for `secrets.enc.json` by walking up directory tree, similar to how Git finds `.git`.

## 4. Multi-hop Secret Resolution Confusion

**Problem**: The error "SSH Key Secret 'X' not found in resolved secrets" doesn't indicate whether:
- The secret doesn't exist in vault
- The secret exists but wasn't resolved before execution
- The secret was resolved but not passed to executor

**Better Error Would Include**:
- Vault key count
- List of secrets that WERE resolved
- Which step in the chain needs the secret

## 5. Empty stdout/stderr with exitCode 1

**Problem**: fluent API returns empty strings when SSH debug output goes to stderr but is truncated or filtered.

**Better Behavior**: Always preserve full stderr for debugging.

---

## Recommendations

| Priority | Fix | Effort |
|----------|-----|--------|
| P1 | Detect SSH hostname errors and throw rich error | Low |
| P1 | Include vault path and key count in secret errors | Low |
| P2 | Walk up directory tree to find vault | Medium |
| P2 | Add `{ verbose: true }` option that logs resolution chain | Low |
| P3 | Preflight validation for secrets before execution | Medium |
