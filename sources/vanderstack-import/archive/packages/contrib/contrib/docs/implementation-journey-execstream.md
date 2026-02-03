# Implementation Journey: execStream (Streaming Command Execution)

> **A case study including a remediation of a premature implementation**

This document demonstrates what happens when we skip the discovery and design phase, and how to recover. It's designed as a learning experience for engineers who want to understand not just the technical implementation, but the importance of systematic design thinking.

---

## Table of Contents

1. [The Problem](#1-the-problem)
2. [What Went Wrong](#2-what-went-wrong)
3. [Proper Discovery Phase (Retroactive)](#3-proper-discovery-phase-retroactive)
4. [The Three Options](#4-the-three-options)
5. [Audience Considerations](#5-audience-considerations)
6. [What We Already Built](#6-what-we-already-built)
7. [Remediation Plan](#7-remediation-plan)
8. [Key Learnings](#8-key-learnings)
9. [Closing the Loop](#9-closing-the-loop)

---

## 1. The Problem

### The Gap

All MSET command execution was **blocking and buffered**:

```typescript
// Current: Wait for entire command to finish
const result = await executor.execute('apt upgrade -y');
console.log(result.output); // Output only available after completion
```

For long-running commands (builds, upgrades, AI interactions), users want real-time feedback.

### Original Priority

From archaeology (`b2971ada`, `master-gap-inventory.md`):
- **Priority**: P2
- **Effort estimate**: 1-2 days
- **Primary use case**: AI agent streaming

---

## 2. What Went Wrong

### The Error

When handed the execStream implementation task, I:

1. ✅ Created an implementation plan
2. ✅ Got user approval (LGTM)
3. ❌ **Immediately started coding**
4. ❌ **Skipped discovery** - Didn't check for existing streaming patterns
5. ❌ **Skipped architecture analysis** - Didn't evaluate core vs extension
6. ❌ **Skipped audience impact** - Didn't consider consumer groups
7. ❌ **Skipped integration depth analysis** - Just added types everywhere

### What Was Missing From My Plan

Looking at the StateGrant implementation journey, I should have included:

| Section | StateGrant Had | execStream Had |
|---------|---------------|----------------|
| Check for existing implementations | ✅ | ❌ |
| Core vs Extension decision | ✅ | ❌ |
| Three Options evaluation | ✅ | ❌ |
| Audience impact matrix | ✅ | ❌ |
| Progressive Enhancement test | ✅ | ❌ |
| The Python Developer Test | ✅ | ❌ |
| Pivot moment documentation | ✅ | ❌ |

### Root Cause

I treated "LGTM" as permission to code, rather than as approval of a plan that should still be validated against the established discovery framework.

---

## 3. Proper Discovery Phase (Retroactive)

### Step 1: Check for Existing Streaming Patterns

```bash
grep -r "stream" packages/core/executor/src/
grep -r "AsyncGenerator" packages/
grep -r "execStream" packages/
```

**Discoveries:**

1. `@mset/provider-proxmox` already has `pctExecStream()` — **but it's a placeholder**
   ```typescript
   // Note: True streaming would require a different approach (fork with pipes)
   // For now, we execute and yield the result
   ```

2. Node.js `fork` with pipes is the established pattern for real streaming

3. No existing `IStreamingExecutor` interface

### Step 2: Architecture Pattern Discovery

**Question**: Where does streaming belong?

| Location | Pros | Cons |
|----------|------|------|
| **IExecutor (modify)** | Consistent API | Changes frozen core interface |
| **IStreamingExecutor (new interface)** | Clean separation | Parallel hierarchy |
| **Provider-level only** | No core changes | Inconsistent API |
| **Fluent API option** | Clean for scripters | Hidden capability |

**Key question I should have asked:**

> Is `IExecutor` part of the "frozen core" or can it be extended?

### Step 3: Consumer Group Analysis

| Consumer | How they execute commands | Streaming need |
|----------|--------------------------|----------------|
| **Scripter (Level 1)** | `mset().exec('cmd')` | Callback-style for simplicity |
| **Provider Author (Level 2)** | `executor.execute(cmd)` | AsyncGenerator for control |
| **Enterprise (Level 5)** | Topology routing | Audit + streaming combined |

---

## 4. The Three Options

### Option A: Add to IExecutor (Core Modification)

```typescript
interface IExecutor {
    execute(cmd: string): Promise<ExecutorResult>;
    executeStream(cmd: string): AsyncGenerator<StreamChunk>; // NEW
}
```

**Pros**: Single interface, consistent  
**Cons**: All executor implementations must update, changes "frozen" interface

**Verdict**: ❌ Violates minimal core principle

### Option B: New IStreamingExecutor (Chosen in Haste)

```typescript
interface IStreamingExecutor extends IExecutor {
    executeStream(cmd: string): AsyncGenerator<StreamChunk>;
}
```

**Pros**: Clean separation, opt-in  
**Cons**: Parallel hierarchy, discoverability issue

**Verdict**: ⚠️ Acceptable but needs integration strategy

### Option C: Fluent API Only (Alternative)

```typescript
// Streaming via callback in options
await mset().exec('cmd', { 
    onStdout: (data) => console.log(data) 
});
```

**Pros**: Zero new interfaces, works with existing patterns  
**Cons**: Not as flexible as generator pattern

**Verdict**: ⚠️ Good for scripters, insufficient for providers

### Better Answer: Hybrid (Option B + C)

1. `IStreamingExecutor` for advanced use cases
2. Callback options in fluent API for scripters
3. **But integrated via existing extension patterns, not bare types**

---

## 5. Audience Considerations

### The Progressive Enhancement Test

```
Level 1 (Scripting): mset().exec('cmd')
Level 5 (Enterprise): realStreamingExecutor.executeStream('cmd')
```

**Question**: Does adding execStream add ceremony at Level 1?

**Answer with my implementation**: NO - scripters still use `exec()`, streaming is opt-in.

✅ **This part was correct.**

### The Python Developer Test

Python version:
```python
import subprocess
process = subprocess.Popen(cmd, stdout=subprocess.PIPE)
for line in process.stdout:
    print(line)
```

MSET equivalent I created:
```typescript
for await (const chunk of realStreamingExecutor.executeStream(cmd)) {
    process.stdout.write(chunk.data ?? '');
}
```

**Assessment**: Similar complexity, acceptable.

### Impact Matrix (Should Have Created)

| Change | Scripter Impact | Provider Impact | Enterprise Impact |
|--------|-----------------|-----------------|-------------------|
| New types in executor | Zero | See if needed | Import available |
| provider-shell.execStream() | Zero | Optional use | ✅ Feature available |
| Callback options | ✅ Simple API | Optional use | Alternative to generator |

---

## 6. What We Built (Remediation Implementation)

### Phase 1: Core Types (Complete)

```
packages/core/executor/src/types.ts
├── StreamChunk interface
├── IStreamingExecutor interface
└── StreamingExecutorOptions (with callbacks)

packages/core/executor/src/real/streaming.ts
└── RealStreamingExecutor implementation
```

**Tests**: 10 passing | **Commits**: `3cf4639`

### Phase 2: Provider Integration (Complete)

#### provider-shell (Commit: `889a73c`)
```
packages/providers/provider-shell/
├── types.ts - ShellStreamChunk, onStdout/onStderr/onExit callbacks
└── provider.ts - execStream() with real fork streaming
```

#### provider-ssh (This remediation)
```
packages/providers/provider-ssh/
├── types.ts - SshStreamChunk, callbacks on SshExecOptions
├── mock-data.ts - MockSshConnection.execStream()
└── provider.ts - RealSshConnection.execStream() with buildSshArgs() refactor
```

#### provider-proxmox (This remediation)
```
packages/providers/provider-proxmox/
└── real.ts - pctExecStream() now uses runCommandStream() helper
              (replaces placeholder buffered approach)
```

### Phase 3: Fluent API (Complete)

```
packages/client/client-fluent/
├── chain-builder.ts
│   ├── ExecOptions type (onStdout, onStderr, onExit callbacks)
│   ├── ChainStreamChunk type (with host tracking)
│   └── execStream() AsyncGenerator implementation
└── index.ts - Exports ExecOptions, ChainStreamChunk
```

Usage:
```typescript
import { mset } from '@mset/client-fluent';

// AsyncGenerator pattern
for await (const chunk of mset().execStream('npm install')) {
    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
}

// Callback pattern (also works with exec)
await mset().exec('npm install', {
    onStdout: (data) => console.log(data),
    onExit: (code) => console.log('Done:', code)
});
```

### Implementation Complete

All phases of the execStream remediation are now complete:
- ✅ Phase 1: Core Types
- ✅ Phase 2: Provider Integration
- ✅ Phase 3: Fluent API
- ✅ Documentation: `docs/guides/streaming-execution.md`

---

## 7. Remediation Plan

### Immediate Actions

1. ✅ **Document the mistake** — This document
2. ⏳ **Validate existing implementation** — Does it work correctly?
3. ⏳ **Add missing integration** — Connect to audit system via Observer

### Architecture Remediation

The implementation is technically correct but **lacks integration depth**:

| Gap | Remediation |
|-----|-------------|
| No audit integration | Add `onStreamChunk` to `Observer` (or log via existing hooks) |
| Parallel hierarchy | Document when to use `IStreamingExecutor` vs `IExecutor` |
| Fluent API missing | Add `execStream()` to FluentChainBuilder with callback option |

### Decision: Keep or Revert?

**Recommendation**: **Keep with enhancements**

The implementation is sound:
- Types are correct
- AsyncGenerator pattern is idiomatic
- Tests pass
- No breaking changes

But add:
1. Documentation explaining the design
2. Fluent API integration
3. Clear guidance on when to use streaming

---

## 8. Key Learnings

### Learning 1: "LGTM" Is Not Permission to Skip Discovery

Even with plan approval, the plan itself should have included:
- Existing pattern check
- Core vs extension analysis
- Consumer group impact
- The Three Options evaluation

### Learning 2: The StateGrant Template Exists for a Reason

The [StateGrant implementation journey](./implementation-journey-stategrant-auditing.md) documents a proven process. Future implementations should follow its structure.

### Learning 3: Document Mistakes as Learning Opportunities

This document now serves as an example of:
- What a rushed implementation looks like
- How to assess the damage
- How to remediate properly

### Learning 4: The Checklist

Before implementing any cross-cutting feature:

- [ ] Check for existing implementations
- [ ] Identify the frozen core vs extension boundary
- [ ] Evaluate at least 3 options
- [ ] Create audience impact matrix
- [ ] Apply the Progressive Enhancement test
- [ ] Apply the Python Developer test
- [ ] Document the pivot moment (if any)

---

## Commits

| Hash | Description | Phase |
|------|-------------|-------|
| `3cf4639` | feat(executor): add streaming execution support | Phase 1 |
| `889a73c` | feat(provider-shell): add execStream | Phase 2 (shell) |
| `83ef8a2` | docs(contrib): remediate execStream case study | Remediation |
| `25ad06f` | feat: add cross-cutting change guardrail | Closing Loop |
| `10878af` | feat(providers): complete streaming across SSH/Proxmox | Phase 2 (complete) |
| `213192e` | docs: update commits table | Documentation |
| `e8c7c35` | feat(client-fluent): add execStream for scripting | Phase 3 (complete) |

---

## 9. Closing the Loop

> **It's not enough to identify a mistake and remediate. We must analyze why it happened, what allowed it, and improve the system so future contributors fall into the pit of success.**

### Root Cause Analysis

#### The Immediate Cause

"LGTM" was interpreted as permission to start coding.

#### The Deeper Cause

The implementation plan I created **didn't contain the discovery framework sections**. Even if the user had scrutinized it, the plan itself was missing:

- Existing pattern check
- Core vs extension analysis
- Audience impact matrix
- The Three Options

**Why didn't I include them?** Because I didn't know they were required. There was no template, checklist, or workflow that enforced their inclusion.

#### The Systemic Failure

```
┌─────────────────────────────────────────────────────────────┐
│  Gap: No enforced template for cross-cutting features       │
├─────────────────────────────────────────────────────────────┤
│  Consequence: Discovery is "in the head" of experienced     │
│  contributors, not in a discoverable artifact               │
├─────────────────────────────────────────────────────────────┤
│  Result: New contributors (or agents) skip discovery        │
└─────────────────────────────────────────────────────────────┘
```

### What Allowed This to Happen?

| Failure Point | Description |
|---------------|-------------|
| **No workflow file** | `.agent/workflows/` exists but had no cross-cutting feature workflow |
| **Good example hidden** | StateGrant journey is excellent but not linked from entry points |
| **"LGTM" ambiguity** | Could mean "plan approved" or "approach approved, now validate" |
| **Implementation plan artifact** | System template focuses on file changes, not discovery |

### The "Pit of Success" Improvement

The goal: **Make it harder to skip discovery than to complete it.**

> **Key Insight**: A workflow file is still something a developer must remember to check. That violates the pit of success principle. We need **automation that triggers without memory**.

#### Improvement 1: Pre-Commit Cross-Package Detection

When changes span multiple `packages/core/*` directories, automatically block commit with guidance:

```bash
# In pre-commit hook (husky)
CORE_PACKAGES_CHANGED=$(git diff --cached --name-only | grep -c "packages/core/.*/src/")

if [ "$CORE_PACKAGES_CHANGED" -gt 1 ]; then
    echo "⚠️  Cross-cutting change detected ($CORE_PACKAGES_CHANGED core packages modified)"
    echo ""
    echo "Before proceeding, confirm you have:"
    echo "  [ ] Checked for existing implementations"
    echo "  [ ] Evaluated frozen core vs extension"
    echo "  [ ] Created audience impact matrix"
    echo ""
    echo "Reference: packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md"
    echo ""
    read -p "Continue? (y/n) " -n 1 -r
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi
```

**Why this works**: The developer doesn't need to remember anything. The hook triggers automatically when the pattern matches.

#### Improvement 2: CI Label Requirement

For PRs that modify multiple core packages, require a specific label before merge:

```yaml
# .github/workflows/cross-cutting-gate.yml
name: Cross-Cutting Change Gate
on: pull_request

jobs:
  check-label:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      
      - name: Count core packages changed
        id: count
        run: |
          COUNT=$(git diff --name-only origin/main...HEAD | grep -c "packages/core/.*/src/" || echo 0)
          echo "core_packages=$COUNT" >> $GITHUB_OUTPUT
      
      - name: Require discovery-verified label
        if: steps.count.outputs.core_packages > 1
        run: |
          LABELS=$(gh pr view ${{ github.event.number }} --json labels -q '.labels[].name')
          if [[ ! "$LABELS" =~ "discovery-verified" ]]; then
            echo "❌ Cross-cutting changes require 'discovery-verified' label"
            echo "See: packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md"
            exit 1
          fi
```

**Why this works**: CI fails automatically. No memory required.

#### Improvement 3: ESLint Rule for Core Interface Modifications

```typescript
// eslint-rules/no-core-interface-modification.ts
// Warns when adding methods to IExecutor, Session, etc. without justification

export const noCoreInterfaceModification = {
    meta: {
        type: 'suggestion',
        docs: { description: 'Warn when modifying core interfaces' },
    },
    create(context) {
        const CORE_INTERFACES = ['IExecutor', 'Session', 'Extension'];
        return {
            TSInterfaceDeclaration(node) {
                if (CORE_INTERFACES.includes(node.id.name)) {
                    context.report({
                        node,
                        message: `Modifying ${node.id.name} is a cross-cutting change. ` +
                            `See: implementation-journey-stategrant-auditing.md for required discovery steps.`
                    });
                }
            }
        };
    }
};
```

**Why this works**: The warning appears in the editor immediately. No commit needed.

#### Improvement 4: Implementation Plan Template (Agent-Level)

For AI agents (like me), the system's `implementation_plan.md` artifact template should **require** discovery sections for multi-package changes. This is a meta-improvement: fixing the tool, not the process.

**Current template** (what I received):
```markdown
## Proposed Changes
### [Component Name]
#### [file changes]
```

**Improved template** (what it should be):
```markdown
## Discovery (Required for cross-cutting changes)
### Existing Patterns
[What exists that's similar?]

### Core vs Extension
[Does this touch frozen core interfaces?]

### Audience Impact
| Consumer | Impact |
|----------|--------|
| Scripter (L1) | |
| Provider (L2) | |
| Enterprise (L5) | |

### Options Evaluated
1. [Option A]
2. [Option B]  
3. [Option C]

---
## Proposed Changes
[file changes...]
```

**Why this works**: The template itself prompts for discovery. I can't skip sections that are part of the template I'm filling out.

### Automation Priority Matrix

| Solution | Effort | Coverage | "Pit of Success" Score |
|----------|--------|----------|------------------------|
| Pre-commit hook | Low | Local dev | ⭐⭐⭐⭐ |
| CI label gate | Medium | All PRs | ⭐⭐⭐⭐⭐ |
| ESLint rule | Medium | Editor integration | ⭐⭐⭐ |
| Template improvement | Low (for agents) | AI assistants | ⭐⭐⭐⭐⭐ |

### Implementation Decision

For immediate impact, implement:
1. ✅ **Pre-commit hook** — Low effort, high value for local development
2. ⏳ **Document this case study** — Creates awareness for the next engineer

For long-term:
3. ⏳ **CI gate** — Catches anything the hook misses
4. ⏳ **Agent template improvement** — Requires upstream changes to agent system

### Measuring Success

How do we know if these improvements work?

| Metric | Before | After |
|--------|--------|-------|
| Discovery sections in plans | Optional/forgotten | Required by workflow |
| Time to implementation | Immediate | After discovery validation |
| StateGrant template references | Hidden in contrib docs | Linked from workflows |

### The Meta-Learning

This remediation demonstrates the **double-loop learning** pattern:

1. **Single loop**: Fix the immediate problem (document the mistake)
2. **Double loop**: Fix the system that allowed the problem (create workflow, improve pit of success)

The value of this case study isn't just "don't skip discovery" — it's showing how to create systemic guardrails that make the right path the easiest path.

---

*Updated 2025-12-31 with Closing the Loop section.*
*This document intentionally preserves the mistake as a learning example.*
