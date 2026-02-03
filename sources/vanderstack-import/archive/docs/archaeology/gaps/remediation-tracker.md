# Remediation Tracker

> **Purpose**: Track disposition and progress for each identified gap
> **Created**: 2026-01-06
> **Methodology**: Progressive Enhancement Framework (L1-L5) + TypeScript Type Safety

---

## Executive Summary

The gaps identified fall into two categories:

1. **Recoverable Battle-Tested Code** (~3,500 lines) - Agent layer, Gherkin suite
2. **New Implementation Required** (~2,000 lines) - DX improvements, multi-tenancy

### Key Insight: Gherkin Reality Check

The original 5-level model was created *before* the Gherkin gap (98% of test coverage lost) was identified. The Gherkin infrastructure was designed to serve **all levels** simultaneously:

- **L1 (Scripting)**: Feature files as living documentation
- **L2 (Providers)**: Step definitions type-check provider APIs
- **L3 (Composition)**: Multi-provider scenarios
- **L4 (Operations)**: Real infrastructure integration tests
- **L5 (Enterprise)**: Compliance evidence via `@real` executions

This cross-cutting nature means Gherkin recovery touches every level. We honor the **ethos** (opt-in complexity) while acknowledging the **reality** (test infrastructure is foundational).

---

## Summary by Disposition

| Decision | Count | Est. Lines | Priority |
|----------|-------|------------|----------|
| RECOVER | 14 | ~3,500 | P0-P1 |
| REDESIGN | 8 | ~2,000 | P1-P2 |
| DOCUMENT | 5 | N/A | P2 |
| DEFER | 12 | ~1,500 | P3 |

---

## RECOVER Items

> Battle-tested code to extract and integrate directly

### Agent Layer (P0 - CRITICAL, L4-L5)

| Gap | Lines | Commit | Level Impact | Status |
|-----|-------|--------|--------------|--------|
| **JulesClient** | 341 | `82439cc` | L5 (Agent orchestration) | [ ] |
| **AgentOrchestrator** | 294 | `d07d327` | L4-L5 (Lifecycle) | [ ] |
| **TailscaleClient API** | 289 | `82439cc` | L4 (Network ops) | [ ] |
| **JulesInspector** | 182 | `9c4427c` | L5 (Probe activities) | [ ] |

**Recovery Command**:
```bash
git show 82439cc:packages/client-impl/src/agent/jules-client.ts > packages/providers/provider-jules/src/client.ts
git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts > packages/providers/provider-tailscale/src/admin-api.ts
git show d07d327:packages/client-impl/src/agent/orchestrator.ts > packages/providers/provider-agent/src/orchestrator.ts
```

### Gherkin Infrastructure (P0 - CRITICAL, L1-L5)

| Gap | Qty | Commit | Level Impact | Status |
|-----|-----|--------|--------------|--------|
| **Feature Files** | 17 | `23a508f^` | L1-L5 (All levels) | [ ] |
| **Step Definitions** | 100+ | `23a508f^` | L2-L4 (Providers/Ops) | [ ] |
| **Step Catalog Docs** | ~900L | `d4b1afd` | L1 (Discovery) | [ ] |

**Recovery Command**:
```bash
git show 23a508f^:packages/client-impl/tests/features/ > packages/client/runbook/features/
```

### Typed Chain (P1 - HIGH, L2-L3)

| Gap | Lines | Commit | Level Impact | Status |
|-----|-------|--------|--------------|--------|
| **typed-mset.ts** | 331 | `c89c0c9` | L2 (Type safety) | [ ] |
| **typed-chain.ts** | 228 | `c89c0c9` | L2 (Topology) | [ ] |

### Testing Utilities (P1 - HIGH, L2-L4)

| Gap | Lines | Commit | Level Impact | Status |
|-----|-------|--------|--------------|--------|
| **MockerExecutor** | 348 | `4a0ccb0` | L2 (Rich testing) | [ ] |
| **EphemeralLxcFactory** | 195 | `2d1ade9` | L4 (Integration) | [ ] |
| **EphemeralDockerFactory** | 147 | `2d1ade9` | L4 (Integration) | [ ] |
| **DeploymentStateMachine** | 244 | `2d1ade9` | L4 (Rollout) | [ ] |

