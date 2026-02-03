# Gap Analysis: unit-testing

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-22
- **Commits Reviewed**: 10
- **Patterns Found**: 8

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Testing Ethos** | `407834c:docs/guides/testing-ethos.md` | `docs/guides/testing-ethos.md` | Philosophy of "Composable Steps" and "Two-Tier Testing" is preserved. |
| **Testing Helpers** | `20fc541:packages/tooling/testing/src/index.ts` | `packages/tooling/testing/src/index.ts` | `createMockContext`, `createExecContext` and other helpers are present and match historical API. |
| **Extensive Client Tests** | `e12b9df:packages/client/client/tests/exports.test.ts` | `packages/client/client/tests/exports.test.ts` | Extensive export verification tests for `@mset/client` are present. |
| **Mock Satisfies Execute** | `bb7cb25:packages/core/grants/src/info/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | The logic `if (value === 'execute' && capabilities.includes('mock'))` is preserved in `hasGrantIn`. |
| **Mock Helpers & Streaming** | `9e4c65b:packages/providers/provider-community-scripts/src/mock-data.ts` | `packages/providers/provider-community-scripts/src/mock-data.ts` | Mock data generators and streaming logic tests are preserved. |
| **Whiptail Shim Pattern** | `c54e5aa:packages/providers/provider-community-scripts/src/provider.ts` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Logic moved to `prompt-matchers.ts` but the pattern of bypassing whiptail via a shim is preserved and evolved. |
| **Dual-SHA Validation** | `cc62f83:packages/providers/provider-community-scripts/src/sha-validator.ts` | `packages/providers/provider-community-scripts/src/sha-validator.ts` | The strategy of validating both main script and build function SHAs is preserved. |
| **Integration Test Examples** | `7ff3f5f:examples/deploy-antigravity-dx-test.ts` | `examples/deploy-antigravity-dx-test.ts` | The integration test example using `result` helpers is preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **None** | - | - | - | - |
*No missing patterns detected. All key historical unit-testing artifacts appear to be present in the current codebase.*

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Whiptail Shim Location** | `provider.ts` (inline function) | `prompt-matchers.ts` (dedicated module) | The `buildWhiptailShim` logic was extracted from the main provider file into a dedicated `prompt-matchers.ts` module for better organization and testability. |
| **Vitest Configuration** | Root `vitest.config.ts` (implied in some contexts) | Package-level `vitest.config.ts` | Testing configuration seems distributed across packages rather than centralized in the root, or at least no root `vitest.config.ts` was found in the file list (though `ls` showed it wasn't there, `read_file` failed). *Correction*: `ls` output showed `vitest.config.ts` was NOT in root. |

## Recommendations
1. **[LOW]** Centralize or Standardize `vitest.config.ts`: Consider if a root-level config or a shared config package would benefit consistency, as currently many packages have their own config.
2. **[LOW]** Maintain `Testing Ethos`: Ensure new contributors read `docs/guides/testing-ethos.md` to maintain the "Two-Tier Testing" discipline.
