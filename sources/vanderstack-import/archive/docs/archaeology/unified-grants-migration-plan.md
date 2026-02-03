# Unified Type System Migration Plan

> Executable migration plan with cross-references to research documents and file inventory to ensure no drift from desired approach.

**Date**: 2025-12-23  
**Author**: Architecture Team  
**Status**: Planning (Awaiting Approval)  
**Estimated Duration**: 8 weeks  

---

## Guiding Documents

This migration plan is governed by and must not deviate from:

| Document | Purpose | Location |
|----------|---------|----------|
| [Pit of Success](../../../docs/philosophy/pit_of_success.md) | Core philosophy | Product vision |
| [Product Vision](../../../docs/product_vision.md) | Strategic direction | Product vision |
| [Gherkin Runbook Paradigm](../../../docs/research/gherkin-runbook-paradigm.md) | Runbook architecture | Research |
| [Auditable State Propagation](./auditable-state-propagation.md) | Unified Grant design | Research |
| [File Inventory](./file-inventory.md) | All files to migrate | Research |
| [Code-First vs Runbook-First](./code-first-vs-runbook-first.md) | Gap analysis | Research |
| [Migration Case Study](./migration-case-study.md) | Ecosystem model | Research |
| [Progressive Enhancement](./progressive-enhancement-case-study.md) | Maturity levels | Research |

> **CRITICAL**: Any deviation from the patterns in these documents requires an explicit amendment to this plan.

---

## Table of Contents

