# MSET Quick Reference for Agentic Developers

> **Purpose**: Fast lookup for common patterns, imports, and decisions.

---

## Import Map (Canonical Ownership)

> **Rule**: Always import from the canonical package – avoid re-exports.

| What You Need | Canonical Package | Re-exports Allowed? |
|---------------|-------------------|---------------------|
| Grant types (`Grant`, `CapGrant`, `SecGrant`, etc.) | `@mset/grants` | Yes |
| Grant factories (`capGrant`, `secGrant`, etc.) | `@mset/grants` | Yes |
| Session types (`Session`, `Provider`) | `@mset/session` | No |
| Session factory (`createSession`) | `@mset/session` | Yes |
| **Core provider factories** | `@mset/provider-core` | **No** |
| Kernel types (`ContextKernel`, `ClientProvider`) | `@mset/client-phoenix/core` | No |
| Diagnostic errors | `@mset/agent-errors` | Yes |

---

## Core Provider Factories

All core factories are exported from `@mset/provider-core`:

```typescript
import {
    createCoreNavigationAPI,  // Navigation methods
    createCoreModeAPI,         // Execution mode
    createCoreClaimAPI,        // Grant claiming
    createCoreSecretsProvider, // Secret resolution (stateful)
} from '@mset/provider-core';

// Usage - pass to session.use()
const navAPI = session.use(createCoreNavigationAPI);
const secretsAPI = session.use(createCoreSecretsProvider({ provider: envProvider }));
```

---

## Provider Patterns

### Stateless Provider (most common)
```typescript
import type { Session } from '@mset/session';

// Export the factory directly
export const MyProvider: Provider<MyAPI> = function MyProvider(session) {
    return {
        doSomething: () => { /* ... */ }
    };
};
```

### Stateful Provider (needs config)
```typescript
import type { Session } from '@mset/session';

// Factory returns Provider function
export function createMyProvider(config: MyConfig): Provider<MyAPI> {
    return function MyProvider(session) {
        // config captured in closure
        return {
            doSomething: () => { /* use config */ }
        };
    };
}
```

### Client Provider (Phoenix client layer)
```typescript
import type { ClientProvider } from '@mset/client-phoenix/core';

// ClientProvider<API> = ContextFeatureProvider<Grant, API>
// Simpler declaration for client layer providers
export const MyProvider: ClientProvider<MyAPI<Grant>> = {
    name: 'MyProvider',
    attach(kernel) {
        return { /* ... */ };
    },
};
```

---

## Decision Trees

### Where do I add new code?

```
Need to add...
├─ Core API (navigation, mode, etc.)
│   └─ packages/core/session/src/ext/<name>/
├─ Client provider (uses core APIs)
│   └─ packages/client/client-phoenix/src/services/<name>/
├─ Shared type/helper
│   └─ packages/core/<package>/
└─ Enterprise/contrib provider
    └─ packages/contrib/contrib-providers/
```

### Which grant type?

```
Need to express...
├─ Capability (execute, navigate, etc.)
│   └─ CapGrant<'name'> via capGrant('name')
├─ Secret access
│   └─ SecGrant<'key'> via secGrant('key')
├─ Topology location
│   └─ TopoGrant<'node'> via topoGrant('node')
├─ Platform (linux, windows, etc.)
│   └─ PlatGrant<'name'> via platGrant('name')
├─ Resource ownership (for cleanup)
│   └─ ResourceGrant<'id'> via resourceGrant('id')
└─ Custom state
    └─ StateGrant<'key', V> via stateGrant('key', value)
```

---

## Common Operations

### Create a session
```typescript
const session = createSession();
```

### Claim a grant
```typescript
const claim = await session.claim(capGrant('execute'));
const newSession = session.fork({ add: [claim] });
```

### Use a provider
```typescript
const api = session.use(SomeProvider);
await api.doSomething();
```

### Navigate to a node
```typescript
const navAPI = session.use(createCoreNavigationAPI);
const childSession = await navAPI.navigateTo('prod-web-1');
```

### Fork with specific grants
```typescript
const childSession = session.fork({
    add: [claim1, claim2],
    strategies: { cap: 'accumulate' },
});
```

---

## Lint Rule Quick Fixes

| Lint Rule | Message | Fix |
|-----------|---------|-----|
| `no-session-internals` | Importing from @mset/session | Import from `@mset/provider-core` instead |
| `no-direct-fork` | Direct session.fork() call | Use core API's navigation or claim methods |

### 🏕️ Boy Scout Rule for Lint Messages

When you encounter this lint rule, **scan the other lint rules too!**

The `require-descriptive-lint-messages` rule enforces:
- **Minimum 200 characters** (good messages are comprehensive)
- **❌/✅ examples** (show incorrect and correct code)
- **📚 Documentation reference** (link to QUICKREF or docs)

**While you're here**: Check other lint rules in `packages/tooling/eslint-plugin/src/rules/` for short messages. This periodic review keeps the ecosystem healthy.

Template:
```typescript
'Description of the violation.\n\n' +
'❌ Incorrect:\n' +
'  offending_code();\n\n' +
'✅ Correct:\n' +
'  correct_code();\n\n' +
'📚 See: docs/agent/QUICKREF.md'
```

---

## File Locations

| Component | Location |
|-----------|----------|
| Grant types | `packages/core/grants/src/` |
| Session implementation | `packages/core/session/src/impl.ts` |
| Core provider APIs | `packages/core/session/src/ext/` |
| Provider-core exports | `packages/core/provider-core/src/index.ts` |
| Client services | `packages/client/client-phoenix/src/services/` |
| Kernel implementation | `packages/client/client-phoenix/src/core/` |

---

## Type Helpers

> 📚 **Full reference**: [docs/architecture/PATTERNS.md](file:///config/Antigravity/project-mset-01-client/docs/architecture/PATTERNS.md)

```typescript
import type { Has, Gated } from '@mset/grants';
import type { Session } from '@mset/session';
import type { Grant, CapGrant } from '@mset/grants';

// Check if grants are present at compile time
type CanExecute = Has<G, CapGrant<'execute'>>;  // true or false

// Gate a method by grants (becomes 'never' if unsatisfied)
interface MyAPI<G extends Grant> {
    riskyOperation: Gated<G, CapGrant<'execute'>, () => Promise<void>>;
}

// Provider type (just a function)
type MyProvider = Provider<MyAPI<Grant>>;
```

---

## Testing Patterns

### Create test session with grants
```typescript
import { createSession } from '@mset/session';
import { capGrant, createValidatedClaim } from '@mset/grants';

const claim = createValidatedClaim(capGrant('mock'), 'test', 'test-session');
const session = createSession().fork({ add: [claim] });
```

### Mock a provider
```typescript
const mockProvider: Provider<MyAPI> = () => ({
    doSomething: vi.fn().mockResolvedValue('mock result'),
});
```
