# Terminology Redesign Proposal v9

## Core Architectural Principle

**Separation of Complexity:**

| Layer | Concern | Who Feels Complexity |
|-------|---------|---------------------|
| **Core (Module/Executor)** | Implementation correctness | Module/Executor author |
| **Client (Chain)** | Type system correctness | Chain infrastructure author |
| **Client (Plugin)** | Workflow orchestration | **Nobody** — guided by types |

The plugin author experiences the type system as **training wheels**:
- Guided into the pit of success
- Cannot do anything unsound
- Doesn't understand `Gated<>` or `Has<>`
- Just orchestrates — compiler prevents mistakes

---

## The Four-Layer Model

```
┌─────────────────────────────────────────────────────────────────┐
│                        PLUGIN (Client)                           │
│  Workflow orchestration • "Open a PR"                            │
│  Guided by types (training wheels) • Cannot mess up              │
└─────────────────────────────────────────────────────────────────┘
                              │ calls
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        MODULE (Domain)                           │
│  Domain knowledge • "git commit = run this command"              │
│  Git, Docker, Terraform, GitHub API                              │
└─────────────────────────────────────────────────────────────────┘
                              │ delegates to
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       EXECUTOR (Runtime)                         │
│  Touches the world • SSH hops, Docker exec, local shell          │
│  Selected by grants: mode:real, mode:mock, mode:trace            │
└─────────────────────────────────────────────────────────────────┘
                              │ sits on
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        SESSION (Core)                            │
│  Grants + type safety • Domain-agnostic foundation               │
│  Extensions overlay domain (MSET or any other)                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Formal Soundness Properties

| Property | Definition | How Achieved |
|----------|------------|--------------|
| **Soundness** | If it compiles, grants are satisfied | TypeScript's sound type system |
| **Monotonicity** | Grants only accumulate (`G \| R`), never removed | Union types, no subtraction |
| **Traceability** | Every operation links to a grant | `Gated<G, Req, Method>` pattern |
| **Polymorphism** | Subtypes preserve behavior | `this` type for chain inheritance |
| **No casts** | Type safety without `as` escapes | Type aliases + `UseResult<>` |

---

## Assumptions & Clarifications

> **ASSUMPTION 1:** Chain types are **type aliases** that extend `SealedBaseChain`, not separate hardcoded types.

> **ASSUMPTION 2:** Projections enhance via **intersection types**: `SealedBaseChain & MergingCapabilities`.

> **ASSUMPTION 3:** Using `UseResult<this, P>` conditional type eliminates return type casts.

> **ASSUMPTION 4:** `Object.assign` and spread operators preserve type safety without casts.

---

# CLIENT LAYER

## SealedBaseChain: The Origin (0 → 1)

The **SealedBaseChain** is the **single origin point** from which the entire system derives.

### Polymorphic `this` Typing (Cast-Free)

```typescript
interface SealedBaseChain {
  /**
   * Polymorphic add() using `this`:
   * - Return type is computed, not hardcoded
   * - Subtypes automatically get correct return types
   * - NO CASTS REQUIRED
   */
  add<API>(plugin: Plugin<API>): this & API;
  add<Out>(projection: Projection<this, Out>): Out;
  
  readonly __meta: ChainMeta;
  hasProvider(name: string): boolean;
}
```

**Key properties:**
- **Immutable** — modification is wrong, projection is right
- **Polymorphic by default** — `this` resolved at call site
- **No casts** — type flows naturally through intersection

---

## Projections: Type Aliases, Not Hardcoded Types

**Critical insight:** Each chain layer is a **type alias** that extends the base, not a separate interface.

### Chain Types as Extensions

```typescript
// Each chain type is an EXTENSION of SealedBaseChain
// Not a separate hardcoded interface

// MergingChain adds merging capabilities to SealedBaseChain
type MergingChain = SealedBaseChain & MergingCapabilities;

// StrategicChain adds strategy capabilities to MergingChain
type StrategicChain = MergingChain & StrategyCapabilities;

// GrantedChain adds grant tracking to StrategicChain
type GrantedChain<G extends Grant> = StrategicChain & GrantCapabilities<G>;

// SessionChain adds session access to GrantedChain
type SessionChain<G extends Grant> = GrantedChain<G> & SessionCapabilities<G>;
```

### Capability Interfaces (What Each Projection Adds)

```typescript
// What MergingProjection adds
interface MergingCapabilities {
  // Namespace conflict resolution metadata
  readonly __conflictStrategy: 'namespace';
}

// What StrategyProjection adds
interface StrategyCapabilities {
  // Extended add() with strategy parameter
  add<API>(plugin: Plugin<API>, strategy?: MergeStrategy): this & API;
  add<API, NS extends string>(
    plugin: Plugin<API>,
    strategy: NamespaceStrategy<NS>
  ): this & { [K in NS]: API };
}

// What GrantProjection adds
interface GrantCapabilities<G extends Grant> {
  readonly __grants: G;
  claim<R extends Grant>(grant: R): GrantedChain<G | R>;
}

