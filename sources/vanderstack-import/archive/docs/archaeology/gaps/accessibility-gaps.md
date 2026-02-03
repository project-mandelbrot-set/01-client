# Accessibility Gaps: Runtime & Tooling Blockers

> **Purpose**: Documents blockers that prevent agents and operators from using MSET in common deployment scenarios.

---

## Executive Summary

The core MSET functionality (vault decryption, SSH key management, multi-hop execution) is **complete and working**. However, runtime environment constraints and missing tooling create adoption barriers.

| Barrier | Impact | Priority |
|---------|--------|----------|
| No CLI entrypoint | Can't use without build step | **HIGH** |
| Node.js required | Agents in Python-only environments blocked | **MEDIUM** |
| Missing providers | CloudflareClient, FileTransfer not migrated | **LOW** |

---

## Runtime Blockers

### 1. No CLI Entrypoint

There's no single command to execute MSET operations:

```bash
# What we need:
npx @mset/cli exec --vault ./secrets.enc.json --host proxmox-1 "hostname"

# What's required today:
pnpm install
pnpm build
# Create a script file
npx tsx my-script.ts
```

**Recommendation**: Create `@mset/cli` package with npx-friendly entrypoint.

### 2. Node.js Runtime Requirement

MSET is TypeScript-only. Agents working in Python-only containers must reimplement functionality:

```
❌ No Node.js in container
❌ No TypeScript compiler
✅ Python 3.12 available
```

**Recommendation**: 
- Create portable single-file binary (via `pkg` or `esbuild`)
- Or: Create Python subprocess wrapper that calls CLI

---

## Missing Provider Migrations

These utilities exist in archived documentation (`functional_logic.md`) but are not migrated to packages:

### CloudflareClient

```typescript
// Needs: @mset/provider-cloudflare
export class CloudflareClient {
    upsertRecord(domain: string, recordName: string, ip: string): Promise<void>;
    getZoneId(domain: string): Promise<string>;
    createRecord(zoneId: string, record: DNSRecord): Promise<void>;
    updateRecord(zoneId: string, recordId: string, record: DNSRecord): Promise<void>;
}
```

**Status**: Code exists in backup, needs package creation.

### FileTransfer

```typescript
// Needs: Add to @mset/provider-fs or new package
export const FileTransfer = {
    streamTo(exec: ExecFn, remotePath: string, content: string): Promise<void>;
    uploadFile(exec: ExecFn, localPath: string, remotePath: string): Promise<void>;
    downloadFile(exec: ExecFn, remotePath: string, localPath: string): Promise<void>;
    uploadDirectory(exec: ExecFn, localDir: string, remoteDir: string): Promise<void>;
};
```

**Status**: Pattern documented, needs package integration.

---

## What Works Today

These components are complete and production-ready:

| Component | Package | Status |
|-----------|---------|--------|
| Vault Decryption | `@mset/secrets` VaultCrypto | ✅ Complete |
| SSH Key Management | `@mset/exec-ssh` SshKeyManager | ✅ Complete |
| Multi-hop Execution | `@mset/exec-real` RealExecutor | ✅ Complete |
| Topology Graph | `@mset/topology` | ✅ Complete |
| Satchel (passphrase) | `@mset/provider-satchel` | ✅ Complete |

---

## Recommended Roadmap

### Phase 1: CLI (Highest Impact)

```bash
# Target usage:
npx @mset/cli exec --chain "ssh:proxmox-1 -> lxc:100" "docker ps"
npx @mset/cli vault --decrypt ./secrets.enc.json --key ./.mset.key
```

### Phase 2: Portable Runtime

```bash
# Single-file binary for environments without Node.js
curl -L https://github.com/vanderstack/mset/releases/latest/mset-linux-x64 -o mset
chmod +x mset
./mset exec --vault ./secrets.enc.json "hostname"
```

### Phase 3: Missing Providers

- `@mset/provider-cloudflare` - DNS automation
- FileTransfer utilities in `@mset/provider-fs`

---

## See Also

- [Agent Bootstrap Architecture](./agent-bootstrap.md) — Secure agent onboarding
- [Why 01-Client](../why-01-client.md) — Orchestration philosophy
