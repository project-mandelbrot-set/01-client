# Enhancement Evaluation Guide: StateGrant Auditing Case Study

**Purpose**: A reusable template demonstrating how to evaluate cross-cutting enhancements in the MSET 01 Client ecosystem  
**Date**: 2025-12-31  
**Status**: Case Study - Ready for Review

---

## Part 1: How to Approach Enhancement Evaluation

This section serves as **guidance for future contributors** approaching enhancements that touch core vs. extension boundaries.

### The Evaluation Mindset

Before writing code, ask these questions:

1. **Who is affected?** (scripters, provider authors, core contributors)
2. **Is this opt-in or required?**
3. **Does this add ceremony for developers who don't need it?**
4. **Where does this belong in the package hierarchy?**
5. **Can the type system handle this transparently?**

### Target Market Context

MSET 01 serves a spectrum of developers:

| Segment | Profile | Key Need |
|---------|---------|----------|
| **Homelab Admins** | Python backgrounds, Reddit/HN readers | Zero ceremony, just works |
| **OSS Community** | Contributors, enthusiasts | Clean abstractions, discoverability |
| **Startups (0→1)** | Speed-focused, pragmatic | Fast iteration, escape hatches |
| **Enterprise** | Compliance-driven | Audit trails, governance |

**The Ethos**: "0→1 doesn't just apply to the code—it applies to the *developer*."

Wherever a developer is in their journey, MSET meets them there and provides a path forward.

### The Progressive Enhancement Ladder

```
┌─────────────────────────────────────────────────────────────┐
│  LEVEL 5: Enterprise Audit & Governance                     │
│  └─ StateGrant Auditing, Compliance Export                  │
├─────────────────────────────────────────────────────────────┤
│  LEVEL 4: Production Operations                             │
│  └─ Topology, Multi-hop, Secret Chains                      │
├─────────────────────────────────────────────────────────────┤
│  LEVEL 3: Provider Composition                              │
│  └─ Use multiple providers, spawn contexts                  │
├─────────────────────────────────────────────────────────────┤
│  LEVEL 2: Type-Safe Providers                               │
│  └─ Grant-gated providers, compile-time safety              │
├─────────────────────────────────────────────────────────────┤
│  LEVEL 1: Scripting (Python-Like Simplicity)                │
│  └─ const result = await ssh.exec('uptime');                │
└─────────────────────────────────────────────────────────────┘
```

**Critical Principle**: Additions at Level 5 must not add friction at Level 1.

### The "Python Developer" Test

A Python homelab admin expects:

```python
# Python: Just read the env var, use it
import os
key = os.environ['SSH_KEY']
ssh.connect(key)
```

The MSET equivalent should feel equally simple:

```typescript
// MSET: Types are satisfied behind the scenes
const ssh = SshProvider.attach(ctx);  // Grant inferred from env
await ssh.connect();
```

**Question to ask**: Can the type system infer grants from environment presence? Can ceremony be eliminated with smart defaults?

### The High-Value Defaults Pattern

When adding new capabilities, prefer **intelligent defaults that can be overridden**.

**Case Study: defineProvider and Auto-Mock**

Originally, every provider was required to define a mock:

```typescript
// ❌ OLD: Forced ceremony for every provider
export const MyProvider = defineProvider('my')
    .requires(capGrant('execute'))
    .withMock(() => ({                    // REQUIRED - friction!
        doSomething: async () => 'mock',
    }))
    .withReal((ctx) => ({ ... }))
    .build();
```

We realized: **80% of mocks are similar**. So we added `withAutoMock()`:

```typescript
// ✅ NEW: Smart default, override when justified
export const MyProvider = defineProvider('my')
    .requires(capGrant('execute'))
    .withAutoMock()                       // Intelligent default!
    .withReal((ctx) => ({ ... }))
    .build();

// Override only when the use case requires it
export const SpecialProvider = defineProvider('special')
    .requires(capGrant('execute'))
    .withMock(() => ({                    // Justified override
        specialMethod: async () => customBehavior(),
    }))
    .withReal((ctx) => ({ ... }))
    .build();
```

**The Insight**: `withAutoMock()` uses `MockStrategy.LABELED` by default, which works for most cases. Providers with special needs can:
1. Use a different strategy: `.withAutoMock({ strategy: MockStrategy.THROW })`
2. Override specific methods: `.withAutoMock({ overrides: { ... } })`
3. Use full custom mock: `.withMock(() => ({ ... }))`

