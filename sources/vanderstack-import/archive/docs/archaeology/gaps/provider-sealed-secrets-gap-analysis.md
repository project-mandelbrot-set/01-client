# Gap Analysis: provider-sealed-secrets

## Summary
- **Reviewer**: Jules
- **Date**: 2024-05-18
- **Commits Reviewed**: 0 (Conceptual review only)
- **Patterns Found**: 4

## Patterns Preserved ✅

| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Crypto Implementation** | Conceptual (kubeseal replacement) | `provider-sealed-secrets/src/provider.ts` | Implements native Node.js crypto (RSA-OAEP) instead of wrapping `kubeseal` binary |
| **Verification Logic** | Conceptual (historical `verifyCertificate`) | `provider-sealed-secrets/src/provider.ts` | Implements `verifyCertificate` checking for RSA key type |
| **Sealing Logic** | Conceptual (historical `seal`) | `provider-sealed-secrets/src/provider.ts` | Implements full `seal` method with scope support (strict, namespace-wide, cluster-wide) |
| **Provider Definition** | Standard Architecture | `provider-sealed-secrets/src/provider.ts` | Uses `defineProvider`, `capGrant`, `platGrant` correctly |

## Patterns Missing 🔴

| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Schema Validation** | Standard Architecture | N/A | HIGH | N/A (Needs Zod implementation) |
| **Kubeseal Integration** | `examples/check-sealed-secrets.ts` | 55-58 | MEDIUM | N/A (Current provider is pure-JS, lacks CLI wrapper fallback) |
| **Certificate Fetching** | `examples/k8s-fetch-sealed-secrets-cert.ts` | 33-38 | MEDIUM | N/A (Logic exists in examples but not in provider) |
| **Bootstrap Logic** | `examples/check-sealed-secrets.ts` | 34-44 | MEDIUM | N/A (Controller installation logic missing from provider) |

## Patterns Evolved 🔄

| Historical | Current | What Changed |
|------------|---------|--------------|
| **CLI Wrapping** | `kubeseal` binary usage | Native Node.js Crypto | The provider moved from wrapping the `kubeseal` CLI (referenced in examples) to a pure TypeScript implementation using `node:crypto`. This is a positive evolution for portability but loses some CLI parity. |

## Recommendations

1.  **[HIGH] Implement Zod Schema**: The current provider lacks runtime validation for inputs. Add `z.object({...})` schema to `defineProvider`.
2.  **[MEDIUM] Port Certificate Fetching**: Move the logic from `examples/k8s-fetch-sealed-secrets-cert.ts` into the provider as a `fetchCertificate` method.
3.  **[MEDIUM] Add Controller Bootstrap**: Move the controller installation logic from `examples/check-sealed-secrets.ts` into a `bootstrap()` method in the provider.
4.  **[LOW] Add CLI Wrapper**: Consider adding a `useCli: true` option to optionally use the `kubeseal` binary if installed, for parity verification.
