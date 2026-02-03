# Case Study Methodology

> **"The journey is the destination. We're here to learn, teach, and improve."**

This guide captures the methodology used in our implementation journey case studies. These patterns emerged from real projects and encode operational wisdom.

---

## Core Principles

### 1. Leverage, Don't Replace

> "K3s on LXC is a solved problem. The 01 client adds: type safety, audit trails, multi-hop connectivity."

Don't reinvent what's solved. Add value through orchestration, not duplication:

- Use community scripts for what they're good at
- Use professional tooling (Terraform, Ansible, k3sup) at the right layer
- The 01 client interconnects layers—doesn't replace them

### 2. Document the Journey, Not Just the Destination

Failures are first-class documentation. Every blocked path teaches what *doesn't* work and why:

- The K3s case study documented **12 failed approaches** before success
- Each failure narrowed the solution space
- Future readers learn what to avoid

### 3. Semantic Execution, Not UI Automation

> "The correct abstraction is semantic execution—understand the intent and execute directly."

When fighting interactive scripts:
- ❌ Don't automate the UI (expect, timing-dependent)
- ✅ Do replicate the outcome (direct API calls, proper flags)

---

## Discovery Log Format

Each discovery should include:

```markdown
### Discovery N: Title (Date)

**Finding**: What was observed

**Impact**: Why it matters

**Learning Opportunity**: What this teaches

**Decision**: What action was taken
```

---

## DX Friction Catalog

Track friction points systematically:

| ID | Description | Severity | Status |
|----|-------------|----------|--------|
| DX-001 | Brief description | 🔴/🟡/🟢 | ✅ Fixed / ⚠️ Workaround / 📋 Tracked |

Severity levels:
- 🔴 Blocker — Cannot proceed without fix
- 🟡 Major — Significant friction
- 🟢 Minor — Annoyance

---

## Exhaustive Testing Pattern

When debugging complex issues:

1. **Progressive isolation**: echo → simple command → complex command
2. **Document every attempt** with what was tried and why it failed
3. **Table format** summarizes failed approaches:

| Approach | Why It Failed |
|----------|---------------|
| Approach 1 | Reason |
| Approach 2 | Reason |

---

## Community Attribution

When solutions come from community resources:

> "The working config came from combining two community resources, not official documentation."

Always attribute sources:
- Link to gists, repos, forum posts
- Note which insights came from each source
- Future readers may need to check for updates

---

## See Also

- [Pit of Success](../philosophy/pit_of_success.md) — Core philosophy
- [K3s Homelab Journey](../../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) — Full example
- [StateGrant Auditing Journey](../../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) — Another example
