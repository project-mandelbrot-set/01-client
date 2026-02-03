# Case Studies Index

> **Purpose**: Guide contributors to the right documentation based on their needs.

This project maintains two types of case study documentation, each serving different purposes.

---

## Strategic Documentation (Archaeology)

**Location**: [`docs/archaeology/`](file:///config/Antigravity/project-mset-01-client/docs/archaeology/)

These documents capture the **vision and design philosophy** — read them to understand *why* the system is designed this way.

| Document | Focus |
|----------|-------|
| [Migration Case Study](file:///config/Antigravity/project-mset-01-client/docs/archaeology/migration-case-study.md) | Unified Grant system architecture, persona-contribution matrix, ecosystem model |
| [Progressive Enhancement Case Study](file:///config/Antigravity/project-mset-01-client/docs/archaeology/progressive-enhancement-case-study.md) | How solutions evolve from incident scripts to production runbooks |

**When to read**: You want to understand the project's architectural philosophy and long-term vision.

---

## Implementation Journeys (Practical)

**Location**: [`packages/contrib/contrib/docs/`](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/)

These documents capture **real development experiences** — read them to understand *how* work actually gets done, including friction points and discoveries.

| Document | Focus | Length |
|----------|-------|--------|
| [K3s Homelab Journey](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | Full 0→1 deployment, DX friction catalog, discovery logs | ~2100 lines |
| [StateGrant Auditing](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | Cross-cutting feature implementation, extension patterns | ~1000 lines |
| [Educational Telemetry](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Error enrichment, agent DX improvements | ~860 lines |
| [execStream Remediation](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-execstream.md) | Mistake documentation, process improvement | ~600 lines |

**When to read**: You want to learn from real implementations, including failures and pivots.

---

## Key Patterns Extracted

The implementation journeys establish repeatable patterns for feature development. These are extracted into a quick reference:

> **Quick Reference**: [Discovery Framework](discovery-framework.md) — the canonical checklist for cross-cutting features.

### The Three Options Evaluation

Before implementing, evaluate at least three approaches:
- **Option A**: Minimal change (loose integration)
- **Option B**: Deep change (core modification)
- **Option C**: Hybrid (auto-wired with opt-in depth)

### The Python Developer Test

> Would a Python homelab admin feel comfortable with this API?

If MSET requires more ceremony than the Python equivalent, question the design.

### Audience Impact Matrix

For any cross-cutting feature, evaluate impact on each consumer group:

| Consumer | Zero Impact? |
|----------|-------------|
| Scripter (Level 1) | Required |
| Provider Author (Level 2) | Preferred |
| Enterprise (Level 5) | Full feature |

### Discovery Logs

Document discoveries as they happen with timestamps and commits. Capture:
- What was found
- What it means
- What decision was made
- Severity rating (🔴 🟡 🟢)

---

## Process Template

See [Enhancement Evaluation Guide](file:///config/Antigravity/project-mset-01-client/docs/contributing/enhancement-evaluation-guide.md) for the complete decision checklist and integration analysis framework.

---

## Quick Reference

| I want to... | Read... |
|--------------|---------|
| Understand the Grant system | Migration Case Study |
| Learn the development process | Enhancement Evaluation Guide |
| See how real features were built | Implementation Journeys |
| Find DX friction patterns | K3s Homelab Journey |
| Build a cross-cutting feature | StateGrant Auditing Journey |
