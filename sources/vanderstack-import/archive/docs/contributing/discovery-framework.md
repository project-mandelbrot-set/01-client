# Discovery Framework for Cross-Cutting Features

> **Quick reference for evaluating and implementing features that span multiple packages**

This document is the canonical checklist for anyone (human or AI agent) implementing features that touch core interfaces or span multiple packages.

---

## The Pre-Implementation Checklist

Before writing any code, complete these steps:

- [ ] **Search for existing patterns**: `grep -r "feature" packages/`
- [ ] **Identify frozen core vs extension boundary**: Does this modify `IContext`, `IExecutor`, or `Grant`?
- [ ] **Evaluate at least 3 options** (see template below)
- [ ] **Create audience impact matrix** (Scripter L1, Provider L2, Enterprise L5)
- [ ] **Apply the Progressive Enhancement test**: Does Level 5 add friction at Level 1?
- [ ] **Apply the Python Developer test**: Would a homelab admin find this natural?
- [ ] **Document the pivot moment** (if approach changes mid-implementation)

---

## The Three Options Template

Always evaluate at least three approaches before choosing:

| | Option A: Loose | Option B: Deep | Option C: Hybrid |
|---|-----------------|----------------|------------------|
| **Approach** | Extension only, opt-in | Core modification | Auto-wired + opt-in depth |
| **Provider burden** | Medium (check for extension) | High (must change) | **None** |
| **Coverage** | Partial | Complete | Complete baseline |
| **Scripter impact** | None | High (new ceremony) | **None** |
| **Breaking change?** | No | Likely | No |

**Default choice**: Prefer **Hybrid** (Option C) — auto-capture via hooks, explicit API for advanced use.

---

## Key Tests

### The Python Developer Test

> Would a Python homelab admin feel comfortable with this API?

```python
# Python: Just read the env var, use it
key = os.environ['SSH_KEY']
ssh.connect(key)
```

If MSET requires more ceremony than the Python equivalent, question the design.

### The Progressive Enhancement Test

```
Level 1: Scripting     → mset().ssh('host').exec('cmd')
Level 5: Enterprise    → Full audit trails, compliance export
```

**Rule**: Changes at Level 5 must NEVER add friction at Level 1.

### The Provider Author Burden Test

| Burden | Acceptable? |
|--------|-------------|
| Provider works unchanged | ✅ Ideal |
| Must import 1 helper | ✅ Acceptable |
| Must call method on every operation | ⚠️ Questionable |
| Must restructure implementation | ❌ Wrong approach |

---

## Extension Point Patterns

| Pattern | When to Use | Location |
|---------|-------------|----------|
| **IContextExtension** | Intercept/modify context behavior | `@mset/context` |
| **Observer** | Observe events without modifying | `@mset/context` |
| **Module Augmentation** | Extend global type registries | `@mset/types` |
| **Middleware** | Wrap executor stack (errors, topology) | `@mset/middleware-*` |

### Discovery Commands

```bash
# Find all extension implementations
grep -r "implements IContextExtension" packages/

# Find all visitor implementations  
grep -r "implements Observer" packages/

# Find all module augmentations
grep -r "declare module '@mset/types'" packages/

# Find facade export patterns
grep -r "export.*from '@mset/" packages/core/core/src/
```

---

## The High-Value Defaults Pattern

> Provide intelligent defaults that work for 80% of cases, with override paths for the 20%.

| Feature | Smart Default | Override Path |
|---------|---------------|---------------|
| Mock implementation | `withAutoMock()` | `withMock()` |
| Audit capture | Auto via hooks | `pipeline.set()` |
| Error enrichment | Middleware boundary | Custom patterns |
| Secrets | Satchel chain | Custom provider |

---

## Double-Loop Learning

> Don't just fix problems — fix the system that allowed the problem.

1. **Single loop**: Fix the immediate issue
2. **Double loop**: Add guardrails so future contributors don't hit the same problem

Example: The `execStream` journey added pre-commit hooks to detect cross-cutting changes.

---

## Quick Links

| Resource | Purpose |
|----------|---------|
| [Enhancement Evaluation Guide](enhancement-evaluation-guide.md) | Full case study with StateGrant example |
| [Case Studies Index](case-studies-index.md) | All implementation journeys |
| [Pit of Success](../philosophy/pit_of_success.md) | Core design philosophy |
| [Progressive Enhancement](../philosophy/progressive-enhancement.md) | The 5-level complexity model |

---

*Extracted from implementation journeys. For deep dives, see the [case studies](case-studies-index.md).*