// What SessionProjection adds
interface SessionCapabilities<G extends Grant> {
  getSession(): Session<G>;
}
```

---

## UseResult: Cast-Free Return Type Computation

The `UseResult` conditional type computes the correct return type **without casts**:

```typescript
/**
 * UseResult computes the return type of add():
 * - Projection → returns projection output
 * - Plugin → returns this & API
 * 
 * NO CASTS REQUIRED — the type system handles it.
 */
type UseResult<K, P> = 
  P extends Projection<K, infer Out>
    ? Out
    : P extends Plugin<infer API>
      ? K & API
      : never;
```

### How add() Uses UseResult (No Casts)

```typescript
interface SealedBaseChain {
  // Single implementation signature using UseResult
  add<P extends Plugin<any> | Projection<this, any>>(
    provider: P
  ): UseResult<this, P>;
}

// Implementation
function createSealedBaseChain(): SealedBaseChain {
  const attachedAPIs = new Map<string, unknown>();
  
  const chain: SealedBaseChain = {
    __meta: createMeta(),
    
    hasProvider(name: string): boolean {
      return attachedAPIs.has(name);
    },
    
    add<P extends Plugin<any> | Projection<this, any>>(
      provider: P
    ): UseResult<typeof chain, P> {
      if (isProjection(provider)) {
        // Projection: call project(), return result
        // Object.assign preserves types, no cast needed
        return provider.project(this);
      }
      
      // Plugin: attach and merge
      const api = provider.attach(this);
      attachedAPIs.set(provider.name, api);
      
      // Object.assign(Object.create(this), api) is type-safe
      // TypeScript infers: this & API
      return Object.assign(Object.create(this), api);
    },
  };
  
  return chain;
}
```

---

## Projections: Cast-Free Implementations

### MergingProjection

```typescript
const MergingProjection: Projection<SealedBaseChain, MergingChain> = {
  name: 'Merging',
  
  project(base: SealedBaseChain): MergingChain {
    // Spread/assign adds capabilities without cast
    // TypeScript infers: SealedBaseChain & MergingCapabilities
    return {
      ...base,
      __conflictStrategy: 'namespace' as const,
      // add() inherited from base via spread
    };
  }
};
```

### StrategyProjection

```typescript
const StrategyProjection: Projection<MergingChain, StrategicChain> = {
  name: 'Strategic',
  
  project(merging: MergingChain): StrategicChain {
    // Spread merging, add strategy capabilities
    return {
      ...merging,
      
      // Override add() to support strategy parameter
      add<API>(
        this: StrategicChain,
        plugin: Plugin<API>,
        strategy?: MergeStrategy
      ): this & API {
        if (strategy === 'namespace') {
          // Delegate to merging behavior
        }
        // Object.assign is type-safe
        const api = plugin.attach(this);
        return Object.assign(Object.create(this), api);
      }
    };
  }
};
```

### GrantProjection

```typescript
const GrantProjection: Projection<StrategicChain, GrantedChain<never>> = {
  name: 'Grant',
  
  project(strategic: StrategicChain): GrantedChain<never> {
    return {
      ...strategic,
      __grants: undefined as never,
      
      claim<R extends Grant>(grant: R): GrantedChain<R> {
        // Create new chain with grant added
        // Type is GrantedChain<never | R> = GrantedChain<R>
        const newChain = {
          ...this,
          __grants: undefined as unknown as R,
        };
        return newChain;
      }
    };
  }
};
```

### SessionProjection

```typescript
function createSessionProjection<G extends Grant>(
  session: Session<G>
): Projection<GrantedChain<G>, SessionChain<G>> {
  return {
    name: 'Session',
    
    project(granted: GrantedChain<G>): SessionChain<G> {
      return {
        ...granted,
        
        getSession(): Session<G> {
          return session;
        },
        
        // Override add() to pass session to plugins
        add<API>(plugin: Plugin<API>): this & API {
          const api = plugin.attach(session);
          return Object.assign(Object.create(this), api);
        }
      };
    }
  };
}
```

---

## Plugins: Workflow Composition

```typescript
interface Plugin<API> {
  name: string;
  attach(session: Session<Grant>): API;
}