---

## REDESIGN Items

> Valid concepts needing updated implementation for modern architecture

### DX/Accessibility (P1 - HIGH, L1)

| Gap | Concept | Level Impact | Est. Effort | Status |
|-----|---------|--------------|-------------|--------|
| **@mset/cli** | Portable CLI entrypoint | L1 (Entry) | 3-5 days | [ ] |
| **relay()** | Cross-host transfer | L1-L4 (All) | 2-3 days | [ ] |
| **parallel()** | Multi-host execution | L1 (Scripting) | 2 days | [ ] |

**Rationale**: These didn't exist historically but are identified as critical DX gaps in `gap-analysis-agent-developer-experience.md`.

### Provider Enhancements (P1 - HIGH, L2-L3)

| Gap | Concept | Level Impact | Est. Effort | Status |
|-----|---------|--------------|-------------|--------|
| **CaddyUnifiedProvider** | Remote Caddy management | L3 (Composition) | 2 days | [ ] |
| **Zod Schema Validation** | Runtime type safety | L2 (Provider) | 1 day | [ ] |
| **TailscaleProvider.generateAuthKey** | API key gen | L4 (Operations) | 2 days | [ ] |

### Enterprise (P2 - MEDIUM, L5)

| Gap | Concept | Level Impact | Est. Effort | Status |
|-----|---------|--------------|-------------|--------|
| **NamespaceGrant** | Multi-tenancy | L5 (Enterprise) | 3-4 days | [ ] |
| **Workspace** | Aggregated boundaries | L5 (Enterprise) | 3-4 days | [ ] |

---

## DOCUMENT Items

> Intentionally evolved or deprecated; capture rationale only

| Gap | Original | Current | Rationale |
|-----|----------|---------|-----------|
| **FluentContext** | Dedicated class | `mset()` + `FluentChainBuilder` | Unified into simpler entry point |
| **TypedChainBuilder** | Interface | `TypedChainThenable` | Name evolved, functionality preserved |
| **NodeBuilderImpl** | Type-state builder | `FluentChainBuilder` (Proxied Thenable) | Simplified for L1 scripting |
| **ProxmoxApiProvider / ProxmoxShellProvider** | Split providers | Unified `ProxmoxProvider` | Consolidation per Ultra-Modular |
| **TailscaleApiProvider (HTTP)** | HTTP wrapper | CLI wrapper | CLI approach preferred for simplicity |

---

## DEFER Items

> Not needed for current phase / low severity

### Low Severity Gaps (P3)

| Gap | Severity | Revisit When |
|-----|----------|--------------|
| ILogger Interface | LOW | Logging refactor |
| Package Tour Visualization | LOW | Docs site reboot |
| Interactive Playground | LOW | Docs site reboot |
| `@mset/grants-info` Package | LOW | Grant consolidation |
| Provider Defaults (`.withDefaults()`) | LOW | Provider pattern review |
| `requireCapability` Runtime Helper | LOW | Gherkin restoration |
| mockHost / mockContainer Factories | LOW | MockerExecutor recovery |
| VaultManager (Singleton) | MEDIUM | Secrets refactor |
| cleanup-orphans.ts | MEDIUM | Testing refactor |
| Educational Patterns | MEDIUM | DX phase 2 |
| Target Validation | MEDIUM | Security audit |
| Granular Method Intersection Types | MEDIUM | Type system review |

---

## Decision Log

### 2026-01-06 Decision: Agent Layer Recovery Priority

**Context**: The entire agent orchestration layer (~1,070 lines) was deleted at commit `23a508f`. This includes `JulesClient`, `AgentOrchestrator`, and `TailscaleClient` API methods.

**Decision**: RECOVER

**Rationale**: 
- Battle-tested code exists in `82439cc` and `d07d327`
- "Agent-First Architecture" is a core vision pillar
- 0% coverage currently for L5 (Enterprise) agent workflows
- Affects 5+ gap analyses (cross-domain pattern)

