# Recovery Research: Bridge Pattern (Step DSL)

**Date**: 2025-12-31  
**Status**: Feature Gap Identified - Ready for Implementation  
**Priority**: High (Runbook-First Vision)  
**Source**: `code-first-vs-runbook-first.md` from deleted `client-impl` package

---

## Executive Summary

The design document proposes a **Bridge Pattern** where every significant operation is available as:
1. A **typed core function** (for code-first developers)
2. A **step wrapper** that calls the core function (for runbook authors via Gherkin)

This pattern was **never implemented** - there is no `defineWhen`/`defineGiven`/`defineThen` step DSL in the current codebase.

---

## What Exists vs. What Was Designed

| Component | Design Status | Implementation Status |
|-----------|---------------|----------------------|
| Code-first fluent API (`mset()`) | ✅ Designed | ✅ **EXISTS** |
| Step DSL (`defineWhen`, `defineGiven`, `defineThen`) | ✅ Designed | ❌ **MISSING** |
| Evidence auto-capture in steps | ✅ Designed | ❌ **MISSING** |
| Gherkin feature files | ✅ Designed | ❌ **MISSING** |
| Step catalog generation | ✅ Designed | ❌ **MISSING** |

---

## Value Proposition

### The Divergence Problem

| Aspect | Code-First (Current) | Runbook-First (Vision) |
|--------|---------------------|----------------------|
| **Authorship** | TypeScript developers only | Non-technical stakeholders |
| **Readability** | Dense, technical | Human-readable English |
| **Composability** | Monolithic function | Reusable step catalog |
| **Audit Trail** | Manual `setState()` calls | Automatic via step DSL |
| **Pre-flight Validation** | None (runs or fails) | Parse before execution |

### What the Bridge Enables

```typescript
// Core operation - fully typed, reusable
export async function cloneRepository<G extends Grant>(
    node: INode<G & SecGrant<'GITHUB_TOKEN'> & CapGrant<'execute'>>,
    options: { repo: string; branch?: string; targetPath?: string }
): Promise<{ path: string; result: string; timestamp: string }> {
    // Implementation
}

// Step wrapper - uses core function, adds evidence
defineWhen('I clone the repository using vault credentials', 'authorized', async (state) => {
    const result = await cloneRepository(state.node, {
        repo: state.evidence['config:pipeline/github-repo'] as string
    });
    
    return {
        ...state,
        evidence: { ...state.evidence, 'git:clone-path': result.path }
    };
});
```

---

## Implementation Reference (from Design Doc)

### 1. Step DSL Core

```typescript
// Location: packages/runbooks/src/steps/step-dsl.ts (NEW)

export type Phase = 'setup' | 'authorized' | 'active' | 'verification';

export interface StepState<P extends Phase = Phase> {
    phase: P;
    node: INode<Grant>;
    evidence: Record<string, unknown>;
}

export type StepHandler<P extends Phase = Phase> = (
    state: StepState<P>,
    ...args: unknown[]
) => Promise<StepState<Phase>>;

const givenSteps = new Map<string, { phase: Phase; handler: StepHandler }>();
const whenSteps = new Map<string, { phase: Phase; handler: StepHandler }>();
const thenSteps = new Map<string, { phase: Phase; handler: StepHandler }>();

export function defineGiven(
    pattern: string,
    phase: Phase,
    handler: StepHandler
): void {
    givenSteps.set(pattern, { phase, handler });
}

export function defineWhen(
    pattern: string,
    phase: Phase,
    handler: StepHandler
): void {
    whenSteps.set(pattern, { phase, handler });
}

export function defineThen(
    pattern: string,
    phase: Phase,
    handler: StepHandler
): void {
    thenSteps.set(pattern, { phase, handler });
}
```

### 2. Evidence Auto-Capture

```typescript
// Steps automatically populate evidence without developer action
defineWhen('I look up the IP for device {string}', 'authorized', async (state, deviceName: string) => {
    const tailscale = state.node.use(TailscaleProvider());
    const ip = await tailscale.getDeviceIp(deviceName);
    
    // Automatic evidence capture - no developer action needed!
    return {
        ...state,
        evidence: {
            ...state.evidence,
            [`tailscale:${deviceName}-ip`]: ip,
            [`tailscale:${deviceName}-lookup-time`]: new Date().toISOString()
        }
    };
});
```

### 3. Step Bundle Pattern

```typescript
// runbooks/steps/bundles/navigation-steps.ts
defineWhen('I connect to the jump box via SSH', 'authorized', async (state) => {
    const jumpBoxIp = state.evidence['tailscale:jump-box-prod-ip'] as string;
    if (!jumpBoxIp) {
        throw new Error('Jump box IP not found. Run: When I look up the IP for device "jump-box-prod"');
    }
    
    const jumpBox = await state.node.ssh<'linux'>(jumpBoxIp).authorize();
    
    return {
        ...state,
        node: jumpBox,
        evidence: {
            ...state.evidence,
            'ssh:jump-box-connected': true,
            'ssh:jump-box-ip': jumpBoxIp
        }
    };
});

// runbooks/steps/bundles/deployment-steps.ts
defineWhen('I clone the repository using vault credentials', 'authorized', async (state) => {
    // ... implementation
});

// runbooks/steps/bundles/verification-steps.ts
defineThen('the service status should be {string}', 'authorized', async (state, expectedStatus: string) => {
    // ... implementation
});
```

