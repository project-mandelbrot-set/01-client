# Gap Analysis: `provider-json`

## 1. Executive Summary

The `provider-json` package represents a **Partial Implementation** of the intended design. While it successfully adopts the modern `defineProvider` architecture and effectively composes the `FsProvider` for file operations, it completely fails to deliver on its primary value proposition: **Schema Validation**.

The package description claims "type-safe JSON read/write with validation," but the implementation lacks any runtime validation mechanism (e.g., Zod integration via `.withSchema()`). This leaves the provider in a state of "Type Theater," where TypeScript types promise safety that the runtime code does not enforce, violating the "Eliminate Runtime Footgun" philosophy.

## 2. Detailed Findings

### 2.1. Patterns Preserved

*   **Builder Pattern:** The provider correctly uses the `defineProvider` fluent builder from `@mset/contrib` to construct its definition, adhering to the standard provider authoring workflow.
*   **Provider Composition:** The "Real" implementation correctly avoids reinventing the wheel by internally composing `FsProvider` (`FsProvider.createReal(ctx, undefined)`), demonstrating the "Leverage, Don't Replace" principle.
*   **Mock/Real Separation:** The provider maintains a clean separation between its in-memory mock implementation (using a `Map`) and the real filesystem implementation, supporting the "Trace by Default" and testing ethos.
*   **Grant System Integration:** The provider correctly declares its requirements using `requires(capGrant('execute'))` and `requires(platGrant('linux'))`, integrating with the type-safe grant system.

### 2.2. Patterns Lost (Regressions)

*   **Runtime Schema Validation (`withSchema`):** The historical concept of binding a Zod schema to a provider (e.g., `.withSchema(MySchema)`) to enforce structure at runtime is entirely missing. The `read<T>` method blindly casts parsed JSON to `T` without verification.
    *   *Impact:* Agents relying on this provider might crash or behave unpredictably if the disk content does not match the expected type, failing the "Pit of Success" goal.
*   **Validation Logic:** There is no integration with `zod` or any other validation library in `package.json` or the source code.
*   **Type Safety Promises:** The `package.json` description "type-safe JSON read/write with validation" is currently misleading, as the "validation" component is non-existent.

### 2.3. Patterns Evolved

*   **Standalone Packaging:** The provider now exists as a scoped package `@mset/provider-json`, moving away from monolithic client structures.
*   **Patch Semantics:** The `patch` method has evolved to perform a read-modify-write cycle with a shallow merge, providing a convenience utility that abstracts the underlying filesystem operations.

## 3. Recommendations

1.  **Restore Schema Support:** Extend `defineProvider` (or the `JsonProvider` specifically) to accept a Zod schema, allowing usage like `json().schema(MyConfigSchema).read('config.json')`.
2.  **Add Zod Dependency:** Introduce `zod` as a dependency to enable runtime parsing and validation.
3.  **Update Documentation:** Until validation is implemented, update the package description to remove the false claim of "validation" to avoid misleading users.
4.  **Enhance `exists`:** The `exists` method correctly checks for valid JSON, but it should arguably also validate against the schema if one is provided.