**Apply this pattern to any new feature**:

| Feature | Smart Default | Override Path |
|---------|---------------|---------------|
| Mock impl | `withAutoMock()` | `withMock()` |
| Audit capture | Auto via hooks | `pipeline.set()` |
| Secrets | Satchel chain | Custom provider |
| Execution | TraceExecutor | Real/Mock/DryRun |

**Rule**: Complexity should be opt-in. The happy path should require zero configuration.

---

## Part 2: Integration Analysis Framework

When a feature touches core, apply this framework.

### Boundary Analysis Matrix

| Concern | Core (Deep) | Extension (Opt-In) | Auto-Wired (Hybrid) |
|---------|-------------|-------------------|---------------------|
| **Always active?** | Yes | No | Yes, but transparent |
| **Adds to IContext?** | Yes | No | No (wired in factory) |
| **Provider authors see it?** | Yes | Optional | Optional |
| **Scripters see it?** | Yes | No | No |
| **Test churn** | High | Low | Low |
| **Breaking change?** | Likely | No | No |

### The Auto-Wire Pattern

For cross-cutting concerns that should "just work":

```typescript
// In @mset/client factory (NOT in core IContext)
export function createClient() {
    return createContext()
        .extend(new ExecutorExtension())   // Always
        .extend(new SecretsExtension())    // Always
        .extend(new AuditExtension())      // Auto-wired for enterprise
        .extend(new PipelineExtension());  // Auto-wired, zero overhead if unused
}
```

**Key Insight**: `@mset/client` can wire extensions automatically. Scripters import `createClient()`, not `createContext()`.

### Provider Author Burden Analysis

For any cross-cutting feature, evaluate:

| Scenario | Burden | Acceptable? |
|----------|--------|-------------|
| Provider works unchanged | None | ✅ Ideal |
| Provider must import 1 helper | Low | ✅ Acceptable |
| Provider must call method on every operation | High | ⚠️ Questionable |
| Provider must restructure implementation | Very High | ❌ Wrong approach |

**Rule**: If the solution requires mass remediation of existing providers, revisit the design.

---

## Part 3: StateGrant Auditing - The Case Study

### Feature Summary

**What**: Compile-time tracking of state dependencies between pipeline steps  
**Why**: Enterprise audit requirements; developer safety  
**Value**: "You can't access a value until some step has set it"

### Option Analysis: Deep vs. Loose Integration

#### Option A: Loose Integration (Extension-Only)

```typescript
// Provider author (OPTIONAL participation)
const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
if (pipeline) {
    pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
}
```

| Aspect | Assessment |
|--------|------------|
| Provider burden | Medium - must check for extension |
| Coverage | Partial - only participating providers |
| Enterprise value | Limited - gaps in audit trail |
| Scripter impact | None |

**Verdict**: ❌ Creates second-class citizen problem. Enterprise customers need complete trails.

#### Option B: Deep Integration (Add to IContext)

```typescript
// Provider author (REQUIRED)
ctx.pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
```

| Aspect | Assessment |
|--------|------------|
| Provider burden | High - all providers must change |
| Coverage | Complete |
| Enterprise value | Full |
| Scripter impact | High - new property visible |

**Verdict**: ❌ Violates Pit of Success. Adds ceremony for Level 1 scripters.

#### Option C: Auto-Wired with Transparent Capture (Recommended)

**Key Insight**: What if the pipeline captures automatically via existing hooks?

```typescript
// In PipelineExtension
class PipelineExtension implements IContextExtension {
    // Hook into provider attachment
    beforeUse(providerName: string, ctx: IContext<Grant>) {
        // Automatically track that this provider is being used
        this.pipeline.recordProviderEntry(providerName);
    }
    
    // Hook into secret resolution
    onSecretResolve(key: string, ctx: IContext<Grant>) {
        // Automatically capture evidence
        this.pipeline.captureEvidence('secret:resolved', { key, source: 'auto' });
    }
}

// Provider author: ZERO CHANGES
// Pipeline captures via existing visitor/extension hooks!
```

| Aspect | Assessment |
|--------|------------|
| Provider burden | **None** - existing hooks capture |
| Coverage | Automatic for secrets, providers |
| Enterprise value | Good baseline, opt-in for custom state |
| Scripter impact | None |

**Verdict**: ✅ Best of both worlds. Automatic capture via hooks, opt-in for custom state.

### The Hybrid Pattern