### 4. Integration with Gherkin/Cucumber

```typescript
// Package: @mset/runbooks or packages/runbooks

// Cucumber adapter that maps step patterns to handlers
import { Given, When, Then, DataTable } from '@cucumber/cucumber';

// Auto-register all step definitions
export function registerSteps(): void {
    for (const [pattern, { handler }] of givenSteps) {
        Given(pattern, async function (...args) {
            this.state = await handler(this.state, ...args);
        });
    }
    
    for (const [pattern, { handler }] of whenSteps) {
        When(pattern, async function (...args) {
            this.state = await handler(this.state, ...args);
        });
    }
    
    for (const [pattern, { handler }] of thenSteps) {
        Then(pattern, async function (...args) {
            this.state = await handler(this.state, ...args);
        });
    }
}
```

---

## Git References (main-backup)

### Related Commits
| Commit | Description |
|--------|-------------|
| `65eb2b0` | feat: Phase 4 - Add unified step system with evidence tracking |
| `aa311d1` | feat: Add audit evidence capture and 4 new providers |
| `23a508fa` | refactor: Remove legacy client-api and client-impl packages |
| `dbd29b4` | checkpoint: pre-developer-experience-analysis |

### View Historical Implementation
```bash
# Check if step DSL ever existed
git log main-backup --oneline --all -- "**/step-dsl*"
git log main-backup --oneline --all -- "**/steps/bundles*"

# View the design document
git show dbd29b4:packages/client-impl/docs/research/code-first-vs-runbook-first.md | head -200
```

---

## Implementation Phases

### Phase 1: Step DSL Core (2 days)
- [ ] Create `packages/runbooks/` package
- [ ] Implement `defineGiven`, `defineWhen`, `defineThen`
- [ ] Implement `StepState` and evidence tracking
- [ ] Add tests

### Phase 2: Step Bundles (2-3 days)
- [ ] Create navigation-steps.ts bundle
- [ ] Create deployment-steps.ts bundle
- [ ] Create verification-steps.ts bundle
- [ ] Wire up providers within steps

### Phase 3: Cucumber Integration (1-2 days)
- [ ] Add `@cucumber/cucumber` dependency
- [ ] Create adapter to register steps
- [ ] Create `World` class with state management
- [ ] Add dry-run support

### Phase 4: Audit Trail Export (1 day)
- [ ] Export evidence to JSON after each scenario
- [ ] Add step source tracking (feature file line numbers)
- [ ] Create dependency graph from evidence reads/writes

---

## Example Feature File

```gherkin
# packages/runbooks/features/pipeline-deploy.feature

Feature: Data Pipeline Deployment
  As a DevOps engineer
  I want to deploy a data pipeline to production
  So that the team can process data with the latest code

  @production @audit-required
  Scenario: Deploy pipeline from Windows to Linux production server
    # Phase 1: Navigation
    When I look up the IP for device "jump-box-prod"
    Then I should have the jump box IP in evidence
    
    When I connect to the jump box via SSH
    And I connect to the internal server "10.0.1.50"
    Then I should be connected to the target server
    
    # Phase 2: Deployment
    When I clone the repository using vault credentials
    Then the script should complete successfully
    
    # Audit trail is automatically generated!
```

---

## Success Criteria

- [ ] `defineWhen()`, `defineGiven()`, `defineThen()` exported
- [ ] Steps automatically capture evidence without developer action
- [ ] Feature files are parseable before execution
- [ ] Full audit trail exportable as JSON
- [ ] Non-technical stakeholders can read feature files

---

## Files to Create

| File | Purpose |
|------|---------|
| `packages/runbooks/src/steps/step-dsl.ts` | Core step definition functions |
| `packages/runbooks/src/steps/bundles/index.ts` | Bundle exports |
| `packages/runbooks/src/steps/bundles/navigation-steps.ts` | Navigation steps |
| `packages/runbooks/src/steps/bundles/deployment-steps.ts` | Deployment steps |
| `packages/runbooks/src/cucumber/adapter.ts` | Cucumber registration |
| `packages/runbooks/features/*.feature` | Sample feature files |

---

## Decision Points

1. **Package Location**: New `@mset/runbooks` package or add to `@mset/client`?
2. **Cucumber Version**: v10+ has ESM-only requirements
3. **Evidence Schema**: Use existing audit package or new format?
4. **Type Safety**: How much type safety for step arguments?
