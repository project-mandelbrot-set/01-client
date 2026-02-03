# Migration Case Study: The Ecosystem Model

> A practical walkthrough of migrating to the unified type system, demonstrating how different personas contribute to and benefit from the 01 Client ecosystem.

**Date**: 2025-12-23  
**Author**: Architecture Team  
**Status**: Research / Strategic Planning  
**Related**: [code-first-vs-runbook-first.md](./code-first-vs-runbook-first.md), [file-inventory.md](./file-inventory.md)

---

## Executive Summary

Project-MSET 01 aims to create an ecosystem where **everyone contributes the aspects they want to fulfill**, and the diversity of our user base naturally dogfoods the entire development lifecycle.

This case study:
1. Selects a **representative sample** of providers covering different capability domains
2. Shows the **complete migration path** from current to target architecture
3. Demonstrates how each **persona contributes value** while getting value back
4. Proves that **the ecosystem is self-reinforcing**: end-user needs drive contributor contributions, which enable enterprise extensions

---

## Table of Contents

1. [The Ecosystem Vision](#1-the-ecosystem-vision)
2. [Persona-Contribution Matrix](#2-persona-contribution-matrix)
3. [Selected Providers for Case Study](#3-selected-providers-for-case-study)
4. [Layer-by-Layer Migration](#4-layer-by-layer-migration)
5. [Case Study: Tailscale Provider Migration](#5-case-study-tailscale-provider-migration)
6. [Case Study: Satchel Provider Migration](#6-case-study-satchel-provider-migration)
7. [Case Study: Kubernetes Provider Migration](#7-case-study-kubernetes-provider-migration)
8. [Enterprise Extension Pattern](#8-enterprise-extension-pattern)
9. [The Dogfooding Flywheel](#9-the-dogfooding-flywheel)
10. [Migration Roadmap](#10-migration-roadmap)

---

## 1. The Ecosystem Vision

### The 01 Client Promise

> "Everyone contributes what they need. The ecosystem grows from real usage."

| Persona | They Contribute | They Get Back |
|---------|-----------------|---------------|
| **End User** | Feature files expressing their workflows | Auditable, composable runbooks |
| **Contributor** | Provider implementations for new tools | Type-safe integration with entire ecosystem |
| **Enterprise** | Custom step definitions for internal tools | Compliance-ready audit trails |
| **Core Team** | Type system, DSL, pre-flight validation | Dogfooding from all other personas |

### The Diversity Advantage

Different users have different primary interests:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           ECOSYSTEM USERS                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐              │
│  │   HOMELAB    │    │   STARTUP    │    │  ENTERPRISE  │              │
│  │  ENTHUSIAST  │    │   DEVOPS     │    │  COMPLIANCE  │              │
│  │              │    │              │    │    TEAM      │              │
│  │ Wants:       │    │ Wants:       │    │ Wants:       │              │
│  │ • Quick SSH  │    │ • K8s/Docker │    │ • Audit logs │              │
│  │ • Proxmox    │    │ • Terraform  │    │ • Runbooks   │              │
│  │ • Tailscale  │    │ • CI/CD      │    │ • Secrets    │              │
│  └──────────────┘    └──────────────┘    └──────────────┘              │
│         │                   │                   │                       │
│         ▼                   ▼                   ▼                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    01 CLIENT ECOSYSTEM                           │   │
│  │                                                                  │   │
│  │  Each persona contributes what they care about:                 │   │
│  │  • Homelab → Proxmox provider, LXC steps                        │   │
│  │  • Startup → K8s provider, Terraform runbooks                   │   │
│  │  • Enterprise → Compliance steps, Satchel extensions            │   │
│  │                                                                  │   │
│  │  All contributions are usable by ALL personas!                  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Persona-Contribution Matrix

### What Each Persona Touches

| Layer | End User | Contributor | Enterprise | Core Team |
|-------|----------|-------------|------------|-----------|
| **Feature Files** | ✅ Creates | 📖 Templates | ✅ Customizes | 📖 Reviews |
| **Step Definitions** | 📖 Uses | ✅ Creates | ✅ Extends | ✅ Creates core |
| **Provider Impl** | 📖 Uses | ✅ Creates | ✅ Extends | ✅ Creates foundational |
| **Mock Strategy** | 📖 Benefits | ✅ Creates | ✅ Customizes | ✅ Patterns |
| **Type System** | 📖 Protected by | 📖 Constrained by | 📖 Protected by | ✅ Designs |
| **Pre-flight Validation** | ✅ Uses | 📖 Benefits | ✅ Uses | ✅ Builds |
| **Audit Trail** | 📖 Benefits | 📖 Benefits | ✅ Requires | ✅ Implements |

**Legend**: ✅ = Primary contributor | 📖 = Consumer/beneficiary

### The Contribution Lifecycle

```
┌────────────────────────────────────────────────────────────────────────┐
│                          CONTRIBUTION FLOW                              │
└────────────────────────────────────────────────────────────────────────┘

END USER                   CONTRIBUTOR                ENTERPRISE
    │                           │                          │
    │  "I need to deploy        │                          │
    │   to Kubernetes!"         │                          │
    │                           │                          │
    ▼                           │                          │
┌─────────────┐                 │                          │
│ Feature      │  ─────────────▶│                          │
│ Request      │   "No K8s      │                          │
└─────────────┘    provider!"   │                          │
                                ▼                          │
                     ┌─────────────────────┐               │
                     │ Creates K8s Provider │               │
                     │ + Mock Impl          │               │
                     │ + Basic Steps        │               │
                     └─────────────────────┘               │
                                │                          │
                                │  Contributes to          │
                                │  open source             │
                                ▼                          │
┌──────────────────────────────────────────────────────────▼─────────────┐
│                          01 CLIENT ECOSYSTEM                            │
│                                                                         │
│   Now includes: KubernetesProvider + steps                             │
└─────────────────────────────────────────────────────────────────────────┘
                                │                          │
    ┌───────────────────────────┤                          │
    ▼                           ▼                          ▼
┌─────────────┐       ┌─────────────────┐       ┌─────────────────────┐
│ End User    │       │ Other            │       │ Enterprise          │
│ writes      │       │ Contributors     │       │ extends with        │
│ K8s runbook │       │ add more steps   │       │ compliance steps    │
└─────────────┘       └─────────────────┘       └─────────────────────┘
```

---

## 3. Selected Providers for Case Study

To demonstrate the full migration, we select providers representing **different capability domains**:

| Provider | Domain | Complexity | Step Coverage | Enterprise Interest |
|----------|--------|------------|---------------|---------------------|
| **Tailscale** | Networking | Medium | Has steps | VPN for compliance |
| **Satchel** | Secrets | High | Has steps | Vault integration |
| **Kubernetes** | Container Orchestration | High | Has steps | Cloud deployments |

### Why These Three?

1. **Tailscale** - Represents CLI-based providers with real/mock switching
2. **Satchel** - Represents security-critical providers with audit requirements
3. **Kubernetes** - Represents complex multi-method providers with deep step coverage

Together, they cover:
- All capability levels (`execute`, `dry-run`, `mutate`)
- Secret requirements (Tailscale needs auth key, Satchel manages secrets, K8s needs kubeconfig)
- Platform specificity (Tailscale is cross-platform, K8s works anywhere)
- Step organization patterns (read-only vs mutating)

---

## 4. Layer-by-Layer Migration

### Current State

```
┌─────────────────────────────────────────────────────────────────────┐
│ CURRENT: Multiple Type Parameters                                    │
└─────────────────────────────────────────────────────────────────────┘

INode<
    C extends Capability,      // 'execute' | 'dry-run' | 'mutate'
    S extends string,          // Secret keys
    P extends Platform         // 'linux' | 'windows' | ...
>

IProvider<
    API,
    RequiredCaps,
    RequiredSecrets,
    RequiredPlatform
>
```

### Target State

```
┌─────────────────────────────────────────────────────────────────────┐
│ TARGET: Unified Grant System                                         │
└─────────────────────────────────────────────────────────────────────┘

INode<G extends Grant = never>

Where Grant = CapGrant | SecGrant | PlatGrant | StateGrant

IProvider<API, Required extends Grant = never>
```

### Migration Layers

```
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 1: Type Definitions (grants.ts)                                │
│ • Define CapGrant, SecGrant, PlatGrant, StateGrant                  │
│ • Define Has<G, R>, Gated<G, R, Method> helpers                     │
│ • Zero breaking changes - additive only                             │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 2: Unified Node Interface (node.ts)                           │
│ • INode<G extends Grant = never>                                    │
│ • Backward-compatible adapter: toUnified(oldNode)                   │
│ • Both interfaces work during transition                            │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 3: Provider Factory (provider-factory.ts)                     │
│ • Update defineConfigurableProvider to emit Grant requirements      │
│ • Providers declare: requires: [CapGrant<'execute'>, ...]          │
│ • Implementation unchanged - only type annotations                  │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 4: Provider Implementations (per provider)                    │
│ • Update type annotations in provider.ts                            │
│ • No changes to impl-real.ts, impl-mock.ts logic                   │
│ • Add StateGrant capture to step definitions                        │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 5: Runbook State (runbook-state.ts)                          │
│ • Update RunbookState to use StateGrant for evidence               │
│ • Evidence access becomes type-safe                                 │
│ • Audit trail automatically captured                                │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 5. Case Study: Tailscale Provider Migration

### 5.1 Current Implementation

**File: `src/providers/tailscale/provider.ts`** (current)

```typescript
export const TailscaleProvider = defineConfigurableProvider<
    ITailscale,
    TailscaleProviderConfig,
    'dry-run',                          // ← Capability as string literal
    typeof TAILSCALE_AUTH_KEY,          // ← Secret as typeof 
    'linux' | 'unknown'                 // ← Platform as string union
>({
    name: 'tailscale',
    requires: {
        capabilities: ['dry-run'],
        secrets: [TAILSCALE_AUTH_KEY]
    },
    create: (node, config) => { ... }
});
```

### 5.2 Migrated Implementation

**File: `src/providers/tailscale/provider.ts`** (migrated)

```typescript
import { CapGrant, SecGrant, PlatGrant } from '../../contracts/grants';

// Define the provider's Grant requirements as a union
export type TailscaleRequirements = 
    | CapGrant<'dry-run'>
    | SecGrant<'TAILSCALE_AUTH_KEY'>
    | PlatGrant<'linux' | 'unknown'>;

export const TailscaleProvider = defineConfigurableProvider<
    ITailscale,
    TailscaleProviderConfig,
    TailscaleRequirements              // ← Single Grant union!
>({
    name: 'tailscale',
    requires: TailscaleRequirements,   // ← Type-level and runtime aligned
    create: (node, config) => {
        // node is INode<TailscaleRequirements>
        // All grants guaranteed present
        if (node.hasCapability('execute')) {
            return new TailscaleRealImpl(node, config);
        }
        if (node.hasCapability('dry-run')) {
            return new TailscaleMockImpl(config.mockStrategy);
        }
        throw new Error('TailscaleProvider requires execute or dry-run capability');
    }
});
```

### 5.3 End User Usage (Unchanged!)

```typescript
// Before migration
const ts = node.use(TailscaleProvider());
await ts.status();

// After migration - IDENTICAL!
const ts = node.use(TailscaleProvider());
await ts.status();
```

The migration is **transparent to end users**.

### 5.4 Enhanced Step Definitions with StateGrant

**File: `src/providers/tailscale/steps/read-only/status.steps.ts`** (enhanced)

```typescript
import { defineWhen, defineThen } from '../../../../steps/step-dsl';
import { TailscaleProvider } from '../..';
import { StateGrant } from '../../../../contracts/grants';

// Step captures evidence as StateGrant
defineWhen('I check the Tailscale status', 'active', async (state) => {
    const tailscale = state.node.use(TailscaleProvider());
    const status = await tailscale.status();
    
    // Evidence is now type-safe!
    // The step "produces" StateGrant<'tailscale:status'>
    return {
        ...state,
        node: state.node.setState('tailscale:status', status, 'TailscaleProvider.status'),
        // TypeScript knows state.node now has StateGrant<'tailscale:status'>
    };
});

// Then step REQUIRES the StateGrant
defineThen('Tailscale should be {string}', 'active', async (state, expectedState: string) => {
    // This ONLY compiles if preceding When step captured 'tailscale:status'
    const status = state.node.getState('tailscale:status');
    // status is typed as TailscaleStatus, not unknown!
    
    if (status.backendState !== expectedState) {
        throw new Error(`Expected Tailscale to be ${expectedState}, got ${status.backendState}`);
    }
});
```

### 5.5 What Each Persona Gets from Tailscale Migration

| Persona | Benefit |
|---------|---------|
| **End User** | Runbooks now have automatic audit trails for Tailscale operations |
| **Contributor** | Clear pattern to follow for adding `TailscaleApiProvider` steps |
| **Enterprise** | Can extend with compliance steps like `Then audit log should contain Tailscale connection` |
| **Core Team** | Proves the Grant unification works for CLI-based providers |

---

## 6. Case Study: Satchel Provider Migration

Satchel is the **secret management** provider. It's particularly interesting because:
- It MANAGES secrets (rather than just requiring them)
- It requires audit trails for compliance
- It needs enterprise customization for vault integrations

### 6.1 Current Implementation

**File: `src/providers/satchel/types.ts`**

```typescript
export interface ISatchel {
    load(url: string): Promise<void>;
    unlock(passphrase: string): Promise<void>;
    get(key: string): string;
    set(key: string, value: string): void;
    encrypt(): Promise<string>;
}
```

### 6.2 Enhanced Types with Audit

**File: `src/providers/satchel/types.ts`** (enhanced)

```typescript
export interface ISatchel {
    load(url: string): Promise<void>;
    unlock(passphrase: string): Promise<void>;
    
    /**
     * Get a secret value.
     * @audit This operation is logged with consumer context.
     */
    get(key: string): string;
    
    /**
     * Set a secret value.
     * @audit This operation is logged with source context.
     */
    set(key: string, value: string): void;
    
    encrypt(): Promise<string>;
    
    /**
     * Get the audit trail for all secret accesses.
     * @enterprise This method enables compliance reporting.
     */
    getAuditTrail(): SecretAccessEvent[];
}

export interface SecretAccessEvent {
    type: 'GET' | 'SET';
    key: string;
    timestamp: Date;
    consumer?: string;  // Which step/operation accessed the secret
    source?: string;    // Where the value came from (for SET)
}
```

### 6.3 Enterprise Extension: Vault Integration

An enterprise can extend Satchel with their vault:

**File: `enterprise/providers/vault-satchel/provider.ts`**

```typescript
import { SatchelProvider, ISatchel } from '@mset/client-impl/providers/satchel';
import { defineConfigurableProvider } from '@mset/client-impl/factory';
import { CapGrant, SecGrant } from '@mset/client-impl/contracts/grants';

// Enterprise extends the base interface
export interface IVaultSatchel extends ISatchel {
    /** Sync secrets from HashiCorp Vault */
    syncFromVault(vaultPath: string): Promise<void>;
    
    /** Push secrets to HashiCorp Vault */
    syncToVault(vaultPath: string): Promise<void>;
    
    /** Rotate a secret via Vault's rotation API */
    rotateViaVault(key: string): Promise<void>;
}

// Enterprise defines additional requirements
export type VaultSatchelRequirements =
    | CapGrant<'execute'>
    | SecGrant<'SATCHEL_PASSPHRASE'>
    | SecGrant<'VAULT_TOKEN'>
    | SecGrant<'VAULT_ADDR'>;

export const VaultSatchelProvider = defineConfigurableProvider<
    IVaultSatchel,
    VaultSatchelConfig,
    VaultSatchelRequirements
>({
    name: 'vault-satchel',
    requires: VaultSatchelRequirements,
    create: (node, config) => {
        // Compose with base Satchel and add Vault operations
        const baseSatchel = node.use(SatchelProvider());
        return new VaultSatchelImpl(node, baseSatchel, config);
    }
});
```

### 6.4 Enterprise Step Definitions

The enterprise adds their own Gherkin steps:

**File: `enterprise/providers/vault-satchel/steps/vault.steps.ts`**

```typescript
import { defineGiven, defineWhen, defineThen } from '@mset/client-impl/steps/step-dsl';
import { VaultSatchelProvider } from '../provider';

defineGiven('I have Vault access', 'authorized', async (state) => {
    // Verifies VAULT_TOKEN and VAULT_ADDR are available
    const vaultSatchel = state.node.use(VaultSatchelProvider());
    // Capture evidence that vault is configured
    return {
        ...state,
        node: state.node.setState('vault:configured', true, 'VaultSatchelProvider.init')
    };
});

defineWhen('I sync secrets from Vault path {string}', 'authorized', async (state, vaultPath: string) => {
    const vaultSatchel = state.node.use(VaultSatchelProvider());
    await vaultSatchel.syncFromVault(vaultPath);
    
    return {
        ...state,
        node: state.node.setState('vault:synced-from', vaultPath, 'VaultSatchelProvider.syncFromVault')
    };
});

defineThen('the audit trail should contain {int} secret accesses', 'authorized', async (state, count: number) => {
    const vaultSatchel = state.node.use(VaultSatchelProvider());
    const trail = vaultSatchel.getAuditTrail();
    
    if (trail.length !== count) {
        throw new Error(`Expected ${count} secret accesses, found ${trail.length}`);
    }
});
```

### 6.5 Enterprise Runbook

The enterprise can now write compliance-ready runbooks:

**File: `enterprise/runbooks/features/secret-rotation.feature`**

```gherkin
Feature: Quarterly Secret Rotation
  As a compliance officer
  I want to rotate production secrets via Vault
  So that we meet SOC2 rotation requirements

  @compliance @quarterly
  Scenario: Rotate database credentials
    Given I have Vault access
    And I have loaded the production satchel
    
    When I sync secrets from Vault path "secret/production/database"
    And I rotate the secret "DB_PASSWORD" via Vault
    And I sync secrets to Vault path "secret/production/database"
    
    Then the audit trail should contain 3 secret accesses
    And the secret "DB_PASSWORD" should have a new value
    
    # The audit trail is automatically captured!
    # Compliance officers can review the JSON output.
```

---

## 7. Case Study: Kubernetes Provider Migration

Kubernetes is the most complex provider, with:
- Multiple API domains (pods, deployments, services, configmaps, secrets)
- Both read-only and mutating operations
- Platform-agnostic (works anywhere kubectl works)

### 7.1 Current Step Coverage

From the file inventory:
- `steps/mutating/cluster.steps.ts` - Deployment, scaling, rollout
- `steps/read-only/resources.steps.ts` - Pod listing, status checks

### 7.2 Contributor Pattern: Adding New K8s Steps

A contributor wants to add support for Kubernetes ConfigMaps. They follow the pattern:

**Step 1: Extend Types**

```typescript
// src/providers/kubernetes/types.ts (contributor addition)

export interface IKubernetes {
    // Existing methods...
    
    // NEW: ConfigMap support
    getConfigMap(name: string, namespace?: string): Promise<ConfigMap>;
    createConfigMap(configMap: ConfigMap): Promise<void>;
    updateConfigMap(name: string, data: Record<string, string>): Promise<void>;
    deleteConfigMap(name: string, namespace?: string): Promise<void>;
}

export interface ConfigMap {
    name: string;
    namespace: string;
    data: Record<string, string>;
}
```

**Step 2: Implement Real/Mock**

```typescript
// src/providers/kubernetes/impl-real.ts (contributor addition)

async getConfigMap(name: string, namespace = 'default'): Promise<ConfigMap> {
    const output = await this.node.exec!(`kubectl get configmap ${name} -n ${namespace} -o json`);
    return JSON.parse(output);
}

// src/providers/kubernetes/impl-mock.ts (contributor addition)

async getConfigMap(name: string, namespace = 'default'): Promise<ConfigMap> {
    return this.strategy.getConfigMap 
        ? await this.strategy.getConfigMap(name, namespace)
        : { name, namespace, data: { 'mock-key': 'mock-value' } };
}
```

**Step 3: Add Gherkin Steps**

```typescript
// src/providers/kubernetes/steps/read-only/configmap.steps.ts (NEW FILE)

import { defineWhen, defineThen } from '../../../../steps/step-dsl';
import { KubernetesProvider } from '../..';

defineWhen('I get the ConfigMap {string}', 'active', async (state, name: string) => {
    const k8s = state.node.use(KubernetesProvider());
    const configMap = await k8s.getConfigMap(name);
    
    return {
        ...state,
        node: state.node.setState(`k8s:configmap:${name}`, configMap, 'KubernetesProvider.getConfigMap')
    };
});

defineWhen('I get the ConfigMap {string} in namespace {string}', 'active', async (state, name: string, namespace: string) => {
    const k8s = state.node.use(KubernetesProvider());
    const configMap = await k8s.getConfigMap(name, namespace);
    
    return {
        ...state,
        node: state.node.setState(`k8s:configmap:${namespace}/${name}`, configMap, 'KubernetesProvider.getConfigMap')
    };
});

defineThen('the ConfigMap should contain key {string}', 'active', async (state, key: string) => {
    // Find the most recent configmap in evidence
    const cmKeys = Object.keys(Object.fromEntries(
        Object.entries(state.evidence || {}).filter(([k]) => k.startsWith('k8s:configmap:'))
    ));
    const latestKey = cmKeys[cmKeys.length - 1];
    const configMap = state.evidence?.[latestKey] as ConfigMap;
    
    if (!configMap.data[key]) {
        throw new Error(`ConfigMap does not contain key "${key}"`);
    }
});
```

**Step 4: Update Step Index**

```typescript
// src/providers/kubernetes/steps/index.ts

// Import to register steps
import './read-only/resources.steps';
import './read-only/configmap.steps';  // NEW
import './mutating/cluster.steps';
```

**Step 5: Add Feature File**

```gherkin
# runbooks/features/kubernetes-configmap.feature

Feature: Kubernetes ConfigMap Management
  As a platform engineer
  I want to manage ConfigMaps via runbooks
  So that configuration changes are auditable

  Scenario: Verify application configuration
    Given I have kubectl access to the cluster
    When I get the ConfigMap "app-config" in namespace "production"
    Then the ConfigMap should contain key "DATABASE_URL"
    And the ConfigMap should contain key "REDIS_URL"
```

### 7.3 What the Contributor Achieved

By following the pattern, the contributor:
1. ✅ Extended the typed provider interface
2. ✅ Added real implementation (uses kubectl)
3. ✅ Added mock implementation (for testing)
4. ✅ Created Gherkin steps (for runbooks)
5. ✅ Wrote a feature file (documents the capability)

**All other users** can now use ConfigMap steps in their runbooks!

---

## 8. Enterprise Extension Pattern

### The Extension Hierarchy

```
┌─────────────────────────────────────────────────────────────────────┐
│                       01 CLIENT CORE                                 │
│  • INode<G extends Grant>                                           │
│  • defineConfigurableProvider()                                      │
│  • defineGiven/When/Then                                             │
│  • Pre-flight validation                                             │
└─────────────────────────────────────────────────────────────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    ▼                             ▼
┌─────────────────────────────────┐  ┌─────────────────────────────────┐
│     OFFICIAL PROVIDERS          │  │   COMMUNITY PROVIDERS           │
│  @mset/provider-tailscale       │  │  @community/provider-datadog    │
│  @mset/provider-kubernetes      │  │  @community/provider-pagerduty  │
│  @mset/provider-satchel         │  │  @community/provider-slack      │
└─────────────────────────────────┘  └─────────────────────────────────┘
                    │                             │
                    └──────────────┬──────────────┘
                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    ENTERPRISE EXTENSIONS                             │
│  @acme/provider-vault-satchel       (extends satchel)               │
│  @acme/provider-internal-k8s       (extends kubernetes)             │
│  @acme/steps-compliance             (adds audit steps)              │
└─────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    ENTERPRISE RUNBOOKS                               │
│  features/quarterly-rotation.feature                                │
│  features/disaster-recovery.feature                                 │
│  features/compliance-audit.feature                                  │
└─────────────────────────────────────────────────────────────────────┘
```

### Enterprise Extension Checklist

When an enterprise wants to extend the ecosystem:

- [ ] **Identify the base provider** to extend (or create new)
- [ ] **Define additional Grant requirements** (new secrets, capabilities)
- [ ] **Implement RealImpl** for production use
- [ ] **Implement MockImpl** for dry-run and testing
- [ ] **Create step definitions** grouped by capability (read-only vs mutating)
- [ ] **Write feature files** as documentation and tests
- [ ] **Register steps** in provider's `steps/index.ts`
- [ ] **Add to step catalog** for discoverability

### Compliance Benefits

By following this pattern, enterprises get:

1. **Audit Trail**: Every step captures evidence automatically
2. **Pre-flight Validation**: Runbooks are validated before execution
3. **Dry-Run Testing**: Can test full workflows without side effects
4. **Version Control**: Feature files are diffable, reviewable, auditable
5. **Documentation**: The runbook IS the documentation

---

## 9. The Dogfooding Flywheel

### The Self-Reinforcing Cycle

```
┌─────────────────────────────────────────────────────────────────────┐
│                     THE DOGFOODING FLYWHEEL                          │
└─────────────────────────────────────────────────────────────────────┘

    ┌────────────────────────────────────────────────────────────┐
    │                                                             │
    ▼                                                             │
┌───────────────┐                                                 │
│  END USER     │  Writes feature files expressing their needs    │
│  NEEDS        │                                                 │
└───────────────┘                                                 │
        │                                                         │
        │  "I need to deploy to Kubernetes with secrets!"         │
        ▼                                                         │
┌───────────────┐                                                 │
│  CONTRIBUTOR  │  Sees the need, builds provider + steps         │
│  BUILDS       │                                                 │
└───────────────┘                                                 │
        │                                                         │
        │  Creates: KubernetesProvider, SatchelProvider, etc.     │
        ▼                                                         │
┌───────────────┐                                                 │
│  ENTERPRISE   │  Uses the new providers, extends for compliance │
│  EXTENDS      │                                                 │
└───────────────┘                                                 │
        │                                                         │
        │  Adds: VaultSatchelProvider, AuditSteps, etc.          │
        ▼                                                         │
┌───────────────┐                                                 │
│  CORE TEAM    │  Observes patterns, improves type system        │
│  IMPROVES     │                                                 │
└───────────────┘                                                 │
        │                                                         │
        │  Adds: StateGrant, pre-flight validation, etc.         │
        │                                                         │
        └─────────────────────────────────────────────────────────┘
                                   │
                                   │  Better foundations enable
                                   │  MORE end user features
                                   ▼
                             (REPEAT)
```

### Why This Works

1. **End Users** drive demand by expressing workflows they can't accomplish
2. **Contributors** fill gaps because they have the same needs (or want to help)
3. **Enterprises** extend because they need compliance, not because we asked them to
4. **Core Team** learns from real usage patterns, not hypothetical requirements

**The entire development lifecycle is dogfooded** because each persona has genuine motivation to participate.

---

## 10. Migration Roadmap

### Phase 1: Foundation (Week 1-2)

| Task | Owner | Files Affected |
|------|-------|----------------|
| Define Grant type system | Core Team | `src/contracts/grants.ts` (NEW) |
| Create INode<G> interface | Core Team | `src/contracts/node.ts` |
| Add backward-compat adapter | Core Team | `src/contracts/adapter.ts` (NEW) |
| Update provider factory | Core Team | `src/factory/provider-factory.ts` |

### Phase 2: Provider Migration (Week 3-4)

| Provider | Priority | Migrator |
|----------|----------|----------|
| Tailscale | 🔴 First | Core Team |
| Satchel | 🔴 First | Core Team |
| Ansible | 🟡 Second | Contributor |
| Docker Compose | 🟡 Second | Contributor |
| Kubernetes | 🟡 Second | Contributor |
| Terraform | 🟢 Third | Contributor |
| Proxmox | 🟢 Third | Community |

### Phase 3: Step Enhancement (Week 5-6)

| Task | Owner | Benefit |
|------|-------|---------|
| Add StateGrant capture to all steps | Contributors | Automatic audit trails |
| Update step DSL for type-safe evidence | Core Team | Compile-time step verification |
| Pre-flight validation tool | Core Team | Parse-before-run |
| Step catalog generation | Core Team | Discoverability |

### Phase 4: Enterprise Enablement (Week 7-8)

| Task | Owner | Benefit |
|------|-------|---------|
| Document extension pattern | Core Team | Enterprise onboarding |
| Create example enterprise extension | Core Team | Reference implementation |
| Publish provider package template | Core Team | Faster contributor onboarding |
| Audit trail export format | Core Team | Compliance integration |

---

## Appendix: Files Affected Summary

From the [file-inventory.md](./file-inventory.md), here's the migration impact:

| Category | Files | Migration Effort |
|----------|-------|------------------|
| Core Contracts | 3 | 🔴 Rewrite |
| Provider Factory | 2 | 🔴 Rewrite |
| Provider Definitions | 56 | 🟡 Type annotation updates |
| Step Definitions | 22 | 🟡 Add StateGrant capture |
| Feature Files | 40 | 🟢 Unchanged (or enhanced) |
| Tests | 22 | 🟢 Unchanged |

**Total**: ~80 files need updates, but only ~5 are rewrites.

---

## Appendix: Success Metrics

How we know the migration succeeded:

1. **Type Safety**: Zero `as any` casts in provider code
2. **Audit Coverage**: 100% of steps capture evidence
3. **Contributor Velocity**: New providers follow the pattern within 1 day
4. **Enterprise Adoption**: At least one enterprise extension in use
5. **End User Satisfaction**: Feature files express complete workflows
6. **Dogfooding**: Core team uses 01 Client for 01 Client development

---

*Document Version: 1.0*  
*Last Updated: 2025-12-23*  
*Author: Project-MSET 01 Research*