**Level Impact**: L4-L5 (Operations, Enterprise)

---

### 2026-01-06 Decision: Gherkin as Cross-Cutting Priority

**Context**: The Gherkin test suite (17 features, 120+ scenarios, ~15,000 lines) was 98% lost. The original progressive enhancement model didn't anticipate this gap.

**Decision**: RECOVER (with REDESIGN adaptation)

**Rationale**:
- Gherkin serves ALL levels (L1 as docs, L2-L4 as tests, L5 as evidence)
- The `@mset/runbook` DSL exists and is sound
- Step definitions need adaptation to new provider architecture
- Feature files can be extracted directly

**Action**: 
1. RECOVER feature files verbatim
2. REDESIGN step definitions to use `defineProvider` patterns
3. DOCUMENT the migration path

---

### 2026-01-06 Decision: @mset/cli as DX Priority

**Context**: No portable CLI entrypoint exists. Users must install, build, then run via `tsx`.

**Decision**: REDESIGN

**Rationale**:
- Critical for L1 (Scripting) accessibility
- Enables `npx @mset/cli exec ...` workflow
- Required for Python-only environments (via subprocess)
- Identified in both `accessibility-gaps.md` and `gap-analysis-report.md`

**Est. Effort**: 3-5 days

---

### 2026-01-06 Decision: Trace by Default Philosophy Fix

**Context**: The fluent API defaults to `real` execution, violating the "Pit of Success" philosophy that advocated trace-by-default.

**Decision**: REDESIGN

**Rationale**:
- Philosophy violation is high-severity
- Affects L1 (Scripting) safety
- Can be fixed with minimal breaking changes
- `mset()` should default to trace mode, explicit `.promoteTo('real')` for production

**Level Impact**: L1-L5 (All levels)

**Est. Effort**: 1 day (config change + tests)

---

## Recovery Order (Recommended)

Based on dependency analysis and progressive enhancement:

### Sprint 1: Foundation (Week 1)
1. [ ] **Trace by Default Fix** (1 day) - Philosophy compliance
2. [ ] **typed-mset.ts / typed-chain.ts** (2 days) - Type safety foundation
3. [ ] **Gherkin Feature Files** (1 day) - Test infrastructure
4. [ ] **@mset/cli** (3 days) - L1 accessibility

### Sprint 2: Agent Layer (Week 2)
5. [ ] **TailscaleClient API** (2 days) - Required for agent bootstrap
6. [ ] **JulesClient** (2 days) - Core agent integration
7. [ ] **AgentOrchestrator** (2 days) - Lifecycle coordination
8. [ ] **Step Definitions Adaptation** (3 days) - Connect features to providers

### Sprint 3: Testing & DX (Week 3)
9. [ ] **MockerExecutor** (2 days) - Rich testing scenarios
10. [ ] **EphemeralFactories** (2 days) - Integration testing
11. [ ] **relay()** (2 days) - Cross-host transfer
12. [ ] **parallel()** (2 days) - Multi-host execution

### Sprint 4: Enterprise (Week 4)
13. [ ] **CaddyUnifiedProvider** (2 days) - Remote config
14. [ ] **Zod Schema Validation** (1 day) - Runtime safety
15. [ ] **NamespaceGrant / Workspace** (4 days) - Multi-tenancy

---

## Appendix: Level Impact Matrix

| Level | Description | Gaps Affecting | % Affected |
|-------|-------------|----------------|------------|
| L1 | Scripting | CLI, relay, parallel, Trace Default | 4 gaps |
| L2 | Type-Safe Providers | typed-chain, Zod, MockerExecutor | 5 gaps |
| L3 | Provider Composition | CaddyUnified, Gherkin scenarios | 3 gaps |
| L4 | Production Operations | Agent API, EphemeralFactories, TailscaleAPI | 6 gaps |
| L5 | Enterprise Audit | JulesClient, Orchestrator, NamespaceGrant | 5 gaps |

**Cross-Cutting (All Levels)**: Gherkin Infrastructure, Trace by Default