```
┌─────────────────────────────────────────────────────────────┐
│                     AUTOMATIC CAPTURE                        │
│  (Via Observer and IContextExtension hooks)          │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ • Provider attachments (onUse)                          ││
│  │ • Secret resolutions (onSecretResolve)                  ││
│  │ • Grant assertions (onAssertGrant)                      ││
│  │ • Spawns (onSpawn)                                      ││
│  └─────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│                     EXPLICIT CAPTURE                         │
│  (Opt-in for providers with custom state)                   │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ pipeline.set('tailscale:device-ip', ip, 'Tailscale')   ││
│  │ const ip = pipeline.get('tailscale:device-ip', 'Ssh')  ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Implementation Recommendation

**Phase 1: Automatic Capture (Zero Provider Burden)**

1. Create `@mset/core/pipeline` with `AuditedPipeline<A>`
2. Create `PipelineExtension` that hooks into existing visitor events
3. Auto-wire in `@mset/client` factory
4. Automatic audit trail from day one

**Phase 2: Explicit Capture (Opt-In Enhancement)**

1. Expose `pipeline.set()` / `pipeline.get()` for custom state
2. Type-safe with `StateRegistry` module augmentation
3. Provider authors opt-in one method at a time

**Phase 3: Fluent API Integration**

1. Auto-infer state grants from environment
2. `mset().ssh()` automatically captures evidence
3. Zero ceremony for scripters

---

## Part 4: Decision Checklist

Use this for any cross-cutting enhancement:

### Pre-Implementation Checklist

- [ ] **Level 1 Test**: Does a Python-like scripter see any new ceremony?
- [ ] **Provider Test**: Does a provider author need to change anything?
- [ ] **Core Boundary**: Does this need to be in IContext, or can it be an extension?
- [ ] **Auto-Wire**: Can `@mset/client` factory wire this automatically?
- [ ] **Hook Capture**: Can existing visitor/extension hooks capture most data?
- [ ] **Opt-In Depth**: Is explicit API usage truly optional?
- [ ] **Mass Remediation**: Does this require updating all existing providers?

### Integration Point Decision Tree

```
Does the feature REQUIRE changes to IContext?
├── NO: Use IContextExtension pattern
│     └── Can it auto-capture via hooks?
│           ├── YES: Implement as auto-wiring extension
│           └── NO: Consider if feature is correctly scoped
└── YES: Question whether it's truly necessary
      └── Can the same be achieved via:
            • Factory wiring in @mset/client?
            • Module augmentation in @mset/types?
            • Middleware pattern?
```

### Documentation Requirements

For enterprise-targeting features:

- [ ] Compliance value proposition (SOC2, HIPAA, etc.)
- [ ] Audit export format documentation
- [ ] Example runbooks with full audit trails
- [ ] Upgrade path for existing users
- [ ] Provider author opt-in guide (if applicable)

---

## Part 5: Conclusion for StateGrant Auditing

### Recommended Approach: Auto-Wired Hybrid

| Component | Where | Burden |
|-----------|-------|--------|
| `AuditedPipeline<A>` | `@mset/core/pipeline` | None |
| `PipelineExtension` | `@mset/core/pipeline` | None |
| Auto-capture hooks | Existing visitor pattern | None |
| Explicit state API | Opt-in for providers | Optional |
| Factory wiring | `@mset/client` | None |
| StateRegistry | `@mset/types` augmentation | None |

### Estimated Effort

| Phase | Days | Description |
|-------|------|-------------|
| 1. Auto-Capture | 2 | Extension with hooks, basic pipeline |
| 2. Explicit API | 2 | set/get with types |
| 3. Client Wiring | 1 | Auto-wire in factory |
| 4. Documentation | 2 | Enterprise guide, examples |
| **Total** | **7** | |

### Success Criteria

1. ✅ Homelab scripter sees zero changes
2. ✅ Provider authors see zero required changes
3. ✅ Enterprise gets automatic audit baseline
4. ✅ Custom state is opt-in for advanced providers
5. ✅ Fluent API benefits automatically

---

## Appendix: Ethos Summary

> **"The Pit of Success extends to the developer's journey, not just the code."**

- A Python admin should feel at home
- A startup founder should ship fast
- An enterprise architect should trust the audit
- A provider author should add value, not boilerplate

The right integration pattern makes all of this possible simultaneously.

---

*This document serves as both a case study for StateGrant Auditing and a template for evaluating future cross-cutting enhancements.*