function createPlugin<API>(
  name: string,
  factory: (session: Session<Grant>) => API
): Plugin<API> {
  return { name, attach: factory };
}
```

### Plugin Example

```typescript
const PRPlugin = createPlugin('PullRequest', (session) => ({
  openPR: async (message: string, title: string) => {
    await session.access(Git).commit(message);
    await session.access(Git).push();
    return session.access(GitHub).createPR({ title, base: 'main' });
  }
}));
```

---

## Plugin Author Experience: Training Wheels

**What plugin authors DON'T need to know:**
- `Gated<G, Req, Method>` mechanics
- `UseResult<K, P>` implementation
- How projections compose types
- Cast elimination patterns

**What they experience:**
- "This compiles → it's correct"
- "This doesn't compile → I'm missing something"

---

## Chain Infrastructure (Hidden Complexity)

```
┌──────────────────────────────────────────────────────────────────┐
│                      CHAIN INFRASTRUCTURE                         │
│                      (Hidden from plugin authors)                 │
│                                                                   │
│   Concern: TYPE SYSTEM CORRECTNESS (NO CASTS)                    │
│   ├── UseResult<K, P> conditional type                           │
│   ├── Type aliases (MergingChain = SealedBaseChain & ...)        │
│   ├── Capability interfaces (MergingCapabilities, etc.)          │
│   ├── Polymorphic `this` propagation                             │
│   └── Object.assign/spread for type-safe merging                 │
│                                                                   │
│   "We build the rails. No casts needed."                         │
└──────────────────────────────────────────────────────────────────┘
```

---

# CORE LAYER

## Session: Domain-Agnostic Foundation

```typescript
interface Session<G extends Grant> {
  readonly grants: G;
  has<R extends Grant>(grant: R): this is Session<G & R>;
  access<M>(accessor: Accessor<M>): M;
  fork<R extends Grant>(options: ForkOptions<R>): Session<G | R>;
  observe(observer: Observer): void;
}
```

---

## Extensions: Register Accessors

```typescript
interface Extension {
  name: string;
  register(session: Session): void;
}
```

---

## Accessors: Grant-Checked Module Retrieval

```typescript
interface Accessor<API> {
  name: string;
  requires?: Grant[];
  resolve(session: Session): API;
}

const GitAccessor: Accessor<GitAPI> = {
  name: 'Git',
  resolve(session) {
    return {
      commit: (message) => GitModule.commit(session, message),
      push: () => GitModule.push(session),
    };
  }
};
```

---

## Modules: Domain Implementation

```typescript
const GitModule = {
  commit: async (session: Session, message: string) => {
    return session.access(Exec).execute(`git commit -m "${message}"`);
  },
  push: async (session: Session) => {
    return session.access(Exec).execute('git push');
  },
};
```

---

## Executors: Grant-Controlled

```typescript
const ExecAccessor: Accessor<ExecutorAPI> = {
  name: 'Exec',
  resolve(session) {
    const executor = session.has(capGrant('mode:trace'))
      ? traceExecutor
      : session.has(capGrant('mode:mock'))
        ? mockExecutor
        : realExecutor;
    
    return {
      execute: (command) => executor.execute(command, session),
    };
  }
};
```

---

## Observers: Observability

```typescript
interface Observer {
  name: string;
  onAccess?(session: Session, accessorName: string): void;
  onFork?(parent: Session, child: Session): void;
  onExecute?(session: Session, command: string): void;
}
```

---

# HOW THINGS CONNECT

## Complete Flow

```
1. Plugin calls session.access(Git)
   ▼
2. GitAccessor.resolve(session) → curried GitModule API
   ▼
3. Plugin calls git.commit(message)
   ▼
4. GitModule.commit(session, message)
   ▼
5. GitModule calls session.access(Exec).execute(command)
   ▼
6. ExecAccessor checks mode grants, selects executor
   ▼
7. Executor.execute(command, session) touches the world
```

---

# SUMMARY

## Complete Terminology Mapping

### Core Layer

| Current | Proposed | Role |
|---------|----------|------|
| `IContext<G>` | **`Session<G>`** | Execution environment |
| `Provider<API>` | **`Accessor<API>`** | Grant-checked module retrieval |
| `use(provider)` | **`access(accessor)`** | Access modules |
| `IContextExtension` | **`Extension`** | Registers accessors |
| `Observer` | **`Observer`** | Observability |
| `spawn()` | **`fork()`** | Child session (monotonic) |
| `IExecutor` | **`Executor`** | Bare metal (grant-selected) |

### Client Layer

| Current | Proposed | Role |
|---------|----------|------|
| `SealedKernel` | **`SealedBaseChain`** | Origin (0→1), `this` polymorphism |
| `MergingKernel` | **`MergingChain`** | = SealedBaseChain & MergingCapabilities |
| `StrategicKernel` | **`StrategicChain`** | = MergingChain & StrategyCapabilities |
| `GrantKernel<G>` | **`GrantedChain<G>`** | = StrategicChain & GrantCapabilities<G> |
| `ContextKernel<G>` | **`SessionChain<G>`** | = GrantedChain<G> & SessionCapabilities<G> |
| `UpgradeProvider` | **`Projection<In, Out>`** | Type transformation |
| `upgrade()` | **`project()`** | Transform method |
| `FeatureProvider` | **`Plugin`** | Workflow composition |
| `use()` | **`add()`** | Polymorphic via `this` + UseResult |

---

## Key Concepts

| Concept | Meaning |
|---------|---------|
| **SealedBaseChain** | Monad-like origin with `this` polymorphism |
| **Type Aliases** | Chain types as extensions: `= Base & Capabilities` |
| **UseResult<K, P>** | Cast-free return type computation |
| **Capabilities** | Interfaces added by each projection |
| **No Casts** | Object.assign/spread preserve type safety |
