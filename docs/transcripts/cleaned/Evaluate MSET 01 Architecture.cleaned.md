# Chat Conversation

Note: _This is purely the output of the chat conversation and does not contain any raw data, codebase snippets, etc. used to generate the output._

### User Input
- read the docs for the mset 01 client so you understand the purpose and development philosophy and are up to speed and have enough familiarity that you are ready to evaluate the architecture
- regarding providers, extensions, and visitors, i need to know more about these, and how they fit in, the core and client each have their own extensibility models which you have not captured the nuance of, the paradigm of defining requirements at the provider layer rather than the method layer has beed deprecated and superceded by method level grant requirements and the type safe gating mechanisms in the client expose these core functionalities but i need to know more about the details and the terminology so i can build a mental map of how everything connecets together, i believe the type complexity was supposed to be abstracted and enacapsulated in specific isolated extension points

### Summarize Planner Response
- This research is clarifying the architecture. I can see the [defineProvider](cci:1://file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts:175:0-200:1) and its `.requires()` method (provider-level grants), but the user mentioned this has been deprecated in favor of method-level grants. Let me look for the newer pattern.
- This is excellent. I now have a clear picture of the **method-level gating** pattern. The `Gated<G, R, Method>` type is the key innovation. Let me find an example of how this is used in a real provider API to complete the picture, then I'll update the research summary.
- I now have a comprehensive understanding. Let me view the executor provider to see a complete example of the method-level gating pattern, then update my research summary with a detailed breakdown of terminology.
- This is excellent! The `CoreExecutorAPI<G>` is a perfect example of method-level gating. Now I'll update the research summary with a comprehensive terminology map and notify the user.

### User Input
- the legacy client used the term provider extensively, the new client had used term until recently we updated the complete terminology in the phoenix client to no longer use the term provider, and did something similar for much of the core, however the term provider does still exist and creates confusion between the modern paradigm and the legacy paradigm, and so i would like to evaluate what the scope or impact would be if we attempted to change the concept of a provider within the core to be a module, or am i mistaken and maybe the term provider has already been fully removed except in the old paradigm? please extend the research summary with your findings, i also want to keep a glossary of the out of date terms so that its clear when a term is an indicaiton of the legacy paradigm vs the modern one
- you have created multiple revisions of this document and have lost a monumental amount of detail through the revisions resulting in a massive regression in quality, please create a new version of the document which contains all of the information you have discovered with a clear categorization of information which has been demonstrated to be innacurate and a clear categorization of information from the former god class provider leve grant requirements vs the new paradigm phoenix client which emphasizes method level gating and cover the full design from the foundation within the core through the end consumer high-level plugins to ensure a full glossary of both new and old terms is created and we have a robust mental map of the connections between systems and where the boundaries are and landmines and where complexity is encapsualted and etc
- so the executor touches bare metal or the real world or etc, it is the thing that needs to be able to receive the commands from the providers to actually do things, like the trace executor gets all the commands and essentially echos them back allowing for the plan or lazy mechanism in the client layer. i need to know more about the separation of concerns within the client and core layers, i feel like there were supposed to be like 4 to 6 isolation boundaries that are not represented, also make sure you do not lose the detail in your document
- what are the developer or domain boundaries, depending on what the developer is trying to do they should be operating within specific layers of the system, for instance the highest level abstraction is the api plugin where a developer is expressing something very high level, the type complexity is captured here and they orchestrate what is already available and exposed via the core, but i dont kow all the layers and correct encapsulation to not turn the code into spaghetti if i tried to do something new, what are the boundaries for how concepts should be encapuslated to avoid leaking implementation details
- please make sure to enhance the document without losing any of the existing detail
- over the past few versions a massive amount of information has been lost, please enhance the existing document with the missing information so the document is comprehensive
- please save your document as design.md in the docs folder, then examine the unstaged changes, you will see i have created a new top level folder named archive and i have already moved all out of date documentation except for what is within the packages subdirector. i want to preserve the folder structure while moving all docs from the root packages/{token}/{morepathortoken}/*.md into the same corresponding directory archive/packages/{token}/{morepathortoken}/*.md so that all markdown is either in the docs folder or in the archvie folder with its original structure
- please commit
- i think there was a build error or test error can you check
- please make sure the full project is working by deleting any cache or etc and doing a full rebuild and test, i want to make sure we are in a good state for this commit
- Continue
- before we can proceed i need to understand the issues you are facing

### Detailed Planner Response
- The build process has uncovered a series of issues, mostly related to stale build caches and some genuine type errors. I have fixed 7 out of 8 issues.
Here is the breakdown of what I have found and fixed:
### ✅ Fixed Issues
1.  **`@mset/core`**: Fixed a `DTS Build error` where it was exporting `Observer` (which was renamed to `SessionVisitor`).
2.  **`@mset/executor`**: Fixed a missing module error for `@mset/topology` (caused by a stale Turbo cache).
3.  **`@mset/session`**: Fixed a missing module error for `@mset/secrets` (stale cache).
4.  **`@mset/contrib-core`**: Fixed a missing module error for `@mset/fork` (stale cache).
5.  **`@mset/provider-community-scripts`**: Fixed three type errors:
    *   Removed invalid `contextId` property.
    *   Added missing `sessionId`.
    *   Renamed `fork` to [spawnProcess](cci:1://file:///config/Antigravity/project-mset-01-client/packages/providers/provider-community-scripts/src/provider.ts:555:20-563:21) to match the updated API.
6.  **`@mset/provider-json`**: Fixed a missing module error for `@mset/provider-fs` (stale cache).
7.  **`@mset/client-phoenix`**: Removed an unused and invalid import of `SpawnOptions`.
### 🚧 Current Blocker: `@mset/ccm`
I am currently investigating type errors in [packages/tooling/ccm/src/scripts.ts](config/Antigravity/project-mset-01-client/packages/tooling/ccm/src/scripts.ts:0:0-0:0).
*   **The Error**: TypeScript is failing to infer the types for `providers` and `args` in the fluent script builder:
    ```typescript
    Parameter 'args' implicitly has an 'any' type.
    Binding element 'providers' implicitly has an 'any' type.
    ```
*   **The Context**: This file uses a fluent API ([createScript(...).use(...).step(...)](cci:1://file:///config/Antigravity/project-mset-01-client/packages/tooling/scripts/src/builder.ts:150:0-164:1)). It seems the type inference chain is breaking, causing TypeScript to lose track of the types, which triggers the `noImplicitAny` error.
I am currently examining the [ScriptBuilder](cci:2://file:///config/Antigravity/project-mset-01-client/packages/tooling/scripts/src/builder.ts:49:0-148:1) implementation to see why the types aren't propagating correctly. Once this is resolved, the full build should pass.

### User Input
- proceed

## Files Viewed
- [.gitignore](file:///config/Antigravity/project-mset-01-client/.gitignore)
- [ONBOARDING.md](file:///config/Antigravity/project-mset-01-client/docs/ONBOARDING.md)
- [README.md](file:///config/Antigravity/project-mset-01-client/README.md)
- [README.md](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/README.md)
- [README.md](file:///config/Antigravity/project-mset-01-client/packages/core/provider-core/README.md)
- [builder.ts](file:///config/Antigravity/project-mset-01-client/packages/tooling/scripts/src/builder.ts)
- [chain-builder.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts)
- [core-concepts.md](file:///config/Antigravity/project-mset-01-client/docs/architecture/core-concepts.md)
- [define-provider.ts](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts)
- [extension.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/secrets/extension.ts)
- [factories.ts](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/factories.ts)
- [feature-api-registry-service.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/feature-api-registry-service.ts)
- [helpers.ts](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts)
- [impl.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/impl.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/kernel/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/claim/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/exec/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/lazy/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/navigation/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib-core/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/core/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/provider-core/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/executor/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/secrets/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/core/topology/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-claude/src/index.ts)
- [index.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-satchel/src/index.ts)
- [master_design_corpus.md](file:///config/.gemini/antigravity/brain/abf7b552-85c9-412a-9212-1e04ffc4516e/master_design_corpus.md)
- [package.json](file:///config/Antigravity/project-mset-01-client/packages/core/core/package.json)
- [package.json](file:///config/Antigravity/project-mset-01-client/packages/core/topology/package.json)
- [package.json](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-satchel/package.json)
- [pit_of_success.md](file:///config/Antigravity/project-mset-01-client/docs/philosophy/pit_of_success.md)
- [project-phoenix.md](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/docs/project-phoenix.md)
- [provider.test.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-gistdrop/tests/provider.test.ts)
- [provider.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/executor/provider.ts)
- [provider.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/provider.ts)
- [provider.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-claude/src/provider.ts)
- [provider.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-community-scripts/src/provider.ts)
- [provider.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-gistdrop/src/provider.ts)
- [satchel.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-satchel/src/satchel.ts)
- [scripts.ts](file:///config/Antigravity/project-mset-01-client/packages/tooling/ccm/src/scripts.ts)
- [sealed-kernel.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts)
- [session-kernel.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts)
- [streaming.ts](file:///config/Antigravity/project-mset-01-client/packages/core/provider-core/src/streaming.ts)
- [topology.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/extensions/topology.ts)
- [tsconfig.json](file:///config/Antigravity/project-mset-01-client/packages/core/topology/tsconfig.json)
- [types.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/types.ts)
- [types.ts](file:///config/Antigravity/project-mset-01-client/packages/core/executor/src/types.ts)
- [types.ts](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/types.ts)
- [types.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts)
- [types.ts](file:///config/Antigravity/project-mset-01-client/packages/tooling/scripts/src/types.ts)
- [upgrade-providers.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/upgrade-providers.ts)


---

## Resolved Brain Artifacts

### master_design_corpus.md

# Master Design Corpus: MSET 01 Client Architecture

> **Status**: Living Document (Replaces [research_summary.md](file:///config/.gemini/antigravity/brain/abf7b552-85c9-412a-9212-1e04ffc4516e/research_summary.md))
> **Purpose**: Definitive source of truth for the MSET 01 Client architecture, explicitly distinguishing between the Legacy Paradigm (God Class) and the Modern Paradigm (Phoenix/Frozen Kernel).

---

## 1. The Core Foundation (`@mset/core`)
*The stable, type-safe bedrock upon which all paradigms are built.*

The core layer provides the primitives for the "Type-State" architecture. It is **paradigm-agnostic**.

### 1.1 The Session (`Session<G>`)
The [Session](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#154-375) is the execution environment. It is the "node" in the infrastructure graph.
- **Definition**: [packages/core/session/src/types.ts](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts)
- **Key Responsibilities**:
    - **Grant Container**: Holds the immutable set of [Grant](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/types.ts#81-90) types (`G`).
    - **Extension Host**: Manages [DomainExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#77-99) instances (interceptors).
    - **Visitor Host**: Manages [SessionVisitor](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#31-47) instances (observers).
    - **Secret Resolution**: Resolves secrets via `getSecret<K>(key)`.

### 1.2 The Grant System (`@mset/grants`)
Grants are phantom types that track capabilities, secrets, and state at compile-time. They are not runtime objects but type markers.

| Grant Type | Description | Example |
| :--- | :--- | :--- |
| **`CapGrant<C>`** | Capability | `CapGrant<'execute'>`, `CapGrant<'trace'>` |
| **`SecGrant<K>`** | Secret Access | `SecGrant<'SSH_KEY'>` |
| **`TopoGrant<T>`** | Topology Location | `TopoGrant<'prod-web-1'>` |
| **`NetGrant<N>`** | Network Reachability | `NetGrant<'direct-ssh'>` |
| **`PlatGrant<P>`** | Platform Identity | `PlatGrant<'linux'>`, `PlatGrant<'windows'>` |
| **`StateGrant<K>`** | Captured Evidence | `StateGrant<'tailscale:status'>` |
| **`ResourceGrant<R>`** | Held Resources | `ResourceGrant<'ssh-connection'>` |
| **`EnvGrant<E>`** | Deployment Environment | `EnvGrant<'production'>` |

### 1.3 Extensibility Primitives (The "Module" Layer)
- **[DomainExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#77-99)**: The mechanism for adding *fundamental system capabilities*.
    - **Role**: Encapsulates complex logic (Topology routing, Secret fetching) so the Client doesn't have to.
    - **Nuance**: The "Domain" implies it handles a specific domain of concerns (e.g., [Navigation](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/navigation/index.ts#37-56), [Secrets](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/secrets/extension.ts#26-44), `Policy`) within the Core.
    - **Candidate for Rename**: This is the component likely intended to be renamed to **`Module`**.

---

## 2. The Legacy Paradigm ("The God Class")
*⚠️ DEPRECATED: Do not use for new development.*

The legacy paradigm attempted to wrap the Core in a single, massive fluent builder.

### 2.1 [FluentChainBuilder](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#169-1460)
- **Pattern**: A monolithic class that accumulated methods for every possible operation ([ssh](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/navigation/index.ts#94-103), [exec](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/exec/index.ts#45-49), [docker](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/navigation/index.ts#122-139), [vault](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/types.ts#770-772)).
- **Failure Mode**: Became a "God Object" with thousands of lines of code, making it impossible to maintain or tree-shake.
- **State Management**: Mixed mutable state with type accumulation, leading to fragile "magic".

### 2.2 Provider-Level Gating ([defineProvider](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts#176-202))
- **Pattern**: Providers declared requirements at the **module level**.
    ```typescript
    // LEGACY: Provider-level requirement
    defineProvider('my-provider')
      .requires(capGrant('execute')) // <-- Checked at attachment time
      .build();
    ```
- **Flaw**: If a session lacked the grant, the *entire provider* failed to attach, or worse, attached but threw runtime errors. It lacked granularity.

---

## 3. The Modern Paradigm ("Phoenix")
*✅ CURRENT: The standard for all new development.*

The Phoenix architecture inverts the legacy model: the Kernel is empty, and functionality is composed via Services.

### 3.1 The Frozen Kernel ([SealedKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#193-281) / [SessionKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#35-101))
- **Philosophy**: "The kernel does zero work."
- **Size Limit**: <200 lines.
- **Mechanisms**:
    -   **[Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#44-56)**: Adds API methods (for infrastructure integrations).
    -   **[ChainProjection](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#75-87)**: Transforms the kernel's type (for core evolution).
- **Responsibilities**:
    -   **State Container**: Holds [KernelMeta](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#124-137) (History) and `IChainSession` (Session Wrapper).
    -   **Composition**: Exposes `.use()` to attach Plugins or Projections.

> **⚠️ Technical Debt**: The [KernelMeta](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#124-137) state holder and the overloaded `.use()` method (mixing Plugins and Projections) are identified as technical debt. Future iterations should evaluate moving metadata to the Session and separating composition concerns.

### 3.2 Service-First Architecture
Everything is a **Service** (implemented as a [Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#44-56) or [DomainService](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#154-164)).

#### 3.2.1 Plugin vs. DomainService
-   **`Plugin<K, API>`**: The raw interface for adding methods to a kernel.
-   **`DomainService<D, API>`**: A [Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#44-56) *with metadata* (`domain`, `name`) for discoverability and consumer isolation.
    -   **Semantic Difference**: While structurally similar, a [DomainService](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#154-164) declares its *intent* and *audience*. Plugins are mechanisms; Domains are boundaries.

#### 3.2.2 The Domain Ethos
-   **[CoreService](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#171-172) ('core')**: **Foundational Primitives**.
    -   *Ethos*: "Mechanics of the system." Agnostic to business logic or infrastructure.
    -   *Use when*: Building cross-cutting concerns like Claims, Mode, Guard, Lazy.
-   **[MsetService](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#179-180) ('mset')**: **System Logic**.
    -   *Ethos*: "The rules of our specific application."
    -   *Use when*: Implementing business logic like Topology management or Policy enforcement.
-   **[InfraService](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#187-188) ('mset:infra')**: **External World Interaction**.
    -   *Ethos*: "Touching the metal."
    -   *Use when*: wrapping external tools (SSH, Docker, K8s).

> **User Ethos**: *"I want to make it 'feel wrong' to try to recreate the god object paradigm... in order for the dev to do anything meaningful they must use a provider."*

### 3.3 Method-Level Gating ([SplitAPI](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts#489-493))
- **Pattern**: Methods are gated individually at compile-time.
    ```typescript
    // MODERN: Method-level gating
    interface ExecAPI<G extends Grant> {
      // Visible only if G has 'mode:real'
      execReal: Gated<G, CapGrant<'mode:real'>, (cmd: string) => Promise<Result>>;
    }
    ```
- **SplitAPI Type Definition**:
    ```typescript
    type SplitAPI<API, Original, G> = 
        SatisfiedAPI<API, G> & { readonly unsafe: UnsatisfiedAPI<API, Original, G> };
    ```
- **Benefit**: Granular control. You can use a provider with partial grants.

---

## 4. Isolation Boundaries & Separation of Concerns

The architecture enforces 6 critical isolation boundaries to ensure security, testability, and auditability.

### 4.1 Client vs. Core (Orchestration vs. Complexity)
- **Client Layer (`@mset/client-phoenix`)**:
    -   **Role**: **High-Level Orchestration**.
    -   **Responsibility**: Expresses intent (e.g., "Navigate to Host") and manages the fluent chain state.
    -   **Example**: `NavigationService.ssh(host)` orchestrates the transition. It calls the Core to perform the complex fork, then wraps the result in a new [SessionKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#35-101) to maintain the fluent API.
- **Core Layer (`@mset/core`)**:
    -   **Role**: **Complexity Encapsulation**.
    -   **Responsibility**: Handles the "how".
    -   **Example**: [NavigationExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/provider.ts#130-167) encapsulates the complexity of resolving the topology graph, handling network traversal (VPNs, Docker bridges), and enforcing edge constraints. It isolates the Client from the details of *how* to reach the host.

### 4.2 Plan vs. Execution (`LazyService`)
- **Boundary**: Separates the *intent* to execute from the *act* of execution.
- **Mechanism**: `LazyService` creates `PendingExec` objects.
- **Benefit**: Allows inspection, validation, and modification of a plan before it touches any infrastructure.
    ```typescript
    const pending = kernel.lazyExec('rm -rf /'); // Safe!
    console.log(pending.describe()); // Inspect before running
    ```

### 4.3 Context Isolation (Immutable Forking)
- **Boundary**: Every state change (navigation, grant claim) creates a *new* Session.
- **Mechanism**: `session.fork()` returns a new instance; the parent remains untouched.
- **Benefit**: Prevents side-effect pollution. You can have multiple branches of execution from the same root.

### 4.4 Environment Isolation (`secureEnv`)
- **Boundary**: The execution environment is isolated from the host process environment.
- **Mechanism**: `ExecutorOptions.secureEnv` defaults to `true` in production, blocking `process.env` inheritance.
- **Benefit**: Prevents accidental leakage of host secrets (e.g., AWS keys) into child processes.

### 4.5 Topology Boundary ([NavigationExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/provider.ts#130-167))
- **Boundary**: "Where" code runs is isolated from "what" code runs.
- **Mechanism**: [NavigationExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/provider.ts#130-167) uses [fork()](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/impl.ts#213-252) to add `TopoGrant<T>`. Navigation is a state transition, not a side effect.
- **Benefit**: You cannot accidentally run a command on the wrong host; the type system enforces location.

### 4.6 Secret Boundary ([SecretsExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/secrets/extension.ts#26-44))
- **Boundary**: Secrets are never stored in the Kernel or Session state.
- **Mechanism**: The Session holds a *reference* to a `SecretResolver` (via [SecretsExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/secrets/extension.ts#26-44)).
- **Benefit**: Secrets are fetched Just-In-Time and never serialized with the session state.

---

## 5. The Executor Stack (Trace to Metal)

The path from a client command to bare metal involves multiple layers of abstraction.

1.  **Client Layer**: `ExecService.exec('cmd')`
    -   Checks grants (`mode:real`, `mode:trace`).
    -   Selects the appropriate mode.
2.  **Core Layer**: `ExecutorExtension`
    -   Selects the registered [IExecutor](file:///config/Antigravity/project-mset-01-client/packages/core/executor/src/types.ts#117-127) strategy.
3.  **Infrastructure Layer**: [IExecutor](file:///config/Antigravity/project-mset-01-client/packages/core/executor/src/types.ts#117-127) Implementation
    -   **`TraceExecutor`**: Returns the command string (No side effects).
    -   **`RealExecutor`**: Spawns a process (Node `child_process` or SSH).
    -   **`MockExecutor`**: Returns predefined mock data.
4.  **Bare Metal**: The actual OS process.

---

## 6. Architecture Map

```mermaid
graph TD
    subgraph "Client Layer (@mset/client-phoenix)"
        K[Frozen Kernel] -->|use()| S[Services]
        S -->|ExecService| E[Executor]
        S -->|NavService| N[Navigation]
        S -->|LazyService| L[Lazy/Plan]
    end

    subgraph "Core Layer (@mset/core)"
        S -->|uses| Session[Session<G>]
        Session -->|validates| Grants[Grants]
        Session -->|delegates| Ext[DomainExtension]
        Ext -->|resolves| Secrets[SecretProvider]
        Ext -->|routes| Topology[TopologyGraph]
    end

    subgraph "Infrastructure"
        E -->|runs on| Host[Target Host]
        N -->|forks| Session
    end
```

---

## 7. Violations & Legacy Artifacts

> **⚠️ CRITICAL**: The following terms are "poisoned" and represent legacy concepts that have leaked into the modern codebase.

### 7.1 The "Provider" Landmine
- **Status**: **VIOLATION**.
- **Source**: Legacy `client-fluent` paradigm.
- **Current State**: Still exists as `type Provider` in `@mset/core/session/src/types.ts`.
- **Correct Term**: **[Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#212-215)** (Client Layer) or **[Extension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/impl.ts#104-107)** (Core Layer).
- **Action**: Treat [Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118) in Core as a legacy artifact. Do not use "Provider" in new Client code.

### 7.2 The "Context" Pollution
- **Status**: **VIOLATION**.
- **Source**: `docs/design/provider-icontext-architecture.md`.
- **Current State**: Pervasive in `client-phoenix` (e.g., [ChainWithContext](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/kernel/index.ts#75-76), `ContextFeatureProviders`).
- **Correct Term**: **[Session](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#154-375)**.
- **Action**: Read "Context" as "Session". The Kernel holds a *Session*, not a Context.

---

## 8. Glossary: Legacy vs. Modern

| Term | Paradigm | Definition |
| :--- | :--- | :--- |
| **[FluentChainBuilder](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#169-1460)** | 🔴 Legacy | The monolithic builder class. **Avoid.** |
| **[assertGrant](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#476-505)** | 🔴 Legacy | Old term for grant assertion. |
| **[defineProvider](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts#176-202)** | 🔴 Legacy | Builder for providers with module-level requirements. |
| **[Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118)** | 🟡 Poisoned | Legacy term still present in Core. Prefer **Service**. |
| **[Context](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#452-459)** | 🟡 Poisoned | Outdated term for **Session**. |
| **[Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#212-215)** | 🟢 Modern | The public-facing unit of functionality (with metadata). |
| **[Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#44-56)** | 🟢 Modern | The raw interface for adding methods to a kernel. |
| **[claim()](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#155-178)** | 🟢 Modern | The act of validating and acquiring a grant. |
| **[SplitAPI](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts#489-493)** | 🟢 Modern | Pattern separating safe vs. unsafe methods. |
| **[Session](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#154-375)** | 🟢 Modern | The fundamental execution environment. |
| **[DomainExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#77-99)** | 🟢 Core | The mechanism for adding system capabilities (likely **Module**). |
| **[ChainProjection](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#75-87)** | 🟢 Modern | Mechanism for transforming kernel types (evolution). |

---

## 9. Developer & Domain Boundaries

### 9.1 The Layer Decision Matrix

| Goal | Layer | Implementation | Encapsulation |
| :--- | :--- | :--- | :--- |
| **"I want to orchestrate existing capabilities."** | **Feature Layer** | [GrantAwarePlugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/feature-api-registry-service.ts#60-69) | **Type Hiding**: Exposes high-level API only. |
| **"I want to add a new infrastructure capability."** | **Service Layer** | [DomainService](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#154-164) | **Facade**: Delegates to Core Extensions. |
| **"I want to change how the system works."** | **Core Layer** | [DomainExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#77-99) | **Logic**: Implements the complexity. |

### 9.2 Anti-Patterns
- ❌ **Leaking Core Types**: A Feature Plugin returning a raw [Session](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#154-375).
- ❌ **Client Logic**: Implementing complex routing logic in `NavigationService` instead of [NavigationExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/provider.ts#130-167).
- ❌ **Using "Provider"**: Naming a new service `MyProvider`. Use `MyService`.


### research_summary.md

# MSET 01 Client: Phoenix Paradigm & Architecture

## The Phoenix Paradigm
Project Phoenix is the modern architecture for the MSET 01 client, superseding the legacy `client-fluent` (which became a "God Object"). It is built on three core pillars:

1.  **Frozen Kernel**: A minimal state container (<200 lines) that does zero work.
2.  **Provider-First**: All functionality (exec, ssh, secrets) is delegated to composable services.
3.  **Type-Safe Gating**: Methods are gated by grants at compile-time using the [SplitAPI](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts#489-493) pattern.

---

## Core Architecture: The Frozen Kernel

The kernel ([SealedKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/kernel/index.ts#94-105) or [SessionKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#35-101)) is an immutable foundation that holds state and composes providers.

- **[SealedKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/kernel/index.ts#94-105)**: The purest form, providing only the `.use()` mechanism.
- **`SessionKernel<G>`**: A context-aware kernel that holds a [Session](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#154-375) and tracks accumulated grants `G`.
- **Composition**: Functionality is added via `.use(Service)`.

```typescript
// Example of the Phoenix paradigm
const chain = mset() // Returns SessionKernel with core services
  .use(ExecService)
  .use(NavigationService);
```

---

## Terminology Evaluation: "Provider" vs "Module/Service"

The term **"Provider"** is currently in a transitional state and is a primary source of confusion between paradigms.

### 1. Current Usage
- **Legacy Paradigm**: Used "Provider" for the unit of functionality, but with **provider-level gating** (e.g., [defineProvider().requires(...)](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts#176-202)).
- **Core Layer (`@mset/core`)**: Still uses [Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118) as the fundamental type: `type Provider<API, G> = (session: Session<G>) => API`.
- **Phoenix Layer (`@mset/client-phoenix`)**: Has largely moved to **[Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#212-215)** and **[Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#110-123)** terminology in the public API, but still uses [Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118) internally and in filenames (e.g., [upgrade-providers.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/upgrade-providers.ts)).

### 2. Impact of Renaming "Provider" to "Module" in Core
Changing [Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118) to `Module` (or `SessionModule`) in the core would be a **high-impact breaking change**:
- **Scope**: Affects `Session.use()`, [onUse](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#38-40) visitor, and [beforeUse](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#93-98) extension hooks.
- **Ecosystem**: Requires updates to `@mset/provider-core`, `@mset/contrib`, and all existing service implementations.
- **Benefit**: It would provide a "Clean Break" from the legacy paradigm, making it clear that a "Module" uses the modern **method-level gating** (`Gated<G, R, Method>`) rather than the old provider-level requirements.

---

## Modern vs Legacy Glossary

Use this glossary to identify which paradigm a piece of code or documentation belongs to.

| Term | Paradigm | Modern Equivalent / Note |
| :--- | :--- | :--- |
| **[FluentChainBuilder](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#169-1460)** | 🔴 Legacy | **[SealedKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/kernel/index.ts#94-105) / [SessionKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#35-101)** |
| **`ChainCore`** | 🔴 Legacy | Abandoned WIP refactor. |
| **[assertGrant](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#476-505)** | 🔴 Legacy | **[claim()](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/claim/index.ts#64-74)** (Earns a grant via validation). |
| **[defineProvider](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts#176-202)** | 🔴 Legacy | Uses deprecated provider-level gating. |
| **[Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118)** | 🟡 Transitional | Being replaced by **[Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#212-215)** or **[Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#110-123)** in Phoenix. |
| **[Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#212-215) / [Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#110-123)** | 🟢 Modern | Units of functionality in Phoenix (e.g., `ExecService`). |
| **[claim()](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/claim/index.ts#64-74)** | 🟢 Modern | The act of asserting and validating a grant. |
| **[SplitAPI](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts#489-493)** | 🟢 Modern | Separates safe methods from `.unsafe` namespace. |
| **`Gated<G, R, M>`** | 🟢 Modern | **Method-level gating** (The modern standard). |
| **`Frozen Kernel`** | 🟢 Modern | Design constraint: Kernel holds state, not logic. |
| **[Profile](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#1536-1539)** | 🟢 Modern | Configuration preset (e.g., `minimal`, `power`). |
| **`Module`** | 🔵 Proposed | Potential replacement for [Provider](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#117-118) in Core. |

---

## Key Takeaways for Terminology
- **If you see [assertGrant](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts#476-505) or [defineProvider().requires()](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/src/define-provider.ts#176-202)**: You are looking at the **Legacy Paradigm**.
- **If you see [claim()](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/services/claim/index.ts#64-74) or `Gated<G, R, M>`**: You are looking at the **Modern Paradigm**.
- **The term "Provider"** is the "bridge" term that still exists in the core but is being phased out in favor of **"Service"** in the user-facing Phoenix client.


### task.md

# Task: Research MSET 01 Client Architecture

- [x] Initial project exploration
- [x] Understand Purpose and Development Philosophy
- [x] Evaluate Architecture (High-Level)
- [x] Summarize Findings (Legacy)
- [x] Deep Dive: Phoenix Client & Modern Paradigm

## Terminology Evaluation: Provider vs Module/Service
- [x] Search for "provider" in `@mset/core` and `@mset/client-phoenix`
- [x] Evaluate impact of renaming "provider" to "module" in core
- [x] Update research summary with findings
- [x] Create legacy vs modern glossary in research summary

## Documentation Consolidation
- [x] Create Master Design Corpus ([master_design_corpus.md](file:///config/.gemini/antigravity/brain/abf7b552-85c9-412a-9212-1e04ffc4516e/master_design_corpus.md))
    - [x] Consolidate all research findings
    - [x] Distinguish Legacy vs Modern paradigms
    - [x] Create comprehensive glossary
    - [x] Map architecture and boundaries

## Isolation Boundaries & Executor Stack
- [x] Identify "4-6 isolation boundaries"
    - [x] Plan vs. Execution (`LazyService`)
    - [x] Client vs. Core ([Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#99-100) vs. [Session](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#154-375))
    - [x] Context Isolation (Immutable Forking)
    - [x] Environment Isolation (`secureEnv`)
    - [x] Topology Boundary ([NavigationExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/navigation/provider.ts#130-167))
    - [x] Secret Boundary ([SecretsExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/ext/secrets/extension.ts#26-44))
- [x] Trace Executor Stack (Client -> Core -> Infrastructure -> Metal)
- [x] Update Master Design Corpus with new findings

## Developer & Domain Boundaries
- [x] Identify abstraction layers (Core vs. Service vs. Feature)
- [x] Define responsibilities and constraints for each layer
- [x] Document encapsulation patterns (Type Hiding, Orchestration)
- [x] Update Master Design Corpus with "Developer Guide" section

## Master Design Corpus Refinement
- [x] Investigate "Provider" and "Context" terminology sources
- [x] Verify Core Delegation pattern ([DomainExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#77-99))
- [x] Update Master Design Corpus
    - [x] Add "Violations & Legacy Artifacts" section
    - [x] Clarify Client vs Core separation
    - [x] Correct terminology (Context -> Session, Provider -> Service/Extension)
- [x] Round 2 Refinements
    - [x] Remove `ChainState` (Legacy)
    - [x] Add full Grant list
    - [x] Clarify [Service](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#99-100) vs [Plugin](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#44-56)
    - [x] Add [ChainProjection](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#75-87) to Kernel
    - [x] Expand on [DomainExtension](file:///config/Antigravity/project-mset-01-client/packages/core/session/src/types.ts#77-99) nuance
- [x] Round 3 Refinements
    - [x] Add Domain Ethos (Core/Mset/Infra)
    - [x] Mark [KernelMeta](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/sealed-kernel.ts#124-137) and `.use()` as Technical Debt
    - [x] Correct Navigation orchestration example
    - [x] Enforce strict terminology (No "Context" or "Module" outside glossary)

## Restoration of Detail
- [x] Restore Code Interfaces ([SessionKernel](file:///config/Antigravity/project-mset-01-client/packages/client/client-phoenix/src/core/session-kernel.ts#35-101), [SplitAPI](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts#489-493))
- [x] Restore Architecture Diagrams (Mermaid)
- [x] Restore Executor Stack Detail (Trace/Real/Mock)
- [x] Restore `LazyService` Examples
- [x] Verify no loss of new Ethos/Violations sections

## Archiving
- [x] Save [master_design_corpus.md](file:///config/.gemini/antigravity/brain/abf7b552-85c9-412a-9212-1e04ffc4516e/master_design_corpus.md) to [docs/design.md](file:///config/Antigravity/project-mset-01-client/docs/design.md)
- [x] Move package docs to `archive/packages/`
- [x] Fix build error in `@mset/core` (Observer -> SessionVisitor)
- [x] Commit changes

