# Master Gap Inventory

**Date**: 2025-12-31  
**Purpose**: Complete inventory of feature gaps between archaeological design docs and current implementation

---

## Critical Gaps (Full Feature Missing)

| Feature | Design Doc Source | Current Status | Recovery Document |
|---------|------------------|----------------|-------------------|
| **StateGrant Auditing** | `auditable-state-propagation.md` | Type only, no runtime | [stategrant-auditing-recovery.md](./features/stategrant-auditing-recovery.md) |
| **Bridge Pattern (Step DSL)** | `code-first-vs-runbook-first.md` | Not implemented | [bridge-pattern-step-dsl-recovery.md](./features/bridge-pattern-step-dsl-recovery.md) |
| **execStream** | commit `b2971ada` | Not found | TBD |
| **Jules Provider** | commit `82439cc5` | Not found | TBD |

---

## Partial Gaps (Feature Exists But Incomplete)

| Feature | Design Doc Source | Current Status | Notes |
|---------|------------------|----------------|-------|
| **Per-Hop Execution Modes** | `execution-model-design.md` | Deferred by design | "Option A" (separate scripts) chosen |
| **Progressive Enhancement** | `progressive-enhancement-case-study.md` | Providers exist | Maturity ladder not documented |
| **Default Trace Mode** | `execution-model-design.md` | Needs verification | May be implicit |

---

## No Gap (Fully Implemented)

| Feature | Design Doc Source | Current Status |
|---------|------------------|----------------|
| Grant Type System | `auditable-state-propagation.md` | ✅ 7 types (exceeds design) |
| TraceExecutor | `execution-model-design.md` | ✅ Implemented |
| MockExecutor | `execution-model-design.md` | ✅ Implemented |
| DryRunExecutor | `execution-model-design.md` | ✅ Implemented |
| RealExecutor | `execution-model-design.md` | ✅ Implemented |
| Lazy Secret Resolution | `auditable-state-propagation.md` | ✅ Fixed in `b1707fa` |
| Prod Guard | commit `93be95bf` | ✅ Exists |
| Provider Gist | commit `86f1eab2` | ✅ Exists |
| Provider Claude | commit history | ✅ Exists |

---

## Commit Reference Table

| Commit | Description | Relevance |
|--------|-------------|-----------|
| `23a508fa` | Remove legacy client-api and client-impl | Deletion of research packages |
| `dbd29b4` | pre-developer-experience-analysis | Contains design docs |
| `82c5b49` | grant-aware getSecret | Shows grant-aware pattern |
| `b1707fa` | lazy, grant-aware secret resolution | Secret resolution fix |
| `86f1eab2` | Gist Drop bootstrap pattern | Agent onboarding |
| `a413ed30` | Gist Drop, Tailscale OAuth, Jules Streaming | Multiple features |
| `82439cc5` | Jules API and Tailscale API clients | AI agent integration |
| `b2971ada` | execStream support | Streaming execution |
| `65eb2b0` | Phase 4 unified step system | Step DSL |
| `7affce92` | Phase 4 pre-flight validation | Runbook validation |

---

## Value Summary

### Business Value by Gap

1. **StateGrant Auditing**: Enables compliance/regulated environments
2. **Bridge Pattern**: Enables non-technical runbook authorship
3. **execStream**: Enables real-time command output for AI agents
4. **Jules Provider**: Enables AI coding agent integration

### Estimated Implementation Effort

| Feature | Effort | Priority |
|---------|--------|----------|
| StateGrant Auditing | 4-5 days | High |
| Bridge Pattern | 5-7 days | High |
| execStream | 1-2 days | Medium |
| Jules Provider | 2-3 days | Low (obsolete?) |

---

## Next Actions

1. ✅ Created recovery doc for StateGrant Auditing
2. ✅ Created recovery doc for Bridge Pattern
3. [ ] Create recovery doc for execStream
4. [ ] Verify if Jules Provider is still relevant
5. [ ] Commit archaeological artifacts
