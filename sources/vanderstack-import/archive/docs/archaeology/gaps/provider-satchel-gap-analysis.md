# Gap Analysis: provider-satchel

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 2
- **Patterns Found**: 15

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **SatchelProvider** | `c964fd4:src/provider.ts` | `packages/providers/provider-satchel/src/provider.ts` | Fully preserved including `attach`, `create`, `unlock`, `load` |
| **Satchel Class** | `c964fd4:src/satchel.ts` | `packages/providers/provider-satchel/src/satchel.ts` | `createSync`, `unlockSync`, `encrypt`, `decrypt` all preserved |
| **Mock Implementation** | `c964fd4:src/provider.ts` | `packages/providers/provider-satchel/src/provider.ts` | `MockSatchel` and `createMockAPI` preserved |
| **Encryption Algo** | `c964fd4:src/satchel.ts` | `packages/providers/provider-satchel/src/satchel.ts` | `aes-256-gcm` with `scrypt` key derivation preserved |
| **ISatchel Interface** | `c964fd4:src/types.ts` | `packages/providers/provider-satchel/src/types.ts` | `get`, `has`, `keys`, `export`, `save` fully preserved |
| **SatchelAPI Interface** | `c964fd4:src/types.ts` | `packages/providers/provider-satchel/src/types.ts` | `create`, `unlock`, `load` fully preserved |
| **Provider Registry** | `49618fa:src/registry.ts` | `packages/providers/provider-registry/src/registry.ts` | Immutable `add` pattern and `get` logic preserved |
| **Registry Metadata** | `49618fa:src/registry.ts` | `packages/providers/provider-registry/src/registry.ts` | `ProviderMeta` interface preserved |
| **Registry Methods** | `49618fa:src/registry.ts` | `packages/providers/provider-registry/src/registry.ts` | `list`, `listMeta`, `merge` preserved |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **None** | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Provider Definition** | `.requires(capGrant('execute'))` | `.requires(capGrant('execute')).requires(platGrant('linux'))` | Added platform grant requirement for stricter safety |
| **Test Grant Assertion** | `.assertGrant(capGrant('mock'))` | `.claim(capGrant('mock')).claim(platGrant('linux'))` | Updated to use `claim` and include new `platGrant` requirement |
| **Imports** | `import { capGrant } from '@mset/grants'` | `import { capGrant, platGrant } from '@mset/contrib'` | Imports moved to `@mset/contrib` facade (though `provider.ts` still imports grants from `@mset/contrib`, `provider.test.ts` imports from `@mset/grants`) |

## Recommendations
1. **[LOW]** Update `provider.test.ts` imports to consistently use `@mset/contrib` if that is the preferred facade, or stick to `@mset/grants` if specific granularity is desired. Currently it's mixed.
2. **[LOW]** The `SatchelSecretProvider` adapter exists in `@mset/secrets` but isn't explicitly mentioned in the historical commit (it was likely part of a broader secrets commit). It's a good integration pattern to document in future guides.
