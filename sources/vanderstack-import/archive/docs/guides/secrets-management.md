# Secrets Management

MSET 01 Client uses a **Just-In-Time (JIT)** secret resolution strategy. Secrets are not loaded into environment variables globally; they are resolved only when a specific operation needs them.

## Philosophy

> "Secrets flow where needed, leave no trace, and the system always knows where they came from."
>
> — *Founding principle, commit 545564f*

The **Secret Satchel Pattern** embodies four principles:

1. **Declared Early, Resolved Late** — Secrets are specified at chain construction but not fetched until execution time
2. **Scoped Per-Command** — Minimum exposure; secrets only exist in memory for the duration they're needed
3. **Leave No Trace** — No secrets in environment variables, no secrets in logs
4. **Provenance Tracking** — The system records which vault/source provided each secret

## The 3 Layers of Resolution

When code asks for a secret (e.g., `SSH_KEY`), the system checks sources in this order:

1.  **Manual Overrides** (`withSecrets`)
2.  **Secret Provider Chain** (Vault, Env, etc.)
3.  **Context Resolution** (Custom extensions)

### 1. Manual Overrides

Useful for testing or one-off scripts where you have the secret in memory.

```typescript
// Fluent API
mset().withSecrets({ 
    'SSH_KEY': '...' 
}).ssh('host');

// Context API
// (Passed directly to provider methods usually)
```

### 2. The Secret Chain

This is the standard way to manage secrets in production. The chain tries multiple providers in order.

#### Vault Provider (`.vault()`)
Reads from an encrypted JSON file (`secrets.enc.json`). This is the **recommended** approach for local development and CI.

```typescript
// Load from default .mset.key and secrets.enc.json
await mset().vault().exec('...');
```

#### Environment Provider
Reads from `process.env`. Useful for CI/CD pipelines where secrets are injected as env vars.

```typescript
// Automatically included in default chain
// export SSH_KEY=...
```

### 3. Context Resolution

For advanced use cases, you can implement a custom `SecretsExtension` to fetch secrets from external systems (e.g., AWS Secrets Manager, HashiCorp Vault).

```typescript
class AwsSecretsExtension implements IContextExtension {
    async onSecretResolve(key: string) {
        return aws.getSecretValue(key);
    }
}

ctx.extend(new AwsSecretsExtension());
```

## Best Practices

### 1. Scope Your Secrets
Don't give a context access to all secrets. Only claim the grants you need.

```typescript
// Only asks for SSH_KEY, not DATABASE_PASSWORD
await ctx.claim(secGrant('SSH_KEY'));
```

### 2. Use the Vault for Local Dev
Avoid plain text `.env` files. Use the encrypted vault.

```bash
# Create a new vault
pnpm mset vault init

# Add a secret
pnpm mset vault set SSH_KEY "..."
```

### 3. Rotate Keys Frequently
Because secrets are resolved JIT, you can rotate the underlying values without restarting long-running processes (if your custom provider supports polling).

## Key Naming Conventions

Follow these naming patterns for consistency and discoverability:

### SSH Keys

| Pattern | Example | Use Case |
|---------|---------|----------|
| `FLEET_SSH_PRIVATE_KEY` | Universal SSH key | Works across all fleet hosts |
| `<HOST>_SSH_KEY` | `PROXMOX_1_SSH_KEY` | Host-specific fallback |
| `<ROLE>_SSH_KEY` | `ADMIN_SSH_KEY` | Role-based access |

### API Tokens

| Pattern | Example | Notes |
|---------|---------|-------|
| `GH_PAT` or `GITHUB_PAT` | GitHub Personal Access Token | Use `GH_PAT` (shorter) |
| `<SERVICE>_API_KEY` | `TAILSCALE_API_KEY` | Service-specific |
| `<SERVICE>_TOKEN` | `REGISTRY_TOKEN` | Alternative naming |

### Cloud Credentials

| Pattern | Example |
|---------|---------|
| `AWS_ACCESS_KEY_ID` | Standard AWS naming |
| `AWS_SECRET_ACCESS_KEY` | Standard AWS naming |
| `<PROVIDER>_<TYPE>` | `GCP_SERVICE_ACCOUNT_JSON` |

### Discovery Tips

```typescript
// List all SSH-related keys
const vault = new VaultSecretProvider();
const sshKeys = vault.listKeys().filter(k => 
    k.includes('SSH') || k.includes('KEY')
);
```

## Troubleshooting

### "Secret not found"

If you get a `Secret not found` error, use the `listKeys()` method to debug what the provider actually sees.

```typescript
import { VaultSecretProvider } from '@mset/secrets';

const vault = new VaultSecretProvider();
// ⚠️ Don't log values, only keys!
console.log('Available keys:', vault.listKeys());
```

### Common Issues
1.  **Case Sensitivity**: `SSH_KEY` is not `ssh_key`.
2.  **Vault Path**: Ensure `vaultPath` points to the correct `secrets.enc.json` file.
3.  **Encryption Key**: Ensure `.mset.key` is present and has the correct permission (600).

