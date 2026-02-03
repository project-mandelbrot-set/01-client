# Code-First vs. Runbook-First: A Developer Experience Analysis

> Analyzing the gap between imperative TypeScript workflows and the composable Gherkin runbook vision.

**Date**: 2025-12-23  
**Author**: Architecture Team  
**Status**: Research / Proposal  
**Related**: [auditable-state-propagation.md](./auditable-state-propagation.md), [gherkin-runbook-paradigm.md](../../../docs/research/gherkin-runbook-paradigm.md)

---

## Executive Summary

Project-MSET 01 has two parallel visions for infrastructure orchestration:

1. **Code-First** (TypeScript fluent API): Developers write imperative workflows with full type safety
2. **Runbook-First** (Gherkin + Step DSL): Non-technical stakeholders compose from pre-validated steps

The research documents (`auditable-state-propagation.md`) brilliantly detail the *type system* for the code-first approach. However, the "Real-World Development Scenario" (Part IV) demonstrates a **code-first** workflow that bypasses the Gherkin layer entirely—contradicting the runbook composability vision.

This document:
1. Identifies the specific gaps between the two approaches
2. Shows how the same deployment scenario should look as a runbook
3. Proposes a bridge that preserves type safety while enabling composability

---

## Table of Contents

1. [The Problem: Two Divergent Paths](#1-the-problem-two-divergent-paths)
2. [Gap Analysis](#2-gap-analysis)
3. [The Same Scenario, Runbook-First](#3-the-same-scenario-runbook-first)
4. [Step Definitions with Automatic Audit Trails](#4-step-definitions-with-automatic-audit-trails)
5. [The Bridge Pattern](#5-the-bridge-pattern)
6. [Recommendations](#6-recommendations)

---

## 1. The Problem: Two Divergent Paths

### The Code-First Example (Current)

From `auditable-state-propagation.md` Part IV, the deployment example looks like this:

```typescript
// pipeline-deploy.ts
async function deployPipeline() {
    const windows = await createNode()
        .onPlatform('windows')
        .authorize();
    
    const tailscale = windows.use(TailscaleProvider());
    const jumpBoxIp = await tailscale.getDeviceIp('jump-box-prod');
    
    const withJumpBoxInfo = windows.setState(
        'tailscale:jump-box-ip',
        jumpBoxIp,
        'TailscaleProvider.getDeviceIp'
    );
    
    const jumpBox = await withJumpBoxInfo
        .ssh<'linux'>(jumpBoxIp)
        .authorize();
    
    // ... 100+ more lines of imperative code
}
```

### The Runbook Vision (Desired)

From `gherkin-runbook-paradigm.md`:

```gherkin
Feature: Data Pipeline Deployment

  Scenario: Deploy pipeline to production
    Given I have connected to the jump box via Tailscale
    And I have connected to the target server
    When I retrieve credentials from vault
    And I clone the repository
    And I run the setup script
    Then the service should be healthy
```

### The Divergence

| Aspect | Code-First (Current) | Runbook-First (Vision) |
|--------|---------------------|----------------------|
| **Authorship** | TypeScript developers only | Non-technical stakeholders |
| **Readability** | Dense, technical | Human-readable English |
| **Composability** | Monolithic function | Reusable step catalog |
| **Audit Trail** | Manual `setState()` calls | Automatic via step DSL |
| **Pre-flight Validation** | None (runs or fails) | Parse before execution |
| **Testability** | Requires full mock setup | Step-level mocking |

---

## 2. Gap Analysis

### Gap 1: State Management is Imperative

**Code-First** requires developers to manually thread state:

```typescript
const afterClone = withConfig.setState(
    'git:clone-path',
    '/opt/pipeline',
    'exec:git-clone'
);
const afterScript = afterClone.setState(
    'script:setup-result',
    scriptResult,
    'inline-script:pipeline-deploy.ts:L245-L260'
);
```

**Problems**:
- Developer forgets `setState()` → audit trail is incomplete
- Wrong variable threading (`afterClone` vs `afterScript`) → runtime bug
- Source strings are manually typed → typos possible

**Runbook-First Solution**: Step definitions automatically capture evidence:

```typescript
defineWhen('I clone the repository', 'authorized', async (state) => {
    const result = await state.node.exec!(`git clone ${repoUrl}`);
    return {
        ...state,
        evidence: { 
            ...state.evidence, 
            'git:clone-path': '/opt/pipeline' 
        }
    };
});
```

The step *automatically* populates audit trails. The runbook consumer doesn't think about it.

---

### Gap 2: No Decomposition into Reusable Steps

**Code-First** has everything in one function:

```typescript
async function deployPipeline() {
    // Navigation (lines 1-50)
    // Secrets (lines 51-80)  
    // Configuration (lines 81-120)
    // Clone (lines 121-160)
    // Execute (lines 161-200)
    // Verify (lines 201-250)
}
```

**Problems**:
- Can't reuse "Clone repository" logic elsewhere
- Can't test phases independently
- No pre-flight validation of the workflow

**Runbook-First Solution**: Each step is independently testable and reusable:

```gherkin
# Scenario A uses: Connect, Clone, Execute
# Scenario B uses: Connect, Clone, Dry-Run-Only
# Scenario C uses: Connect (different target), Execute
```

---

### Gap 3: Non-Technical Stakeholders Excluded

**Code-First** output at line 1589:

```typescript
const afterScript = afterClone.setState(
    'script:setup-result',
    scriptResult,
    'inline-script:pipeline-deploy.ts:L245-L260'
);
```

A regulator seeing this cannot determine:
- What is being deployed?
- What credentials are used?
- What verification happened?

**Runbook-First** is self-documenting:

```gherkin
Scenario: Deploy pipeline with zero downtime
  Given I have retrieved GitHub credentials from vault
  When I clone the "acme/data-pipeline" repository
  And I run the setup script
  Then the pipeline-worker service should be "active"
  And the health check should pass
```

---

### Gap 4: Audit Trail Requires Developer Discipline

**Code-First** relies on developers remembering to call `setState()`:

```typescript
// Easy to forget!
await target.exec!('systemctl start pipeline-worker');
// No audit trail captured!
```

**Runbook-First** makes audit trails automatic:

```typescript
defineWhen('I start the pipeline worker', 'authorized', async (state) => {
    const result = await state.node.exec!('systemctl start pipeline-worker');
    // Framework captures: step name, timestamp, result
    return captureEvidence(state, 'systemctl:start', result);
});
```

---

### Gap 5: Provider → Runbook Bridge Not Shown

The research shows building `AzureAppConfigProvider` (excellent!), but doesn't show:
- What Gherkin steps expose this provider?
- How does a runbook author use Azure config?
- How is the step catalog updated?

**The Virtuous Cycle is Broken**:

```
Provider → Steps → Runbook → Execution
    ↑                           │
    └───────────────────────────┘
    
Currently, the example only shows:

Provider → Direct Code Execution
```

---

## 3. The Same Scenario, Runbook-First

Here's how the "Real-World Development Scenario" SHOULD be expressed:

### The Feature File

```gherkin
# packages/client-impl/runbooks/features/pipeline-deploy.feature

Feature: Data Pipeline Deployment
  As a DevOps engineer
  I want to deploy a data pipeline to production
  So that the team can process data with the latest code

  Background:
    Given I am on my Windows workstation
    And I have Tailscale access

  @production @audit-required
  Scenario: Deploy pipeline from Windows to Linux production server
    # Phase 1: Navigation
    When I look up the IP for device "jump-box-prod"
    Then I should have the jump box IP in evidence
    
    When I connect to the jump box via SSH
    And I connect to the internal server "10.0.1.50"
    Then I should be connected to the target server
    
    # Phase 2: Secrets & Configuration
    Given I have loaded credentials from the encrypted vault
    And I have Azure App Configuration access with:
      | secret               |
      | AZURE_TENANT_ID      |
      | AZURE_CLIENT_ID      |
      | AZURE_CLIENT_SECRET  |
      | AZURE_APP_CONFIG_ENDPOINT |
    
    When I retrieve the configuration value "pipeline/github-repo"
    And I retrieve the configuration value "pipeline/github-user"
    And I retrieve the configuration value "pipeline/branch"
    Then I should have the pipeline configuration in evidence
    
    # Phase 3: Deployment
    When I clone the repository using vault credentials
    And I execute the inline setup script:
      """
      #!/bin/bash
      set -euo pipefail
      cd /opt/pipeline
      pip install -r requirements.txt
      python manage.py migrate
      systemctl enable pipeline-worker
      systemctl start pipeline-worker
      """
    Then the script should complete successfully
    
    # Phase 4: Verification
    When I check if service "pipeline-worker" is running
    Then the service status should be "active"
    
    When I check the health endpoint at "http://localhost:8080/health"
    Then the health check should pass
    
    # Audit trail is automatically generated!

  @dry-run @nightly
  Scenario: Dry-run deployment for CI validation
    When I look up the IP for device "jump-box-prod"
    And I connect to the jump box via SSH
    And I connect to the internal server "10.0.1.50"
    Then the dry-run connection should succeed
    
    When I dry-run clone the repository
    Then I should see the planned git command
    
    When I dry-run execute the setup script
    Then I should see the planned script execution
```

### What This Enables

1. **Readability**: Regulators can audit the feature file directly
2. **Composability**: `When I clone the repository` can be reused across scenarios
3. **Dry-Run First**: CI runs the `@dry-run` scenario every night
4. **Automatic Audit**: Each step captures evidence without developer action
5. **Pre-flight Validation**: Parse the feature and verify capability flow before execution

---

## 4. Step Definitions with Automatic Audit Trails

Here's how the step definitions implement the runbook while preserving type safety:

### Navigation Steps

```typescript
// runbooks/steps/bundles/navigation-steps.ts

import { defineWhen, defineThen } from '../../src/steps/step-dsl';
import { TailscaleProvider } from '../../src/providers/tailscale';

defineWhen(
    'I look up the IP for device {string}',
    'authorized',
    async (state, deviceName: string) => {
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
    }
);

defineWhen(
    'I connect to the jump box via SSH',
    'authorized',
    async (state) => {
        const jumpBoxIp = state.evidence['tailscale:jump-box-prod-ip'] as string;
        if (!jumpBoxIp) {
            throw new Error('Jump box IP not found. Run: When I look up the IP for device "jump-box-prod"');
        }
        
        const jumpBox = await state.node
            .ssh<'linux'>(jumpBoxIp)
            .authorize();
        
        return {
            ...state,
            node: jumpBox,
            evidence: {
                ...state.evidence,
                'ssh:jump-box-connected': true,
                'ssh:jump-box-ip': jumpBoxIp
            }
        };
    }
);

defineWhen(
    'I connect to the internal server {string}',
    'authorized',
    async (state, targetIp: string) => {
        const target = await state.node
            .ssh<'linux'>(targetIp)
            .authorize();
        
        return {
            ...state,
            node: target,
            evidence: {
                ...state.evidence,
                'target:ip': targetIp,
                'target:connected': true
            }
        };
    }
);

defineThen(
    'I should be connected to the target server',
    'authorized',
    async (state) => {
        expect(state.evidence['target:connected']).toBe(true);
        expect(state.evidence['target:ip']).toBeDefined();
    }
);
```

### Configuration Steps

```typescript
// runbooks/steps/bundles/azure-config-steps.ts

import { defineGiven, defineWhen, defineThen } from '../../src/steps/step-dsl';
import { AzureAppConfigProvider } from '../../src/providers/azure-app-config';

defineGiven(
    'I have Azure App Configuration access with:',
    'authorized',
    async (state, dataTable) => {
        // DataTable contains the required secrets
        const secrets = dataTable.rawTable.slice(1).map(row => row[0]);
        
        let nodeWithSecrets = state.node;
        for (const secret of secrets) {
            nodeWithSecrets = nodeWithSecrets.withSecret(secret);
        }
        
        return {
            ...state,
            node: nodeWithSecrets,
            evidence: {
                ...state.evidence,
                'azure:secrets-registered': secrets
            }
        };
    }
);

defineWhen(
    'I retrieve the configuration value {string}',
    'authorized',
    async (state, configKey: string) => {
        const azureConfig = state.node.use(AzureAppConfigProvider());
        const value = await azureConfig.getValue(configKey);
        
        return {
            ...state,
            evidence: {
                ...state.evidence,
                [`config:${configKey}`]: value,
                [`config:${configKey}:retrieved-at`]: new Date().toISOString()
            }
        };
    }
);

defineThen(
    'I should have the pipeline configuration in evidence',
    'authorized',
    async (state) => {
        expect(state.evidence['config:pipeline/github-repo']).toBeDefined();
        expect(state.evidence['config:pipeline/github-user']).toBeDefined();
        expect(state.evidence['config:pipeline/branch']).toBeDefined();
    }
);
```

### Deployment Steps

```typescript
// runbooks/steps/bundles/deployment-steps.ts

defineWhen(
    'I clone the repository using vault credentials',
    'authorized',
    async (state) => {
        const satchel = state.node.use(SatchelProvider());
        const token = satchel.get('GITHUB_TOKEN');
        const username = satchel.get('GITHUB_USERNAME');
        
        const repo = state.evidence['config:pipeline/github-repo'] as string;
        const user = state.evidence['config:pipeline/github-user'] as string;
        const branch = state.evidence['config:pipeline/branch'] as string || 'main';
        
        const cloneUrl = `https://${username}:${token}@github.com/${user}/${repo}.git`;
        const result = await state.node.exec!(`git clone --branch ${branch} ${cloneUrl} /opt/pipeline`);
        
        return {
            ...state,
            evidence: {
                ...state.evidence,
                'git:clone-path': '/opt/pipeline',
                'git:clone-result': result,
                'git:repo': `${user}/${repo}`,
                'git:branch': branch,
                'git:clone-time': new Date().toISOString()
            }
        };
    }
);

defineWhen(
    'I execute the inline setup script:',
    'authorized',
    async (state, docString: string) => {
        // The script content is captured automatically from the feature file
        const scriptContent = docString.trim();
        
        // Execute via heredoc
        const result = await state.node.exec!(`cat << 'SCRIPT_EOF' | bash
${scriptContent}
SCRIPT_EOF`);
        
        return {
            ...state,
            evidence: {
                ...state.evidence,
                'script:content': scriptContent,
                'script:result': result,
                'script:execution-time': new Date().toISOString(),
                // Source is the FEATURE FILE, not the TypeScript!
                'script:source': 'pipeline-deploy.feature:inline-docstring'
            }
        };
    }
);
```

### Verification Steps

```typescript
// runbooks/steps/bundles/verification-steps.ts

defineWhen(
    'I check if service {string} is running',
    'authorized',
    async (state, serviceName: string) => {
        const status = await state.node.exec!(`systemctl is-active ${serviceName}`);
        
        return {
            ...state,
            evidence: {
                ...state.evidence,
                [`service:${serviceName}:status`]: status.trim(),
                [`service:${serviceName}:checked-at`]: new Date().toISOString()
            }
        };
    }
);

defineThen(
    'the service status should be {string}',
    'authorized',
    async (state, expectedStatus: string) => {
        // Find the most recent service check
        const serviceKeys = Object.keys(state.evidence).filter(k => k.match(/^service:.*:status$/));
        const latestKey = serviceKeys[serviceKeys.length - 1];
        const actualStatus = state.evidence[latestKey];
        
        expect(actualStatus).toBe(expectedStatus);
    }
);

defineWhen(
    'I check the health endpoint at {string}',
    'authorized',
    async (state, healthUrl: string) => {
        const result = await state.node.exec!(`curl -sf ${healthUrl} || echo "FAILED"`);
        
        return {
            ...state,
            evidence: {
                ...state.evidence,
                'health:url': healthUrl,
                'health:response': result,
                'health:checked-at': new Date().toISOString()
            }
        };
    }
);

defineThen(
    'the health check should pass',
    'authorized',
    async (state) => {
        const response = state.evidence['health:response'] as string;
        expect(response).not.toContain('FAILED');
    }
);
```

---

## 5. The Bridge Pattern

To support both code-first (for developers who want it) and runbook-first (for the broader vision), we propose a **Bridge Pattern**:

### Core Idea

Every "significant operation" should be implementable as:
1. A **typed core function** (for code-first developers)
2. A **step wrapper** that calls the core function (for runbook authors)

```typescript
// src/operations/clone-repository.ts

// The core operation - fully typed, reusable
export async function cloneRepository<G extends Grant>(
    node: INode<G & SecGrant<'GITHUB_TOKEN'> & SecGrant<'GITHUB_USERNAME'> & CapGrant<'execute'>>,
    options: {
        repo: string;
        user: string;
        branch?: string;
        targetPath?: string;
    }
): Promise<{
    path: string;
    result: string;
    timestamp: string;
}> {
    const satchel = node.use(SatchelProvider());
    const token = satchel.get('GITHUB_TOKEN');
    const username = satchel.get('GITHUB_USERNAME');
    
    const cloneUrl = `https://${username}:${token}@github.com/${options.user}/${options.repo}.git`;
    const targetPath = options.targetPath ?? `/opt/${options.repo}`;
    const branch = options.branch ?? 'main';
    
    const result = await node.exec!(`git clone --branch ${branch} ${cloneUrl} ${targetPath}`);
    
    return {
        path: targetPath,
        result,
        timestamp: new Date().toISOString()
    };
}

// The step wrapper - uses core function, adds evidence
defineWhen(
    'I clone the repository using vault credentials',
    'authorized',
    async (state) => {
        const result = await cloneRepository(state.node, {
            repo: state.evidence['config:pipeline/github-repo'] as string,
            user: state.evidence['config:pipeline/github-user'] as string,
            branch: state.evidence['config:pipeline/branch'] as string
        });
        
        return {
            ...state,
            evidence: {
                ...state.evidence,
                'git:clone-path': result.path,
                'git:clone-result': result.result,
                'git:clone-time': result.timestamp
            }
        };
    }
);
```

### Benefits

| Use Case | How It Works |
|----------|--------------|
| **Code-First Developer** | Calls `cloneRepository()` directly with full type safety |
| **Runbook Author** | Uses `When I clone the repository` step |
| **Test Writer** | Can test `cloneRepository()` in isolation |
| **Auditor** | Reads the feature file + generated audit trail |

---

## 6. Recommendations

### Immediate (This Sprint)

1. **Create the pipeline-deploy.feature file** showing the full scenario as Gherkin
2. **Implement the step definitions** using `defineGiven`/`defineWhen`/`defineThen`
3. **Extract core operations** from the code-first example into typed functions
4. **Add step catalog entries** for the new Azure App Config provider

### Short-Term (Next Sprint)

5. **Audit trail auto-export**: After each scenario, automatically export the evidence to JSON
6. **Pre-flight validation**: Parse feature files and verify capability flow before execution
7. **Document the Bridge Pattern**: How to write both code-first and runbook-compatible operations

### Medium-Term (Month)

8. **IDE integration**: Autocomplete for step text based on capability requirements
9. **Step catalog generation**: Auto-generate docs from step definitions
10. **Runbook composition tool**: Combine scenarios from multiple features

---

## Appendix: The Audit Trail Comparison

### Code-First (Manual)

```typescript
const afterHealthCheck = afterVerification.setState(
    'verify:health-check',
    healthCheck,
    'exec:curl-health'
);
```

Developer must remember every `setState()` call.

### Runbook-First (Automatic)

```json
{
    "scenario": "Deploy pipeline to production",
    "feature": "pipeline-deploy.feature",
    "steps": [
        {
            "step": "When I look up the IP for device \"jump-box-prod\"",
            "line": 12,
            "evidence": {
                "tailscale:jump-box-prod-ip": "100.64.1.5",
                "tailscale:jump-box-prod-lookup-time": "2024-12-23T20:30:00Z"
            }
        },
        {
            "step": "When I clone the repository using vault credentials", 
            "line": 28,
            "evidence": {
                "git:clone-path": "/opt/pipeline",
                "git:repo": "acme/data-pipeline",
                "git:branch": "main",
                "git:clone-time": "2024-12-23T20:31:00Z"
            }
        }
    ],
    "totalEvidence": { /* merged evidence from all steps */ }
}
```

Every step automatically captures evidence. The feature file line numbers are the source.

---

*Document Version: 1.0*  
*Last Updated: 2025-12-23*  
*Author: Project-MSET 01 Research*
