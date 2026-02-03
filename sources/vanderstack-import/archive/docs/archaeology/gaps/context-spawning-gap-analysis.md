# Gap Analysis: context-spawning

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-27
- **Commits Reviewed**: 1 (`4182d9e`)
- **Patterns Found**: 3 (SpawnBuilder, spawnWith, spawnContext)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `spawnWith` | `packages/spawn/src/builder.ts` | `packages/tooling/spawn/src/builder.ts` | Identical factory function |
| `spawnContext` | `packages/spawn/src/factory.ts` | `packages/tooling/spawn/src/factory.ts` | Identical implementation using const type parameters |
| `SpawnBuilder` usage | `packages/spawn/src/builder.ts` | `packages/tooling/spawn/src/builder.ts` | API surface (`.cap()`, `.topo()`, `.build()`) preserved |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None) | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Mutable Builder | Immutable Builder | The historical `SpawnBuilder` mutated `this._grants` and cast `this`. The current implementation returns `new SpawnBuilder(...)` with a new grants array. This is safer and more functional. |
| Package Location | `packages/spawn` | `packages/tooling/spawn` | The package was moved from the root `packages/` directory to the `packages/tooling/` subdirectory. |

## Recommendations
1. **[LOW]** Update `packages/tooling/spawn/package.json` description or README to explicitly mention the immutable builder pattern if not already present, as it differs from the original implementation intent (which was likely performance-optimized). However, for configuration/setup, immutability is better.
2. **[LOW]** Ensure all internal documentation references the correct path `packages/tooling/spawn`.
