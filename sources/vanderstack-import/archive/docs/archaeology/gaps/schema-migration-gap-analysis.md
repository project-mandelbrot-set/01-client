# Gap Analysis: schema-migration

## Summary
- **Reviewer**: Jules
- **Date**: 2024-10-23
- **Commits Reviewed**: 0 (No historical commits provided in corpus)
- **Patterns Found**: 3 (Identified via codebase inspection)

## Patterns Preserved ✅

| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Legacy Field Mapping** | *Implicit* | `packages/core/secrets/src/providers/vault.ts` | `VaultSecretProvider` maps `content` -> `data` and `authTag` -> `tag` to support legacy JSON formats on read. |
| **Algorithm Fallback** | *Implicit* | `packages/core/secrets/src/providers/vault.ts` | `VaultCrypto.decrypt` falls back to `aes-256-cbc` if no GCM tag is present, supporting legacy encrypted vaults. |
| **Topology Schema** | *Implicit* | `packages/core/topology/src/schema.ts` | The topology definition uses a formal schema structure, though no automatic migration logic was found. |

## Patterns Missing 🔴

| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Write-Back Migration** | *Conceptual* | N/A | LOW | N/A (Feature Request) |

*Note: Since no historical commits were provided, "Missing" patterns are based on the conceptual gap between "supporting legacy formats" (which exists) and "upgrading legacy formats" (which does not).*

## Patterns Evolved 🔄

| Historical | Current | What Changed |
|------------|---------|--------------|
| **Vault Manager** | **Satchel & VaultSecretProvider** | The monolithic "Vault Manager" appears to have split. `VaultSecretProvider` maintains backward compatibility with legacy formats (CBC, old field names), while `Satchel` (`packages/providers/provider-satchel`) enforces a strict, modern schema (AES-256-GCM only, constant salt). |

## Recommendations

1.  **[LOW]** **Implement `migrate()` method in `VaultSecretProvider`**: While the provider can *read* legacy formats, it currently lacks a method to *upgrade* and save them in the modern format. Adding a `migrate()` method that re-encrypts loaded secrets using the current standard (GCM) would close the loop on schema migration.
2.  **[LOW]** **Standardize Field Names**: The divergence between `VaultSecretProvider` (which supports `content`/`authTag`) and the strict types elsewhere should be documented or unified eventually to remove the legacy adaptation layer.