1. [Migration Principles](#1-migration-principles)
2. [Phase 0: Preparation](#2-phase-0-preparation-week-0)
3. [Phase 1: Core Type System](#3-phase-1-core-type-system-week-1-2)
4. [Phase 2: Provider Factory](#4-phase-2-provider-factory-week-3)
5. [Phase 3: Provider Migration](#5-phase-3-provider-migration-week-4-5)
6. [Phase 4: Step System Enhancement](#6-phase-4-step-system-enhancement-week-6)
7. [Phase 5: Consumer Updates](#7-phase-5-consumer-updates-week-7-8)
8. [Verification Checkpoints](#8-verification-checkpoints)
9. [Rollback Strategy](#9-rollback-strategy)
10. [File Inventory Cross-Reference](#10-file-inventory-cross-reference)

---

## 1. Migration Principles

### From Progressive Enhancement Case Study

> "Each stage enhances WITHOUT requiring rewrite of earlier work."

The migration must:
- ✅ Support all maturity levels (raw exec → full runbook)
- ✅ Preserve backward compatibility during transition
- ✅ Allow gradual provider migration (not big-bang)
- ✅ Keep existing tests passing throughout

### From Code-First vs Runbook-First

> "The Bridge Pattern: Every significant operation should be implementable as both a typed core function AND a step wrapper."

The migration must ensure:
- ✅ Providers work code-first immediately after migration
- ✅ Steps can be added later without provider changes
- ✅ StateGrant evidence capture is optional but easy

### From Migration Case Study - Ecosystem Model

> "Everyone contributes what they need."

The migration must enable:
- ✅ End users: Write runbooks without knowing Grant internals
- ✅ Contributors: Add providers with single interface pattern
- ✅ Enterprises: Extend with custom steps and audit

---

## 2. Phase 0: Preparation (Week 0)

### 2.0.1 Create Migration Branch

```bash
git checkout -b feature/unified-grants-migration
```

### 2.0.2 Snapshot Current Test State

Run all tests and record baseline:

```bash
# Jest unit tests
pnpm test --coverage > baseline-jest.txt

# Cucumber runbooks  
pnpm run test:cucumber > baseline-cucumber.txt
```

**Checkpoint**: All tests passing before migration begins.

### 2.0.3 Create Compatibility Layer Design

Before modifying core types, design the adapter that will allow old code to work during transition.

**File to create**: `src/contracts/adapter.ts`

```typescript
// Converts INode<C, S, P> to INode<G extends Grant>
export function toUnified<C, S, P>(
    oldNode: INodeLegacy<C, S, P>
): INode<CapGrant<C> | SecGrant<S> | PlatGrant<P>>;

// Converts INode<G> back to legacy for backward compat
export function toLegacy<G extends Grant>(
    newNode: INode<G>
): INodeLegacy<ExtractCaps<G>, ExtractSecs<G>, ExtractPlat<G>>;
```

---

## 3. Phase 1: Core Type System (Week 1-2)

### Relevant Documents
- [Auditable State Propagation §10-13](./auditable-state-propagation.md) - Grant type definitions
- [File Inventory Part 1](./file-inventory.md) - Core contracts list

### Files to Modify

| File | Inventory Ref | Change Type | Owner |
|------|--------------|-------------|-------|
| `src/contracts/grants.ts` | NEW | Create | Core Team |
| `src/contracts/capabilities.ts` | Part 1 | Modify | Core Team |
| `src/contracts/node.ts` | Part 1 | Modify | Core Team |
| `src/contracts/provider.ts` | Part 1 | Modify | Core Team |
| `src/contracts/adapter.ts` | NEW | Create | Core Team |

### 3.1 Create Grant Type System

**New file**: `src/contracts/grants.ts`

From Auditable State Propagation §10:

```typescript
// Unique symbols for type branding
declare const __cap: unique symbol;
declare const __sec: unique symbol;
declare const __plat: unique symbol;
declare const __state: unique symbol;

// Grant types
export type CapGrant<C extends string> = { readonly [__cap]: C };
export type SecGrant<S extends string> = { readonly [__sec]: S };
export type PlatGrant<P extends string> = { readonly [__plat]: P };
export type StateGrant<K extends string> = { readonly [__state]: K };

// Union type
export type Grant = CapGrant<string> | SecGrant<string> | PlatGrant<string> | StateGrant<string>;

// Helper types
export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
export type Gated<G extends Grant, R extends Grant, Method> = 
    Has<G, R> extends true ? Method : undefined;
```

**Verification**: Unit test file created alongside.

### 3.2 Add Unified Node Interface

**Modify**: `src/contracts/node.ts`

Add new interface alongside existing:

```typescript
// EXISTING - Keep for backward compatibility
export interface INodeLegacy<C, S, P> { ... }

// NEW - Unified grants interface
export interface INode<G extends Grant = never> {
    authorize(): Promise<INode<G | CapGrant<'execute'>>>;
    authorizeDryRun(): Promise<INode<G | CapGrant<'dry-run'>>>;
    withSecret<K extends string>(key: K): INode<G | SecGrant<K>>;
    onPlatform<P extends string>(platform: P): INode<G | PlatGrant<P>>;
    
    // State management (from Auditable State Propagation)
    setState<K extends string, V>(key: K, value: V, source: string): INode<G | StateGrant<K>>;
    getState<K extends string>(key: K): Has<G, StateGrant<K>> extends true ? unknown : undefined;
    
    // Gated execution
    exec: Gated<G, CapGrant<'execute'> | CapGrant<'dry-run'>, (cmd: string) => Promise<string>>;
    
    // Provider attachment
    use<T, R extends Grant>(provider: IProvider<T, R>): Has<G, R> extends true ? T : never;
}
```

**Verification**: Type-level tests pass (no runtime changes yet).

### 3.3 Add Unified Provider Interface

**Modify**: `src/contracts/provider.ts`

```typescript
// EXISTING - Keep for backward compatibility
export interface IProviderLegacy<API, C, S, P> { ... }

// NEW - Unified grants interface
export interface IProvider<API, Required extends Grant = never> {
    readonly name: string;
    attach<G extends Grant>(node: INode<G>): Has<G, Required> extends true ? API : never;
}
```

### Phase 1 Verification Checkpoint

```bash
# 1. TypeScript compiles
pnpm build

# 2. All existing tests still pass (using legacy interfaces)
pnpm test

# 3. New grant tests pass
pnpm test src/contracts/__tests__/grants.test.ts
```

---

## 4. Phase 2: Provider Factory (Week 3)

### Relevant Documents
- [Migration Case Study §5](./migration-case-study.md) - Provider migration pattern
- [Progressive Enhancement §Stage 2-4](./progressive-enhancement-case-study.md) - Maturity levels
- [File Inventory Part 2](./file-inventory.md) - Provider factory

### Files to Modify

| File | Inventory Ref | Change Type | Owner |
|------|--------------|-------------|-------|
| `src/factory/provider-factory.ts` | Part 1 | Modify | Core Team |
| `src/factory/index.ts` | Part 1 | Modify | Core Team |

### 4.1 Update defineConfigurableProvider

From Migration Case Study §5.2:

```typescript
// NEW signature using Grant requirements
export function defineConfigurableProvider<
    API,
    Config extends object,
    Required extends Grant = never
>(
    spec: {
        name: string;
        defaults?: Partial<Config>;
        requires: Required[];  // Type-level requirements
        create: (node: AuthorizedNode, config: Config) => API;
    }
): (config?: Partial<Config>) => IProvider<API, Required>;
```

### 4.2 Preserve Backward Compatibility

During transition, support BOTH old and new signatures:

```typescript
// TypeScript overloads for backward compat
export function defineConfigurableProvider<API, Config, C, S, P>(...): ...;  // OLD
export function defineConfigurableProvider<API, Config, R extends Grant>(...): ...;  // NEW
```

### Phase 2 Verification Checkpoint

```bash
# 1. Existing providers still work (using old signature)
pnpm test src/providers/**/*.test.ts

# 2. New signature works for new providers
pnpm test src/factory/__tests__/new-provider-factory.test.ts
```

---

## 5. Phase 3: Provider Migration (Week 4-5)

### Relevant Documents
- [Migration Case Study §5-7](./migration-case-study.md) - Tailscale, Satchel, K8s examples
- [Progressive Enhancement §Stage 2](./progressive-enhancement-case-study.md) - Simple provider pattern
- [File Inventory Part 2](./file-inventory.md) - All 14 providers

### Provider Migration Order

From Migration Case Study §10 and File Inventory:

| # | Provider | Files | Priority | Week |
|---|----------|-------|----------|------|
| 1 | Tailscale CLI | 9 | 🔴 First | 4 |
| 2 | Satchel | 8 | 🔴 First | 4 |
| 3 | Ansible | 8 | 🟡 Second | 4 |
| 4 | Docker Compose | 8 | 🟡 Second | 4 |
| 5 | Kubernetes | 9 | 🟡 Second | 5 |
| 6 | Terraform | 8 | 🟡 Second | 5 |
| 7 | Tailscale API | 6 | 🟢 Third | 5 |
| 8 | Jules | 6 | 🟢 Third | 5 |
| 9 | Proxmox API | 6 | 🟢 Third | 5 |
| 10 | Proxmox Shell | 6 | 🟢 Third | 5 |
| 11 | Proxmox Streaming | 6 | 🟢 Third | 5 |
| 12 | Interactive | 6 | 🟢 Third | 5 |
| 13 | Apt | 8 | 🟢 Third | 5 |
| 14 | Gist | 5 | 🟢 Third | 5 |

### 5.1 Per-Provider Migration Pattern

For each provider, following Migration Case Study §5:

#### Step 1: Define Grant Requirements

```typescript
// src/providers/tailscale/provider.ts
export type TailscaleRequirements = 
    | CapGrant<'dry-run'>
    | SecGrant<'TAILSCALE_AUTH_KEY'>
    | PlatGrant<'linux' | 'unknown'>;
```

#### Step 2: Update Provider Definition

```typescript
export const TailscaleProvider = defineConfigurableProvider<
    ITailscale,
    TailscaleProviderConfig,
    TailscaleRequirements  // ← Single requirement type
>({ ... });
```

#### Step 3: Evaluate Impl Simplification

From Progressive Enhancement §Stage 2-3:
- If provider only needs generic dry-run → Remove `impl-mock.ts`, let executor handle it
- If provider needs semantic dry-run → Keep real/mock split

#### Step 4: Add StateGrant Capture (Optional)

From Auditable State Propagation:

```typescript
// In provider methods
const result = await node.exec('tailscale status');
node.setState('tailscale:status', result, 'TailscaleProvider.status');
```

### Phase 3 Verification Checkpoint

After each provider:

```bash
# 1. Provider tests pass
pnpm test src/providers/tailscale/**/*.test.ts

# 2. Related steps still work
pnpm test --grep "tailscale"

# 3. Feature files execute
npx cucumber-js --tags "@tailscale"
```

---

## 6. Phase 4: Step System Enhancement (Week 6)

### Relevant Documents
- [Code-First vs Runbook-First §4](./code-first-vs-runbook-first.md) - Step definitions with StateGrant
- [Gherkin Runbook Paradigm](../../../docs/research/gherkin-runbook-paradigm.md) - Step DSL
- [File Inventory Part 4](./file-inventory.md) - Step definitions

### Files to Modify

| File | Inventory Ref | Change Type | Owner |
|------|--------------|-------------|-------|
| `src/steps/runbook-state.ts` | Part 4 | Modify | Core Team |
| `src/steps/step-dsl.ts` | Part 4 | Modify | Core Team |
| `runbooks/steps/bundles/*.ts` | Part 4 | Modify | Contributors |

### 6.1 Update RunbookState

From Auditable State Propagation and Code-First vs Runbook-First:

```typescript
// Current
export interface RunbookState<Phase extends string> {
    node: INode<...>;
    phase: Phase;
    evidence: Record<string, unknown>;  // ← Untyped!
}

// Updated
export interface RunbookState<Phase extends string, Evidence extends StateGrant<string> = never> {
    node: INode<... | Evidence>;
    phase: Phase;
    // Evidence is now tracked in the node's StateGrant union!
}
```

### 6.2 Update Step DSL

Steps now declare what evidence they produce:

```typescript
// Current
defineWhen('I check status', 'active', async (state) => {
    return { ...state, evidence: { status: 'ok' } };
});

// Updated
defineWhen('I check status', 'active', async (state) => {
    const status = await state.node.use(MyProvider()).getStatus();
    return {
        ...state,
        node: state.node.setState('my:status', status, 'MyProvider.getStatus')
    };
});
```

### 6.3 Update All Step Bundles

From File Inventory Part 4, update each bundle:

- [ ] `ansible-steps.ts`
- [ ] `caddy-bundle.ts`
- [ ] `connection-bundle.ts`
- [ ] `deployment-bundle.ts`
- [ ] `docker-bundle.ts`
- [ ] `jules-steps.ts`
- [ ] `kubernetes-bundle.ts`
- [ ] `logging-bundle.ts`
- [ ] `lxc-steps.ts`
- [ ] `terraform-bundle.ts`
- [ ] `vault-steps.ts`

### Phase 4 Verification Checkpoint

```bash
# 1. All step bundles compile
pnpm build

# 2. All feature files execute
pnpm run test:cucumber

# 3. Evidence is captured (spot check)
npx cucumber-js --tags "@audit-trace" --format json | jq '.evidence'
```

---

## 7. Phase 5: Consumer Updates (Week 7-8)

### Relevant Documents
- [File Inventory Part 5-13](./file-inventory.md) - All consumer code
- [Progressive Enhancement](./progressive-enhancement-case-study.md) - Consumers at all levels

### Files to Review (From File Inventory)

| Category | File Count | Action |
|----------|-----------|--------|
| Agent System | 7 | Update node usage |
| Execution System | 12 | Minimal changes |
| Fluent Builders | 3 | Update types |
| Utilities | 25 | Spot check |
| Tests | 22 | Update after code |
| Scripts | 11 | Update node creation |

### 7.1 Agent System Updates

From File Inventory Part 5:

- [ ] `jules-client.ts` - Update provider usage
- [ ] `tailscale-client.ts` - Update provider usage
- [ ] `gist-client.ts` - Update provider usage
- [ ] `satchel.ts` - Update encryption
- [ ] `orchestrator.ts` - Update orchestration patterns

### 7.2 Script Updates

From File Inventory Part 11:

- [ ] `agent-bootstrap.ts` - Main entry point
- [ ] `cleanup-orphans.ts` - Utility
- [ ] `create-satchel.ts` - Utility

### 7.3 Remove Deprecation Warnings

After all consumers updated:

```typescript
// Remove in src/contracts/node.ts
/** @deprecated Use INode<G extends Grant> instead */
export interface INodeLegacy<C, S, P> { ... }
```

### Phase 5 Verification Checkpoint

```bash
# 1. Full test suite
pnpm test

# 2. Full cucumber suite
pnpm run test:cucumber

# 3. Scripts work
pnpm run script:agent-bootstrap --dry-run
```

---

## 8. Verification Checkpoints

### Continuous Verification

Throughout migration, maintain:

| Check | Command | Frequency |
|-------|---------|-----------|
| TypeScript compiles | `pnpm build` | Every commit |
| Jest tests pass | `pnpm test` | Every commit |
| Cucumber tests pass | `pnpm run test:cucumber` | Every provider |
| No type regression | `pnpm tsc --noEmit` | Every phase |

### Phase-End Verification

| Phase | Criteria | Evidence |
|-------|----------|----------|
| 1 | New types defined, old types preserved | Type tests pass |
| 2 | Factory supports both signatures | Factory tests pass |
| 3 | All 14 providers migrated | Provider tests pass |
| 4 | All step bundles updated | Cucumber tests pass |
| 5 | All consumers updated | Full test suite green |

### Final Migration Verification

```bash
# Full verification script
#!/bin/bash
set -e

echo "=== Phase 1: Build ==="
pnpm build

echo "=== Phase 2: Unit Tests ==="
pnpm test --coverage

echo "=== Phase 3: Integration Tests ==="
pnpm run test:cucumber

echo "=== Phase 4: Type Check ==="
pnpm tsc --noEmit

echo "=== Phase 5: Lint ==="
pnpm lint

echo "✅ All verification passed!"
```

---

## 9. Rollback Strategy

### Per-Phase Rollback

Each phase has explicit rollback:

| Phase | Rollback Action |
|-------|-----------------|
| 1 | Delete `grants.ts`, revert `node.ts`/`provider.ts` |
| 2 | Revert factory to old signature only |
| 3 | Per-provider: revert individual provider changes |
| 4 | Revert step files to previous commit |
| 5 | Revert consumer files to previous commit |

### Emergency Full Rollback

```bash
# If migration must be completely abandoned
git checkout main
git branch -D feature/unified-grants-migration
```

### Feature Flag (Alternative)

Instead of rollback, use runtime feature flag:

```typescript
// src/config.ts
export const USE_UNIFIED_GRANTS = process.env.UNIFIED_GRANTS === 'true';

// In node creation
if (USE_UNIFIED_GRANTS) {
    return new UnifiedNodeImpl<G>();
} else {
    return new LegacyNodeImpl<C, S, P>();
}
```

---

## 10. File Inventory Cross-Reference

### From [file-inventory.md](./file-inventory.md)

This section maps each inventory part to migration phases:

| Inventory Part | Files | Phase | Status |
|----------------|-------|-------|--------|
| Part 1: Core Type System | 5 | Phase 1 | [ ] Pending |
| Part 2: Providers | 56 | Phase 3 | [ ] Pending |
| Part 3: Builder System | 15 | Phase 5 | [ ] Pending |
| Part 4: Step Definitions | 22 | Phase 4 | [ ] Pending |
| Part 5: Agent System | 7 | Phase 5 | [ ] Pending |
| Part 6: Execution System | 12 | Minimal | [ ] Review |
| Part 7: Fluent Builders | 3 | Phase 5 | [ ] Pending |
| Part 8: Utilities | 25 | Minimal | [ ] Review |
| Part 9: Feature Files | 40 | Unchanged | ⚪ N/A |
| Part 10: Tests | 22 | After code | [ ] Pending |
| Part 11: Scripts | 11 | Phase 5 | [ ] Pending |
| Part 12: Documentation | 6 | Update | [ ] Pending |
| Part 13: Configuration | 5 | Unchanged | ⚪ N/A |

### Critical Path Files

These files MUST be migrated in order:

```
1. src/contracts/grants.ts          (NEW - Phase 1)
2. src/contracts/node.ts            (MODIFY - Phase 1)
3. src/contracts/provider.ts        (MODIFY - Phase 1)
4. src/contracts/adapter.ts         (NEW - Phase 1)
5. src/factory/provider-factory.ts  (MODIFY - Phase 2)
6. src/core/node-impl.ts            (MODIFY - Phase 2)
7. src/providers/tailscale/*        (MODIFY - Phase 3, first)
8. src/providers/satchel/*          (MODIFY - Phase 3, second)
9. ... remaining providers ...
10. src/steps/runbook-state.ts      (MODIFY - Phase 4)
11. src/steps/step-dsl.ts           (MODIFY - Phase 4)
12. runbooks/steps/bundles/*.ts     (MODIFY - Phase 4)
```

---

## Appendix A: Research Document Quick Reference

### When Making Type Decisions

→ Consult: [Auditable State Propagation](./auditable-state-propagation.md)

### When Deciding Provider Structure

→ Consult: [Migration Case Study §5-7](./migration-case-study.md)

### When Deciding Ceremony Level

→ Consult: [Progressive Enhancement](./progressive-enhancement-case-study.md)

### When Adding Step Definitions

→ Consult: [Code-First vs Runbook-First §4](./code-first-vs-runbook-first.md)

### When Ensuring Philosophy Alignment

→ Consult: [Pit of Success](../../../docs/philosophy/pit_of_success.md)

---

## Appendix B: Approval Record

| Approver | Role | Date | Signature |
|----------|------|------|-----------|
| | Architecture Lead | | |
| | Engineering Lead | | |
| | Product Owner | | |

---

*Document Version: 1.0*  
*Last Updated: 2025-12-23*  
*Author: Project-MSET 01 Research*
