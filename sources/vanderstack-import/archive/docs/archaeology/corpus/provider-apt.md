# Archaeology Review: provider-apt

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-apt` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

---

## Critical Context

1. **You have access to**: All current files on the `main` branch
2. **This document contains**: Historical commits, diffs, and deleted code that NO LONGER EXISTS
3. **Your job**: Identify what was PRESERVED, what was LOST, and what EVOLVED

---

## Two-Tier Review Methodology

### Tier 1: Philosophy & Documentation
For documentation, tenets, and architectural concepts:
- Does the **idea** still exist in current docs?
- Has the philosophy been preserved, evolved, or abandoned?
- Check: `docs/`, `README.md` files, inline comments

### Tier 2: Implementation & Code (CRITICAL)
For source code, APIs, and patterns - perform **LINE-BY-LINE** comparison:

| Check | Question |
|-------|----------|
| **Function Signatures** | Do the same functions exist with same parameters? |
| **Error Handling** | Are try/catch patterns, error types, and recovery strategies preserved? |
| **Edge Cases** | Are boundary conditions handled the same way? |
| **Configuration** | Are options, defaults, and settings preserved? |
| **Retry/Fallback** | Is resilience logic maintained? |
| **Type Safety** | Are branded types, guards, and validations preserved? |

---

## How to Perform Your Review

### Step 1: Study the Historical Code (Below)
Read through EVERY commit in this document. Pay attention to:
- File paths (many were deleted at commit `23a508f`)
- Function and class names
- Key patterns and abstractions
- Error handling approaches

### Step 2: Search the Current Codebase
For each significant pattern you find in the historical code:
1. Search for the class/function name in current `packages/`
2. Check if it exists in a different location (files may have moved)
3. Compare the implementation line-by-line

### Step 3: Classify Each Pattern

| Classification | Definition | Action |
|----------------|------------|--------|
| ✅ **PRESERVED** | Code exists in current with same/similar implementation | Document location |
| 🔄 **EVOLVED** | Concept exists but implementation changed significantly | Document both versions |
| 🔴 **MISSING** | Historical code not found in current codebase | Flag as gap, provide extraction command |
| 🆕 **NEW** | Current code with no historical precedent | Note for completeness |

---

## Your Output: Gap Analysis Document

Create a file at: `docs/archaeology/gaps/provider-apt-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-apt

## Summary
- **Reviewer**: [Your Agent ID]
- **Date**: [Today's Date]
- **Commits Reviewed**: [Count]
- **Patterns Found**: [Count]

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| [Name] | [commit:path] | [packages/...] | [Any differences] |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| [Name] | [commit:path] | [N] | CRITICAL/HIGH/MEDIUM/LOW | git show [hash]:[path] |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| [Old pattern] | [New pattern] | [Explanation] |

## Recommendations
1. **[CRITICAL]** [Specific action for critical gaps]
2. **[HIGH]** [Specific action for high-priority gaps]
3. **[MEDIUM]** [Specific action for medium-priority gaps]
```

---

## Severity Classification

| Severity | Definition | Examples |
|----------|------------|----------|
| **CRITICAL** | Core functionality completely missing | JulesClient, entire subsystems |
| **HIGH** | Important feature missing, blocks use cases | API methods, key patterns |
| **MEDIUM** | Functionality reduced or degraded | Missing helpers, incomplete coverage |
| **LOW** | Nice-to-have, documentation, polish | Comments, examples, minor utilities |

---

## Important Notes

1. **Be thorough**: Every pattern in the historical code should be accounted for
2. **Be specific**: Include exact file paths and line numbers where possible
3. **Be actionable**: Every MISSING pattern should have a recovery command
4. **Don't assume**: If unsure whether something exists, search for it explicitly
5. **Focus on your domain**: Only analyze patterns relevant to `provider-apt`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-apt`

```
e12b9df test: add tests for @mset/client package
b7531b6 test: add tests for 6 packages without coverage
364b8e1 fix(tests): add --passWithNoTests to packages without tests
20fc541 feat(testing): create @mset/testing package with test context helpers
fd748a7 feat: add Zero to One orchestration runbook package
91107f9 feat(client-fluent): add diagnosticSnapshot() for system state capture
99d5a06 feat(provider-community-scripts): switch to Alpine Docker adapter approach
9ad7571 feat(provider-community-scripts): add stdin pre-answering for install prompts
f3f3bed docs: enhance package READMEs with streaming execution patterns
eeca166 test(pipeline): add integration tests for PipelineExtension auto-capture
b6563b2 docs(contrib): move implementation journey to @mset/contrib package
9da45cd docs: update package READMEs for pipeline consistency
2aabd9b feat(pipeline): add @mset/pipeline package - Phase 1 implementation
715d1d2 docs(client): add comprehensive README for client and client-fluent packages
8878d20 docs(architecture): fix outdated package references in package-reference.md
c16b4f8 refactor: move contrib packages to own directory
de1d64c feat: add @mset/contrib-core package for system architects
e396ebe chore: consolidate extension packages into monolithic modules
63fc9fa refactor: Complete Gherkin move to packages/runbook
0128046 refactor: Move Gherkin features to package level
a168ac3 refactor: Move cucumber.js to packages/runbook
cb6732e feat: Create @mset/client-core minimal package
aa311d1 feat: Add audit evidence capture and 4 new providers
cb86b2b feat: add @mset/provider-registry and @mset/client-fluent packages
92c2c97 feat(docs): add Package Tour interactive visualization
b141bc1 docs: comprehensive package-level architecture diagrams
0b3a0b7 docs: add comprehensive architecture diagrams for all packages
c887dee feat: add provider packages for aws, github, and postgres
6265cd2 docs: add architecture section - @mset/client entry + package graph
949b680 docs: Add core library package audit
```

---

## Commit Details

### Commit: `e12b9df`

**Message**: test: add tests for @mset/client package

```
Author: Shadow Runner
Date: Sun Jan 4 14:47:32 2026 -0700

test: add tests for @mset/client package

Added 33 export verification tests for the consumer-facing @mset/client package:
- Grant factories (cap, sec, plat, topo, state, resource)
- Context creation
- Executors (trace, mock, dryrun, real)
- Middleware (topology, errors, prodCommands)
- Audit system
- Provider authoring (defineProvider, authorize)
- Pipeline system
- Agent-first ergonomics (DiagnosticError, extensions, mset)
- Spawn helpers

All 106 test tasks now pass.


 packages/client/client/package.json          |   1 +
 packages/client/client/tests/exports.test.ts | 157 +++++++++++++++++++++++++++
 2 files changed, 158 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client/package.json b/packages/client/client/package.json
index 7afb9b9..a630258 100644
--- a/packages/client/client/package.json
+++ b/packages/client/client/package.json
@@ -16,6 +16,7 @@
     ],
     "scripts": {
         "build": "tsup",
+        "test": "vitest run --passWithNoTests",
         "clean": "rm -rf dist"
     },
     "license": "MIT",
diff --git a/packages/client/client/tests/exports.test.ts b/packages/client/client/tests/exports.test.ts
new file mode 100644
index 0000000..d78e14d
--- /dev/null
+++ b/packages/client/client/tests/exports.test.ts
@@ -0,0 +1,157 @@
+import { describe, it, expect } from 'vitest';
+import * as client from '../src/index.js';
+
+describe('@mset/client exports', () => {
+    describe('setupDefaults', () => {
+        it('should export setupDefaults function', () => {
+            expect(client.setupDefaults).toBeDefined();
+            expect(typeof client.setupDefaults).toBe('function');
+        });
+    });
+
+    describe('grant factories', () => {
+        it('should export capGrant', () => {
+            expect(client.capGrant).toBeDefined();
+        });
+
+        it('should export secGrant', () => {
+            expect(client.secGrant).toBeDefined();
+        });
+
+        it('should export platGrant', () => {
+            expect(client.platGrant).toBeDefined();
+        });
+
+        it('should export topoGrant', () => {
+            expect(client.topoGrant).toBeDefined();
+        });
+
+        it('should export stateGrant', () => {
+            expect(client.stateGrant).toBeDefined();
+        });
+
+        it('should export resourceGrant', () => {
+            expect(client.resourceGrant).toBeDefined();
+        });
+    });
+
+    describe('context', () => {
+        it('should export createContext', () => {
+            expect(client.createContext).toBeDefined();
+        });
+
+        it('should export ContextImpl', () => {
+            expect(client.ContextImpl).toBeDefined();
+        });
+    });
+
+    describe('executors', () => {
+        it('should export registerExecutor', () => {
+            expect(client.registerExecutor).toBeDefined();
+        });
+
+        it('should export selectExecutor', () => {
+            expect(client.selectExecutor).toBeDefined();
+        });
+
+        it('should export traceExecutor', () => {
+            expect(client.traceExecutor).toBeDefined();
+        });
+
+        it('should export mockExecutor', () => {
+            expect(client.mockExecutor).toBeDefined();
+        });
+
+        it('should export dryRunExecutor', () => {
+            expect(client.dryRunExecutor).toBeDefined();
+        });
+
+        it('should export realExecutor', () => {
+            expect(client.realExecutor).toBeDefined();
+        });
+    });
+
+    describe('middleware', () => {
+        it('should export withTopology', () => {
+            expect(client.withTopology).toBeDefined();
+        });
+
+        it('should export withErrorEnrichment', () => {
+            expect(client.withErrorEnrichment).toBeDefined();
+        });
+
+        it('should export withProdCommands', () => {
+            expect(client.withProdCommands).toBeDefined();
+        });
+    });
+
+    describe('audit', () => {
+        it('should export AuditCollector', () => {
+            expect(client.AuditCollector).toBeDefined();
+        });
+
+        it('should export globalAudit', () => {
+            expect(client.globalAudit).toBeDefined();
+        });
+
+        it('should export AuditVisitor', () => {
+            expect(client.AuditVisitor).toBeDefined();
+        });
+    });
+
+    describe('contrib/provider authoring', () => {
+        it('should export defineProvider', () => {
+            expect(client.defineProvider).toBeDefined();
+        });
+
+        it('should export ProviderBuilder', () => {
+            expect(client.ProviderBuilder).toBeDefined();
+        });
+
+        it('should export authorize', () => {
+            expect(client.authorize).toBeDefined();
+        });
+    });
+
+    describe('pipeline', () => {
+        it('should export AuditedPipeline', () => {
+            expect(client.AuditedPipeline).toBeDefined();
+        });
+
+        it('should export createPipeline', () => {
+            expect(client.createPipeline).toBeDefined();
+        });
+    });
+
+    describe('agent-first ergonomics', () => {
+        it('should export AgentDiagnosticError', () => {
+            expect(client.AgentDiagnosticError).toBeDefined();
+        });
+
+        it('should export registerExtension', () => {
+            expect(client.registerExtension).toBeDefined();
+        });
+
+        it('should export listExtensions', () => {
+            expect(client.listExtensions).toBeDefined();
+        });
+
+        it('should export mset (fluent API)', () => {
+            expect(client.mset).toBeDefined();
+        });
+    });
+
+    describe('spawn helpers', () => {
+        it('should export spawnWith', () => {
+            expect(client.spawnWith).toBeDefined();
+        });
+
+        it('should export spawnContext', () => {
+            expect(client.spawnContext).toBeDefined();
+        });
+
+        it('should export SpawnBuilder', () => {
+            expect(client.SpawnBuilder).toBeDefined();
+        });
+    });
+});
```

</details>

---

### Commit: `b7531b6`

**Message**: test: add tests for 6 packages without coverage

```
Author: Shadow Runner
Date: Sun Jan 4 14:36:35 2026 -0700

test: add tests for 6 packages without coverage

Added tests for packages that were using --passWithNoTests:

Providers:
- provider-gistdrop: 8 tests for mock API (prepare, deploy, cleanup)
- provider-sealed-secrets: 10 tests for mock API (seal, generateSecretManifest, verifyCertificate)
- provider-long-running: 17 tests for utility functions (wrapLongRunningCommand, status checks, cleanup)

Core/Facades:
- contrib-core: 18 export verification tests
- core/core: 30 export verification tests
- types: 8 type verification tests

TDD: tests written to verify existing mock implementations pass


 .../contrib/contrib-core/tests/exports.test.ts     | 128 ++++++++++++++++++
 packages/core/core/tests/exports.test.ts           | 148 +++++++++++++++++++++
 packages/core/types/package.json                   |   1 +
 packages/core/types/tests/types.test.ts            | 135 +++++++++++++++++++
 .../provider-gistdrop/tests/provider.test.ts       |  85 ++++++++++++
 .../providers/provider-long-running/package.json   |   1 +
 .../tests/long-running.test.ts                     | 138 +++++++++++++++++++
 .../provider-sealed-secrets/tests/provider.test.ts | 117 ++++++++++++++++
 8 files changed, 753 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib-core/tests/exports.test.ts b/packages/contrib/contrib-core/tests/exports.test.ts
new file mode 100644
index 0000000..30afd1f
--- /dev/null
+++ b/packages/contrib/contrib-core/tests/exports.test.ts
@@ -0,0 +1,128 @@
+import { describe, it, expect } from 'vitest';
+
+// Import everything from the package to verify exports
+import * as contribCore from '../src/index.js';
+
+describe('@mset/contrib-core exports', () => {
+    describe('context spawning', () => {
+        it('should export spawnWith', () => {
+            expect(contribCore.spawnWith).toBeDefined();
+        });
+
+        it('should export SpawnBuilder', () => {
+            expect(contribCore.SpawnBuilder).toBeDefined();
+        });
+    });
+
+    describe('context factory', () => {
+        it('should export createContext', () => {
+            expect(contribCore.createContext).toBeDefined();
+        });
+    });
+
+    describe('secret providers', () => {
+        it('should export SecretProviderChain', () => {
+            expect(contribCore.SecretProviderChain).toBeDefined();
+        });
+
+        it('should export createSecretChain', () => {
+            expect(contribCore.createSecretChain).toBeDefined();
+        });
+
+        it('should export EnvSecretProvider', () => {
+            expect(contribCore.EnvSecretProvider).toBeDefined();
+        });
+
+        it('should export VaultSecretProvider', () => {
+            expect(contribCore.VaultSecretProvider).toBeDefined();
+        });
+
+        it('should export SatchelSecretProvider', () => {
+            expect(contribCore.SatchelSecretProvider).toBeDefined();
+        });
+
+        it('should export createResolverFromProvider', () => {
+            expect(contribCore.createResolverFromProvider).toBeDefined();
+        });
+
+        it('should export createResolverFromMap', () => {
+            expect(contribCore.createResolverFromMap).toBeDefined();
+        });
+
+        it('should export chainResolvers', () => {
+            expect(contribCore.chainResolvers).toBeDefined();
+        });
+    });
+
+    describe('topology', () => {
+        it('should export TopologyGraph', () => {
+            expect(contribCore.TopologyGraph).toBeDefined();
+        });
+
+        it('should export createTopologyGraph', () => {
+            expect(contribCore.createTopologyGraph).toBeDefined();
+        });
+
+        it('should export getTopologyGraph', () => {
+            expect(contribCore.getTopologyGraph).toBeDefined();
+        });
+
+        it('should export resetTopologyGraph', () => {
+            expect(contribCore.resetTopologyGraph).toBeDefined();
+        });
+    });
+
+    describe('grant introspection', () => {
+        it('should export getTopologyPath', () => {
+            expect(contribCore.getTopologyPath).toBeDefined();
+        });
+
+        it('should export isAtLocation', () => {
+            expect(contribCore.isAtLocation).toBeDefined();
+        });
+
+        it('should export getCapabilities', () => {
+            expect(contribCore.getCapabilities).toBeDefined();
+        });
+
+        it('should export getSecrets', () => {
+            expect(contribCore.getSecrets).toBeDefined();
+        });
+
+        it('should export getPlatforms', () => {
+            expect(contribCore.getPlatforms).toBeDefined();
+        });
+
+        it('should export getResources', () => {
+            expect(contribCore.getResources).toBeDefined();
+        });
+    });
+
+    describe('executor registration', () => {
+        it('should export registerExecutor', () => {
+            expect(contribCore.registerExecutor).toBeDefined();
+        });
+
+        it('should export getRegisteredExecutors', () => {
+            expect(contribCore.getRegisteredExecutors).toBeDefined();
+        });
+    });
+
+    describe('audit', () => {
+        it('should export AuditCollector', () => {
+            expect(contribCore.AuditCollector).toBeDefined();
+        });
+
+        it('should export globalAudit', () => {
+            expect(contribCore.globalAudit).toBeDefined();
+        });
+
+        it('should export AuditVisitor', () => {
+            expect(contribCore.AuditVisitor).toBeDefined();
+        });
+
+        it('should export createAuditVisitor', () => {
+            expect(contribCore.createAuditVisitor).toBeDefined();
+        });
+    });
+});
diff --git a/packages/core/core/tests/exports.test.ts b/packages/core/core/tests/exports.test.ts
new file mode 100644
index 0000000..9b0c494
--- /dev/null
+++ b/packages/core/core/tests/exports.test.ts
@@ -0,0 +1,148 @@
+import { describe, it, expect } from 'vitest';
+
+// Import everything from the package to verify exports
+import * as core from '../src/index.js';
+
+describe('@mset/core exports', () => {
+    describe('executor system', () => {
+        it('should export handlerRegistry', () => {
+            expect(core.handlerRegistry).toBeDefined();
+        });
+
+        it('should export DEFAULT_EXECUTION_MODE', () => {
+            expect(core.DEFAULT_EXECUTION_MODE).toBeDefined();
+        });
+    });
+
+    describe('grant factories', () => {
+        it('should export capGrant', () => {
+            expect(core.capGrant).toBeDefined();
+        });
+
+        it('should export secGrant', () => {
+            expect(core.secGrant).toBeDefined();
+        });
+
+        it('should export platGrant', () => {
+            expect(core.platGrant).toBeDefined();
+        });
+
+        it('should export topoGrant', () => {
+            expect(core.topoGrant).toBeDefined();
+        });
+
+        it('should export stateGrant', () => {
+            expect(core.stateGrant).toBeDefined();
+        });
+
+        it('should export resourceGrant', () => {
+            expect(core.resourceGrant).toBeDefined();
+        });
+
+        it('should export envGrant', () => {
+            expect(core.envGrant).toBeDefined();
+        });
+    });
+
+    describe('grant introspection', () => {
+        it('should export isCapGrant', () => {
+            expect(core.isCapGrant).toBeDefined();
+        });
+
+        it('should export isSecGrant', () => {
+            expect(core.isSecGrant).toBeDefined();
+        });
+
+        it('should export isPlatGrant', () => {
+            expect(core.isPlatGrant).toBeDefined();
+        });
+
+        it('should export isTopoGrant', () => {
+            expect(core.isTopoGrant).toBeDefined();
+        });
+
+        it('should export isStateGrant', () => {
+            expect(core.isStateGrant).toBeDefined();
+        });
+
+        it('should export isResourceGrant', () => {
+            expect(core.isResourceGrant).toBeDefined();
+        });
+
+        it('should export getCapValue', () => {
+            expect(core.getCapValue).toBeDefined();
+        });
+
+        it('should export getSecValue', () => {
+            expect(core.getSecValue).toBeDefined();
+        });
+
+        it('should export getPlatValue', () => {
+            expect(core.getPlatValue).toBeDefined();
+        });
+
+        it('should export getTopoValue', () => {
+            expect(core.getTopoValue).toBeDefined();
+        });
+
+        it('should export getStateValue', () => {
+            expect(core.getStateValue).toBeDefined();
+        });
+
+        it('should export getResourceValue', () => {
+            expect(core.getResourceValue).toBeDefined();
+        });
+
+        it('should export getTopologyPath', () => {
+            expect(core.getTopologyPath).toBeDefined();
+        });
+
+        it('should export isAtLocation', () => {
+            expect(core.isAtLocation).toBeDefined();
+        });
+
+        it('should export getCapabilities', () => {
+            expect(core.getCapabilities).toBeDefined();
+        });
+
+        it('should export getSecrets', () => {
+            expect(core.getSecrets).toBeDefined();
+        });
+
+        it('should export getPlatforms', () => {
+            expect(core.getPlatforms).toBeDefined();
+        });
+
+        it('should export getResources', () => {
+            expect(core.getResources).toBeDefined();
+        });
+
+        it('should export getStateKeys', () => {
+            expect(core.getStateKeys).toBeDefined();
+        });
+    });
+
+    describe('agent errors', () => {
+        it('should export AgentDiagnosticError', () => {
+            expect(core.AgentDiagnosticError).toBeDefined();
+        });
+    });
+
+    describe('pipeline system', () => {
+        it('should export AuditedPipeline', () => {
+            expect(core.AuditedPipeline).toBeDefined();
+        });
+
+        it('should export createPipeline', () => {
+            expect(core.createPipeline).toBeDefined();
+        });
+
+        it('should export PipelineExtension', () => {
+            expect(core.PipelineExtension).toBeDefined();
+        });
+
+        it('should export createPipelineExtension', () => {
+            expect(core.createPipelineExtension).toBeDefined();
+        });
+    });
+});
diff --git a/packages/core/types/package.json b/packages/core/types/package.json
index de25733..f0072e2 100644
--- a/packages/core/types/package.json
+++ b/packages/core/types/package.json
@@ -16,6 +16,7 @@
     ],
     "scripts": {
         "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run --passWithNoTests",
         "clean": "rm -rf dist"
     },
     "keywords": [
diff --git a/packages/core/types/tests/types.test.ts b/packages/core/types/tests/types.test.ts
new file mode 100644
index 0000000..8d2348f
--- /dev/null
+++ b/packages/core/types/tests/types.test.ts
@@ -0,0 +1,135 @@
+import { describe, it, expect } from 'vitest';
+import { DEFAULT_EXECUTION_MODE } from '../src/index.js';
+import type {
+    NodeTypes,
+    NodeType,
+    ConnectionMethods,
+    ConnectionMethod,
+    AuditEvents,
+    AuditEvent,
+    GrantTypes,
+    GrantType,
+    ExecutionModes,
+    ExecutionMode,
+    StateRegistry,
+} from '../src/index.js';
+
+describe('@mset/types', () => {
+    describe('DEFAULT_EXECUTION_MODE', () => {
+        it('should be "inherit"', () => {
+            expect(DEFAULT_EXECUTION_MODE).toBe('inherit');
+        });
+    });
+
+    describe('NodeTypes', () => {
+        // Type-level test: these would fail to compile if types are wrong
+        it('should have expected built-in node types', () => {
+            const nodeTypes: NodeType[] = [
+                'host',
+                'local',
+                'lxc',
+                'docker',
+                'k8s-pod',
+                'tailscale',
+                'vm',
+            ];
+
+            expect(nodeTypes).toContain('host');
+            expect(nodeTypes).toContain('local');
+            expect(nodeTypes).toContain('lxc');
+            expect(nodeTypes).toContain('docker');
+        });
+    });
+
+    describe('ConnectionMethods', () => {
+        it('should have expected built-in connection methods', () => {
+            const methods: ConnectionMethod[] = [
+                'ssh',
+                'lxc',
+                'docker',
+                'tailscale',
+                'k8s-exec',
+                'local',
+            ];
+
+            expect(methods).toContain('ssh');
+            expect(methods).toContain('lxc');
+            expect(methods).toContain('docker');
+            expect(methods).toContain('local');
+        });
+    });
+
+    describe('AuditEvents', () => {
+        it('should have expected built-in audit events', () => {
+            const events: AuditEvent[] = [
+                'exec',
+                'claim',
+                'spawn',
+                'use',
+                'close',
+                'evidence',
+                'stream:started',
+                'stream:completed',
+                'stream:error',
+                'secret:resolved',
+                'secret:missed',
+                'provider:invoked',
+                'command:executed',
+                'lxc:entered',
+                'ssh:connected',
+                'file:read',
+                'file:written',
+                'state:changed',
+            ];
+
+            expect(events).toContain('exec');
+            expect(events).toContain('spawn');
+            expect(events).toContain('ssh:connected');
+        });
+    });
+
+    describe('GrantTypes', () => {
+        it('should have expected built-in grant types', () => {
+            const types: GrantType[] = [
+                'capability',
+                'secret',
+                'platform',
+                'topology',
+                'environment',
+            ];
+
+            expect(types).toContain('capability');
+            expect(types).toContain('secret');
+            expect(types).toContain('platform');
+        });
+    });
+
+    describe('ExecutionModes', () => {
+        it('should have expected built-in execution modes', () => {
+            const modes: ExecutionMode[] = [
+                'real',
+                'mock',
+                'trace',
+                'dryrun',
+                'inherit',
+            ];
+
+            expect(modes).toContain('real');
+            expect(modes).toContain('mock');
+            expect(modes).toContain('trace');
+            expect(modes).toContain('dryrun');
+            expect(modes).toContain('inherit');
+        });
+    });
+
+    describe('StateRegistry', () => {
+        // StateRegistry is empty by default and filled by module augmentation
+        // This test just verifies the interface exists
+        it('should be an interface that can be augmented', () => {
+            // TypeScript compilation of this file verifies the interface exists
+            // Runtime-wise, we just verify the import succeeded
+            const registry: StateRegistry = {};
+            expect(registry).toBeDefined();
+        });
+    });
+});
diff --git a/packages/providers/provider-gistdrop/tests/provider.test.ts b/packages/providers/provider-gistdrop/tests/provider.test.ts
new file mode 100644
index 0000000..1ae0460
--- /dev/null
+++ b/packages/providers/provider-gistdrop/tests/provider.test.ts
@@ -0,0 +1,85 @@
+import { describe, it, expect } from 'vitest';
+import { GistDropProvider } from '../src/provider.js';
+
+describe('GistDropProvider', () => {
+    describe('provider definition', () => {
+        it('should have correct name', () => {
+            expect(GistDropProvider.name).toBe('gistdrop');
+        });
+
+        it('should require execute and linux grants', () => {
+            expect(GistDropProvider.requiredGrants.length).toBe(2);
+        });
+    });
+
+    describe('mock implementation', () => {
+        const mockApi = GistDropProvider.createMock(undefined);
+
+        describe('prepare()', () => {
+            it('should return mock result with expected structure', async () => {
+                const result = await mockApi.prepare({
+                    secrets: ['SECRET_ONE', 'SECRET_TWO'],
+                });
+
+                expect(result).toHaveProperty('oneLiner');
+                expect(result).toHaveProperty('passphrase');
+                expect(result).toHaveProperty('gistId');
+                expect(result).toHaveProperty('gistUrl');
+                expect(result).toHaveProperty('cleanupCommand');
+                expect(result).toHaveProperty('bootstrapUrl');
+            });
+
+            it('should return mock gistId', async () => {
+                const result = await mockApi.prepare({
+                    secrets: ['TEST_SECRET'],
+                });
+
+                expect(result.gistId).toBe('mock-gist-id');
+            });
+
+            it('should return proper mock URLs', async () => {
+                const result = await mockApi.prepare({
+                    secrets: ['TEST_SECRET'],
+                });
+
+                expect(result.gistUrl).toContain('gist.github.com');
+                expect(result.bootstrapUrl).toContain('gist.github.com');
+            });
+        });
+
+        describe('deploy()', () => {
+            it('should return success result', async () => {
+                const result = await mockApi.deploy({
+                    secrets: ['SECRET_ONE'],
```

</details>

---

### Commit: `364b8e1`

**Message**: fix(tests): add --passWithNoTests to packages without tests

```
Author: Shadow Runner
Date: Sun Jan 4 12:52:46 2026 -0700

fix(tests): add --passWithNoTests to packages without tests

Fixed packages that fail when no test files exist:
- @mset/testing
- @mset/provider-sealed-secrets

Also reviewed script builder claim usage:
- Line 104 in builder.ts is expected bootstrap case
- No topology available, so spawn() cannot be used
- Adding to expected usages inventory


 packages/providers/provider-sealed-secrets/package.json | 2 +-
 packages/tooling/testing/package.json                   | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-sealed-secrets/package.json b/packages/providers/provider-sealed-secrets/package.json
index dd608b2..c3e85bc 100644
--- a/packages/providers/provider-sealed-secrets/package.json
+++ b/packages/providers/provider-sealed-secrets/package.json
@@ -15,7 +15,7 @@
         "build": "tsc",
         "dev": "tsc --watch",
         "lint": "eslint src",
-        "test": "vitest run"
+        "test": "vitest run --passWithNoTests"
     },
     "dependencies": {
         "@mset/contrib": "workspace:*",
diff --git a/packages/tooling/testing/package.json b/packages/tooling/testing/package.json
index 506c5b3..cc39926 100644
--- a/packages/tooling/testing/package.json
+++ b/packages/tooling/testing/package.json
@@ -13,7 +13,7 @@
     },
     "scripts": {
         "build": "tsup src/index.ts --format esm --dts",
-        "test": "vitest run"
+        "test": "vitest run --passWithNoTests"
     },
     "dependencies": {
         "@mset/context": "workspace:*",
```

</details>

---

### Commit: `20fc541`

**Message**: feat(testing): create @mset/testing package with test context helpers

```
Author: Shadow Runner
Date: Sun Jan 4 12:07:03 2026 -0700

feat(testing): create @mset/testing package with test context helpers

New package with utilities for creating test contexts:
- createMockContext() - for unit tests with mock providers
- createExecContext() - for integration tests with real execution
- createMockContextWithSecrets() - mock + specific secrets
- createExecContextWithSecrets() - exec + specific secrets

Also updated JSDoc examples in 5 files to show spawn-based
grant earning pattern instead of claim:
- packages/client/client-core/src/index.ts
- packages/core/context/src/factory.ts
- packages/client/runbook/src/index.ts
- packages/client/runbook/src/dsl.ts
- packages/client/runbook/src/transitions.ts


 packages/client/client-core/src/index.ts   |  19 +++-
 packages/client/runbook/src/dsl.ts         |   8 +-
 packages/client/runbook/src/index.ts       |   8 +-
 packages/client/runbook/src/transitions.ts |   9 +-
 packages/core/context/src/factory.ts       |  16 +++-
 packages/tooling/testing/README.md         |  69 ++++++++++++++
 packages/tooling/testing/package.json      |  27 ++++++
 packages/tooling/testing/src/index.ts      | 145 +++++++++++++++++++++++++++++
 packages/tooling/testing/tsconfig.json     |  28 ++++++
 pnpm-lock.yaml                             |  19 ++++
 10 files changed, 330 insertions(+), 18 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-core/src/index.ts b/packages/client/client-core/src/index.ts
index 74debeb..0a4bfa9 100644
--- a/packages/client/client-core/src/index.ts
+++ b/packages/client/client-core/src/index.ts
@@ -13,14 +13,23 @@
  * 
  * For the full "batteries-included" experience, use @mset/client instead.
  * 
- * @example
+ * @example Earning grants via spawn (recommended)
  * ```typescript
- * import { createContext, capGrant, secGrant } from '@mset/client-core';
+ * import { createContext } from '@mset/client-core';
+ * import { TopologyExtension } from '@mset/context/topology';
  * 
- * // Create a basic context with grants
  * const ctx = await createContext()
- *     .claim(capGrant('trace'))
- *     .claim(secGrant('API_KEY'));
+ *     .extend(new TopologyExtension(graph))
+ *     .spawn('prod-web-1');
+ * // Context now has: platGrant('linux'), topoGrant('prod-web-1')
+ * ```
+ * 
+ * @example Bootstrap mode (tests only)
+ * ```typescript
+ * // UNSAFE: Only use in tests or bootstrap code
+ * const ctx = await createContext()
+ *     .claim(capGrant('mock'))
+ *     .claim(platGrant('linux'));
  * ```
  */
 
diff --git a/packages/client/runbook/src/dsl.ts b/packages/client/runbook/src/dsl.ts
index e6b3981..600cd0e 100644
--- a/packages/client/runbook/src/dsl.ts
+++ b/packages/client/runbook/src/dsl.ts
@@ -102,9 +102,11 @@ export function clearRegisteredSteps(): void {
  * 
  * @example
  * ```typescript
- * // Transition from pending to authorized
- * defineGiven('I have execute access', 'pending', 'authorized', async (state) => {
- *     const ctx = createContext().claim(capGrant('execute'));
+ * // Transition from pending to authorized using spawn (recommended)
+ * defineGiven('I have SSH access to production', 'pending', 'authorized', async (state) => {
+ *     const ctx = await createContext()
+ *         .extend(new TopologyExtension(graph))
+ *         .spawn('prod-web-1');
  *     return authorizeState(state, ctx);
  * });
  * 
diff --git a/packages/client/runbook/src/index.ts b/packages/client/runbook/src/index.ts
index 1365707..fab57bf 100644
--- a/packages/client/runbook/src/index.ts
+++ b/packages/client/runbook/src/index.ts
@@ -17,9 +17,11 @@
  *     authorizeState, addEvidence, getEvidence 
  * } from '@mset/runbook';
  * 
- * // Given steps CAN transition phases
- * defineGiven('I have execute access', 'pending', 'authorized', async (state) => {
- *     const ctx = createContext().claim(capGrant('execute'));
+ * // Given steps CAN transition phases (earn grants via spawn)
+ * defineGiven('I have SSH access to production', 'pending', 'authorized', async (state) => {
+ *     const ctx = await createContext()
+ *         .extend(new TopologyExtension(graph))
+ *         .spawn('prod-web-1');
  *     return authorizeState(state, ctx);
  * });
  * 
diff --git a/packages/client/runbook/src/transitions.ts b/packages/client/runbook/src/transitions.ts
index 45efb60..e67ecab 100644
--- a/packages/client/runbook/src/transitions.ts
+++ b/packages/client/runbook/src/transitions.ts
@@ -42,8 +42,10 @@ export function createPendingState(): RunbookState<'pending'> {
  * 
  * @example
  * ```typescript
- * Given('I have execute access', async function(state) {
- *     const ctx = createContext().claim(capGrant('execute'));
+ * Given('I have SSH access to production', async function(state) {
+ *     const ctx = await createContext()
+ *         .extend(new TopologyExtension(graph))
+ *         .spawn('prod-web-1');
  *     return authorizeState(state, ctx);
  * });
  * ```
@@ -68,7 +70,8 @@ export function authorizeState(
  * @example
  * ```typescript
  * Given('I have mutation access', async function(state) {
- *     const ctx = state.ctx.claim(capGrant('mutate'));
+ *     // For escalation, use spawn to get new elevated context
+ *     const ctx = await state.ctx.spawn('admin-node');
  *     return escalateState(state, ctx);
  * });
  * ```
diff --git a/packages/core/context/src/factory.ts b/packages/core/context/src/factory.ts
index a4a76eb..a3b4326 100644
--- a/packages/core/context/src/factory.ts
+++ b/packages/core/context/src/factory.ts
@@ -13,10 +13,18 @@ import { ContextImpl } from './impl.js';
  * This is the entry point for all context creation.
  * A fresh context can only trace operations - it cannot execute.
  * 
- * @example
- * const ctx = createContext();
- * // ctx has only CapGrant<'trace'>
- * // To execute, you must: ctx.claim(capGrant('execute'))
+ * To earn additional grants, use extensions:
+ * - TopologyExtension adds platGrant and topoGrant via spawn()
+ * - ExecutorExtension provides execution capabilities
+ * - SecretsExtension validates and provides secret grants
+ * 
+ * @example Earning grants via spawn (recommended)
+ * ```typescript
+ * const ctx = await createContext()
+ *     .extend(new TopologyExtension(graph))
+ *     .spawn('prod-web-1');
+ * // ctx now has: platGrant('linux'), topoGrant('prod-web-1')
+ * ```
  */
 export function createContext(): IContext<CapGrant<'trace'>> {
     const traceGrant = capGrant('trace');
diff --git a/packages/tooling/testing/README.md b/packages/tooling/testing/README.md
new file mode 100644
index 0000000..12e8579
--- /dev/null
+++ b/packages/tooling/testing/README.md
@@ -0,0 +1,69 @@
+# @mset/testing
+
+Test utilities for MSET packages. Provides context factories that reduce boilerplate in tests.
+
+## Installation
+
+```bash
+pnpm add -D @mset/testing
+```
+
+## Usage
+
+### Mock Context (for unit tests)
+
+```typescript
+import { createMockContext } from '@mset/testing';
+
+it('should use mock provider', async () => {
+    const ctx = await createMockContext();
+    // ctx has: capGrant('mock'), platGrant('linux'), capGrant('trace')
+    
+    const api = ctx.use(AnsibleProvider);
+    expect(api.run).toBeDefined();
+});
+```
+
+### Exec Context (for integration tests)
+
+```typescript
+import { createExecContext } from '@mset/testing';
+
+it('should execute real commands', async () => {
+    const ctx = await createExecContext();
+    // ctx has: capGrant('execute'), platGrant('linux'), capGrant('trace')
+    
+    const shell = ctx.use(ShellProvider);
+    const result = await shell.exec('echo hello');
+});
+```
+
+### With Secrets
+
+```typescript
+import { createMockContextWithSecrets } from '@mset/testing';
+
+it('should use secret-requiring provider', async () => {
+    const ctx = await createMockContextWithSecrets('GITHUB_TOKEN');
+    const gist = ctx.use(GistProvider);
+});
+```
+
+## Why These Helpers?
+
+The helpers call `claim()` internally - this is intentional for tests.
+In production code, grants should be **earned** via:
+- `spawn()` with TopologyExtension (adds platform grants)
+- SecretsExtension (validates secrets)
+- ExecutorExtension (adds execute capability)
+
+Tests bypass validation intentionally to test provider behavior in isolation.
+
+## API
+
+| Function | Grants Included | Use Case |
+|----------|----------------|----------|
+| `createMockContext()` | mock, linux, trace | Unit tests with mock providers |
+| `createExecContext()` | execute, linux, trace | Integration tests with real execution |
+| `createMockContextWithSecrets(...secrets)` | mock, linux, trace + secrets | Testing secret-requiring providers |
+| `createExecContextWithSecrets(...secrets)` | execute, linux, trace + secrets | Integration tests with secrets |
diff --git a/packages/tooling/testing/package.json b/packages/tooling/testing/package.json
new file mode 100644
index 0000000..506c5b3
--- /dev/null
+++ b/packages/tooling/testing/package.json
@@ -0,0 +1,27 @@
+{
+    "name": "@mset/testing",
+    "version": "0.1.0",
+    "description": "Test utilities for MSET packages - context factories, mock helpers",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "import": "./dist/index.js",
+            "types": "./dist/index.d.ts"
+        }
+    },
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run"
+    },
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.8.3",
+        "tsup": "^8.5.1",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/tooling/testing/src/index.ts b/packages/tooling/testing/src/index.ts
new file mode 100644
index 0000000..62cf78e
--- /dev/null
+++ b/packages/tooling/testing/src/index.ts
@@ -0,0 +1,145 @@
+/**
+ * @mset/testing - Test Utilities for MSET Packages
+ * 
+ * Provides helper functions for creating test contexts with pre-configured
+ * grants. These utilities reduce boilerplate in provider and integration tests.
+ * 
+ * @example Creating a mock context for provider testing
+ * ```typescript
+ * import { createMockContext } from '@mset/testing';
+ * 
+ * it('should work with mock provider', async () => {
+ *     const ctx = await createMockContext();
+ *     const api = ctx.use(MyProvider);
+ *     // Test mock API...
+ * });
+ * ```
+ * 
+ * @example Creating an exec context for integration testing
+ * ```typescript
+ * import { createExecContext } from '@mset/testing';
+ * 
+ * it('should execute real commands', async () => {
+ *     const ctx = await createExecContext();
+ *     const shell = ctx.use(ShellProvider);
+ *     const result = await shell.exec('echo hello');
+ * });
+ * ```
+ * 
+ * @packageDocumentation
+ */
+
+import { createContext, type IContext } from '@mset/context';
+import {
+    capGrant,
+    platGrant,
+    secGrant,
+    type Grant,
+    type CapGrant,
+    type PlatGrant,
+    type SecGrant,
+} from '@mset/grants';
+
+// =============================================================================
+// Mock Context Factory
+// =============================================================================
+
+/**
+ * Create a test context with mock and linux grants.
+ * 
+ * Use this for testing provider mock implementations.
+ * The context will have:
+ * - capGrant('mock') - signals mock mode
+ * - platGrant('linux') - platform grant required by most providers
+ * - capGrant('trace') - default trace capability
+ * 
+ * @example
+ * ```typescript
+ * const ctx = await createMockContext();
+ * const ansible = ctx.use(AnsibleProvider);
+ * expect(ansible.run).toBeDefined();
+ * ```
+ */
+export async function createMockContext(): Promise<
+    IContext<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'>>
+> {
+    const ctx = createContext();
+    const mockCtx = await ctx.claim(capGrant('mock'));
+    const linuxCtx = await mockCtx.claim(platGrant('linux'));
+    return linuxCtx;
+}
+
+// =============================================================================
+// Exec Context Factory
+// =============================================================================
+
+/**
+ * Create a test context with execute and linux grants.
+ * 
+ * Use this for integration tests that execute real commands.
+ * The context will have:
+ * - capGrant('execute') - enables real command execution
+ * - platGrant('linux') - platform grant required by most providers
+ * - capGrant('trace') - default trace capability
+ * 
+ * ⚠️ **Warning**: This enables real command execution. Only use in
+ * integration tests that are prepared to handle real side effects.
+ * 
+ * @example
+ * ```typescript
+ * const ctx = await createExecContext();
+ * const shell = ctx.use(ShellProvider);
+ * const result = await shell.exec('echo hello');
+ * expect(result.output).toBe('hello\n');
+ * ```
+ */
+export async function createExecContext(): Promise<
+    IContext<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'>>
+> {
+    const ctx = createContext();
+    const execCtx = await ctx.claim(capGrant('execute'));
+    const linuxCtx = await execCtx.claim(platGrant('linux'));
+    return linuxCtx;
+}
+
+// =============================================================================
+// Context with Secret
+// =============================================================================
+
+/**
+ * Create a test context with mock mode and specific secrets.
+ * 
+ * Use this for testing providers that require secret grants.
+ * 
+ * @param secrets - Secret names to include in the context
+ * 
+ * @example
+ * ```typescript
+ * const ctx = await createMockContextWithSecrets('GITHUB_TOKEN', 'SSH_KEY');
+ * const gist = ctx.use(GistProvider);
+ * ```
+ */
+export async function createMockContextWithSecrets<S extends string>(
+    ...secrets: S[]
+): Promise<IContext<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'> | SecGrant<S>>> {
+    let ctx = await createMockContext() as IContext<Grant>;
+    for (const secret of secrets) {
+        ctx = await ctx.claim(secGrant(secret));
+    }
+    return ctx as IContext<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'> | SecGrant<S>>;
+}
+
+/**
+ * Create a test context with execute mode and specific secrets.
+ * 
+ * @param secrets - Secret names to include in the context
+ */
+export async function createExecContextWithSecrets<S extends string>(
+    ...secrets: S[]
+): Promise<IContext<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'> | SecGrant<S>>> {
+    let ctx = await createExecContext() as IContext<Grant>;
+    for (const secret of secrets) {
+        ctx = await ctx.claim(secGrant(secret));
+    }
+    return ctx as IContext<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'> | SecGrant<S>>;
+}
diff --git a/packages/tooling/testing/tsconfig.json b/packages/tooling/testing/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/tooling/testing/tsconfig.json
@@ -0,0 +1,28 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "lib": [
+            "ES2022"
+        ],
+        "strict": true,
+        "declaration": true,
+        "declarationMap": true,
+        "sourceMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src",
+        "skipLibCheck": true,
+        "esModuleInterop": true,
+        "incremental": true,
+        "tsBuildInfoFile": "./.tsbuildinfo"
+    },
+    "include": [
+        "src/**/*"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 41fcf8e..58c36a0 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -1243,6 +1243,25 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
+  packages/tooling/testing:
+    dependencies:
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../../core/context
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../../core/grants
+    devDependencies:
+      tsup:
+        specifier: ^8.5.1
+        version: 8.5.1(jiti@2.6.1)(postcss@8.5.6)(tsx@4.21.0)(typescript@5.9.3)(yaml@2.8.2)
+      typescript:
+        specifier: ^5.8.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+
 packages:
 
   '@babel/code-frame@7.27.1':
```

</details>

---

### Commit: `fd748a7`

**Message**: feat: add Zero to One orchestration runbook package

```
Author: Shadow Runner
Date: Sat Jan 3 18:13:34 2026 -0700

feat: add Zero to One orchestration runbook package

- New package: @mset/runbook-zero-to-one
- Trace mode for validation without execution
- Execute mode with approval gates between phases
- 6 phases: nuke, bootstrap, infra, k3s, workloads, teardown
- CLI with --mode trace/execute and --gates options
- Generates execution plan in markdown

Also:
- Added packages/runbooks/* to pnpm workspace


 packages/runbooks/zero-to-one/README.md            |  95 +++++++
 packages/runbooks/zero-to-one/package.json         |  33 +++
 packages/runbooks/zero-to-one/src/cli.ts           |  74 +++++
 packages/runbooks/zero-to-one/src/index.ts         |  27 ++
 .../runbooks/zero-to-one/src/phases/phase0-nuke.ts |  41 +++
 .../zero-to-one/src/phases/phase1-bootstrap.ts     |  69 +++++
 .../zero-to-one/src/phases/phase2-infra.ts         |  51 ++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 128 +++++++++
 .../zero-to-one/src/phases/phase4-workloads.ts     |  62 +++++
 .../zero-to-one/src/phases/phase5-teardown.ts      |  55 ++++
 packages/runbooks/zero-to-one/src/runner.ts        | 310 +++++++++++++++++++++
 packages/runbooks/zero-to-one/src/types.ts         | 149 ++++++++++
 packages/runbooks/zero-to-one/tsconfig.json        |  29 ++
 pnpm-lock.yaml                                     |  31 +++
 pnpm-workspace.yaml                                |   1 +
 15 files changed, 1155 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/runbooks/zero-to-one/README.md b/packages/runbooks/zero-to-one/README.md
new file mode 100644
index 0000000..d825342
--- /dev/null
+++ b/packages/runbooks/zero-to-one/README.md
@@ -0,0 +1,95 @@
+# @mset/runbook-zero-to-one
+
+> **Zero to One Homelab orchestration runbook**
+
+Deploy a K3s cluster from bare Proxmox hosts using only the 01 client.
+
+## Quick Start
+
+```typescript
+import { zerotoone } from '@mset/runbook-zero-to-one';
+
+// Trace mode - validate without execution
+await zerotoone({ mode: 'trace' });
+
+// Execute with approval gates between phases
+await zerotoone({ mode: 'execute', pauseAtGates: true });
+```
+
+## CLI Usage
+
+```bash
+# Trace mode (default)
+pnpm trace
+
+# Execute mode
+pnpm execute
+
+# With options
+npx tsx src/cli.ts --mode trace --export-plan plan.md --verbose
+```
+
+## Options
+
+| Option | Type | Default | Description |
+|--------|------|---------|-------------|
+| `mode` | `'trace' \| 'execute'` | `'trace'` | Execution mode |
+| `pauseAtGates` | `boolean` | `false` | Pause for approval between phases |
+| `exportPlan` | `string` | - | Path to write execution plan |
+| `skipNuke` | `boolean` | `false` | Skip destruction of existing containers |
+| `skipBootstrap` | `boolean` | `false` | Skip bootstrap creation |
+| `verbose` | `boolean` | `false` | Enable verbose output |
+
+## Phases
+
+| Phase | Description |
+|-------|-------------|
+| Phase 0 | Nuke existing K3s containers on P2/P3/P4 |
+| Phase 1 | Create privileged Docker LXC (bootstrap) |
+| Phase 2 | Install Terraform, kubectl, Helm via apk |
+| Phase 3 | Deploy K3s cluster (server + agents) |
+| Phase 4 | Deploy Tailscale Operator, Sealed Secrets |
+| Phase 5 | Teardown bootstrap container |
+
+## Architecture
+
+```
+01 Client (on P1)
+    │
+    └─► SSH to Proxmox hosts (P2, P3, P4)
+         │
+         ├─► Phase 1: Create Docker LXC (CT 100)
+         │        └─► Phase 2: Install tools
+         │
+         ├─► Phase 3: Create K3s LXCs (CT 200, 201, 202)
+         │        └─► Install K3s server + agents
+         │
+         ├─► Phase 4: Deploy workloads
+         │
+         └─► Phase 5: Destroy bootstrap (CT 100)
+```
+
+## Trace Mode Output
+
+In trace mode, commands are logged but not executed:
+
+```
+[TRACE] proxmox-1 → proxmox-2 $ pct create 100 ...
+[TRACE] proxmox-1 → proxmox-2 $ pct exec 100 -- apk add terraform
+...
+```
+
+## Execute Mode Output
+
+In execute mode, commands are run with real-time output:
+
+```
+[EXEC] proxmox-1 → proxmox-2 $ pct create 100 ...
+Container created: 100 (192.168.1.100)
+```
+
+## Requirements
+
+- Vault secrets: `PROXMOX_HOST_1`, `PROXMOX_HOST_2`, etc.
+- SSH key: `FLEET_SSH_PRIVATE_KEY`
+- Proxmox templates available on hosts
diff --git a/packages/runbooks/zero-to-one/package.json b/packages/runbooks/zero-to-one/package.json
new file mode 100644
index 0000000..bf4aa83
--- /dev/null
+++ b/packages/runbooks/zero-to-one/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/runbook-zero-to-one",
+    "version": "0.1.0",
+    "description": "Zero to One Homelab orchestration runbook - from bare Proxmox to K3s cluster",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "import": "./dist/index.js",
+            "types": "./dist/index.d.ts"
+        }
+    },
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "trace": "tsx src/cli.ts --mode trace",
+        "execute": "tsx src/cli.ts --mode execute"
+    },
+    "dependencies": {
+        "@mset/client": "workspace:*",
+        "@mset/contrib": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/provider-community-scripts": "workspace:*",
+        "@mset/provider-k3s-lxc-cluster": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.7.3",
+        "vitest": "^3.0.2",
+        "tsx": "^4.21.0"
+    }
+}
\ No newline at end of file
diff --git a/packages/runbooks/zero-to-one/src/cli.ts b/packages/runbooks/zero-to-one/src/cli.ts
new file mode 100644
index 0000000..9bc3ae0
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/cli.ts
@@ -0,0 +1,74 @@
+#!/usr/bin/env npx tsx
+/**
+ * CLI entry point for Zero to One runbook.
+ *
+ * Usage:
+ *   pnpm trace   # Run in trace mode
+ *   pnpm execute # Run in execute mode
+ *   npx tsx src/cli.ts --mode trace --export-plan plan.md
+ */
+
+import { zerotoone } from './index.js';
+import type { ZeroToOneOptions } from './types.js';
+
+async function main() {
+    const args = process.argv.slice(2);
+
+    const options: ZeroToOneOptions = {
+        mode: 'trace',
+    };
+
+    // Parse CLI args
+    for (let i = 0; i < args.length; i++) {
+        switch (args[i]) {
+            case '--mode':
+                options.mode = args[++i] as 'trace' | 'execute';
+                break;
+            case '--gates':
+                options.pauseAtGates = true;
+                break;
+            case '--export-plan':
+                options.exportPlan = args[++i];
+                break;
+            case '--skip-nuke':
+                options.skipNuke = true;
+                break;
+            case '--skip-bootstrap':
+                options.skipBootstrap = true;
+                break;
+            case '--verbose':
+            case '-v':
+                options.verbose = true;
+                break;
+            case '--help':
+            case '-h':
+                console.log(`
+Zero to One Homelab Runbook
+
+Usage: npx tsx src/cli.ts [options]
+
+Options:
+  --mode <trace|execute>  Execution mode (default: trace)
+  --gates                 Pause for approval between phases
+  --export-plan <file>    Write execution plan to file
+  --skip-nuke             Skip destruction of existing containers
+  --skip-bootstrap        Skip bootstrap container creation
+  --verbose, -v           Enable verbose output
+  --help, -h              Show this help
+`);
+                process.exit(0);
+        }
+    }
+
+    console.log('Starting runbook with options:', options);
+
+    try {
+        const result = await zerotoone(options);
+        process.exit(result.success ? 0 : 1);
+    } catch (error) {
+        console.error('Runbook failed:', error);
+        process.exit(1);
+    }
+}
+
+main();
diff --git a/packages/runbooks/zero-to-one/src/index.ts b/packages/runbooks/zero-to-one/src/index.ts
new file mode 100644
index 0000000..3b50b17
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/index.ts
@@ -0,0 +1,27 @@
+/**
+ * @mset/runbook-zero-to-one
+ *
+ * Zero to One Homelab orchestration runbook.
+ * Deploys a K3s cluster from bare Proxmox hosts using only the 01 client.
+ *
+ * @example
+ * // Trace mode - validate without execution
+ * import { zerotoone } from '@mset/runbook-zero-to-one';
+ * await zerotoone({ mode: 'trace' });
+ *
+ * // Execute with approval gates
+ * await zerotoone({ mode: 'execute', pauseAtGates: true });
+ *
+ * @packageDocumentation
+ */
+
+export { zerotoone } from './runner.js';
+export type {
+    ZeroToOneOptions,
+    RunbookResult,
+    PhaseResult,
+    CommandEntry,
+    RunbookMode,
+    PhaseStatus,
+    InfrastructureState,
+} from './types.js';
diff --git a/packages/runbooks/zero-to-one/src/phases/phase0-nuke.ts b/packages/runbooks/zero-to-one/src/phases/phase0-nuke.ts
new file mode 100644
index 0000000..45c85f5
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase0-nuke.ts
@@ -0,0 +1,41 @@
+/**
+ * Phase 0: Nuke Existing Containers
+ *
+ * Destroys existing K3s containers on P2, P3, P4 to start fresh.
+ */
+
+import type { ExecutionContext } from '../runner.js';
+
+export async function phase0Nuke(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox3 = (await ctx.vault.resolve('PROXMOX_HOST_3'))?.value;
+    const proxmox4 = (await ctx.vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    ctx.log('Destroying existing containers...');
+
+    // Containers to destroy on each host
+    const destroyList = [
+        { hosts: [proxmox1, proxmox2], containers: [200, 105, 101] },  // P2: k3s-server, docker, alpine-test
+        { hosts: [proxmox1, proxmox3!], containers: [201] },           // P3: k3s-agent-1
+        { hosts: [proxmox1, proxmox4!], containers: [202] },           // P4: k3s-agent-2
+    ];
+
+    for (const { hosts, containers } of destroyList) {
+        if (!hosts.every(Boolean)) continue;
+
+        for (const vmid of containers) {
+            ctx.log(`  Destroying CT ${vmid} on ${hosts[hosts.length - 1]}...`);
+
+            // Stop then destroy
+            await ctx.exec(hosts, `pct stop ${vmid} 2>/dev/null || true`);
+            await ctx.exec(hosts, `pct destroy ${vmid} --force 2>/dev/null || echo "CT ${vmid} not found"`);
+        }
+    }
+
+    ctx.log('Phase 0 complete: All containers destroyed.');
+}
diff --git a/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
new file mode 100644
index 0000000..3f13e69
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
@@ -0,0 +1,69 @@
+/**
+ * Phase 1: Bootstrap Docker LXC
+ *
+ * Creates a privileged Docker LXC on P2 using community scripts provider.
+ * This container provides the tools (Docker, Terraform) needed for K3s deployment.
+ */
+
+import type { ExecutionContext } from '../runner.js';
+import {
+    buildWhiptailShimFromMatchers,
+    SCRIPT_URLS,
+} from '@mset/provider-community-scripts';
+
+export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    const hosts = [proxmox1, proxmox2];
+    const options = {
+        vmid: 100,
+        hostname: 'bootstrap',
+        cores: 4,
+        memory: 6144,
+        disk: '20',
+        privileged: true,  // Required for K3s/Docker-in-Docker
+        storage: 'local-lvm',
+    };
+
+    ctx.log('Creating bootstrap Docker LXC...');
+    ctx.log(`  VMID: ${options.vmid}`);
+    ctx.log(`  Hostname: ${options.hostname}`);
+    ctx.log(`  Resources: ${options.cores} cores, ${options.memory}MB RAM, ${options.disk}G disk`);
+    ctx.log(`  Privileged: ${options.privileged}`);
+
+    // Generate whiptail shim for non-interactive deployment
+    const shimScript = buildWhiptailShimFromMatchers(options);
+
+    // Create temp directory and install shim
+    await ctx.exec(hosts, `
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'SHIMEOF'
+${shimScript}
+SHIMEOF
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+
+# Download and run community script
+bash -c "$(wget -qLO - ${SCRIPT_URLS['alpine-docker'].mainScript})"
+
+# Cleanup
+rm -rf "$SHIM_DIR"
+`);
+
+    // Verify container was created
+    const verify = await ctx.exec(hosts, `pct status ${options.vmid}`);
+    if (ctx.mode === 'execute' && !verify.stdout.includes('running')) {
+        throw new Error(`Bootstrap container ${options.vmid} not running after creation`);
+    }
+
+    // Get container IP
+    const ipResult = await ctx.exec(hosts, `pct exec ${options.vmid} -- hostname -i 2>/dev/null || echo "IP pending"`);
+    ctx.log(`  Container IP: ${ipResult.stdout.trim()}`);
+
+    ctx.log('Phase 1 complete: Bootstrap container created.');
+}
diff --git a/packages/runbooks/zero-to-one/src/phases/phase2-infra.ts b/packages/runbooks/zero-to-one/src/phases/phase2-infra.ts
new file mode 100644
index 0000000..85c8a35
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase2-infra.ts
@@ -0,0 +1,51 @@
+/**
+ * Phase 2: Infrastructure Tools
+ *
+ * Installs Terraform and other tools in the bootstrap container.
+ * Using apk add for simplicity (Alpine package manager).
+ */
+
+import type { ExecutionContext } from '../runner.js';
+
+export async function phase2Infra(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    const hosts = [proxmox1, proxmox2];
+    const bootstrapVmid = 100;
+
+    ctx.log('Installing infrastructure tools in bootstrap container...');
+
+    // Install Terraform and kubectl via apk
+    await ctx.exec(hosts, `pct exec ${bootstrapVmid} -- sh -c '
+        # Update package index
+        apk update
+
+        # Install Terraform
+        apk add terraform
+
+        # Install kubectl
+        apk add kubectl
+
+        # Install helm
+        apk add helm
+
+        # Install git (for cloning Terraform modules)
+        apk add git
+
+        # Verify installations
+        echo "Terraform: $(terraform version | head -1)"
+        echo "Kubectl: $(kubectl version --client --short 2>/dev/null || kubectl version --client | head -1)"
+        echo "Helm: $(helm version --short)"
+        echo "Git: $(git --version)"
+    '`);
+
+    // Create workspace directory
+    await ctx.exec(hosts, `pct exec ${bootstrapVmid} -- mkdir -p /opt/terraform/k3s`);
+
+    ctx.log('Phase 2 complete: Infrastructure tools installed.');
+}
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
new file mode 100644
index 0000000..3156dab
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -0,0 +1,128 @@
+/**
+ * Phase 3: K3s Cluster Deployment
+ *
+ * Uses Terraform from bootstrap container to deploy K3s LXCs,
+ * then installs K3s with proper flags for LXC compatibility.
+ */
+
+import type { ExecutionContext } from '../runner.js';
+import {
+    generateTfvars,
+    generateBootScript,
+    generateLxcConfig,
+} from '@mset/provider-k3s-lxc-cluster';
+
+export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox3 = (await ctx.vault.resolve('PROXMOX_HOST_3'))?.value;
+    const proxmox4 = (await ctx.vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    const hosts = [proxmox1, proxmox2];
+    const bootstrapVmid = 100;
+
+    ctx.log('Deploying K3s cluster...');
+
+    // For now, use direct pct commands (simpler than Terraform for initial implementation)
+    // TODO: Switch to Terraform when module is ready
+
+    const k3sNodes = [
+        { vmid: 200, hostname: 'k3s-server-1', host: proxmox2, role: 'server' },
+        { vmid: 201, hostname: 'k3s-agent-1', host: proxmox3!, role: 'agent' },
+        { vmid: 202, hostname: 'k3s-agent-2', host: proxmox4!, role: 'agent' },
+    ];
+
+    // Create K3s LXC containers
+    for (const node of k3sNodes) {
+        if (!node.host) continue;
+
+        ctx.log(`  Creating ${node.hostname} (CT ${node.vmid})...`);
+
+        const nodeHosts = node.host === proxmox2
+            ? hosts
+            : [proxmox1, node.host];
+
+        // Create container with K3s-compatible settings
+        await ctx.exec(nodeHosts, `
+pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz \\
+    --hostname ${node.hostname} \\
+    --cores 4 \\
+    --memory 6144 \\
+    --rootfs local-lvm:20 \\
+    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
+    --nameserver 8.8.8.8 \\
+    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
+    --unprivileged 0 \\
+    --start 1 \\
+    || echo "Container may already exist"
```

</details>

---

### Commit: `91107f9`

**Message**: feat(client-fluent): add diagnosticSnapshot() for system state capture

```
Author: Shadow Runner
Date: Fri Jan 2 23:59:16 2026 -0700

feat(client-fluent): add diagnosticSnapshot() for system state capture

Adds diagnosticSnapshot() method for capturing system state when
debugging failed operations. Useful in catch blocks to preserve
diagnostic information.

API:
  try {
      await deployK3s();
  } catch (e) {
      const snapshot = await chain.diagnosticSnapshot({
          include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
          services: ['k3s', 'containerd'],
      });
      console.log(snapshot.summary);
      throw e;
  }

SnapshotCategory (8 supported):
  - 'dmesg'      - Kernel messages
  - 'journalctl' - Systemd journal
  - 'df'         - Disk usage
  - 'free'       - Memory usage
  - 'ps'         - Process list (sorted by memory)
  - 'network'    - ip addr + ss -tuln
  - 'uptime'     - System uptime and load
  - 'env'        - Environment variables

SnapshotOptions:
  - include?: SnapshotCategory[] - What to capture (default: 5)
  - services?: string[] - Specific services for journalctl
  - logLines?: number - Lines of logs (default: 50)

SnapshotResult:
  - host: string - Where snapshot was taken
  - timestamp: Date - When captured
  - data: Record<category, string> - Raw data by category
  - summary: string - Human-readable combined output

Use cases:
  - Debugging K3s failures with cgroup issues
  - Capturing disk/memory state at failure time
  - Preserving network configuration when SSH fails

Added 5 tests for diagnosticSnapshot functionality.


```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 4ec4f44..ec706fa 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -341,6 +341,29 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * const logs = await mset().ssh('host').logs({ since: '1h' });
      */
     logs(options?: LogsOptions): Promise<LogsResult>;
+
+    /**
+     * Capture a diagnostic snapshot of system state.
+     * 
+     * Collects system information for debugging failed operations.
+     * Useful in catch blocks to capture state when something goes wrong.
+     * 
+     * @param options - Snapshot options
+     * @returns Promise resolving to captured system state
+     * 
+     * @example
+     * try {
+     *     await deployK3s();
+     * } catch (e) {
+     *     const snapshot = await chain.diagnosticSnapshot({
+     *         include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
+     *         services: ['k3s', 'containerd'],
+     *     });
+     *     console.log('Debug info:', snapshot.summary);
+     *     throw e;
+     * }
+     */
+    diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
 }
 
 /**
@@ -377,6 +400,45 @@ export interface LogsResult {
     host: string;
 }
 
+/**
+ * Categories of data to include in diagnostic snapshot
+ */
+export type SnapshotCategory =
+    | 'dmesg'          // Kernel messages
+    | 'journalctl'     // Systemd journal
+    | 'df'             // Disk usage
+    | 'free'           // Memory usage
+    | 'ps'             // Process list
+    | 'network'        // Network stats (ip addr, ss -tuln)
+    | 'uptime'         // System uptime and load
+    | 'env';           // Environment variables
+
+/**
+ * Options for diagnosticSnapshot() - system state capture
+ */
+export interface SnapshotOptions {
+    /** Categories to include (default: ['dmesg', 'journalctl', 'df', 'free', 'ps']) */
+    include?: SnapshotCategory[];
+    /** Specific services for journalctl (overrides default all services) */
+    services?: string[];
+    /** Lines of logs to capture (default: 50) */
+    logLines?: number;
+}
+
+/**
+ * Result from diagnosticSnapshot() - captured system state
+ */
+export interface SnapshotResult {
+    /** Host where snapshot was taken */
+    host: string;
+    /** Timestamp when snapshot was taken */
+    timestamp: Date;
+    /** Captured data by category */
+    data: Partial<Record<SnapshotCategory, string>>;
+    /** Combined human-readable summary */
+    summary: string;
+}
+
 
 /**
  * Options for execScript() - multi-line script execution
@@ -1346,6 +1408,62 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return `"${since}"`;
     }
 
+    /**
+     * Capture a diagnostic snapshot of system state.
+     */
+    async diagnosticSnapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
+        this.recordTrace('diagnosticSnapshot', 'capture', [options]);
+
+        const target = this.steps.length > 0
+            ? this.steps[this.steps.length - 1].target
+            : 'local';
+
+        const categories: SnapshotCategory[] = options.include ||
+            ['dmesg', 'journalctl', 'df', 'free', 'ps'];
+        const logLines = options.logLines ?? 50;
+
+        const data: Partial<Record<SnapshotCategory, string>> = {};
+        const summaryParts: string[] = [];
+
+        // Commands for each category
+        const categoryCommands: Record<SnapshotCategory, string> = {
+            dmesg: `dmesg --color=never | tail -n ${logLines}`,
+            journalctl: options.services && options.services.length > 0
+                ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
+                : `journalctl --no-pager -n ${logLines}`,
+            df: 'df -h',
+            free: 'free -h',
+            ps: 'ps aux --sort=-%mem | head -n 20',
+            network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
+            uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
+            env: 'env | sort',
+        };
+
+        // Capture each category
+        for (const category of categories) {
+            try {
+                const result = await this.exec(categoryCommands[category]);
+                if (result.exitCode === 0) {
+                    data[category] = result.stdout;
+                    summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
+                } else {
+                    data[category] = `[failed: exit ${result.exitCode}]`;
+                    summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
+                }
+            } catch (err) {
+                data[category] = `[error: ${err}]`;
+                summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
+            }
+        }
+
+        return {
+            host: target,
+            timestamp: new Date(),
+            data,
+            summary: summaryParts.join('\n\n'),
+        };
+    }
+
     /**
 
      * Wait for a condition to be met at the current chain position.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 2feb9e8..7729ac7 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -41,6 +41,9 @@ export type {
     SessionOptions,
     LogsOptions,
     LogsResult,
+    SnapshotCategory,
+    SnapshotOptions,
+    SnapshotResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index a4464e4..11b7ff1 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -601,4 +601,48 @@ describe('mset() chain builder', () => {
             expect(result.source).toBe('journalctl');
         });
     });
+
+    describe('diagnosticSnapshot', () => {
+        it('should have diagnosticSnapshot method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.diagnosticSnapshot).toBe('function');
+        });
+
+        it('should have diagnosticSnapshot method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.diagnosticSnapshot).toBe('function');
+        });
+
+        it('should return SnapshotResult structure in mock mode', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot();
+
+            expect(result).toBeDefined();
+            expect(result.host).toBe('host');
+            expect(result.timestamp).toBeInstanceOf(Date);
+            expect(result.data).toBeDefined();
+            expect(typeof result.summary).toBe('string');
+        });
+
+        it('should support custom include categories', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot({ include: ['df', 'free'] });
+
+            expect(result.data).toBeDefined();
+            expect(result.summary).toContain('DF');
+            expect(result.summary).toContain('FREE');
+        });
+
+        it('should capture default categories when none specified', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot();
+
+            // Default categories include dmesg, journalctl, df, free, ps
+            expect(result.summary).toContain('DMESG');
+            expect(result.summary).toContain('JOURNALCTL');
+        });
+    });
 });
```

</details>

---

### Commit: `99d5a06`

**Message**: feat(provider-community-scripts): switch to Alpine Docker adapter approach

```
Author: Shadow Runner
Date: Wed Dec 31 23:46:06 2025 -0700

feat(provider-community-scripts): switch to Alpine Docker adapter approach

Course correction per user feedback - embrace community scripts, don't reinvent.

Changes:
- Renamed buildDockerScriptCommand → buildAlpineDockerCommand
- Changed target from Debian Docker to Alpine Docker:
  - var_os=alpine, var_version=3.22
  - var_unprivileged=1 (Alpine Docker is more secure)
  - Default resources: 1 CPU, 1024MB RAM, 2GB disk
- Fixed stdin response order for Alpine prompts:
  1. Portainer (y/n)
  2. Portainer Agent (y/n) - if no Portainer
  3. Docker Compose (y/n)
  4. TCP Socket (y/n)
- Updated implementation plan with adapter approach

Provider wraps community script, not replaces it.

Part of K3s 0→1 implementation journey.


 .../provider-community-scripts/src/provider.ts     | 70 ++++++++++------------
 1 file changed, 31 insertions(+), 39 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index 874dae3..afb787d 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -26,68 +26,60 @@ import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.j
 /**
  * Build stdin responses for install script prompts based on options.
  * 
- * The install script prompts in order:
- * 1. "Install Docker Compose v2 plugin?" (y/N)
- * 2. "Would you like to add Portainer (UI)?" (y/N)
- * 3a. If Portainer=no: "Install Portainer Agent?" (y/N)
- * 3b. "Expose Docker TCP socket?" (n/l/a)
+ * **Alpine Docker** prompt order (alpine-docker-install.sh):
+ * 1. "Would you like to add Portainer?" (y/N)
+ * 2. If N: "Would you like to add the Portainer Agent?" (y/N)  
+ * 3. "Would you like to add Docker Compose?" (y/N)
+ * 4. "Would you like to expose the Docker TCP socket?" (y/N)
  * 
- * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/docker-install.sh
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/alpine-docker-install.sh
  */
 function buildStdinResponses(options: DockerLxcOptions): string {
     const responses: string[] = [];
 
-    // 1. Docker Compose (default: yes for convenience)
-    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
-
-    // 2. Portainer UI (default: no - most users don't need it)
+    // 1. Portainer UI (default: no)
     responses.push(options.installPortainer ? 'y' : 'n');
 
-    // 3a. Portainer Agent - only prompted if Portainer UI is 'n'
+    // 2. Portainer Agent - only prompted if Portainer UI is 'n'
     if (!options.installPortainer) {
         responses.push(options.installPortainerAgent ? 'y' : 'n');
     }
 
-    // 3b. Docker TCP socket (n=none, l=local, a=all)
-    const socketChoice = options.exposeDockerSocket ?? 'none';
-    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
-    responses.push(socketMap[socketChoice]);
+    // 3. Docker Compose (default: yes for convenience)
+    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
+
+    // 4. Docker TCP socket (y/n, unlike Debian which uses n/l/a)
+    const exposeSocket = options.exposeDockerSocket === 'local' || options.exposeDockerSocket === 'all';
+    responses.push(exposeSocket ? 'y' : 'n');
 
     return responses.join('\n');
 }
 
 /**
- * Build the bash command to run the community Docker script.
- * 
- * The script accepts environment variables for non-interactive mode:
- * - CT_TYPE=1 (privileged)
- * - CTID for container ID
- * - Various settings via env vars
+ * Build the bash command to run the Alpine Docker community script.
  * 
- * Also includes stdin piping for install script prompts.
+ * The provider acts as an adapter to the community script, not a replacement.
+ * Environment variables control the script behavior.
  * 
- * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/docker.sh
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/alpine-docker.sh
  */
-function buildDockerScriptCommand(options: DockerLxcOptions): { command: string; stdin: string } {
+function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string; stdin: string } {
     const envVars: string[] = [
         // Terminal for whiptail (required for container creation)
         'TERM=xterm',
-        // Force non-interactive mode
-        'DEBIAN_FRONTEND=noninteractive',
-        // Container type: 1 = privileged (required for Docker)
-        'CT_TYPE=1',
         // Container ID
         `CTID=${options.vmid}`,
         // Hostname
         `HN=${options.hostname}`,
         // Resources (using var_ prefix as expected by community scripts)
-        `var_cpu=${options.cores ?? 2}`,
-        `var_ram=${options.memory ?? 2048}`,
-        `var_disk=${options.disk?.replace('G', '') ?? '8'}`,
-        `var_os=${options.verbose ? 'debian' : 'debian'}`,
-        `var_version=12`,
-        // Privileged for Docker/K3s
-        `var_unprivileged=0`,
+        `var_cpu=${options.cores ?? 1}`,
+        `var_ram=${options.memory ?? 1024}`,
+        `var_disk=${options.disk?.replace('G', '') ?? '2'}`,
+        // Alpine configuration
+        `var_os=alpine`,
+        `var_version=3.22`,
+        // Alpine Docker uses unprivileged by default (more secure)
+        `var_unprivileged=1`,
         // Storage
         `PCT_STORAGE=${options.storage ?? 'local-lvm'}`,
     ];
@@ -96,8 +88,8 @@ function buildDockerScriptCommand(options: DockerLxcOptions): { command: string;
         envVars.push(`PW=${options.password}`);
     }
 
-    // Build the command
-    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
+    // Alpine Docker community script URL
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
     // Set env vars and run the script
     const envString = envVars.join(' ');
@@ -377,7 +369,7 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
                 }
 
-                const { command, stdin } = buildDockerScriptCommand(options);
+                const { command, stdin } = buildAlpineDockerCommand(options);
 
                 try {
                     await runCommand(command, stdin);
@@ -404,7 +396,7 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Streaming Docker LXC deployment: ${options.hostname}`);
                 }
 
-                const { command, stdin } = buildDockerScriptCommand(options);
+                const { command, stdin } = buildAlpineDockerCommand(options);
 
                 // Use centralized stream executor for audit integration
                 // Spawn with stdin piping for pre-answering prompts
```

</details>

---

### Commit: `9ad7571`

**Message**: feat(provider-community-scripts): add stdin pre-answering for install prompts

```
Author: Shadow Runner
Date: Wed Dec 31 23:07:27 2025 -0700

feat(provider-community-scripts): add stdin pre-answering for install prompts

Enables non-interactive Docker LXC deployment by pre-answering prompts:

Extended DockerLxcOptions with post-install options:
- installDockerCompose?: boolean (default: true)
- installPortainer?: boolean (default: false)
- installPortainerAgent?: boolean (default: false)
- exposeDockerSocket?: 'none' | 'local' | 'all' (default: 'none')

Added buildStdinResponses() to generate prompt answers:
- Answers Docker Compose, Portainer, TCP socket prompts
- Handles conditional Portainer Agent prompt

Updated runCommand helper and both deployment methods:
- runCommand now accepts optional stdin parameter
- Pipes pre-built responses to spawned process

Part of K3s 0→1 implementation journey - Phase 2.5 completion.


 examples/k3s-step3-bootstrap.ts                    |  5 ++
 .../provider-community-scripts/src/provider.ts     | 86 ++++++++++++++++++----
 .../provider-community-scripts/src/types.ts        | 35 +++++++++
 3 files changed, 113 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 322257a..7788ca7 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -30,6 +30,11 @@ const BOOTSTRAP_CONFIG = {
     cores: 2,
     memory: 4096,
     disk: '16G',
+    // Post-install options (pre-answered via stdin)
+    installDockerCompose: true,
+    installPortainer: false,
+    installPortainerAgent: false,
+    exposeDockerSocket: 'none' as const,
 };
 
 const EXECUTE = process.env.EXECUTE === 'true';
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index 72fad64..fcd1b1b 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -21,6 +21,39 @@ import type {
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
 
+/**
+ * Build stdin responses for install script prompts based on options.
+ * 
+ * The install script prompts in order:
+ * 1. "Install Docker Compose v2 plugin?" (y/N)
+ * 2. "Would you like to add Portainer (UI)?" (y/N)
+ * 3a. If Portainer=no: "Install Portainer Agent?" (y/N)
+ * 3b. "Expose Docker TCP socket?" (n/l/a)
+ * 
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/docker-install.sh
+ */
+function buildStdinResponses(options: DockerLxcOptions): string {
+    const responses: string[] = [];
+
+    // 1. Docker Compose (default: yes for convenience)
+    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
+
+    // 2. Portainer UI (default: no - most users don't need it)
+    responses.push(options.installPortainer ? 'y' : 'n');
+
+    // 3a. Portainer Agent - only prompted if Portainer UI is 'n'
+    if (!options.installPortainer) {
+        responses.push(options.installPortainerAgent ? 'y' : 'n');
+    }
+
+    // 3b. Docker TCP socket (n=none, l=local, a=all)
+    const socketChoice = options.exposeDockerSocket ?? 'none';
+    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
+    responses.push(socketMap[socketChoice]);
+
+    return responses.join('\n');
+}
+
 /**
  * Build the bash command to run the community Docker script.
  * 
@@ -29,10 +62,14 @@ import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.j
  * - CTID for container ID
  * - Various settings via env vars
  * 
+ * Also includes stdin piping for install script prompts.
+ * 
  * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/docker.sh
  */
-function buildDockerScriptCommand(options: DockerLxcOptions): string {
+function buildDockerScriptCommand(options: DockerLxcOptions): { command: string; stdin: string } {
     const envVars: string[] = [
+        // Terminal for whiptail (required for container creation)
+        'TERM=xterm',
         // Force non-interactive mode
         'DEBIAN_FRONTEND=noninteractive',
         // Container type: 1 = privileged (required for Docker)
@@ -41,10 +78,14 @@ function buildDockerScriptCommand(options: DockerLxcOptions): string {
         `CTID=${options.vmid}`,
         // Hostname
         `HN=${options.hostname}`,
-        // Resources
-        `CORE_COUNT=${options.cores ?? 2}`,
-        `RAM_SIZE=${options.memory ?? 2048}`,
-        `DISK_SIZE=${options.disk ?? '8'}`,
+        // Resources (using var_ prefix as expected by community scripts)
+        `var_cpu=${options.cores ?? 2}`,
+        `var_ram=${options.memory ?? 2048}`,
+        `var_disk=${options.disk?.replace('G', '') ?? '8'}`,
+        `var_os=${options.verbose ? 'debian' : 'debian'}`,
+        `var_version=12`,
+        // Privileged for Docker/K3s
+        `var_unprivileged=0`,
         // Storage
         `PCT_STORAGE=${options.storage ?? 'local-lvm'}`,
     ];
@@ -54,12 +95,16 @@ function buildDockerScriptCommand(options: DockerLxcOptions): string {
     }
 
     // Build the command
-    // The community script URL
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
 
     // Set env vars and run the script
     const envString = envVars.join(' ');
-    return `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    const command = `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    // Build stdin responses for install prompts
+    const stdin = buildStdinResponses(options);
+
+    return { command, stdin };
 }
 
 /**
@@ -112,9 +157,9 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
         },
     }))
     .withReal((ctx, config) => {
-        // Helper to run commands on the Proxmox host
+        // Helper to run commands on the Proxmox host with optional stdin
         // In real implementation, this would SSH to the Proxmox host
-        const runCommand = async (command: string): Promise<{ stdout: string; stderr: string }> => {
+        const runCommand = async (command: string, stdin?: string): Promise<{ stdout: string; stderr: string }> => {
             // For now, execute locally (assumes running on Proxmox host)
             // TODO: Integrate with SSH provider for remote execution
             return new Promise((resolve, reject) => {
@@ -132,6 +177,12 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     }
                 });
                 proc.on('error', reject);
+
+                // Pipe stdin if provided (for pre-answering prompts)
+                if (stdin) {
+                    proc.stdin.write(stdin);
+                    proc.stdin.end();
+                }
             });
         };
 
@@ -141,10 +192,10 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
                 }
 
-                const command = buildDockerScriptCommand(options);
+                const { command, stdin } = buildDockerScriptCommand(options);
 
                 try {
-                    await runCommand(command);
+                    await runCommand(command, stdin);
 
                     // Get the container IP after deployment
                     const ip = await getContainerIpFromPct(options.vmid, runCommand);
@@ -168,11 +219,20 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Streaming Docker LXC deployment: ${options.hostname}`);
                 }
 
-                const command = buildDockerScriptCommand(options);
+                const { command, stdin } = buildDockerScriptCommand(options);
 
                 // Use centralized stream executor for audit integration
+                // Spawn with stdin piping for pre-answering prompts
                 const stream = createStreamExecutor({
-                    spawn: () => spawn('bash', ['-c', command]),
+                    spawn: () => {
+                        const proc = spawn('bash', ['-c', command]);
+                        // Pre-answer prompts via stdin
+                        if (stdin) {
+                            proc.stdin.write(stdin);
+                            proc.stdin.end();
+                        }
+                        return proc;
+                    },
                     audit: {
                         contextId: `community-scripts:${config.proxmoxHost}`,
                         command,
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index cc7f646..be93563 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -12,6 +12,8 @@
  * - CT_TYPE=1 (privileged)
  * - PCT_OPTIONS for resource configuration
  * - SSH_KEY for key injection
+ * 
+ * Post-install options are passed via stdin pre-answering to the install script.
  */
 export interface DockerLxcOptions {
     /** Container VMID (must be unique on the Proxmox host) */
@@ -43,6 +45,39 @@ export interface DockerLxcOptions {
 
     /** Skip confirmation prompts (for automation) */
     unattended?: boolean;
+
+    // =========================================================================
+    // Post-Installation Options (passed via stdin pre-answering)
+    // =========================================================================
+
+    /**
+     * Install Docker Compose v2 plugin.
+     * @default true
+     */
+    installDockerCompose?: boolean;
+
+    /**
+     * Install Portainer web UI for Docker management.
+     * If true, installs Portainer CE on port 9443.
+     * @default false
+     */
+    installPortainer?: boolean;
+
+    /**
+     * Install Portainer Agent for remote management.
+     * Only used if installPortainer is false.
+     * @default false
+     */
+    installPortainerAgent?: boolean;
+
+    /**
+     * Expose Docker TCP socket for remote access.
+     * - 'none': No TCP socket (default, most secure)
+     * - 'local': Expose on 127.0.0.1:2375 only
+     * - 'all': Expose on 0.0.0.0:2375 (insecure!)
+     * @default 'none'
+     */
+    exposeDockerSocket?: 'none' | 'local' | 'all';
 }
 
 /**
```

</details>

---

### Commit: `f3f3bed`

**Message**: docs: enhance package READMEs with streaming execution patterns

```
Author: Shadow Runner
Date: Wed Dec 31 15:52:29 2025 -0700

docs: enhance package READMEs with streaming execution patterns

Boy scout principle applied to all execStream-impacted packages:

@mset/executor:
- Add Streaming Execution section with IStreamingExecutor
- Document StreamChunk, StreamingExecutorOptions
- Add when-to-use comparison table
- Update API Reference with streaming exports

@mset/provider-shell:
- Add execStream() method to ShellAPI interface
- Document ShellStreamChunk type
- Add streaming callbacks to ShellExecOptions
- Update Table of Contents

@mset/provider-ssh:
- Add execStream() to SshConnection interface
- Document SshStreamChunk type
- Add streaming callbacks to SshExecOptions
- Add streaming examples

@mset/client-fluent:
- Add execStream() and ExecOptions documentation
- Document ChainStreamChunk with host tracking
- Add callback pattern examples
- Update Table of Contents


 packages/client/client-fluent/README.md     | 64 ++++++++++++++++++++++++-
 packages/core/executor/README.md            | 72 +++++++++++++++++++++++++++++
 packages/providers/provider-shell/README.md | 46 ++++++++++++++++--
 packages/providers/provider-ssh/README.md   | 32 ++++++++++++-
 4 files changed, 206 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index b69f693..c6962ab 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -14,6 +14,8 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
 - [LXC Containers](#lxc-containers)
 - [Docker Containers](#docker-containers)
 - [Command Execution](#command-execution)
+  - [exec (buffered)](#exectable)
+  - [execStream (streaming)](#execstream-real-time-output)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -309,7 +311,18 @@ After `.docker()`, you can:
 Execute commands at the current chain position:
 
 ```typescript
-.exec(command: string): ExecThenable
+.exec(command: string, options?: ExecOptions): ExecThenable
+.execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk>
+```
+
+### ExecOptions
+
+```typescript
+interface ExecOptions {
+    onStdout?: (data: string) => void;  // Streaming callback
+    onStderr?: (data: string) => void;  // Streaming callback
+    onExit?: (code: number) => void;    // Exit callback
+}
 ```
 
 ### ExecThenable
@@ -329,6 +342,50 @@ const result = await mset()
     .exec('pm2 restart all');
 ```
 
+### execStream (Real-time Output)
+
+For long-running commands, use `execStream()` for real-time output:
+
+```typescript
+// AsyncGenerator pattern
+for await (const chunk of mset().execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
+}
+
+// With chain
+for await (const chunk of mset().vault().ssh('server').execStream('make build')) {
+    if (chunk.type === 'stdout') console.log(chunk.data);
+}
+```
+
+### ChainStreamChunk
+
+```typescript
+interface ChainStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;       // For stdout/stderr
+    code?: number;       // For exit
+    timestamp: Date;     // When received
+    host: string;        // Target host
+}
+```
+
+### Callback Pattern
+
+Use callbacks for fire-and-forget streaming:
+
+```typescript
+await mset()
+    .ssh('server')
+    .exec('npm install', {
+        onStdout: (data) => console.log(data),
+        onStderr: (data) => console.error(data),
+        onExit: (code) => console.log('Done:', code),
+    });
+```
+
 ### Examples
 
 ```typescript
@@ -355,6 +412,11 @@ const result = await mset()
 if (result.exitCode !== 0) {
     console.log('Config file missing');
 }
+
+// Long build with streaming
+for await (const chunk of mset().ssh('build').execStream('make all')) {
+    if (chunk.type === 'stdout') console.log(chunk.data);
+}
 ```
 
 ---
diff --git a/packages/core/executor/README.md b/packages/core/executor/README.md
index 5a641b7..63ad199 100644
--- a/packages/core/executor/README.md
+++ b/packages/core/executor/README.md
@@ -9,6 +9,7 @@ The executor package provides the command execution layer for MSET. It supports
 - [Mental Model](#mental-model)
 - [Quick Start](#quick-start)
 - [Execution Modes](#execution-modes)
+- [Streaming Execution](#streaming-execution)
 - [IExecutor Interface](#iexecutor-interface)
 - [Handler Registry](#handler-registry)
 - [SSH Key Management](#ssh-key-management)
@@ -103,6 +104,67 @@ const executor = selectExecutor(grants);
 
 ---
 
+## Streaming Execution
+
+For long-running commands, use streaming to get real-time output instead of waiting for completion.
+
+### IStreamingExecutor
+
+```typescript
+import { realStreamingExecutor, type StreamChunk } from '@mset/executor';
+
+// AsyncGenerator pattern
+for await (const chunk of realStreamingExecutor.executeStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Done:', chunk.code);
+}
+
+// Callback pattern
+for await (const chunk of realStreamingExecutor.executeStream('make build', {
+    onStdout: (data) => console.log(data),
+    onStderr: (data) => console.error(data),
+    onExit: (code) => console.log('Exit:', code),
+})) {
+    // Chunks are still yielded, callbacks are bonus
+}
+```
+
+### StreamChunk Interface
+
+```typescript
+interface StreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;      // For stdout/stderr
+    code?: number;      // For exit (the exit code)
+    timestamp: Date;    // When chunk was received
+}
+```
+
+### StreamingExecutorOptions
+
+```typescript
+interface StreamingExecutorOptions {
+    cwd?: string;                         // Working directory
+    env?: Record<string, string>;         // Environment variables
+    timeoutMs?: number;                   // Command timeout
+    onStdout?: (data: string) => void;   // Callback for stdout
+    onStderr?: (data: string) => void;   // Callback for stderr
+    onExit?: (code: number) => void;     // Callback for exit
+}
+```
+
+### When to Use Streaming
+
+| Scenario | Buffered `execute()` | Streaming `executeStream()` |
+|----------|----------------------|----------------------------|
+| Quick commands (< 1s) | ✅ Preferred | Overkill |
+| Long builds | ❌ No feedback | ✅ Real-time progress |
+| AI agent output | ❌ Blocks until done | ✅ Token-by-token |
+| Package upgrades | ❌ User waits blindly | ✅ See what's happening |
+
+---
+
 ## IExecutor Interface
 
 ```typescript
@@ -612,6 +674,16 @@ import { sshKeyManager } from '@mset/executor';
 | `TraceExecutor` | Class for custom instances |
 | `DryRunExecutor` | Class for custom instances |
 
+### Streaming
+
+| Export | Description |
+|--------|-------------|
+| `realStreamingExecutor` | Singleton for streaming execution |
+| `RealStreamingExecutor` | Class for custom instances |
+| `StreamChunk` | Output chunk type |
+| `IStreamingExecutor` | Streaming interface |
+| `StreamingExecutorOptions` | Options with callbacks |
+
 ### Registry
 
 | Export | Description |
diff --git a/packages/providers/provider-shell/README.md b/packages/providers/provider-shell/README.md
index a370493..ef7e083 100644
--- a/packages/providers/provider-shell/README.md
+++ b/packages/providers/provider-shell/README.md
@@ -10,6 +10,8 @@ The Shell provider delivers **local command execution** with structured results,
 - [Quick Start](#quick-start)
 - [ShellAPI Interface](#shellapi-interface)
 - [Command Execution](#command-execution)
+  - [exec (buffered)](#exec)
+  - [execStream (streaming)](#execstream)
 - [Environment & Utilities](#environment--utilities)
 - [Mock Implementation](#mock-implementation)
 - [Module Augmentation](#module-augmentation)
@@ -57,6 +59,7 @@ console.log(result.exitCode);  // 0
 ```typescript
 interface ShellAPI {
     exec(command: string, options?: ShellExecOptions): Promise<ShellExecResult>;
+    execStream(command: string, options?: ShellExecOptions): AsyncGenerator<ShellStreamChunk>;
     which(command: string): Promise<string | null>;
     cwd(): string;
     env(key: string): string | undefined;
@@ -69,7 +72,7 @@ interface ShellAPI {
 
 ### exec
 
-Execute a shell command:
+Execute a shell command (buffered):
 
 ```typescript
 // Basic
@@ -89,16 +92,38 @@ const result = await shell.exec('sleep 60', { timeoutMs: 5000 });
 // Capture stderr separately
 const result = await shell.exec('npm run build', { captureStderr: true });
 console.log(result.stderr);
+
+// With streaming callbacks
+await shell.exec('npm install', {
+    onStdout: (data) => console.log(data),
+    onStderr: (data) => console.error(data),
+    onExit: (code) => console.log('Done:', code),
+});
+```
+
+### execStream
+
+Execute with real-time streaming output:
+
+```typescript
+for await (const chunk of shell.execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
+}
 ```
 
 ### ShellExecOptions
 
 ```typescript
 interface ShellExecOptions {
-    cwd?: string;                   // Working directory
-    env?: Record<string, string>;   // Environment variables
-    timeoutMs?: number;             // Timeout in milliseconds
-    captureStderr?: boolean;        // Capture stderr separately
+    cwd?: string;                         // Working directory
+    env?: Record<string, string>;         // Environment variables
+    timeoutMs?: number;                   // Timeout in milliseconds
+    captureStderr?: boolean;              // Capture stderr separately
+    onStdout?: (data: string) => void;   // Streaming callback
+    onStderr?: (data: string) => void;   // Streaming callback
+    onExit?: (code: number) => void;     // Exit callback
 }
 ```
 
@@ -114,6 +139,17 @@ interface ShellExecResult {
 }
 ```
 
+### ShellStreamChunk
+
+```typescript
+interface ShellStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;       // For stdout/stderr
+    code?: number;       // For exit
+    timestamp: Date;     // When received
+}
+```
+
 ---
 
 ## Environment & Utilities
diff --git a/packages/providers/provider-ssh/README.md b/packages/providers/provider-ssh/README.md
index e8a8282..50f136a 100644
--- a/packages/providers/provider-ssh/README.md
+++ b/packages/providers/provider-ssh/README.md
@@ -140,6 +140,7 @@ interface SshConnection<G extends Grant> {
     readonly context: IContext<G>;   // Spawned context (for multi-hop)
     
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
+    execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk>;
     close(): Promise<void>;
 }
 ```
@@ -148,8 +149,11 @@ interface SshConnection<G extends Grant> {
 
 ```typescript
 interface SshExecOptions {
-    timeoutMs?: number;       // Command timeout
-    captureStderr?: boolean;  // Capture stderr separately
+    timeoutMs?: number;                  // Command timeout
+    captureStderr?: boolean;             // Capture stderr separately
+    onStdout?: (data: string) => void;  // Streaming callback
+    onStderr?: (data: string) => void;  // Streaming callback
+    onExit?: (code: number) => void;    // Exit callback
 }
 ```
 
@@ -166,6 +170,17 @@ interface SshExecResult {
 }
 ```
 
+### SshStreamChunk
+
+```typescript
+interface SshStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;       // For stdout/stderr
+    code?: number;       // For exit
+    timestamp: Date;     // When received
+}
+```
+
 ### Examples
 
 ```typescript
@@ -191,6 +206,19 @@ const result = await connection.exec('test -f /app/config.json');
 if (result.exitCode !== 0) {
     console.log('Config file missing');
 }
+
+// Streaming execution - real-time output
+for await (const chunk of connection.execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Done:', chunk.code);
+}
+
+// Callbacks pattern
+await connection.exec('make build', {
+    onStdout: (data) => console.log(data),
+    onExit: (code) => console.log('Build finished with:', code),
+});
 ```
 
 ---
```

</details>

---

### Commit: `eeca166`

**Message**: test(pipeline): add integration tests for PipelineExtension auto-capture

```
Author: Shadow Runner
Date: Wed Dec 31 14:26:33 2025 -0700

test(pipeline): add integration tests for PipelineExtension auto-capture

Phase 6 of StateGrant Auditing implementation:
- Add 10 integration tests for Observer hooks
- Test auto-capture of grant assertions, spawns, secrets
- Test explicit state API with dependency tracking
- Document copy-on-spawn semantics (child inherits + diverges)
- Update implementation journey with Phase 6 learnings

All 84 test tasks pass (21 tests in @mset/pipeline).


 .../implementation-journey-stategrant-auditing.md  |  44 +++++
 .../pipeline/tests/extension-integration.test.ts   | 194 +++++++++++++++++++++
 2 files changed, 238 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index c0e076e..c6f91c2 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -907,6 +907,50 @@ By explicitly marking archaeology docs as historical and linking to canonical so
 
 ---
 
+## Phase 6: Integration Tests for Auto-Capture (2025-12-31)
+
+Phase 6 added integration tests verifying that `PipelineExtension` correctly captures events via `Observer` hooks when integrated with a real context.
+
+### Test Coverage Added
+
+| Test Suite | Tests | Description |
+|------------|-------|-------------|
+| auto-capture via Observer | 3 | Grant assertions, spawn events, multiple grants |
+| explicit state API with context | 2 | Manual state setting, dependency tracking |
+| child context inheritance | 2 | State inheritance, copy-on-spawn semantics |
+| audit trace export | 2 | Structure validation, timestamp inclusion |
+| zero-burden pattern | 1 | Automatic capture without provider changes |
+
+### Key Discovery: Copy-on-Spawn Semantics
+
+During testing, we discovered that child pipelines **diverge** from parent pipelines on spawn:
+
+```typescript
+// Parent sets state
+pipeline.set('tailscale:device-ip', '100.64.0.1', 'Parent');
+
+// Child inherits state but has separate event log
+const childExtension = extension.createChildExtension();
+childExtension.getPipeline().set('ssh:session', {...}, 'Child');
+
+// Parent: 1 event, Child: 2 events (inherited + own)
+```
+
+This is the **correct design** for audit trails — each context branch maintains its own history while inheriting the initial state snapshot.
+
+### Files Changed
+
+- `packages/core/pipeline/tests/extension-integration.test.ts` — 10 new integration tests
+
+### Verification
+
+```bash
+pnpm test  # 84 tasks successful (21 tests in @mset/pipeline)
+```
+
+---
+
 *This implementation journey was completed 2025-12-31.*
 *Phase 4 (StateRegistry augmentation) added 2025-12-31.*
 *Phase 5 (Clean break audit) added 2025-12-31.*
+*Phase 6 (Integration tests) added 2025-12-31.*
diff --git a/packages/core/pipeline/tests/extension-integration.test.ts b/packages/core/pipeline/tests/extension-integration.test.ts
new file mode 100644
index 0000000..d76dddb
--- /dev/null
+++ b/packages/core/pipeline/tests/extension-integration.test.ts
@@ -0,0 +1,194 @@
+/**
+ * PipelineExtension Integration Tests
+ * 
+ * These tests verify that PipelineExtension correctly captures events
+ * when integrated with a real context via Observer hooks.
+ */
+
+import { describe, it, expect, beforeEach } from 'vitest';
+import { createContext } from '@mset/context';
+import { capGrant, secGrant } from '@mset/grants';
+import { PipelineExtension, createPipelineExtension } from '../src/extension.js';
+
+describe('PipelineExtension Integration', () => {
+    let extension: PipelineExtension;
+
+    beforeEach(() => {
+        extension = createPipelineExtension();
+    });
+
+    describe('auto-capture via Observer', () => {
+        it('should capture grant assertions', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+
+            const trace = extension.exportTrace();
+            const grantEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:grant:')
+            );
+
+            expect(grantEvents.length).toBe(1);
+            expect((grantEvents[0] as any).source).toBe('assertGrant');
+        });
+
+        it('should capture spawn events', () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            const child = ctx.spawn({ add: [secGrant('TEST_KEY')] });
+
+            const trace = extension.exportTrace();
+            const spawnEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:spawn:')
+            );
+
+            expect(spawnEvents.length).toBe(1);
+            expect((spawnEvents[0] as any).value.childId).toBe(child.id);
+        });
+
+        it('should capture multiple grant assertions', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+            await ctx.assertGrant(secGrant('API_KEY'));
+
+            const trace = extension.exportTrace();
+            const grantEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:grant:')
+            );
+
+            expect(grantEvents.length).toBe(2);
+        });
+    });
+
+    describe('explicit state API with context', () => {
+        it('should allow explicit state setting via getPipeline', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            // Simulate provider setting state
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');
+
+            const trace = extension.exportTrace();
+            const stateEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key === 'tailscale:device-ip'
+            );
+
+            expect(stateEvents.length).toBe(1);
+            expect((stateEvents[0] as any).value).toBe('100.64.0.1');
+            expect((stateEvents[0] as any).source).toBe('TailscaleProvider');
+        });
+
+        it('should track dependencies between providers', () => {
+            const pipeline = extension.getPipeline();
+
+            // Provider A sets a value
+            const p1 = pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');
+
+            // Provider B reads and sets another value
+            p1.get('tailscale:device-ip' as any, 'SshProvider');
+            p1.set('ssh:connected-host' as any, 'prod-web-1' as any, 'SshProvider');
+
+            const trace = extension.exportTrace();
+
+            // SshProvider depends on TailscaleProvider
+            expect(trace.dependencies['SshProvider']).toContain('TailscaleProvider');
+        });
+    });
+
+    describe('child context inheritance', () => {
+        it('should create child extension with inherited state', () => {
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');
+
+            const childExtension = extension.createChildExtension();
+            const childPipeline = childExtension.getPipeline();
+
+            expect(childPipeline.has('tailscale:device-ip' as any)).toBe(true);
+        });
+
+        it('child and parent maintain separate event logs after spawn', () => {
+            // Design: pipelines diverge on spawn - child copies parent state
+            // but subsequent events go to separate logs. This is correct for
+            // audit trails (each context branch has its own history).
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');
+
+            const childExtension = extension.createChildExtension();
+            const childPipeline = childExtension.getPipeline();
+            childPipeline.set('ssh:session' as any, { connected: true } as any, 'Child');
+
+            // Parent has 1 event (its own set)
+            const parentTrace = extension.exportTrace();
+            expect(parentTrace.events.length).toBe(1);
+
+            // Child has 2 events (inherited + its own set)
+            const childTrace = childExtension.exportTrace();
+            expect(childTrace.events.length).toBe(2);
+        });
+    });
+
+    describe('audit trace export', () => {
+        it('should produce valid AuditTrace structure', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+            ctx.spawn({ add: [secGrant('KEY')] });
+
+            const trace = extension.exportTrace();
+
+            // Structure checks
+            expect(trace).toHaveProperty('events');
+            expect(trace).toHaveProperty('dependencies');
+            expect(trace).toHaveProperty('summary');
+            expect(Array.isArray(trace.events)).toBe(true);
+            expect(typeof trace.dependencies).toBe('object');
+            expect(trace.summary).toHaveProperty('totalEvents');
+            expect(trace.summary).toHaveProperty('uniqueKeys');
+        });
+
+        it('should include timestamps on all events', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+
+            const trace = extension.exportTrace();
+            expect(trace.events.length).toBeGreaterThan(0);
+
+            for (const event of trace.events) {
+                expect(event.timestamp).toBeInstanceOf(Date);
+            }
+        });
+    });
+
+    describe('zero-burden pattern', () => {
+        it('should capture events without explicit provider changes', async () => {
+            // This test verifies the "zero burden" pattern - providers don't need
+            // to change their code to get baseline audit capture
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            // Standard context operations
+            await ctx.assertGrant(capGrant('execute'));
+            await ctx.assertGrant(secGrant('API_KEY'));
+            const child = ctx.spawn({ add: [] });
+
+            const trace = extension.exportTrace();
+
+            // All operations should be captured automatically
+            expect(trace.events.length).toBeGreaterThanOrEqual(3);
+            expect(trace.summary.producers).toContain('assertGrant');
+            expect(trace.summary.producers).toContain('spawn');
+        });
+    });
+});
```

</details>

---

### Commit: `b6563b2`

**Message**: docs(contrib): move implementation journey to @mset/contrib package

```
Author: Shadow Runner
Date: Wed Dec 31 13:14:47 2025 -0700

docs(contrib): move implementation journey to @mset/contrib package

Moved from docs/contributing/ to packages/contrib/contrib/docs/

This keeps the case study documentation co-located with the contrib
package it relates to, making it discoverable for provider authors.


 .../contrib/contrib/docs}/implementation-journey-stategrant-auditing.md   | 0
 1 file changed, 0 insertions(+), 0 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/contributing/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
similarity index 100%
rename from docs/contributing/implementation-journey-stategrant-auditing.md
rename to packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
```

</details>

---

### Commit: `9da45cd`

**Message**: docs: update package READMEs for pipeline consistency

```
Author: Shadow Runner
Date: Wed Dec 31 13:04:24 2025 -0700

docs: update package READMEs for pipeline consistency

Updated 5 core package READMEs to reference @mset/pipeline:

@mset/core/README.md:
- Added pipeline exports to Quick Start example
- Added Enterprise Features section with pipeline usage

@mset/audit/README.md:
- Added note about complementary @mset/pipeline system
- Runtime logging vs compile-time state tracking

@mset/context/README.md:
- Added PipelineExtension to Built-in Extensions section
- Shows auto-capture via Observer hooks

@mset/contrib/README.md:
- Added Enterprise Integration section with ToC entry
- Provider guidance for optional state auditing
- When to integrate decision table
- Link to full provider integration guide

@mset/client/README.md:
- Added pipeline to setupDefaults() table
- Added pipeline exports to Layer 2 imports
- Added Pipeline Auditing subsection in Audit section
- Link to enterprise documentation


 packages/client/client/README.md   | 22 ++++++++++++++
 packages/contrib/contrib/README.md | 59 ++++++++++++++++++++++++++++++++++++++
 packages/core/audit/README.md      |  6 ++++
 packages/core/context/README.md    | 22 ++++++++++++++
 packages/core/core/README.md       | 38 ++++++++++++++++++++++++
 5 files changed, 147 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client/README.md b/packages/client/client/README.md
index 57bd014..ef9cfc7 100644
--- a/packages/client/client/README.md
+++ b/packages/client/client/README.md
@@ -103,6 +103,7 @@ setupDefaults();
 | **topology** | Resolves spawn requests via topology graph lookup |
 | **secrets** | Resolves secrets via configured providers |
 | **prod-guard** | Blocks dangerous operations in production |
+| **pipeline** | Compile-time state tracking for enterprise audit |
 
 **When to use:**
 - Application start (main entry point)
@@ -181,6 +182,10 @@ import {
     type AuditEntry, type AuditAction, type AuditTrail,
     AuditCollector, globalAudit, AuditVisitor, createAuditVisitor,
     
+    // Pipeline (enterprise audit - compile-time state tracking)
+    type StateKey, type StateValue, type StateEvent, type AuditTrace,
+    AuditedPipeline, createPipeline, PipelineExtension, createPipelineExtension,
+    
     // Provider building (from @mset/contrib)
     type ProviderDefinition, type MockFactory, type RealFactory,
     defineProvider, ProviderBuilder,
@@ -510,6 +515,23 @@ const json = audit.export(entries);
 // -> JSON string for SIEM integration
 ```
 
+### Pipeline Auditing (Enterprise)
+
+For compile-time state dependency tracking and compliance:
+
+```typescript
+import { createContext, PipelineExtension } from '@mset/client';
+
+const ctx = createContext()
+    .extend(new PipelineExtension());
+
+// All operations captured automatically via visitor hooks
+// Export audit trace for compliance
+const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
+```
+
+> **Full Documentation**: See [Enterprise Pipeline Guide](../../../docs/enterprise/pipeline/README.md) for SOC2/HIPAA mappings and dependency graphs.
+
 ---
 
 ## Error Handling
diff --git a/packages/contrib/contrib/README.md b/packages/contrib/contrib/README.md
index 6e1e5e5..ae1a664 100644
--- a/packages/contrib/contrib/README.md
+++ b/packages/contrib/contrib/README.md
@@ -16,6 +16,7 @@ The contrib package is your **single import** for building MSET providers. It co
 - [Building a Complete Provider](#building-a-complete-provider)
 - [Testing Your Provider](#testing-your-provider)
 - [Publishing Guidelines](#publishing-guidelines)
+- [Enterprise Integration](#enterprise-integration)
 - [Patterns](#patterns)
 - [Pitfalls & Footguns](#pitfalls--footguns)
 
@@ -692,6 +693,64 @@ export const NomadProvider = defineProvider('nomad')
 
 ---
 
+## Enterprise Integration
+
+For enterprise deployments with compliance and audit requirements, providers can optionally participate in state auditing.
+
+### Pipeline Auditing (Optional)
+
+If your provider produces state that other providers consume (IPs, tokens, session IDs), you can capture this for audit trails:
+
+```typescript
+import { defineProvider, type PipelineExtension } from '@mset/contrib';
+
+export const MyProvider = defineProvider('my')
+    .requires(capGrant('execute'))
+    .withAutoMock()
+    .withReal((ctx) => {
+        // Get pipeline extension (optional - may not be present)
+        const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+        
+        return {
+            connect: async (): Promise<string> => {
+                const ip = await resolveIp();
+                
+                // Capture for enterprise audit (no-op if extension not present)
+                pipeline?.set('my:resolved-ip', ip, 'MyProvider');
+                
+                return ip;
+            },
+        };
+    })
+    .build();
+```
+
+### StateRegistry Declaration
+
+Declare your state keys for type safety:
+
+```typescript
+declare module '@mset/types' {
+    interface StateRegistry {
+        'my:resolved-ip': string;
+        'my:session-token': string;
+    }
+}
+```
+
+### When to Integrate
+
+| Scenario | Integrate? |
+|----------|------------|
+| Provider produces values other providers consume | ✅ Yes |
+| Provider has compliance requirements | ✅ Yes |
+| Provider is a simple utility | ❌ No |
+| Provider only consumes, doesn't produce | ❌ No |
+
+> **Full Guide**: See [Provider Integration Guide](../../../docs/enterprise/pipeline/provider-integration.md) for patterns, testing, and best practices.
+
+---
+
 ## Patterns
 
 ### Pattern 1: Provider with Configuration
diff --git a/packages/core/audit/README.md b/packages/core/audit/README.md
index 2d43306..4652d74 100644
--- a/packages/core/audit/README.md
+++ b/packages/core/audit/README.md
@@ -32,6 +32,12 @@ For enterprise adoption, audit is not optional—it's **mandatory**:
 | **Access Control Proof** | Record every grant assertion and secret access |
 | **Debugging** | Trace context lineage and operation flow |
 
+> **Related**: For compile-time state dependency tracking with phantom types, see also [@mset/pipeline](../pipeline/README.md). The two systems complement each other:
+> - **@mset/audit**: Runtime event logging (what happened)
+> - **@mset/pipeline**: Compile-time state flow (what's possible)
+>
+> See the [Enterprise Pipeline Documentation](../../../docs/enterprise/pipeline/README.md) for compliance mappings and integration patterns.
+
 ---
 
 ## Mental Model
diff --git a/packages/core/context/README.md b/packages/core/context/README.md
index 13e5a7e..a6eb3f5 100644
--- a/packages/core/context/README.md
+++ b/packages/core/context/README.md
@@ -343,6 +343,28 @@ const prod = await ctx.spawn('prod');
 // prod.topology = ['jump', 'prod']
 ```
 
+### PipelineExtension (Enterprise)
+
+Provides compile-time state dependency tracking with audit trails:
+
+```typescript
+import { PipelineExtension } from '@mset/pipeline';
+
+const ctx = createContext()
+    .extend(new PipelineExtension());
+
+// Auto-capture events via Observer hooks
+// - Provider attachments (onUse)
+// - Secret resolutions (onSecretResolve)
+// - Grant assertions (onAssertGrant)
+
+// Export audit trace
+const ext = ctx.getExtension<PipelineExtension>('pipeline');
+const trace = ext?.exportTrace();
+```
+
+See [@mset/pipeline](../pipeline/README.md) and [Enterprise Documentation](../../../docs/enterprise/pipeline/README.md) for details.
+
 ---
 
 ## Branded Types
diff --git a/packages/core/core/README.md b/packages/core/core/README.md
index 57a6c09..d1cf3d9 100644
--- a/packages/core/core/README.md
+++ b/packages/core/core/README.md
@@ -42,6 +42,12 @@ import {
     type AuditEvents,
     type NodeTypes,
 
+    // Pipeline (enterprise audit)
+    AuditedPipeline,
+    PipelineExtension,
+    type StateKey,
+    type AuditTrace,
+
     // Errors
     AgentDiagnosticError,
 } from '@mset/core';
@@ -87,6 +93,38 @@ export class MyAuditVisitor implements Observer {
 
 ---
 
+## Enterprise Features
+
+### Pipeline Auditing
+
+For enterprise deployments requiring compliance and audit trails:
+
+```typescript
+import { 
+    AuditedPipeline, 
+    createPipeline,
+    PipelineExtension,
+    type AuditTrace 
+} from '@mset/core';
+
+// Compile-time state tracking
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+
+// Type-safe get (compile error if key not set)
+const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+
+// Export for compliance
+const trace: AuditTrace = pipeline.exportTrace();
+```
+
+See [Enterprise Pipeline Documentation](../../../docs/enterprise/pipeline/README.md) for:
+- SOC 2, HIPAA, PCI-DSS compliance mappings
+- Dependency graph generation
+- Provider integration guide
+
+---
+
 ## Package Hierarchy
 
 ```
```

</details>

---

### Commit: `2aabd9b`

**Message**: feat(pipeline): add @mset/pipeline package - Phase 1 implementation

```
Author: Shadow Runner
Date: Wed Dec 31 12:46:15 2025 -0700

feat(pipeline): add @mset/pipeline package - Phase 1 implementation

AuditedPipeline<A> with phantom type tracking for compile-time safety:
- set() expands Available type parameter
- get() requires key in Available (compile error otherwise)
- Automatic dependency graph generation
- JSON export for compliance

PipelineExtension with auto-capture:
- Implements Observer for automatic event capture
- Zero burden on providers for baseline audit
- Opt-in explicit API for custom state

Files:
- src/state-registry.ts: Module augmentation for StateRegistry
- src/state-events.ts: VALUE_SET/VALUE_READ/TRANSFORMATION events
- src/audited-pipeline.ts: Core class with phantom types
- src/extension.ts: Auto-wiring extension
- tests/audited-pipeline.test.ts: 12 test cases


 packages/core/pipeline/README.md                   |  76 ++++++++
 packages/core/pipeline/package.json                |  35 ++++
 packages/core/pipeline/src/audited-pipeline.ts     | 200 +++++++++++++++++++++
 packages/core/pipeline/src/extension.ts            | 174 ++++++++++++++++++
 packages/core/pipeline/src/index.ts                |  54 ++++++
 packages/core/pipeline/src/state-events.ts         |  62 +++++++
 packages/core/pipeline/src/state-registry.ts       |  40 +++++
 .../core/pipeline/tests/audited-pipeline.test.ts   | 131 ++++++++++++++
 packages/core/pipeline/tsconfig.json               |  15 ++
 packages/core/pipeline/tsup.config.ts              |   9 +
 10 files changed, 796 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/pipeline/README.md b/packages/core/pipeline/README.md
new file mode 100644
index 0000000..4f60d90
--- /dev/null
+++ b/packages/core/pipeline/README.md
@@ -0,0 +1,76 @@
+# @mset/pipeline
+
+> Compile-time state dependency tracking with audit trails
+
+This package provides the `AuditedPipeline<A>` class for tracking state dependencies at compile time, enabling enterprise audit requirements and developer safety.
+
+## Quick Start
+
+```typescript
+import { createPipeline and PipelineExtension } from '@mset/pipeline';
+
+// Create a pipeline
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+
+// Type-safe get (compile error if key not set)
+const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+
+// Export audit trace
+const trace = pipeline.exportTrace();
+console.log(trace.dependencies);
+// { SshProvider: ['TailscaleProvider'] }
+```
+
+## Zero-Burden Auto-Capture
+
+When used as a context extension, events are captured automatically:
+
+```typescript
+import { createContext } from '@mset/context';
+import { PipelineExtension } from '@mset/pipeline';
+
+const ctx = createContext()
+    .extend(new PipelineExtension());
+
+// All these are captured automatically:
+const ssh = SshProvider.attach(ctx);      // Provider usage captured
+await ctx.getSecret('SSH_KEY');           // Secret resolution captured
+await ctx.assertGrant(capGrant('execute')); // Grant assertion captured
+```
+
+## Opt-In Custom State
+
+Providers can explicitly track custom state:
+
+```typescript
+// 1. Declare state keys
+declare module '@mset/types' {
+    interface StateRegistry {
+        'tailscale:device-ip': string;
+    }
+}
+
+// 2. Set state in provider
+const ext = ctx.getExtension<PipelineExtension>('pipeline');
+ext?.getPipeline().set('tailscale:device-ip', ip, 'TailscaleProvider');
+```
+
+## API Reference
+
+| Export | Purpose |
+|--------|---------|
+| `AuditedPipeline<A>` | Core class with phantom type tracking |
+| `createPipeline()` | Factory for empty pipeline |
+| `PipelineExtension` | Context extension with auto-capture |
+| `createPipelineExtension()` | Factory for extension |
+| `StateKey` | Union of all registered state keys |
+| `StateValue<K>` | Value type for a specific key |
+| `AuditTrace` | Export format for compliance |
+
+## Enterprise Value
+
+- **Compile-time safety**: Can't read unset values
+- **Dependency graphs**: Auto-generated from read/write
+- **Audit trails**: JSON export for compliance
+- **SOC2/HIPAA**: Evidence capture for regulated environments
diff --git a/packages/core/pipeline/package.json b/packages/core/pipeline/package.json
new file mode 100644
index 0000000..d131665
--- /dev/null
+++ b/packages/core/pipeline/package.json
@@ -0,0 +1,35 @@
+{
+    "name": "@mset/pipeline",
+    "version": "0.1.0",
+    "description": "Compile-time state dependency tracking with audit trails",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": "./dist/index.js"
+    },
+    "scripts": {
+        "build": "tsup",
+        "test": "vitest run",
+        "test:watch": "vitest"
+    },
+    "dependencies": {
+        "@mset/types": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/audit": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.0.0",
+        "typescript": "^5.3.0",
+        "vitest": "^1.0.0"
+    },
+    "keywords": [
+        "mset",
+        "audit",
+        "pipeline",
+        "state-tracking",
+        "enterprise"
+    ],
+    "license": "MIT"
+}
\ No newline at end of file
diff --git a/packages/core/pipeline/src/audited-pipeline.ts b/packages/core/pipeline/src/audited-pipeline.ts
new file mode 100644
index 0000000..9f50625
--- /dev/null
+++ b/packages/core/pipeline/src/audited-pipeline.ts
@@ -0,0 +1,200 @@
+/**
+ * AuditedPipeline - Compile-time state dependency tracking
+ * 
+ * This is the core class that provides phantom type tracking for state.
+ * The `Available` type parameter tracks which keys have been set,
+ * enabling compile-time verification of state dependencies.
+ * 
+ * @example
+ * ```typescript
+ * const pipeline = new AuditedPipeline()
+ *     .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+ * 
+ * // Type-safe: can only get keys that have been set
+ * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+ * 
+ * // Type error: 'ssh:session' not in Available
+ * const session = pipeline.get('ssh:session', 'Consumer'); // ❌ Compile error
+ * ```
+ */
+
+import type { StateKey, StateValue } from './state-registry.js';
+import type { StateEvent, ValueSetEvent, ValueReadEvent, AuditTrace } from './state-events.js';
+
+/**
+ * AuditedPipeline tracks state with phantom types AND event sourcing.
+ * 
+ * - `set()` returns new pipeline with key added to Available
+ * - `get()` requires key to be in Available (compile-time check)
+ * - All operations are logged for audit trail
+ * 
+ * @template Available Union of state keys that have been set
+ */
+export class AuditedPipeline<Available extends StateKey = never> {
+    private readonly events: StateEvent[] = [];
+    private readonly values: Map<string, unknown> = new Map();
+    private readonly setters: Map<string, string> = new Map();
+
+    /**
+     * Create a new pipeline, optionally inheriting state from parent.
+     */
+    constructor(parent?: AuditedPipeline<any>) {
+        if (parent) {
+            this.events = [...parent.events];
+            this.values = new Map(parent.values);
+            this.setters = new Map(parent.setters);
+        }
+    }
+
+    /**
+     * Set a state value. Expands the Available type parameter.
+     * 
+     * @param key The state key (must be in StateRegistry)
+     * @param value The value to set (type-checked against StateRegistry)
+     * @param source The name of the component setting this value
+     * @returns New pipeline with key added to Available
+     * 
+     * @example
+     * const p2 = pipeline.set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+     */
+    set<K extends StateKey>(
+        key: K,
+        value: StateValue<K>,
+        source: string
+    ): AuditedPipeline<Available | K> {
+        const event: ValueSetEvent = {
+            type: 'VALUE_SET',
+            key: key as string,
+            value,
+            source,
+            timestamp: new Date(),
+        };
+
+        this.events.push(event);
+        this.values.set(key as string, value);
+        this.setters.set(key as string, source);
+
+        // Return self with expanded type (immutability is at type level)
+        return this as unknown as AuditedPipeline<Available | K>;
+    }
+
+    /**
+     * Get a state value. Only callable if key is in Available.
+     * 
+     * @param key The state key (must have been set previously)
+     * @param consumer The name of the component reading this value
+     * @returns The value (type-safe based on StateRegistry)
+     * 
+     * @example
+     * // Only works if 'tailscale:device-ip' was set earlier
+     * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+     */
+    get<K extends Available & StateKey>(
+        key: K,
+        consumer: string
+    ): StateValue<K> {
+        const event: ValueReadEvent = {
+            type: 'VALUE_READ',
+            key: key as string,
+            consumer,
+            timestamp: new Date(),
+        };
+
+        this.events.push(event);
+
+        return this.values.get(key as string) as StateValue<K>;
+    }
+
+    /**
+     * Check if a key has been set (runtime check).
+     * Use this for optional dependencies.
+     */
+    has(key: StateKey): boolean {
+        return this.values.has(key as string);
+    }
+
+    /**
+     * Get all events (for audit/debugging).
+     */
+    getEvents(): readonly StateEvent[] {
+        return this.events;
+    }
+
+    /**
+     * Build the dependency graph from read/write patterns.
+     * 
+     * @returns Map of consumer -> producers
+     */
+    private buildDependencyGraph(): Record<string, readonly string[]> {
+        const graph: Record<string, string[]> = {};
+
+        for (const event of this.events) {
+            if (event.type === 'VALUE_READ') {
+                const producer = this.setters.get(event.key);
+                if (producer) {
+                    graph[event.consumer] = graph[event.consumer] || [];
+                    if (!graph[event.consumer].includes(producer)) {
+                        graph[event.consumer].push(producer);
+                    }
+                }
+            }
+        }
+
+        return graph;
+    }
+
+    /**
+     * Export the full audit trace for compliance.
+     * 
+     * @returns AuditTrace with events, dependencies, and summary
+     */
+    exportTrace(): AuditTrace {
+        const dependencies = this.buildDependencyGraph();
+
+        const producers = new Set<string>();
+        const consumers = new Set<string>();
+        const uniqueKeys = new Set<string>();
+
+        for (const event of this.events) {
+            if (event.type === 'VALUE_SET') {
+                producers.add(event.source);
+                uniqueKeys.add(event.key);
+            } else if (event.type === 'VALUE_READ') {
+                consumers.add(event.consumer);
+                uniqueKeys.add(event.key);
+            }
+        }
+
+        return {
+            events: [...this.events],
+            dependencies,
+            summary: {
+                totalEvents: this.events.length,
+                uniqueKeys: uniqueKeys.size,
+                producers: [...producers],
+                consumers: [...consumers],
+            },
+        };
+    }
+
+    /**
+     * Export to JSON (for serialization).
+     */
+    toJSON(): object {
+        const trace = this.exportTrace();
+        return {
+            ...trace,
+            events: trace.events.map(e => ({
+                ...e,
+                timestamp: e.timestamp.toISOString(),
+            })),
+        };
+    }
+}
+
+/**
+ * Create a new empty pipeline.
+ */
+export function createPipeline(): AuditedPipeline<never> {
+    return new AuditedPipeline();
+}
diff --git a/packages/core/pipeline/src/extension.ts b/packages/core/pipeline/src/extension.ts
new file mode 100644
index 0000000..7cf72cb
--- /dev/null
+++ b/packages/core/pipeline/src/extension.ts
@@ -0,0 +1,174 @@
+/**
+ * PipelineExtension - Auto-wiring for audit pipeline
+ * 
+ * This extension implements the Auto-Wired Hybrid pattern:
+ * - Automatically captures events via existing Observer hooks
+ * - Provides opt-in explicit state API for custom state
+ * - Zero burden on provider authors for baseline audit
+ * 
+ * @example
+ * // Auto-wired in @mset/client factory
+ * const ctx = createContext()
+ *     .extend(new PipelineExtension());
+ * 
+ * // Providers work unchanged - events captured automatically
+ * const ssh = SshProvider.attach(ctx);  // Captured!
+ * await ctx.getSecret('SSH_KEY');       // Captured!
+ * 
+ * // Opt-in for custom state
+ * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+ * pipeline?.set('custom:state', value, 'MyProvider');
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IContext, IContextExtension, Observer, SpawnOptions } from '@mset/context';
+import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
+import type { StateKey, StateValue } from './state-registry.js';
+import type { AuditTrace } from './state-events.js';
+
+/**
+ * PipelineExtension provides automatic event capture and explicit state API.
+ */
+export class PipelineExtension implements IContextExtension, Observer {
+    readonly name = 'pipeline';
+
+    private pipeline: AuditedPipeline<any>;
+    private contextId = '';
+
+    constructor(parentPipeline?: AuditedPipeline<any>) {
+        this.pipeline = parentPipeline
+            ? new AuditedPipeline(parentPipeline)
+            : createPipeline();
+    }
+
+    // =========================================================================
+    // IContextExtension Implementation
+    // =========================================================================
+
+    /**
+     * Called when spawn() is invoked with options.
+     * Create child extension with inherited pipeline.
+     */
+    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
+        // Don't intercept spawn - just allow it
+        return Promise.resolve(null);
+    }
+
+    /**
+     * Called when getSecret() is invoked.
+     * Capture secret resolution as evidence.
+     */
+    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null> {
+        // Don't intercept - just pass through
+        // The Observer hook will capture this
+        return Promise.resolve(null);
+    }
+
+    /**
+     * Called before a provider is attached.
+     * Capture provider attachment.
+     */
+    beforeUse?(providerName: string, ctx: IContext<Grant>): void {
+        // Captured via onUse visitor hook
+    }
+
+    // =========================================================================
+    // Observer Implementation (Auto-Capture)
+    // =========================================================================
+
+    /**
+     * Capture grant assertions.
+     */
+    onAssertGrant(contextId: string, grant: Grant): void {
+        this.contextId = contextId;
+        // Record as a transformation: grant -> authorized
+        this.pipeline.set(
+            `_internal:grant:${JSON.stringify(grant)}` as any,
+            true as any,
+            'assertGrant'
+        );
+    }
+
+    /**
+     * Capture spawns for lineage tracking.
+     */
+    onSpawn(parentId: string, childId: string): void {
+        this.pipeline.set(
+            `_internal:spawn:${childId}` as any,
+            { parentId, childId } as any,
+            'spawn'
+        );
+    }
+
+    /**
+     * Capture provider usage.
+     */
+    onUse(contextId: string, providerName: string): void {
+        this.contextId = contextId;
+        this.pipeline.set(
+            `_internal:provider:${providerName}` as any,
+            { contextId, timestamp: new Date() } as any,
+            providerName
+        );
+    }
+
+    /**
+     * Capture context closure.
+     */
+    onClose(contextId: string): void {
+        this.pipeline.set(
+            `_internal:close:${contextId}` as any,
+            { timestamp: new Date() } as any,
+            'close'
+        );
+    }
+
+    /**
+     * Capture secret resolution.
+     */
+    onSecretResolve(contextId: string, key: string): void {
+        this.contextId = contextId;
+        this.pipeline.set(
+            `_internal:secret:${key}` as any,
+            { resolved: true, timestamp: new Date() } as any,
+            'SecretsExtension'
+        );
+    }
+
+    // =========================================================================
+    // Explicit State API (Opt-In)
+    // =========================================================================
+
+    /**
+     * Get the pipeline for explicit state operations.
+     * 
+     * @example
+     * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+     * pipeline?.set('tailscale:device-ip', ip, 'TailscaleProvider');
+     */
+    getPipeline<A extends StateKey = never>(): AuditedPipeline<A> {
+        return this.pipeline as AuditedPipeline<A>;
+    }
+
+    /**
+     * Export the audit trace.
+     */
+    exportTrace(): AuditTrace {
+        return this.pipeline.exportTrace();
+    }
+
+    /**
+     * Create an extension for a child context.
+     * Inherits the pipeline state.
+     */
+    createChildExtension(): PipelineExtension {
```

</details>

---

### Commit: `715d1d2`

**Message**: docs(client): add comprehensive README for client and client-fluent packages

```
Author: Shadow Runner
Date: Tue Dec 30 20:41:49 2025 -0700

docs(client): add comprehensive README for client and client-fluent packages

Create exceptional documentation for the primary user entry points:

@mset/client (batteries-included):
- Why This Package: single import for everything
- setupDefaults(): topology, secrets, prod-guard extensions
- Package Layers 0-4: primitives through ergonomics
- mset() Fluent API introduction
- Execution modes: real, mock, trace, dryrun
- Context and grants
- Working with secrets
- Audit and compliance
- Error handling with AgentDiagnosticError
- Patterns: CLI tools, multi-host, nested containers, testing
- Pitfalls: setupDefaults, vault loading, await targets

@mset/client-fluent (scripting DX):
- Why Fluent: scripting-like experience
- mset() entry point with MsetOptions
- Chain Builders: Proxied Thenable pattern
- SSH/LXC/Docker connection methods
- Command execution with ExecThenable
- Secrets and Vault integration
- Execution modes and promotion
- Trace recording and unwrap() code generation
- Custom UnwrapHandler registration
- Patterns: multi-hop, error handling, parallel, pipeline
- Pitfalls: vault order, await targets, mock vs trace


 packages/client/client-fluent/README.md | 752 +++++++++++++++++++++++++++++++
 packages/client/client/README.md        | 766 ++++++++++++++++++++++++++++++++
 2 files changed, 1518 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
new file mode 100644
index 0000000..b69f693
--- /dev/null
+++ b/packages/client/client-fluent/README.md
@@ -0,0 +1,752 @@
+# @mset/client-fluent
+
+> **Scripting-like developer experience for infrastructure automation**
+
+The client-fluent package provides the `mset()` **fluent API** — a scripting-like syntax for building infrastructure automation chains. It uses the **Proxied Thenable** pattern to enable true async chaining while maintaining excellent developer ergonomics.
+
+## Table of Contents
+
+- [Why Fluent?](#why-fluent)
+- [Quick Start](#quick-start)
+- [The mset() Entry Point](#the-mset-entry-point)
+- [Chain Builders](#chain-builders)
+- [SSH Connections](#ssh-connections)
+- [LXC Containers](#lxc-containers)
+- [Docker Containers](#docker-containers)
+- [Command Execution](#command-execution)
+- [Secrets and Vault](#secrets-and-vault)
+- [Execution Modes](#execution-modes)
+- [Trace and unwrap()](#trace-and-unwrap)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why Fluent?
+
+The fluent API provides a **scripting-like experience** that feels natural:
+
+```typescript
+// Traditional approach (verbose)
+const vault = new VaultSecretProvider({ projectRoot: '.' });
+const sshKey = await vault.resolve('SSH_KEY');
+const executor = realExecutor();
+const result = await executor.execute('uptime', {
+    topologyPath: {
+        hops: [
+            { node: 'gateway', method: 'ssh', params: { host: 'gateway', user: 'root', keySecret: 'SSH_KEY' } },
+            { node: '100', method: 'lxc', params: { container: '100', runtime: 'proxmox' } },
+        ],
+    },
+});
+
+// Fluent approach (natural)
+const result = await mset()
+    .vault()
+    .ssh('gateway', { keySecret: 'SSH_KEY' })
+    .pct(100)
+    .exec('uptime');
+```
+
+**Key Benefits:**
+| Benefit | Description |
+|---------|-------------|
+| **Readable** | Reads like a shell script |
+| **Chainable** | Each method returns a builder |
+| **Type-safe** | Full TypeScript support |
+| **Traceable** | Enable `trace: true` to record operations |
+| **Learnable** | `unwrap()` generates explicit code |
+
+---
+
+## Quick Start
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Basic SSH command
+const result = await mset()
+    .vault()
+    .ssh('my-server', { keySecret: 'SSH_KEY' })
+    .exec('whoami');
+
+console.log(result.stdout);  // "root"
+```
+
+---
+
+## The mset() Entry Point
+
+The `mset()` function creates a root chain builder:
+
+```typescript
+import { mset } from '@mset/client-fluent';
+```
+
+### Signature
+
+```typescript
+function mset(options?: MsetOptions): RootChainBuilder
+```
+
+### MsetOptions
+
+```typescript
+interface MsetOptions {
+    /** Enable mock mode (don't execute commands) */
+    mock?: boolean;
+    
+    /** Enable trace recording for unwrap() */
+    trace?: boolean;
+    
+    /** Path to vault file (default: secrets.enc.json) */
+    vaultPath?: string;
+    
+    /** Project root for vault resolution */
+    projectRoot?: string;
+}
+```
+
+### Examples
+
+```typescript
+// Default options
+mset()
+
+// Mock mode for testing
+mset({ mock: true })
+
+// With tracing for code generation
+mset({ trace: true })
+
+// Custom vault location
+mset({ vaultPath: 'config/secrets.enc.json', projectRoot: '/app' })
+```
+
+---
+
+## Chain Builders
+
+The fluent API uses typed chain builders that narrow based on your path:
+
+```
+mset()                      → RootChainBuilder
+    .vault()                → VaultChainBuilder
+        .ssh('host')        → SshChainBuilder
+            .pct(100)       → LxcChainBuilder
+                .docker(x)  → DockerChainBuilder
+```
+
+### The Proxied Thenable Pattern
+
+Each builder is both a **Promise** and a **chainable object**:
+
+```typescript
+// Await the builder (returns ChainContext)
+const context = await mset().vault().ssh('host');
+// context: { chain: [...], mock: false, secretKeys: [...] }
+
+// Or continue chaining and await exec (returns ChainExecResult)
+const result = await mset().vault().ssh('host').exec('uptime');
+// result: { stdout: '...', stderr: '', exitCode: 0, ... }
+```
+
+### ChainContext (awaiting builder)
+
+```typescript
+interface ChainContext {
+    chain: ChainStep[];           // Steps built so far
+    mock: boolean;                // Whether in mock mode
+    secretKeys: string[];         // Loaded secret names
+    trace?: MsetTraceRecord[];    // Trace records (if enabled)
+}
+```
+
+### ChainExecResult (awaiting exec)
+
+```typescript
+interface ChainExecResult {
+    stdout: string;               // Command output
+    stderr: string;               // Error output
+    exitCode: number;             // Exit code (0 = success)
+    chain: ChainStep[];           // Steps executed
+    host: string;                 // Target host
+    trace?: MsetTraceRecord[];    // Trace records (if enabled)
+}
+```
+
+---
+
+## SSH Connections
+
+Connect to remote hosts via SSH:
+
+```typescript
+.ssh(host: string, options?: SshOptions): SshChainBuilder
+```
+
+### SshOptions
+
+```typescript
+interface SshOptions {
+    user?: string;           // SSH user (default: 'root')
+    keySecret?: string;      // Secret name for SSH key
+    mode?: ExecutionMode;    // Override execution mode
+}
+```
+
+### Examples
+
+```typescript
+// Basic SSH (root user)
+.ssh('my-server')
+
+// Custom user
+.ssh('my-server', { user: 'deploy' })
+
+// With key from vault
+.ssh('my-server', { user: 'deploy', keySecret: 'DEPLOY_KEY' })
+
+// Override execution mode
+.ssh('staging', { mode: 'trace' })
+```
+
+### After SSH
+
+After `.ssh()`, you can:
+
+| Method | Description |
+|--------|-------------|
+| `.pct(vmid)` | Enter LXC container |
+| `.docker(name)` | Enter Docker container |
+| `.exec(cmd)` | Execute command |
+| `.promoteToReal()` | Switch to real mode |
+| `.promoteToMock()` | Switch to mock mode |
+
+---
+
+## LXC Containers
+
+Enter Proxmox LXC containers via `pct exec`:
+
+```typescript
+.pct(vmid: number, options?: LxcOptions): LxcChainBuilder
+```
+
+### LxcOptions
+
+```typescript
+interface LxcOptions {
+    mode?: ExecutionMode;    // Override execution mode
+}
+```
+
+### Examples
+
+```typescript
+// Enter LXC container 100
+.ssh('server-1').pct(100)
+
+// With mode override
+.ssh('server-1').pct(100, { mode: 'trace' })
+```
+
+### After LXC
+
+After `.pct()`, you can:
+
+| Method | Description |
+|--------|-------------|
+| `.docker(name)` | Enter Docker container inside LXC |
+| `.exec(cmd)` | Execute command |
+| `.promoteToReal()` | Switch to real mode |
+
+---
+
+## Docker Containers
+
+Enter Docker containers via `docker exec`:
+
+```typescript
+.docker(container: string, options?: DockerOptions): DockerChainBuilder
+```
+
+### DockerOptions
+
+```typescript
+interface DockerOptions {
+    runtime?: 'docker' | 'podman';  // Container runtime (default: 'docker')
+    mode?: ExecutionMode;            // Override execution mode
+}
+```
+
+### Examples
+
+```typescript
+// Enter Docker container
+.ssh('host').docker('my-app')
+
+// Use Podman instead
+.ssh('host').docker('my-app', { runtime: 'podman' })
+
+// Docker inside LXC
+.ssh('proxmox').pct(100).docker('caddy')
+```
+
+### After Docker
+
+After `.docker()`, you can:
+
+| Method | Description |
+|--------|-------------|
+| `.exec(cmd)` | Execute command |
+| `.promoteToReal()` | Switch to real mode |
+
+---
+
+## Command Execution
+
+Execute commands at the current chain position:
+
+```typescript
+.exec(command: string): ExecThenable
+```
+
+### ExecThenable
+
+The return value is both a **Promise** and supports chaining for multiple commands:
+
+```typescript
+// Single command
+const result = await mset().ssh('host').exec('uptime');
+
+// Multiple commands (chained)
+const result = await mset()
+    .ssh('host')
+    .exec('cd /app')
+    .exec('git pull')
+    .exec('npm install')
+    .exec('pm2 restart all');
+```
+
+### Examples
+
+```typescript
+// Simple command
+const result = await mset()
+    .vault()
+    .ssh('server', { keySecret: 'SSH_KEY' })
+    .exec('hostname');
+
+console.log(result.stdout);     // "my-server"
+console.log(result.exitCode);   // 0
+
+// Command with output
+const result = await mset()
+    .vault()
+    .ssh('server', { keySecret: 'SSH_KEY' })
+    .exec('cat /etc/os-release');
+
+// Command that might fail
+const result = await mset()
+    .ssh('server')
+    .exec('test -f /app/config.json');
+
+if (result.exitCode !== 0) {
+    console.log('Config file missing');
+}
+```
+
+---
+
+## Secrets and Vault
+
+### Loading Secrets
+
+Use `.vault()` to load secrets from an encrypted file:
+
+```typescript
+.vault(vaultPath?: string): VaultChainBuilder
+```
+
+```typescript
+// Default: secrets.enc.json
+mset().vault()
+
+// Custom path
+mset().vault('config/secrets.enc.json')
+
+// Or via options
+mset({ vaultPath: 'config/secrets.enc.json' }).vault()
+```
+
+### Using Secrets
+
+Secrets are used via the `keySecret` option:
+
+```typescript
+mset()
+    .vault()
+    .ssh('server', { keySecret: 'MY_SSH_KEY' })  // Uses MY_SSH_KEY from vault
+    .exec('whoami');
+```
+
+### Direct Secret Access
+
+```typescript
+const builder = mset().vault();
+const apiKey = await builder.getSecret('API_KEY');
+console.log(apiKey);  // The secret value
+```
+
+---
+
+## Execution Modes
+
+### Setting Mode at Entry
+
+```typescript
+// Mock mode (nothing executes)
+mset({ mock: true })
+
+// Real mode (default)
+mset({ mock: false })
+```
+
+### Per-Step Mode Override
+
+```typescript
+.ssh('staging', { mode: 'trace' })   // Override to trace
+.pct(100, { mode: 'mock' })          // Override to mock
+.docker('app', { mode: 'real' })     // Override to real
+```
+
+### Mode Promotion
+
+Change mode for all subsequent steps:
+
+```typescript
+// Start mock, promote to real
+mset({ mock: true })
+    .vault()
+    .ssh('staging')
+    .promoteToReal()     // From here on: real execution
+    .exec('deploy.sh')
+
+// Demote back to mock
+mset()
+    .vault()
+    .ssh('prod')
+    .promoteToMock()     // Safety: switch to mock before risky ops
+    .exec('rm -rf /')    // Safe! (won't execute)
+```
+
+### Available Modes
+
+| Mode | Behavior |
+|------|----------|
+| `real` | Execute commands on infrastructure |
+| `mock` | Return simulated results |
+| `trace` | Log operations, don't execute |
+| `dryrun` | Validate commands, don't execute |
+| `inherit` | Inherit from parent step |
+
+---
+
+## Trace and unwrap()
+
+### Enabling Trace
+
+Record all operations for code generation:
+
+```typescript
+const result = await mset({ trace: true })
+    .vault()
+    .ssh('server', { keySecret: 'SSH_KEY' })
+    .exec('uptime');
+
+console.log(result.trace);
+// [
+//   { operation: 'vault.load', providerName: 'vault', method: 'load', args: ['secrets.enc.json'], timestamp: ... },
+//   { operation: 'ssh.connect', providerName: 'ssh', method: 'connect', args: ['server', {...}], timestamp: ... },
+//   { operation: 'exec', providerName: 'executor', method: 'exec', args: ['uptime'], timestamp: ... },
+// ]
+```
+
+### MsetTraceRecord
+
+```typescript
+interface MsetTraceRecord {
+    operation: string;       // Full operation name
+    providerName: string;    // Provider/component name
+    method: string;          // Method called
+    args: unknown[];         // Arguments passed
+    timestamp: number;       // When recorded
+}
+```
+
+### unwrap() - Generate Explicit Code
+
+Convert a trace into explicit TypeScript code:
+
+```typescript
+import { mset, unwrap } from '@mset/client-fluent';
+
```

</details>

---

### Commit: `8878d20`

**Message**: docs(architecture): fix outdated package references in package-reference.md

```
Author: Shadow Runner
Date: Tue Dec 30 18:44:14 2025 -0700

docs(architecture): fix outdated package references in package-reference.md

- Remove non-existent @mset/exec-{ssh,real,mock,trace} packages from layer diagram
- Consolidate executor documentation into single @mset/executor section
- Add @mset/contrib and @mset/contrib-core to Layer 2 (Tooling)
- Update generated date to 2025-12-30

The actual package structure is:
- @mset/executor: exports realExecutor, mockExecutor, traceExecutor, dryRunExecutor
- @mset/executor/ssh: exports ChainStep types and sshKeyManager


 docs/architecture/package-reference.md | 24 +++++++-----------------
 1 file changed, 7 insertions(+), 17 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/package-reference.md b/docs/architecture/package-reference.md
index d26fc8b..007cfb5 100644
--- a/docs/architecture/package-reference.md
+++ b/docs/architecture/package-reference.md
@@ -6,8 +6,8 @@
 
 ```
 Layer 0: Primitives     → @mset/grants, @mset/context, @mset/executor
-Layer 1: Execution      → @mset/exec-{ssh,real,mock,trace}
-Layer 2: Infrastructure → @mset/topology, @mset/secrets, @mset/spawn
+Layer 1: Infrastructure → @mset/topology, @mset/secrets
+Layer 2: Tooling        → @mset/spawn, @mset/contrib, @mset/contrib-core
 Layer 3: Providers      → @mset/provider-{ssh,shell,docker-compose,...}
 Layer 4: Experience     → @mset/client, @mset/client-fluent
 ```
@@ -31,20 +31,10 @@ Layer 4: Experience     → @mset/client, @mset/client-fluent
 ### @mset/executor
 ```typescript
 // Types: IExecutor, ExecutorResult, ExecutorOptions
-// Registry: registerExecutor(), selectExecutor()
-// Middleware: composeMiddleware(), pipeMiddleware()
-```
-
-### @mset/exec-ssh
-```typescript
-// Types: ChainStep = SshStep | LxcStep | DockerStep
-// SshKeyManager: withKeys(), withKeysResolver(), buildChainCommand()
-```
-
-### @mset/exec-real
-```typescript
-// RealExecutor: Handles topologyPath with ssh/lxc/docker/tailscale/local methods
-// Middleware: withTopology(), withProdCommands()
+// Executors: realExecutor, mockExecutor, traceExecutor, dryRunExecutor
+// SSH Types: ChainStep, SshStep, LxcStep, DockerStep
+// SSH Manager: sshKeyManager, ISshKeyManager, withKeys(), buildChainCommand()
+// Handlers: handlerRegistry, registerHandler()
 ```
 
 ### @mset/secrets
@@ -120,4 +110,4 @@ const api = ctx.use(MyProvider);
 
 ---
 
-*Generated: 2025-12-28*
+*Updated: 2025-12-30*
```

</details>

---

### Commit: `c16b4f8`

**Message**: refactor: move contrib packages to own directory

```
Author: Shadow Runner
Date: Tue Dec 30 18:33:12 2025 -0700

refactor: move contrib packages to own directory

Move @mset/contrib and @mset/contrib-core from packages/providers/
to their own packages/contrib/ directory for better organization.

Changes:
- Create packages/contrib/ directory
- Move contrib and contrib-core packages
- Add packages/contrib/* to pnpm-workspace.yaml

Package names and APIs unchanged - only file location changed.

Build: 42 packages | Tests: 82 passing


 .../{providers => contrib}/contrib-core/README.md  |   0
 .../contrib-core/package.json                      |   0
 .../contrib-core/src/index.ts                      |   0
 .../contrib-core/tsconfig.json                     |   0
 packages/{providers => contrib}/contrib/README.md  |   0
 .../{providers => contrib}/contrib/package.json    |   0
 .../contrib/src/authorize.ts                       |   0
 .../contrib/src/auto-mock.ts                       |   0
 .../contrib/src/define-provider.ts                 |   0
 .../{providers => contrib}/contrib/src/index.ts    |   0
 .../contrib/tests/auto-mock.test.ts                |   0
 .../contrib/tests/provider-builder.test.ts         |   0
 .../{providers => contrib}/contrib/tsconfig.json   |   0
 .../contrib/vitest.config.ts                       |   0
 pnpm-lock.yaml                                     | 158 ++++++++++-----------
 pnpm-workspace.yaml                                |   1 +
 16 files changed, 80 insertions(+), 79 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/contrib-core/README.md b/packages/contrib/contrib-core/README.md
similarity index 100%
rename from packages/providers/contrib-core/README.md
rename to packages/contrib/contrib-core/README.md
diff --git a/packages/providers/contrib-core/package.json b/packages/contrib/contrib-core/package.json
similarity index 100%
rename from packages/providers/contrib-core/package.json
rename to packages/contrib/contrib-core/package.json
diff --git a/packages/providers/contrib-core/src/index.ts b/packages/contrib/contrib-core/src/index.ts
similarity index 100%
rename from packages/providers/contrib-core/src/index.ts
rename to packages/contrib/contrib-core/src/index.ts
diff --git a/packages/providers/contrib-core/tsconfig.json b/packages/contrib/contrib-core/tsconfig.json
similarity index 100%
rename from packages/providers/contrib-core/tsconfig.json
rename to packages/contrib/contrib-core/tsconfig.json
diff --git a/packages/providers/contrib/README.md b/packages/contrib/contrib/README.md
similarity index 100%
rename from packages/providers/contrib/README.md
rename to packages/contrib/contrib/README.md
diff --git a/packages/providers/contrib/package.json b/packages/contrib/contrib/package.json
similarity index 100%
rename from packages/providers/contrib/package.json
rename to packages/contrib/contrib/package.json
diff --git a/packages/providers/contrib/src/authorize.ts b/packages/contrib/contrib/src/authorize.ts
similarity index 100%
rename from packages/providers/contrib/src/authorize.ts
rename to packages/contrib/contrib/src/authorize.ts
diff --git a/packages/providers/contrib/src/auto-mock.ts b/packages/contrib/contrib/src/auto-mock.ts
similarity index 100%
rename from packages/providers/contrib/src/auto-mock.ts
rename to packages/contrib/contrib/src/auto-mock.ts
diff --git a/packages/providers/contrib/src/define-provider.ts b/packages/contrib/contrib/src/define-provider.ts
similarity index 100%
rename from packages/providers/contrib/src/define-provider.ts
rename to packages/contrib/contrib/src/define-provider.ts
diff --git a/packages/providers/contrib/src/index.ts b/packages/contrib/contrib/src/index.ts
similarity index 100%
rename from packages/providers/contrib/src/index.ts
rename to packages/contrib/contrib/src/index.ts
diff --git a/packages/providers/contrib/tests/auto-mock.test.ts b/packages/contrib/contrib/tests/auto-mock.test.ts
similarity index 100%
rename from packages/providers/contrib/tests/auto-mock.test.ts
rename to packages/contrib/contrib/tests/auto-mock.test.ts
diff --git a/packages/providers/contrib/tests/provider-builder.test.ts b/packages/contrib/contrib/tests/provider-builder.test.ts
similarity index 100%
rename from packages/providers/contrib/tests/provider-builder.test.ts
rename to packages/contrib/contrib/tests/provider-builder.test.ts
diff --git a/packages/providers/contrib/tsconfig.json b/packages/contrib/contrib/tsconfig.json
similarity index 100%
rename from packages/providers/contrib/tsconfig.json
rename to packages/contrib/contrib/tsconfig.json
diff --git a/packages/providers/contrib/vitest.config.ts b/packages/contrib/contrib/vitest.config.ts
similarity index 100%
rename from packages/providers/contrib/vitest.config.ts
rename to packages/contrib/contrib/vitest.config.ts
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index ef094f3..177003d 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -16,7 +16,7 @@ importers:
         version: link:packages/core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:packages/providers/contrib
+        version: link:packages/contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:packages/core/grants
@@ -110,7 +110,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../../providers/contrib
+        version: link:../../contrib/contrib
       '@mset/executor':
         specifier: workspace:*
         version: link:../../core/executor
@@ -218,6 +218,65 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
+  packages/contrib/contrib:
+    dependencies:
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../../core/context
+      '@mset/executor':
+        specifier: workspace:*
+        version: link:../../core/executor
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../../core/grants
+      '@mset/provider-core':
+        specifier: workspace:*
+        version: link:../../core/provider-core
+      '@mset/types':
+        specifier: workspace:*
+        version: link:../../core/types
+    devDependencies:
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+
+  packages/contrib/contrib-core:
+    dependencies:
+      '@mset/audit':
+        specifier: workspace:*
+        version: link:../../core/audit
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../../core/context
+      '@mset/executor':
+        specifier: workspace:*
+        version: link:../../core/executor
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../../core/grants
+      '@mset/secrets':
+        specifier: workspace:*
+        version: link:../../core/secrets
+      '@mset/spawn':
+        specifier: workspace:*
+        version: link:../../tooling/spawn
+      '@mset/topology':
+        specifier: workspace:*
+        version: link:../../core/topology
+    devDependencies:
+      tsup:
+        specifier: ^8.3.5
+        version: 8.5.1(jiti@2.6.1)(postcss@8.5.6)(tsx@4.21.0)(typescript@5.9.3)(yaml@2.8.2)
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+
   packages/core/audit:
     dependencies:
       '@mset/grants':
@@ -392,65 +451,6 @@ importers:
         specifier: ^5.9.3
         version: 5.9.3
 
-  packages/providers/contrib:
-    dependencies:
-      '@mset/context':
-        specifier: workspace:*
-        version: link:../../core/context
-      '@mset/executor':
-        specifier: workspace:*
-        version: link:../../core/executor
-      '@mset/grants':
-        specifier: workspace:*
-        version: link:../../core/grants
-      '@mset/provider-core':
-        specifier: workspace:*
-        version: link:../../core/provider-core
-      '@mset/types':
-        specifier: workspace:*
-        version: link:../../core/types
-    devDependencies:
-      typescript:
-        specifier: ^5.9.3
-        version: 5.9.3
-      vitest:
-        specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
-
-  packages/providers/contrib-core:
-    dependencies:
-      '@mset/audit':
-        specifier: workspace:*
-        version: link:../../core/audit
-      '@mset/context':
-        specifier: workspace:*
-        version: link:../../core/context
-      '@mset/executor':
-        specifier: workspace:*
-        version: link:../../core/executor
-      '@mset/grants':
-        specifier: workspace:*
-        version: link:../../core/grants
-      '@mset/secrets':
-        specifier: workspace:*
-        version: link:../../core/secrets
-      '@mset/spawn':
-        specifier: workspace:*
-        version: link:../../tooling/spawn
-      '@mset/topology':
-        specifier: workspace:*
-        version: link:../../core/topology
-    devDependencies:
-      tsup:
-        specifier: ^8.3.5
-        version: 8.5.1(jiti@2.6.1)(postcss@8.5.6)(tsx@4.21.0)(typescript@5.9.3)(yaml@2.8.2)
-      typescript:
-        specifier: ^5.9.3
-        version: 5.9.3
-      vitest:
-        specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
-
   packages/providers/provider-ansible:
     dependencies:
       '@mset/context':
@@ -458,7 +458,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -480,7 +480,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -499,7 +499,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -521,7 +521,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -543,7 +543,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -571,7 +571,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/executor':
         specifier: workspace:*
         version: link:../../core/executor
@@ -590,7 +590,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -609,7 +609,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -631,7 +631,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -650,7 +650,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -678,7 +678,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/executor':
         specifier: workspace:*
         version: link:../../core/executor
@@ -725,7 +725,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -744,7 +744,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -766,7 +766,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/executor':
         specifier: workspace:*
         version: link:../../core/executor
@@ -797,7 +797,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -816,7 +816,7 @@ importers:
     dependencies:
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -878,7 +878,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../../providers/contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
@@ -962,7 +962,7 @@ importers:
         version: link:../../core/context
       '@mset/contrib':
         specifier: workspace:*
-        version: link:../../providers/contrib
+        version: link:../../contrib/contrib
       '@mset/grants':
         specifier: workspace:*
         version: link:../../core/grants
diff --git a/pnpm-workspace.yaml b/pnpm-workspace.yaml
index b93cf2d..3e35b00 100644
--- a/pnpm-workspace.yaml
+++ b/pnpm-workspace.yaml
@@ -1,6 +1,7 @@
 packages:
   - 'packages/core/*'
   - 'packages/client/*'
+  - 'packages/contrib/*'
   - 'packages/providers/*'
   - 'packages/tooling/*'
   - 'apps/*'
```

</details>

---

### Commit: `de1d64c`

**Message**: feat: add @mset/contrib-core package for system architects

```
Author: Shadow Runner
Date: Tue Dec 30 16:28:13 2025 -0700

feat: add @mset/contrib-core package for system architects

The two-tier facade architecture for frozen core:

@mset/contrib (existing) - For tool integrators (90%)
  - defineProvider, capGrant, secGrant
  - localExec, execCommand
  - handlerRegistry

@mset/contrib-core (new) - For system architects (10%)
  - Context spawning: spawnWith, SpawnBuilder
  - Full context types: IContext, IContextExtension
  - Secret backends: ISecretProvider, SecretProviderChain
  - Topology: TopologyGraph, createTopologyGraph
  - Grant introspection: getCapabilities, getSecrets
  - Executor registration: registerExecutor, IExecutor
  - Audit: AuditCollector, AuditEntry

ESLint updated to enforce facade usage for all core imports.

Build: 42 packages | Tests: 82 tasks passing


 docs/research/14-frozen-core-architecture.md  |  10 +-
 eslint.config.js                              |  28 +++-
 packages/providers/contrib-core/README.md     | 208 ++++++++++++++++++++++++++
 packages/providers/contrib-core/package.json  |  46 ++++++
 packages/providers/contrib-core/src/index.ts  | 150 +++++++++++++++++++
 packages/providers/contrib-core/tsconfig.json |  24 +++
 pnpm-lock.yaml                                |  34 +++++
 7 files changed, 490 insertions(+), 10 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/14-frozen-core-architecture.md b/docs/research/14-frozen-core-architecture.md
index 64caace..08c1d25 100644
--- a/docs/research/14-frozen-core-architecture.md
+++ b/docs/research/14-frozen-core-architecture.md
@@ -94,11 +94,13 @@ Both perspectives agree on the **goal** (frozen core, contrib facades). They dif
 
 ## Proposed Architecture: Two-Tier Facades
 
-Both perspectives converge on a tiered approach. The naming differs:
-- Agent A: `@mset/contrib` (standard) + `@mset/extension-kit` (advanced)
-- Agent B: `@mset/contrib` (standard) + `@mset/contrib-advanced` (advanced)
+**Final Decision**: Use `@mset/contrib` (standard) + `@mset/contrib-core` (advanced)
 
-The semantics are identical.
+The naming `contrib-core` was chosen because:
+1. **Parallel structure** — Both start with `contrib`, clearly a family
+2. **Intent signal** — "core" implies "you're touching deeper layers"
+3. **Warning embedded** — Developers seeing "core" in the name will intuit "be careful here"
+4. **Discoverability** — Searching for "contrib" finds both packages
 
 ### Tier 1: `@mset/contrib` (Standard Facade)
 
diff --git a/eslint.config.js b/eslint.config.js
index 5e76bc5..9052531 100644
--- a/eslint.config.js
+++ b/eslint.config.js
@@ -25,7 +25,7 @@ export default [
         },
     },
     {
-        // Provider packages should use @mset/contrib facade, not direct imports
+        // Provider packages should use @mset/contrib or @mset/contrib-core, not direct core imports
         files: ['packages/providers/provider-*/src/**/*.ts'],
         ignores: ['packages/core/provider-core/**/*.ts'],
         rules: {
@@ -33,19 +33,35 @@ export default [
                 patterns: [
                     {
                         group: ['@mset/grants'],
-                        message: 'Import from @mset/contrib instead. See packages/contrib/README.md.'
+                        message: 'Import from @mset/contrib instead. See packages/providers/contrib/README.md.'
                     },
                     {
                         group: ['@mset/types'],
-                        message: 'Import from @mset/contrib instead. See packages/contrib/README.md.'
+                        message: 'Import from @mset/contrib instead. See packages/providers/contrib/README.md.'
                     },
                     {
                         group: ['@mset/executor'],
-                        message: 'Import from @mset/contrib instead. See packages/contrib/README.md.'
+                        message: 'Import from @mset/contrib or @mset/contrib-core instead.'
                     },
                     {
-                        group: ['@mset/context/*'],
-                        message: 'Import from @mset/contrib instead. Sub-path imports are deprecated.'
+                        group: ['@mset/context', '@mset/context/*'],
+                        message: 'Import from @mset/contrib-core instead. See packages/providers/contrib-core/README.md.'
+                    },
+                    {
+                        group: ['@mset/spawn'],
+                        message: 'Import spawnWith from @mset/contrib-core instead.'
+                    },
+                    {
+                        group: ['@mset/secrets'],
+                        message: 'Import from @mset/contrib-core instead.'
+                    },
+                    {
+                        group: ['@mset/topology'],
+                        message: 'Import from @mset/contrib-core instead.'
+                    },
+                    {
+                        group: ['@mset/audit'],
+                        message: 'Import from @mset/contrib-core instead.'
                     },
                 ],
             }],
diff --git a/packages/providers/contrib-core/README.md b/packages/providers/contrib-core/README.md
new file mode 100644
index 0000000..f014c59
--- /dev/null
+++ b/packages/providers/contrib-core/README.md
@@ -0,0 +1,208 @@
+# @mset/contrib-core
+
+**Core Extension Primitives for System Architects**
+
+> ⚠️ **This package is for advanced use cases.** If you're building a standard provider (wrapping a CLI tool like Terraform, Ansible, or Docker), use [`@mset/contrib`](../contrib/README.md) instead.
+
+## When to Use This Package
+
+Use `@mset/contrib-core` when you need to:
+
+| Capability | Use Case |
+|------------|----------|
+| **Context Spawning** | Building gateway providers (SSH jump hosts, Tailscale) |
+| **Extension Authoring** | Custom audit backends, telemetry, guards |
+| **Secret Backends** | Implementing Vault, AWS Secrets Manager, etc. |
+| **Topology Manipulation** | Dynamic graph algorithms, custom routing |
+| **Executor Registration** | Custom execution modes (WebSocket, K8s API) |
+
+## Installation
+
+```bash
+pnpm add @mset/contrib-core
+```
+
+## Quick Start
+
+### Building a Gateway Provider (SSH-style)
+
+```typescript
+import { defineProvider, capGrant } from '@mset/contrib';
+import { spawnWith, type IContext } from '@mset/contrib-core';
+
+export const MyGatewayProvider = defineProvider('my-gateway')
+    .requires(capGrant('execute'))
+    .withReal((ctx) => ({
+        async connect(target: string) {
+            // Create a child context for the remote environment
+            const childContext = spawnWith()
+                .cap('execute')
+                .topo(target)
+                .resource('gateway-connection')
+                .build();
+            
+            return {
+                context: childContext,
+                async exec(cmd: string) {
+                    // Execute on remote...
+                }
+            };
+        }
+    }))
+    .build();
+```
+
+### Implementing a Custom Secret Backend
+
+```typescript
+import type { ISecretProvider, SecretResolution } from '@mset/contrib-core';
+
+export class VaultSecretProvider implements ISecretProvider {
+    constructor(private vaultAddr: string) {}
+
+    async resolve(name: string): Promise<SecretResolution | undefined> {
+        const value = await this.fetchFromVault(name);
+        if (!value) return undefined;
+        
+        return {
+            value,
+            source: `vault:${this.vaultAddr}`,
+        };
+    }
+
+    private async fetchFromVault(name: string): Promise<string | undefined> {
+        // Vault API call...
+    }
+}
+```
+
+### Building a Custom Extension
+
+```typescript
+import type { IContextExtension, IContext } from '@mset/contrib-core';
+
+export const CostTrackingExtension: IContextExtension = {
+    name: 'cost-tracking',
+
+    beforeUse(providerName: string, ctx: IContext) {
+        console.log(`[Cost] Provider ${providerName} accessed`);
+    },
+
+    async onSecretResolve(key: string, ctx: IContext) {
+        // Track secret access for billing
+        await this.recordSecretAccess(key, ctx.id);
+        return undefined; // Let next handler resolve
+    },
+};
+```
+
+## API Reference
+
+### Context Spawning
+
+```typescript
+import { spawnWith, SpawnBuilder } from '@mset/contrib-core';
+
+// Fluent builder for creating child contexts
+const ctx = spawnWith()
+    .cap('execute')
+    .topo('remote-host')
+    .sec('SSH_KEY')
+    .build();
+```
+
+### Context Types
+
+```typescript
+import type { 
+    IContext,           // The execution environment
+    IContextExtension,  // Extension lifecycle hooks
+    Observer,    // Visitor pattern for events
+    SpawnOptions,       // Options for ctx.spawn()
+} from '@mset/contrib-core';
+```
+
+### Secret Backend Types
+
+```typescript
+import type { 
+    ISecretProvider,    // Interface to implement
+    SecretResolution,   // Return type with value + source
+} from '@mset/contrib-core';
+
+import { 
+    ChainedSecretProvider,  // Chains multiple providers
+    EnvSecretProvider,      // Reads from process.env
+} from '@mset/contrib-core';
+```
+
+### Topology
+
+```typescript
+import { 
+    createTopologyGraph,  // Factory
+    parseTopologyPath,    // Parse string paths
+} from '@mset/contrib-core';
+
+import type { 
+    TopologyGraph,  // The graph structure
+    TopologyNode,   // Nodes in the graph
+    TopologyEdge,   // Edges connecting nodes
+    TopologyPath,   // A path through the graph
+} from '@mset/contrib-core';
+```
+
+### Grant Introspection
+
+```typescript
+import { 
+    getCapabilities,   // Get cap grants from context
+    getSecrets,        // Get sec grants
+    getTopologyPath,   // Get topo grants as path
+    isAtLocation,      // Check if at a topology location
+    getPlatforms,      // Get platform grants
+    getResources,      // Get resource grants
+} from '@mset/contrib-core';
+```
+
+### Executor Registration
+
+```typescript
+import { 
+    registerExecutor,        // Add custom executor
+    getRegisteredExecutors,  // List all executors
+} from '@mset/contrib-core';
+
+import type { 
+    IExecutor,       // Executor interface
+    ExecutorResult,  // Return type
+    ExecutorOptions, // Options for execute()
+} from '@mset/contrib-core';
+```
+
+## Relationship to @mset/contrib
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│                    Provider Authors                              │
+├─────────────────────────────────────────────────────────────────┤
+│  @mset/contrib              │  @mset/contrib-core              │
+│  (90% of providers)         │  (10% of providers)              │
+│                             │                                   │
+│  • defineProvider           │  • spawnWith                      │
+│  • capGrant, secGrant       │  • IContext, IContextExtension    │
+│  • localExec                │  • ISecretProvider                │
+│  • execCommand              │  • TopologyGraph                  │
+│  • handlerRegistry          │  • registerExecutor               │
+├─────────────────────────────────────────────────────────────────┤
+│                     CORE (Frozen Kernel)                         │
+│  @mset/grants  @mset/context  @mset/executor  @mset/topology    │
+└─────────────────────────────────────────────────────────────────┘
+```
+
+## Contributing
+
+When extending this package, ensure that:
+1. Exports are **interfaces** or **factories**, not implementations
+2. No mutable global state is exposed
+3. All exports are documented with JSDoc
diff --git a/packages/providers/contrib-core/package.json b/packages/providers/contrib-core/package.json
new file mode 100644
index 0000000..66b00a6
--- /dev/null
+++ b/packages/providers/contrib-core/package.json
@@ -0,0 +1,46 @@
+{
+    "name": "@mset/contrib-core",
+    "version": "0.1.0",
+    "description": "Core extension primitives for system architects - context spawning, extensions, topology, secrets",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run --passWithNoTests",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "mset",
+        "contrib",
+        "core",
+        "extension",
+        "spawn",
+        "context",
+        "topology"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/spawn": "workspace:*",
+        "@mset/topology": "workspace:*",
+        "@mset/audit": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/providers/contrib-core/src/index.ts b/packages/providers/contrib-core/src/index.ts
new file mode 100644
index 0000000..3bb2ae2
--- /dev/null
+++ b/packages/providers/contrib-core/src/index.ts
@@ -0,0 +1,150 @@
+/**
+ * @mset/contrib-core - Core Extension Primitives
+ *
+ * This package is for SYSTEM ARCHITECTS who need to extend the MSET kernel.
+ * 
+ * If you're building a standard provider (wrapping a CLI tool), use @mset/contrib instead.
+ * This package is for when you need to:
+ * - Create contexts that spawn child contexts (like SSH jump hosts)
+ * - Implement custom extensions (audit, telemetry, guards)
+ * - Build custom secret backends (Vault, AWS Secrets Manager)
+ * - Manipulate the topology graph directly
+ * - Register custom executors
+ *
+ * @example
+ * import {
+ *     // Context spawning (for gateway providers)
+ *     spawnWith,
+ *     SpawnBuilder,
+ *
+ *     // Full context types
+ *     type IContext,
+ *     type IContextExtension,
+ *     type Observer,
+ *
+ *     // Secret backend authoring
+ *     type ISecretProvider,
+ *
+ *     // Topology manipulation
+ *     createTopologyGraph,
+ *     TopologyGraph,
+ *
+ *     // Grant introspection
+ *     getCapabilities,
+ *     getSecrets,
+ *
+ *     // Executor registration
+ *     registerExecutor,
+ * } from '@mset/contrib-core';
+ */
+
+// =============================================================================
+// Context Spawning (for gateway providers like SSH, Tailscale)
+// =============================================================================
+
+export { spawnWith, SpawnBuilder } from '@mset/spawn';
+
+// =============================================================================
+// Full Context Types (for advanced context manipulation)
+// =============================================================================
+
+export type {
+    IContext,
+    IContextExtension,
+    Observer,
+    IProvider,
+    SpawnOptions,
+    GrantStrategy,
+} from '@mset/context';
+
+export { createContext } from '@mset/context';
+
+// =============================================================================
+// Secret Backend Authoring
+// =============================================================================
+
+export type {
+    ISecretProvider,
+    ISecretProviderChain,
+    SecretResolution,
+    SecretResolver,
+    ResolvedSecret,
+} from '@mset/secrets';
+
+export {
+    SecretProviderChain,
+    createSecretChain,
+    EnvSecretProvider,
+    VaultSecretProvider,
+    SatchelSecretProvider,
+    createResolverFromProvider,
+    createResolverFromMap,
+    chainResolvers,
+} from '@mset/secrets';
+
+// =============================================================================
+// Topology Graph Manipulation
+// =============================================================================
+
+export {
+    TopologyGraph,
+    createTopologyGraph,
+    getTopologyGraph,
+    resetTopologyGraph,
+} from '@mset/topology';
+
+export type {
+    NodeType,
+    ConnectionMethod,
+    GraphNode,
+    GraphEdge,
+    GraphPath,
+    TopologyConfig,
+    EdgeParams,
+    SshEdgeParams,
+    LxcEdgeParams,
+    DockerEdgeParams,
+} from '@mset/topology';
+
+// =============================================================================
+// Grant Introspection (for policy engines, guards)
+// =============================================================================
+
+export {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants/info';
+
+// =============================================================================
+// Executor Registration (for custom execution modes)
+// =============================================================================
+
+export {
+    registerExecutor,
+    getRegisteredExecutors,
+} from '@mset/executor';
+
+export type {
+    IExecutor,
+    ExecutorResult,
+    ExecutorOptions,
+} from '@mset/executor';
+
+// =============================================================================
+// Audit Types (for custom audit backends)
+// =============================================================================
+
+export type {
+    AuditEntry,
+    AuditAction,
+    AuditTrail,
+    EvidenceEventType,
+    EvidenceEntry,
+} from '@mset/audit';
+
+export { AuditCollector, globalAudit, AuditVisitor, createAuditVisitor } from '@mset/audit';
+
diff --git a/packages/providers/contrib-core/tsconfig.json b/packages/providers/contrib-core/tsconfig.json
```

</details>

---

### Commit: `e396ebe`

**Message**: chore: consolidate extension packages into monolithic modules

```
Author: MSET Agent
Date: Mon Dec 29 13:14:06 2025 -0700

chore: consolidate extension packages into monolithic modules

- Merge context-executor, context-secrets, context-topology into packages/context/src/ext/
- Merge exec-dryrun, exec-mock, exec-real, exec-ssh, exec-trace into packages/executor/
- Merge grants-info into packages/grants/src/info/
- Update all package.json dependencies and exports
- Remove standalone extension packages


 examples/deploy-file.ts                            |   2 +-
 examples/lxc-probe.ts                              |   2 +-
 examples/package.json                              |   2 -
 examples/ssh-to-proxmox.ts                         |   2 +-
 examples/test-fluent-fs.ts                         |   2 +-
 packages/client-core/package.json                  |   1 -
 packages/client-core/src/index.ts                  |   4 +-
 packages/client-fluent/package.json                |   4 +-
 packages/client-fluent/src/chain-builder.ts        |   5 +-
 packages/client/package.json                       |   5 +-
 packages/client/src/index.ts                       |  13 +-
 packages/context-executor/package.json             |  38 ----
 packages/context-executor/tests/extension.test.ts  |  64 ------
 packages/context-executor/tsconfig.json            |  22 ---
 packages/context-secrets/package.json              |  32 ---
 packages/context-secrets/tests/extension.test.ts   |  46 -----
 packages/context-secrets/tsconfig.json             |  28 ---
 packages/context-secrets/vitest.config.ts          |   9 -
 packages/context-topology/package.json             |  34 ----
 packages/context-topology/tests/extension.test.ts  |  71 -------
 packages/context-topology/tsconfig.json            |  28 ---
 packages/context-topology/vitest.config.ts         |   9 -
 packages/context/package.json                      |  26 ++-
 .../src => context/src/ext/executor}/extension.ts  |   8 +-
 .../src => context/src/ext/executor}/index.ts      |   3 +-
 .../src => context/src/ext/secrets}/extension.ts   |   4 +-
 .../src => context/src/ext/secrets}/index.ts       |   3 +-
 .../src => context/src/ext/topology}/extension.ts  |   9 +-
 .../src => context/src/ext/topology}/index.ts      |   3 +-
 packages/context/src/impl.ts                       |   2 +-
 packages/context/src/index.ts                      |  34 +++-
 packages/exec-dryrun/package.json                  |  32 ---
 packages/exec-dryrun/src/index.ts                  |   1 -
 packages/exec-dryrun/tests/dryrun.test.ts          |  38 ----
 packages/exec-dryrun/tsconfig.json                 |  28 ---
 packages/exec-dryrun/vitest.config.ts              |   2 -
 packages/exec-mock/package.json                    |  31 ---
 packages/exec-mock/tests/mock.test.ts              |  66 -------
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/deploy-file.ts b/examples/deploy-file.ts
index 6ff0b23..ec73e89 100644
--- a/examples/deploy-file.ts
+++ b/examples/deploy-file.ts
@@ -15,7 +15,7 @@ import * as path from 'path';
 import * as fs from 'fs';
 import { fileURLToPath } from 'url';
 import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
-import { realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+import { realExecutor, withTopology, withProdCommands } from '@mset/executor/real';
 import { createTopologyGraph } from '@mset/topology';
 
 const __filename = fileURLToPath(import.meta.url);
diff --git a/examples/lxc-probe.ts b/examples/lxc-probe.ts
index 0ad75f1..714b307 100644
--- a/examples/lxc-probe.ts
+++ b/examples/lxc-probe.ts
@@ -14,7 +14,7 @@ import 'dotenv/config';
 import * as path from 'path';
 import { fileURLToPath } from 'url';
 import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
-import { realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+import { realExecutor, withTopology, withProdCommands } from '@mset/executor/real';
 import { createTopologyGraph } from '@mset/topology';
 
 const __filename = fileURLToPath(import.meta.url);
diff --git a/examples/package.json b/examples/package.json
index bc3823d..5423d7a 100644
--- a/examples/package.json
+++ b/examples/package.json
@@ -14,9 +14,7 @@
         "@mset/client": "workspace:*",
         "@mset/executor": "workspace:*",
         "@mset/secrets": "workspace:*",
-        "@mset/exec-real": "workspace:*",
         "@mset/topology": "workspace:*",
-        "@mset/context-topology": "workspace:*",
         "dotenv": "^16.0.0"
     },
     "devDependencies": {
diff --git a/examples/ssh-to-proxmox.ts b/examples/ssh-to-proxmox.ts
index 922ce2d..2052f93 100644
--- a/examples/ssh-to-proxmox.ts
+++ b/examples/ssh-to-proxmox.ts
@@ -13,7 +13,7 @@ import 'dotenv/config';
 import * as path from 'path';
 import { fileURLToPath } from 'url';
 import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
-import { realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+import { realExecutor, withTopology, withProdCommands } from '@mset/executor/real';
 import { createTopologyGraph } from '@mset/topology';
 
 const __filename = fileURLToPath(import.meta.url);
diff --git a/examples/test-fluent-fs.ts b/examples/test-fluent-fs.ts
index 958f4df..47b92ad 100644
--- a/examples/test-fluent-fs.ts
+++ b/examples/test-fluent-fs.ts
@@ -19,7 +19,7 @@ import {
 } from '@mset/client';
 import { VaultSecretProvider, createSecretChain } from '@mset/secrets';
 import { createTopologyGraph } from '@mset/topology';
-import { TopologyExtension } from '@mset/context-topology';
+import { TopologyExtension } from '@mset/context/topology';
 
 const __filename = fileURLToPath(import.meta.url);
 const __dirname = path.dirname(__filename);
diff --git a/packages/client-core/package.json b/packages/client-core/package.json
index f2e5652..85d3d13 100644
--- a/packages/client-core/package.json
+++ b/packages/client-core/package.json
@@ -28,7 +28,6 @@
     "license": "MIT",
     "dependencies": {
         "@mset/grants": "workspace:*",
-        "@mset/grants-info": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/agent-errors": "workspace:*"
     },
diff --git a/packages/client-core/src/index.ts b/packages/client-core/src/index.ts
index 3104ac4..edd58f0 100644
--- a/packages/client-core/src/index.ts
+++ b/packages/client-core/src/index.ts
@@ -53,7 +53,7 @@ export {
 } from '@mset/grants';
 
 // =============================================================================
-// Grant Introspection (from @mset/grants-info)
+// Grant Introspection (from @mset/grants/info)
 // =============================================================================
 
 export {
@@ -63,7 +63,7 @@ export {
     getSecrets,
     getPlatforms,
     getResources,
-} from '@mset/grants-info';
+} from '@mset/grants/info';
 
 // =============================================================================
 // Context System (from @mset/context)
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index fed0a5c..a029704 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -30,14 +30,14 @@
     "license": "MIT",
     "dependencies": {
         "@mset/context": "workspace:*",
+        "@mset/executor": "workspace:*",
         "@mset/grants": "workspace:*",
+        "@mset/middleware-topology": "workspace:*",
         "@mset/provider-registry": "workspace:*",
         "@mset/provider-ssh": "workspace:*",
         "@mset/provider-shell": "workspace:*",
-        "@mset/exec-ssh": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/topology": "workspace:*",
-        "@mset/exec-real": "workspace:*",
         "@mset/provider-fs": "workspace:*"
     },
     "devDependencies": {
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index e1515bb..019cde8 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -13,10 +13,11 @@
  *   .exec('cat /etc/caddy/Caddyfile');
  */
 
-import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
+import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
 import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
-import { realExecutor, withTopology } from '@mset/exec-real';
+import { realExecutor } from '@mset/executor/real';
+import { withTopology } from '@mset/middleware-topology';
 
 /**
  * Options for mset() entry point
diff --git a/packages/client/package.json b/packages/client/package.json
index 5d4e8a3..dd833f8 100644
--- a/packages/client/package.json
+++ b/packages/client/package.json
@@ -23,10 +23,7 @@
         "@mset/grants": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/executor": "workspace:*",
-        "@mset/exec-trace": "workspace:*",
-        "@mset/exec-mock": "workspace:*",
-        "@mset/exec-dryrun": "workspace:*",
-        "@mset/exec-real": "workspace:*",
+        "@mset/middleware-topology": "workspace:*",
         "@mset/audit": "workspace:*",
         "@mset/contrib": "workspace:*",
         "@mset/agent-errors": "workspace:*",
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index a88329b..2b519a3 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -81,12 +81,13 @@ export { registerExecutor, selectExecutor } from '@mset/executor';
 // Layer 1: Execution Modes
 // ============================================================================
 
-// TraceExecutor (safe default - moved to own package)
-export { TraceExecutor, traceExecutor } from '@mset/exec-trace';
-
-export { MockExecutor, mockExecutor, configureMock } from '@mset/exec-mock';
-export { DryRunExecutor, dryRunExecutor } from '@mset/exec-dryrun';
-export { RealExecutor, realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+// All execution modes now consolidated in @mset/executor
+export { TraceExecutor, traceExecutor } from '@mset/executor/trace';
+export { MockExecutor, mockExecutor, configureMock } from '@mset/executor/mock';
+export type { MockConfig } from '@mset/executor/mock';
+export { DryRunExecutor, dryRunExecutor } from '@mset/executor/dryrun';
+export { RealExecutor, realExecutor, withProdCommands } from '@mset/executor/real';
+export { withTopology, TopologyExecutor } from '@mset/middleware-topology';
 
 // ============================================================================
 // Layer 2: Extensions
diff --git a/packages/context-executor/package.json b/packages/context-executor/package.json
deleted file mode 100644
index 26d6202..0000000
--- a/packages/context-executor/package.json
+++ /dev/null
@@ -1,38 +0,0 @@
-{
-    "name": "@mset/context-executor",
-    "version": "0.1.0",
-    "description": "Context extension for executor access - opt-in executor integration",
-    "type": "module",
-    "main": "./dist/index.js",
-    "types": "./dist/index.d.ts",
-    "exports": {
-        ".": {
-            "types": "./dist/index.d.ts",
-            "import": "./dist/index.js"
-        }
-    },
-    "files": [
-        "dist"
-    ],
-    "scripts": {
-        "build": "tsup src/index.ts --format esm --dts --clean",
-        "test": "vitest run",
-        "clean": "rm -rf dist"
-    },
-    "keywords": [
-        "context",
-        "executor",
-        "extension"
-    ],
-    "license": "MIT",
-    "dependencies": {
-        "@mset/context": "workspace:*",
-        "@mset/executor": "workspace:*",
-        "@mset/grants": "workspace:*"
-    },
-    "devDependencies": {
-        "typescript": "^5.9.3",
-        "vitest": "^3.2.4",
-        "tsup": "^8.3.5"
-    }
-}
\ No newline at end of file
diff --git a/packages/context-executor/tests/extension.test.ts b/packages/context-executor/tests/extension.test.ts
deleted file mode 100644
index 80d1c72..0000000
--- a/packages/context-executor/tests/extension.test.ts
+++ /dev/null
@@ -1,64 +0,0 @@
-/**
- * Tests for @mset/context-executor
- */
-
-import { describe, it, expect, beforeEach, vi } from 'vitest';
-import { ExecutorExtension, getExecutor, requireExecutor } from '../src/extension.js';
-import { createContext } from '@mset/context';
-import { registerExecutor, getRegisteredExecutors } from '@mset/executor';
-import { capGrant } from '@mset/grants';
-
-describe('@mset/context-executor', () => {
-    describe('ExecutorExtension', () => {
-        it('should have correct name', () => {
-            const ext = new ExecutorExtension();
-            expect(ext.name).toBe('executor');
-        });
-
-        it('should return null for spawn requests', async () => {
-            const ext = new ExecutorExtension();
-            const result = await ext.onSpawnRequest?.();
-            expect(result).toBeNull();
-        });
-
-        it('should return null for secret resolve', async () => {
-            const ext = new ExecutorExtension();
-            const result = await ext.onSecretResolve?.();
-            expect(result).toBeNull();
-        });
-    });
-
-    describe('getExecutor', () => {
-        it('should return undefined when no executor matches', () => {
-            const ctx = createContext();
-            const executor = getExecutor(ctx);
-            // May or may not be defined depending on registered executors
-            // Just checking it doesn't throw
-            expect(typeof executor === 'undefined' || typeof executor === 'object').toBe(true);
-        });
-    });
-
-    describe('requireExecutor', () => {
-        it('should throw when no executor available', () => {
-            const ctx = createContext();
-            // Clear the registry would be ideal, but for now just verify it works
-            // The function should either return an executor or throw
-            try {
-                const executor = requireExecutor(ctx);
-                expect(executor).toBeDefined();
-            } catch (error) {
-                expect(error).toBeInstanceOf(Error);
-            }
-        });
-    });
-
-    describe('exports', () => {
-        it('should export all public API functions', async () => {
-            const mod = await import('../src/index.js');
-            expect(mod.ExecutorExtension).toBeDefined();
-            expect(mod.getExecutor).toBeDefined();
-            expect(mod.requireExecutor).toBeDefined();
-            expect(mod.executeCommand).toBeDefined();
-        });
-    });
-});
diff --git a/packages/context-executor/tsconfig.json b/packages/context-executor/tsconfig.json
deleted file mode 100644
index 574bc2a..0000000
--- a/packages/context-executor/tsconfig.json
+++ /dev/null
@@ -1,22 +0,0 @@
-{
-    "compilerOptions": {
-        "target": "ES2022",
-        "module": "ESNext",
-        "moduleResolution": "bundler",
-        "strict": true,
-        "esModuleInterop": true,
-        "skipLibCheck": true,
-        "declaration": true,
-        "declarationMap": true,
-        "outDir": "./dist",
-        "rootDir": "./src"
-    },
-    "include": [
-        "src/**/*"
-    ],
-    "exclude": [
-        "node_modules",
-        "dist",
-        "tests"
-    ]
-}
\ No newline at end of file
diff --git a/packages/context-secrets/package.json b/packages/context-secrets/package.json
deleted file mode 100644
index 8d69abf..0000000
--- a/packages/context-secrets/package.json
+++ /dev/null
@@ -1,32 +0,0 @@
-{
-    "name": "@mset/context-secrets",
-    "version": "0.1.0",
-    "description": "Secrets extension for Context - resolves secrets via IContextExtension",
-    "type": "module",
-    "main": "./dist/index.js",
-    "types": "./dist/index.d.ts",
-    "exports": {
-        ".": {
-            "types": "./dist/index.d.ts",
-            "import": "./dist/index.js"
-        }
-    },
-    "files": [
-        "dist"
-    ],
-    "scripts": {
-        "build": "tsc",
-        "test": "vitest run",
-        "clean": "rm -rf dist"
-    },
-    "license": "MIT",
-    "dependencies": {
-        "@mset/grants": "workspace:*",
-        "@mset/context": "workspace:*",
-        "@mset/secrets": "workspace:*"
-    },
-    "devDependencies": {
-        "typescript": "^5.9.3",
-        "vitest": "^3.2.4"
-    }
-}
\ No newline at end of file
diff --git a/packages/context-secrets/tests/extension.test.ts b/packages/context-secrets/tests/extension.test.ts
deleted file mode 100644
index 6ca23af..0000000
--- a/packages/context-secrets/tests/extension.test.ts
+++ /dev/null
@@ -1,46 +0,0 @@
-import { describe, it, expect } from 'vitest';
-import { createContext } from '@mset/context';
-import { createSecretsExtension } from '../src/index.js';
-
-// Mock secret provider
-const mockProvider = {
-    name: 'mock',
-    resolve: async (key: string) => {
-        if (key === 'FOUND') return { value: 'secret-value', source: 'mock' };
-        return null;
-    },
-    exists: async () => true
-} as any;
-
-describe('SecretsExtension', () => {
-    it('should resolve existing secrets', async () => {
-        const ctx = createContext()
-            .extend(createSecretsExtension(mockProvider));
-
-        const secret = await ctx.resolveSecret('FOUND');
-        expect(secret).toBe('secret-value');
-    });
-
-    it('should return undefined for missing secrets', async () => {
-        const ctx = createContext()
-            .extend(createSecretsExtension(mockProvider));
-
-        const secret = await ctx.resolveSecret('MISSING');
-        expect(secret).toBeUndefined();
-    });
-
-    it('should work with multiple extensions', async () => {
-        const otherExt = {
-            name: 'other',
-            onSecretResolve: async (key: string) => key === 'OTHER' ? 'other-value' : null
-        };
-
-        const ctx = createContext()
-            .extend(createSecretsExtension(mockProvider))
-            .extend(otherExt);
-
-        expect(await ctx.resolveSecret('FOUND')).toBe('secret-value');
-        expect(await ctx.resolveSecret('OTHER')).toBe('other-value');
-        expect(await ctx.resolveSecret('MISSING')).toBeUndefined();
-    });
-});
diff --git a/packages/context-secrets/tsconfig.json b/packages/context-secrets/tsconfig.json
deleted file mode 100644
index fa67d78..0000000
--- a/packages/context-secrets/tsconfig.json
+++ /dev/null
@@ -1,28 +0,0 @@
-{
-  "compilerOptions": {
-    "target": "ES2022",
-    "module": "ESNext",
-    "moduleResolution": "bundler",
-    "lib": [
-      "ES2022"
-    ],
-    "strict": true,
-    "declaration": true,
-    "declarationMap": true,
-    "sourceMap": true,
-    "outDir": "./dist",
-    "rootDir": "./src",
-    "skipLibCheck": true,
-    "esModuleInterop": true,
-    "incremental": true,
-    "tsBuildInfoFile": "./.tsbuildinfo"
-  },
-  "include": [
-    "src/**/*"
-  ],
-  "exclude": [
-    "node_modules",
-    "dist",
-    "tests"
-  ]
-}
diff --git a/packages/context-secrets/vitest.config.ts b/packages/context-secrets/vitest.config.ts
deleted file mode 100644
index 9ba0d9c..0000000
--- a/packages/context-secrets/vitest.config.ts
+++ /dev/null
@@ -1,9 +0,0 @@
-import { defineConfig } from 'vitest/config';
-
-export default defineConfig({
-    test: {
-        globals: true,
-        environment: 'node',
-        include: ['tests/**/*.test.ts'],
-    },
-});
diff --git a/packages/context-topology/package.json b/packages/context-topology/package.json
deleted file mode 100644
index a3bfd2b..0000000
--- a/packages/context-topology/package.json
+++ /dev/null
@@ -1,34 +0,0 @@
-{
-    "name": "@mset/context-topology",
-    "version": "0.1.0",
-    "description": "Topology extension for Context - enables spawn-by-node-id",
-    "type": "module",
-    "main": "./dist/index.js",
-    "types": "./dist/index.d.ts",
-    "exports": {
-        ".": {
-            "types": "./dist/index.d.ts",
-            "import": "./dist/index.js"
-        }
-    },
-    "files": [
-        "dist"
-    ],
-    "scripts": {
-        "build": "tsc",
-        "test": "vitest run",
-        "clean": "rm -rf dist"
-    },
-    "license": "MIT",
-    "dependencies": {
-        "@mset/grants": "workspace:*",
-        "@mset/grants-info": "workspace:*",
-        "@mset/context": "workspace:*",
-        "@mset/topology": "workspace:*"
-    },
-    "devDependencies": {
-        "typescript": "^5.9.3",
-        "vitest": "^3.2.4",
```

</details>

---

### Commit: `63fc9fa`

**Message**: refactor: Complete Gherkin move to packages/runbook

```
Author: MSET Agent
Date: Sun Dec 28 15:04:48 2025 -0700

refactor: Complete Gherkin move to packages/runbook

Features now at package level:
- packages/runbook/features/integration/ - Cross-cutting tests
- packages/runbook/features/step_definitions/ - Step implementations
- packages/runbook/features/support/ - World setup
- packages/runbook/cucumber.js - Cucumber config

Removed from root:
- features/ directory
- cucumber.js

Run tests: cd packages/runbook && pnpm test:features
Verified: 1 scenario, 8 steps pass


 cucumber.js                                        | 31 ----------------------
 features/tsconfig.json                             | 21 ---------------
 packages/runbook/cucumber.js                       | 19 +++++++++++++
 .../features/integration}/ssh-chaining.feature     |  0
 .../features}/step_definitions/common.steps.ts     |  0
 .../step_definitions/ssh-derived.steps.ts          |  0
 .../features}/step_definitions/ssh.steps.ts        |  0
 .../runbook/features}/step_definitions/types.ts    |  0
 .../runbook/features}/support/world.ts             |  0
 9 files changed, 19 insertions(+), 52 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/cucumber.js b/cucumber.js
deleted file mode 100644
index aa23ca1..0000000
--- a/cucumber.js
+++ /dev/null
@@ -1,31 +0,0 @@
-/**
- * Cucumber Configuration
- * 
- * Configuration for running Gherkin runbooks with @mset/runbook.
- */
-
-const config = {
-    // Feature files location
-    paths: ['features/**/*.feature'],
-
-    // Step definitions and support files (TypeScript)
-    // tsx is loaded via node --import in package.json script
-    import: [
-        'features/support/**/*.ts',
-        'features/step_definitions/**/*.ts',
-    ],
-
-    // Output format
-    format: ['progress-bar', 'summary'],
-
-    // Fail fast on first failure (set to false for full run)
-    failFast: false,
-
-    // Don't run scenarios tagged @skip
-    tags: 'not @skip',
-
-    // Parallel execution disabled for now
-    parallel: 1,
-};
-
-export default config;
diff --git a/features/tsconfig.json b/features/tsconfig.json
deleted file mode 100644
index 002e343..0000000
--- a/features/tsconfig.json
+++ /dev/null
@@ -1,21 +0,0 @@
-{
-    "compilerOptions": {
-        "target": "ES2022",
-        "module": "NodeNext",
-        "moduleResolution": "NodeNext",
-        "strict": true,
-        "esModuleInterop": true,
-        "skipLibCheck": true,
-        "resolveJsonModule": true,
-        "outDir": "./dist",
-        "paths": {
-            "@mset/*": [
-                "../packages/*/src"
-            ]
-        }
-    },
-    "include": [
-        "support/**/*.ts",
-        "step_definitions/**/*.ts"
-    ]
-}
\ No newline at end of file
diff --git a/packages/runbook/cucumber.js b/packages/runbook/cucumber.js
new file mode 100644
index 0000000..9b3b17c
--- /dev/null
+++ b/packages/runbook/cucumber.js
@@ -0,0 +1,19 @@
+/**
+ * Cucumber Configuration for @mset/runbook
+ * 
+ * Integration tests that combine multiple providers.
+ */
+
+const config = {
+    paths: ['features/**/*.feature'],
+    import: [
+        'features/support/**/*.ts',
+        'features/step_definitions/**/*.ts',
+    ],
+    format: ['progress-bar', 'summary'],
+    failFast: false,
+    tags: 'not @skip',
+    parallel: 1,
+};
+
+export default config;
diff --git a/features/jumpbox/ssh-chaining.feature b/packages/runbook/features/integration/ssh-chaining.feature
similarity index 100%
rename from features/jumpbox/ssh-chaining.feature
rename to packages/runbook/features/integration/ssh-chaining.feature
diff --git a/features/step_definitions/common.steps.ts b/packages/runbook/features/step_definitions/common.steps.ts
similarity index 100%
rename from features/step_definitions/common.steps.ts
rename to packages/runbook/features/step_definitions/common.steps.ts
diff --git a/features/step_definitions/ssh-derived.steps.ts b/packages/runbook/features/step_definitions/ssh-derived.steps.ts
similarity index 100%
rename from features/step_definitions/ssh-derived.steps.ts
rename to packages/runbook/features/step_definitions/ssh-derived.steps.ts
diff --git a/features/step_definitions/ssh.steps.ts b/packages/runbook/features/step_definitions/ssh.steps.ts
similarity index 100%
rename from features/step_definitions/ssh.steps.ts
rename to packages/runbook/features/step_definitions/ssh.steps.ts
diff --git a/features/step_definitions/types.ts b/packages/runbook/features/step_definitions/types.ts
similarity index 100%
rename from features/step_definitions/types.ts
rename to packages/runbook/features/step_definitions/types.ts
diff --git a/features/support/world.ts b/packages/runbook/features/support/world.ts
similarity index 100%
rename from features/support/world.ts
rename to packages/runbook/features/support/world.ts
```

</details>

---

### Commit: `0128046`

**Message**: refactor: Move Gherkin features to package level

```
Author: MSET Agent
Date: Sun Dec 28 14:12:35 2025 -0700

refactor: Move Gherkin features to package level

Features are now opt-in per-package:
- packages/runbook/features/ - Cross-cutting integration tests
- packages/runbook/cucumber.js - Cucumber config
- packages/runbook/package.json - Added test:features script

Removed from root:
- features/ directory
- cucumber.js
- test:runbooks scripts from root package.json

Run package-level Gherkin tests:
  cd packages/runbook && pnpm test:features

All 8 steps pass (1 scenario).


 package.json                                       |   2 -
 .../features/step_definitions/ssh.steps.ts         | 117 +++++++++++++++++++++
 .../features/step_definitions/types.ts             |  37 +++++++
 packages/runbook/package.json                      |   3 +-
 4 files changed, 156 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/package.json b/package.json
index 02c3192..33fe276 100644
--- a/package.json
+++ b/package.json
@@ -11,8 +11,6 @@
     "test": "pnpm -r test",
     "test:changed": "pnpm --filter '...[origin/main]' test",
     "test:since": "pnpm --filter '...[HEAD~1]' test",
-    "test:runbooks": "node --import tsx ./node_modules/@cucumber/cucumber/bin/cucumber.js",
-    "test:runbooks:dry": "DRY_RUN=1 node --import tsx ./node_modules/@cucumber/cucumber/bin/cucumber.js",
     "dev": "pnpm --filter '...[HEAD]' build",
     "lint": "eslint packages --ext .ts",
     "clean": "pnpm -r exec rm -rf dist coverage .tsbuildinfo",
diff --git a/packages/provider-ssh/features/step_definitions/ssh.steps.ts b/packages/provider-ssh/features/step_definitions/ssh.steps.ts
new file mode 100644
index 0000000..cf8e090
--- /dev/null
+++ b/packages/provider-ssh/features/step_definitions/ssh.steps.ts
@@ -0,0 +1,117 @@
+/**
+ * SSH Step Definitions
+ * 
+ * Steps for SSH connection and multi-hop command execution.
+ * Uses SshProvider from @mset/provider-ssh.
+ * 
+ * @step-catalog ssh
+ * 
+ * Available Steps:
+ * - Given I have SSH access to "{host}"
+ * - Given "{host}" has SSH access to "{host}"
+ * - When I SSH via "{jumpbox}" to "{target}"
+ * - Then I should have a connection to "{host}"
+ * - Then the connection should be via the jump box
+ */
+
+import { Given, When, Then } from '@cucumber/cucumber';
+import { SshProvider } from '@mset/provider-ssh';
+import type { RunbookWorld } from './types.js';
+
+// ============================================================================
+// Given Steps - SSH Access
+// ============================================================================
+
+/**
+ * @step Given I have SSH access to "{host}"
+ * @phase authorized
+ * @requires SshProvider, SSH_KEY secret grant
+ * 
+ * Establishes SSH connection to a host using the current context.
+ * Connection is stored in world.state.sshConnections[host].
+ */
+Given('I have SSH access to {string}', async function (this: RunbookWorld, host: string) {
+    if (!this.state.ctx) {
+        throw new Error('No context - run "I have SSH credentials configured" first');
+    }
+
+    const ssh = this.state.ctx.use(SshProvider);
+    const connection = await ssh.connect(host);
+    this.state.sshConnections[host] = connection;
+});
+
+/**
+ * @step Given "{from}" has SSH access to "{to}"
+ * @phase authorized
+ * 
+ * Declares topology routing - that fromHost can reach toHost via SSH.
+ * Used for multi-hop scenarios.
+ */
+Given('{string} has SSH access to {string}', function (this: RunbookWorld, fromHost: string, toHost: string) {
+    this.state.jumpConfig[`${fromHost}->${toHost}`] = true;
+});
+
+// ============================================================================
+// When Steps - SSH Actions
+// ============================================================================
+
+/**
+ * @step When I SSH via "{jumpbox}" to "{target}"
+ * @phase authorized
+ * @evidence lastConnection: { target, viaJumpBox, isViaJumpBox }
+ * 
+ * Connects to target host via jump box's spawned context.
+ * Demonstrates multi-hop SSH pattern.
+ */
+When('I SSH via {string} to {string}', async function (this: RunbookWorld, jumpBox: string, target: string) {
+    const jumpConnection = this.state.sshConnections[jumpBox];
+    if (!jumpConnection) {
+        throw new Error(`No connection to jump box "${jumpBox}"`);
+    }
+
+    // Use the spawned context from jump box to connect to target
+    const targetSsh = jumpConnection.context.use(SshProvider);
+    const targetConnection = await targetSsh.connect(target);
+
+    this.state.sshConnections[target] = targetConnection;
+    this.state.evidence['lastConnection'] = {
+        target,
+        viaJumpBox: jumpBox,
+        isViaJumpBox: true,
+    };
+});
+
+// ============================================================================
+// Then Steps - SSH Verification
+// ============================================================================
+
+/**
+ * @step Then I should have a connection to "{host}"
+ * @phase authorized
+ * 
+ * Verifies that an SSH connection exists for the given host.
+ */
+Then('I should have a connection to {string}', async function (this: RunbookWorld, host: string) {
+    const connection = this.state.sshConnections[host];
+    if (!connection) {
+        throw new Error(`No connection to "${host}"`);
+    }
+
+    // Verify connection has correct host
+    if (connection.host !== host) {
+        throw new Error(`Connection host mismatch: expected "${host}", got "${connection.host}"`);
+    }
+});
+
+/**
+ * @step Then the connection should be via the jump box
+ * @phase authorized
+ * 
+ * Verifies that the last connection was made through a jump box.
+ */
+Then('the connection should be via the jump box', function (this: RunbookWorld) {
+    const lastConnection = this.state.evidence['lastConnection'] as { isViaJumpBox?: boolean } | undefined;
+    if (!lastConnection?.isViaJumpBox) {
+        throw new Error('Expected connection via jump box but it was direct');
+    }
+});
diff --git a/packages/provider-ssh/features/step_definitions/types.ts b/packages/provider-ssh/features/step_definitions/types.ts
new file mode 100644
index 0000000..ff97dcf
--- /dev/null
+++ b/packages/provider-ssh/features/step_definitions/types.ts
@@ -0,0 +1,37 @@
+/**
+ * Step Definition Types
+ * 
+ * Shared type definitions for all step definition files.
+ */
+
+/**
+ * State type for runbook execution.
+ * 
+ * Using 'any' for complex types to focus on runtime validation.
+ * This is the Cucumber boundary where type flexibility is accepted.
+ */
+export interface RunbookState {
+    /** Current phase: pending, authorized, or escalated */
+    phase: 'pending' | 'authorized' | 'escalated';
+
+    /** The IContext with various grants (any to avoid grant type complexity) */
+    ctx: any;
+
+    /** Evidence captured by When steps, consumed by Then steps */
+    evidence: Record<string, unknown>;
+
+    /** Active SSH connections by host name */
+    sshConnections: Record<string, any>;
+
+    /** Jump box routing configuration */
+    jumpConfig: Record<string, unknown>;
+}
+
+/**
+ * RunbookWorld - the Cucumber World context for runbook execution.
+ * 
+ * Each scenario gets its own RunbookWorld instance.
+ */
+export interface RunbookWorld {
+    state: RunbookState;
+}
diff --git a/packages/runbook/package.json b/packages/runbook/package.json
index e2e9002..6e5a14a 100644
--- a/packages/runbook/package.json
+++ b/packages/runbook/package.json
@@ -21,6 +21,7 @@
     "scripts": {
         "build": "tsup src/index.ts src/cucumber.ts --format esm --dts --clean",
         "test": "vitest run",
+        "test:features": "node --import tsx ../../node_modules/@cucumber/cucumber/bin/cucumber.js",
         "clean": "rm -rf dist"
     },
     "keywords": [
@@ -49,4 +50,4 @@
             "optional": true
         }
     }
-}
+}
\ No newline at end of file
```

</details>

---

### Commit: `a168ac3`

**Message**: refactor: Move cucumber.js to packages/runbook

```
Author: MSET Agent
Date: Sun Dec 28 13:15:50 2025 -0700

refactor: Move cucumber.js to packages/runbook

Cucumber config is a package-level concern for @mset/runbook.
Secret files (.mset.key, secrets.enc.json) remain at root since
vault provider has hardcoded path resolution to project root.


 {apps => archive/apps}/docs/.gitignore                                    | 0
 {apps => archive/apps}/docs/README.md                                     | 0
 {apps => archive/apps}/docs/components.json                               | 0
 {apps => archive/apps}/docs/eslint.config.js                              | 0
 {apps => archive/apps}/docs/index.html                                    | 0
 {apps => archive/apps}/docs/package.json                                  | 0
 {apps => archive/apps}/docs/public/vite.svg                               | 0
 {apps => archive/apps}/docs/src/App.css                                   | 0
 {apps => archive/apps}/docs/src/App.tsx                                   | 0
 {apps => archive/apps}/docs/src/assets/react.svg                          | 0
 {apps => archive/apps}/docs/src/components/Layout.tsx                     | 0
 {apps => archive/apps}/docs/src/components/ui/badge.tsx                   | 0
 {apps => archive/apps}/docs/src/components/ui/button.tsx                  | 0
 {apps => archive/apps}/docs/src/components/ui/card.tsx                    | 0
 {apps => archive/apps}/docs/src/components/ui/separator.tsx               | 0
 {apps => archive/apps}/docs/src/components/ui/tabs.tsx                    | 0
 {apps => archive/apps}/docs/src/index.css                                 | 0
 {apps => archive/apps}/docs/src/lib/utils.ts                              | 0
 {apps => archive/apps}/docs/src/main.tsx                                  | 0
 {apps => archive/apps}/docs/src/pages/GettingStarted.tsx                  | 0
 {apps => archive/apps}/docs/src/pages/Landing.tsx                         | 0
 {apps => archive/apps}/docs/src/pages/architecture/AgentFirstDeepDive.tsx | 0
 {apps => archive/apps}/docs/src/pages/architecture/Architecture.tsx       | 0
 {apps => archive/apps}/docs/src/pages/architecture/AuditDeepDive.tsx      | 0
 {apps => archive/apps}/docs/src/pages/architecture/ClientEntry.tsx        | 0
 {apps => archive/apps}/docs/src/pages/architecture/ContextDeepDive.tsx    | 0
 {apps => archive/apps}/docs/src/pages/architecture/ExecutionDeepDive.tsx  | 0
 {apps => archive/apps}/docs/src/pages/architecture/ExecutorDeepDive.tsx   | 0
 {apps => archive/apps}/docs/src/pages/architecture/ExtensionsDeepDive.tsx | 0
 {apps => archive/apps}/docs/src/pages/architecture/GrantsDeepDive.tsx     | 0
 {apps => archive/apps}/docs/src/pages/architecture/GrantsInfoDeepDive.tsx | 0
 {apps => archive/apps}/docs/src/pages/architecture/PackageGraph.tsx       | 0
 {apps => archive/apps}/docs/src/pages/architecture/ProdGuardDeepDive.tsx  | 0
 {apps => archive/apps}/docs/src/pages/architecture/SecretsDeepDive.tsx    | 0
 {apps => archive/apps}/docs/src/pages/architecture/TopologyDeepDive.tsx   | 0
 {apps => archive/apps}/docs/src/pages/concepts/Concepts.tsx               | 0
 {apps => archive/apps}/docs/src/pages/concepts/Context.tsx                | 0
 {apps => archive/apps}/docs/src/pages/concepts/ExecutionModes.tsx         | 0
 {apps => archive/apps}/docs/src/pages/concepts/Grants.tsx                 | 0
 {apps => archive/apps}/docs/src/pages/concepts/Providers.tsx              | 0
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/.gitignore b/archive/apps/docs/.gitignore
similarity index 100%
rename from apps/docs/.gitignore
rename to archive/apps/docs/.gitignore
diff --git a/apps/docs/README.md b/archive/apps/docs/README.md
similarity index 100%
rename from apps/docs/README.md
rename to archive/apps/docs/README.md
diff --git a/apps/docs/components.json b/archive/apps/docs/components.json
similarity index 100%
rename from apps/docs/components.json
rename to archive/apps/docs/components.json
diff --git a/apps/docs/eslint.config.js b/archive/apps/docs/eslint.config.js
similarity index 100%
rename from apps/docs/eslint.config.js
rename to archive/apps/docs/eslint.config.js
diff --git a/apps/docs/index.html b/archive/apps/docs/index.html
similarity index 100%
rename from apps/docs/index.html
rename to archive/apps/docs/index.html
diff --git a/apps/docs/package.json b/archive/apps/docs/package.json
similarity index 100%
rename from apps/docs/package.json
rename to archive/apps/docs/package.json
diff --git a/apps/docs/public/vite.svg b/archive/apps/docs/public/vite.svg
similarity index 100%
rename from apps/docs/public/vite.svg
rename to archive/apps/docs/public/vite.svg
diff --git a/apps/docs/src/App.css b/archive/apps/docs/src/App.css
similarity index 100%
rename from apps/docs/src/App.css
rename to archive/apps/docs/src/App.css
diff --git a/apps/docs/src/App.tsx b/archive/apps/docs/src/App.tsx
similarity index 100%
rename from apps/docs/src/App.tsx
rename to archive/apps/docs/src/App.tsx
diff --git a/apps/docs/src/assets/react.svg b/archive/apps/docs/src/assets/react.svg
similarity index 100%
rename from apps/docs/src/assets/react.svg
rename to archive/apps/docs/src/assets/react.svg
diff --git a/apps/docs/src/components/Layout.tsx b/archive/apps/docs/src/components/Layout.tsx
similarity index 100%
rename from apps/docs/src/components/Layout.tsx
rename to archive/apps/docs/src/components/Layout.tsx
diff --git a/apps/docs/src/components/ui/badge.tsx b/archive/apps/docs/src/components/ui/badge.tsx
similarity index 100%
rename from apps/docs/src/components/ui/badge.tsx
rename to archive/apps/docs/src/components/ui/badge.tsx
diff --git a/apps/docs/src/components/ui/button.tsx b/archive/apps/docs/src/components/ui/button.tsx
similarity index 100%
rename from apps/docs/src/components/ui/button.tsx
rename to archive/apps/docs/src/components/ui/button.tsx
diff --git a/apps/docs/src/components/ui/card.tsx b/archive/apps/docs/src/components/ui/card.tsx
similarity index 100%
rename from apps/docs/src/components/ui/card.tsx
rename to archive/apps/docs/src/components/ui/card.tsx
diff --git a/apps/docs/src/components/ui/separator.tsx b/archive/apps/docs/src/components/ui/separator.tsx
similarity index 100%
rename from apps/docs/src/components/ui/separator.tsx
rename to archive/apps/docs/src/components/ui/separator.tsx
diff --git a/apps/docs/src/components/ui/tabs.tsx b/archive/apps/docs/src/components/ui/tabs.tsx
similarity index 100%
rename from apps/docs/src/components/ui/tabs.tsx
rename to archive/apps/docs/src/components/ui/tabs.tsx
diff --git a/apps/docs/src/index.css b/archive/apps/docs/src/index.css
similarity index 100%
rename from apps/docs/src/index.css
rename to archive/apps/docs/src/index.css
diff --git a/apps/docs/src/lib/utils.ts b/archive/apps/docs/src/lib/utils.ts
similarity index 100%
rename from apps/docs/src/lib/utils.ts
rename to archive/apps/docs/src/lib/utils.ts
diff --git a/apps/docs/src/main.tsx b/archive/apps/docs/src/main.tsx
similarity index 100%
rename from apps/docs/src/main.tsx
rename to archive/apps/docs/src/main.tsx
diff --git a/apps/docs/src/pages/GettingStarted.tsx b/archive/apps/docs/src/pages/GettingStarted.tsx
similarity index 100%
rename from apps/docs/src/pages/GettingStarted.tsx
rename to archive/apps/docs/src/pages/GettingStarted.tsx
diff --git a/apps/docs/src/pages/Landing.tsx b/archive/apps/docs/src/pages/Landing.tsx
similarity index 100%
rename from apps/docs/src/pages/Landing.tsx
rename to archive/apps/docs/src/pages/Landing.tsx
diff --git a/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx b/archive/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/archive/apps/docs/src/pages/architecture/Architecture.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/Architecture.tsx
rename to archive/apps/docs/src/pages/architecture/Architecture.tsx
diff --git a/apps/docs/src/pages/architecture/AuditDeepDive.tsx b/archive/apps/docs/src/pages/architecture/AuditDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/AuditDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/AuditDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ClientEntry.tsx b/archive/apps/docs/src/pages/architecture/ClientEntry.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ClientEntry.tsx
rename to archive/apps/docs/src/pages/architecture/ClientEntry.tsx
diff --git a/apps/docs/src/pages/architecture/ContextDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ContextDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ContextDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ContextDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/GrantsDeepDive.tsx b/archive/apps/docs/src/pages/architecture/GrantsDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/GrantsDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/GrantsDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx b/archive/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/PackageGraph.tsx b/archive/apps/docs/src/pages/architecture/PackageGraph.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/PackageGraph.tsx
rename to archive/apps/docs/src/pages/architecture/PackageGraph.tsx
diff --git a/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/SecretsDeepDive.tsx b/archive/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/SecretsDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/TopologyDeepDive.tsx b/archive/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/TopologyDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
diff --git a/apps/docs/src/pages/concepts/Concepts.tsx b/archive/apps/docs/src/pages/concepts/Concepts.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Concepts.tsx
rename to archive/apps/docs/src/pages/concepts/Concepts.tsx
diff --git a/apps/docs/src/pages/concepts/Context.tsx b/archive/apps/docs/src/pages/concepts/Context.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Context.tsx
rename to archive/apps/docs/src/pages/concepts/Context.tsx
diff --git a/apps/docs/src/pages/concepts/ExecutionModes.tsx b/archive/apps/docs/src/pages/concepts/ExecutionModes.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/ExecutionModes.tsx
rename to archive/apps/docs/src/pages/concepts/ExecutionModes.tsx
diff --git a/apps/docs/src/pages/concepts/Grants.tsx b/archive/apps/docs/src/pages/concepts/Grants.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Grants.tsx
rename to archive/apps/docs/src/pages/concepts/Grants.tsx
diff --git a/apps/docs/src/pages/concepts/Providers.tsx b/archive/apps/docs/src/pages/concepts/Providers.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Providers.tsx
rename to archive/apps/docs/src/pages/concepts/Providers.tsx
diff --git a/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx b/archive/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/AddingExtensionGuide.tsx
rename to archive/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx
diff --git a/apps/docs/src/pages/contributing/AddingProviderGuide.tsx b/archive/apps/docs/src/pages/contributing/AddingProviderGuide.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/AddingProviderGuide.tsx
rename to archive/apps/docs/src/pages/contributing/AddingProviderGuide.tsx
diff --git a/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx b/archive/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/ArchitectureDecisions.tsx
rename to archive/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx
diff --git a/apps/docs/src/pages/contributing/Contributing.tsx b/archive/apps/docs/src/pages/contributing/Contributing.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/Contributing.tsx
rename to archive/apps/docs/src/pages/contributing/Contributing.tsx
diff --git a/apps/docs/src/pages/interactive/PackageTour.tsx b/archive/apps/docs/src/pages/interactive/PackageTour.tsx
similarity index 100%
rename from apps/docs/src/pages/interactive/PackageTour.tsx
rename to archive/apps/docs/src/pages/interactive/PackageTour.tsx
diff --git a/apps/docs/src/pages/interactive/Playground.tsx b/archive/apps/docs/src/pages/interactive/Playground.tsx
similarity index 100%
rename from apps/docs/src/pages/interactive/Playground.tsx
rename to archive/apps/docs/src/pages/interactive/Playground.tsx
diff --git a/apps/docs/tsconfig.app.json b/archive/apps/docs/tsconfig.app.json
similarity index 100%
rename from apps/docs/tsconfig.app.json
rename to archive/apps/docs/tsconfig.app.json
diff --git a/apps/docs/tsconfig.json b/archive/apps/docs/tsconfig.json
similarity index 100%
rename from apps/docs/tsconfig.json
rename to archive/apps/docs/tsconfig.json
diff --git a/apps/docs/tsconfig.node.json b/archive/apps/docs/tsconfig.node.json
similarity index 100%
rename from apps/docs/tsconfig.node.json
rename to archive/apps/docs/tsconfig.node.json
diff --git a/apps/docs/vite.config.ts b/archive/apps/docs/vite.config.ts
similarity index 100%
rename from apps/docs/vite.config.ts
rename to archive/apps/docs/vite.config.ts
diff --git a/audit/.eslintrc.cjs.history.txt b/archive/audit/.eslintrc.cjs.history.txt
similarity index 100%
rename from audit/.eslintrc.cjs.history.txt
rename to archive/audit/.eslintrc.cjs.history.txt
diff --git a/audit/.github/workflows/ci.yml.history.txt b/archive/audit/.github/workflows/ci.yml.history.txt
similarity index 100%
rename from audit/.github/workflows/ci.yml.history.txt
rename to archive/audit/.github/workflows/ci.yml.history.txt
diff --git a/audit/.gitignore.history.txt b/archive/audit/.gitignore.history.txt
similarity index 100%
rename from audit/.gitignore.history.txt
rename to archive/audit/.gitignore.history.txt
diff --git a/audit/.husky/pre-commit.history.txt b/archive/audit/.husky/pre-commit.history.txt
similarity index 100%
rename from audit/.husky/pre-commit.history.txt
rename to archive/audit/.husky/pre-commit.history.txt
diff --git a/audit/.mset.key.history.txt b/archive/audit/.mset.key.history.txt
similarity index 100%
rename from audit/.mset.key.history.txt
rename to archive/audit/.mset.key.history.txt
diff --git a/audit/.nvmrc.history.txt b/archive/audit/.nvmrc.history.txt
similarity index 100%
rename from audit/.nvmrc.history.txt
rename to archive/audit/.nvmrc.history.txt
diff --git a/audit/.prettierrc.history.txt b/archive/audit/.prettierrc.history.txt
similarity index 100%
rename from audit/.prettierrc.history.txt
rename to archive/audit/.prettierrc.history.txt
diff --git a/audit/AGENTS.md.history.txt b/archive/audit/AGENTS.md.history.txt
similarity index 100%
rename from audit/AGENTS.md.history.txt
rename to archive/audit/AGENTS.md.history.txt
diff --git a/audit/COMMERCIALIZATION.md.history.txt b/archive/audit/COMMERCIALIZATION.md.history.txt
similarity index 100%
rename from audit/COMMERCIALIZATION.md.history.txt
rename to archive/audit/COMMERCIALIZATION.md.history.txt
diff --git a/audit/CONTRIBUTING.md.history.txt b/archive/audit/CONTRIBUTING.md.history.txt
similarity index 100%
rename from audit/CONTRIBUTING.md.history.txt
rename to archive/audit/CONTRIBUTING.md.history.txt
diff --git a/audit/LICENSE.history.txt b/archive/audit/LICENSE.history.txt
similarity index 100%
rename from audit/LICENSE.history.txt
rename to archive/audit/LICENSE.history.txt
diff --git a/audit/README.md.history.txt b/archive/audit/README.md.history.txt
similarity index 100%
rename from audit/README.md.history.txt
rename to archive/audit/README.md.history.txt
diff --git a/audit/STRATEGIC_ANALYSIS.md.history.txt b/archive/audit/STRATEGIC_ANALYSIS.md.history.txt
similarity index 100%
rename from audit/STRATEGIC_ANALYSIS.md.history.txt
rename to archive/audit/STRATEGIC_ANALYSIS.md.history.txt
diff --git a/audit/apps/docs/.gitignore.history.txt b/archive/audit/apps/docs/.gitignore.history.txt
similarity index 100%
rename from audit/apps/docs/.gitignore.history.txt
rename to archive/audit/apps/docs/.gitignore.history.txt
diff --git a/audit/apps/docs/README.md.history.txt b/archive/audit/apps/docs/README.md.history.txt
similarity index 100%
rename from audit/apps/docs/README.md.history.txt
rename to archive/audit/apps/docs/README.md.history.txt
diff --git a/audit/apps/docs/components.json.history.txt b/archive/audit/apps/docs/components.json.history.txt
similarity index 100%
rename from audit/apps/docs/components.json.history.txt
rename to archive/audit/apps/docs/components.json.history.txt
diff --git a/audit/apps/docs/eslint.config.js.history.txt b/archive/audit/apps/docs/eslint.config.js.history.txt
similarity index 100%
rename from audit/apps/docs/eslint.config.js.history.txt
rename to archive/audit/apps/docs/eslint.config.js.history.txt
diff --git a/audit/apps/docs/index.html.history.txt b/archive/audit/apps/docs/index.html.history.txt
similarity index 100%
rename from audit/apps/docs/index.html.history.txt
rename to archive/audit/apps/docs/index.html.history.txt
diff --git a/audit/apps/docs/package.json.history.txt b/archive/audit/apps/docs/package.json.history.txt
similarity index 100%
rename from audit/apps/docs/package.json.history.txt
rename to archive/audit/apps/docs/package.json.history.txt
diff --git a/audit/apps/docs/public/vite.svg.history.txt b/archive/audit/apps/docs/public/vite.svg.history.txt
similarity index 100%
rename from audit/apps/docs/public/vite.svg.history.txt
rename to archive/audit/apps/docs/public/vite.svg.history.txt
diff --git a/audit/apps/docs/src/App.css.history.txt b/archive/audit/apps/docs/src/App.css.history.txt
similarity index 100%
rename from audit/apps/docs/src/App.css.history.txt
rename to archive/audit/apps/docs/src/App.css.history.txt
diff --git a/audit/apps/docs/src/App.tsx.history.txt b/archive/audit/apps/docs/src/App.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/App.tsx.history.txt
rename to archive/audit/apps/docs/src/App.tsx.history.txt
diff --git a/audit/apps/docs/src/assets/react.svg.history.txt b/archive/audit/apps/docs/src/assets/react.svg.history.txt
similarity index 100%
rename from audit/apps/docs/src/assets/react.svg.history.txt
rename to archive/audit/apps/docs/src/assets/react.svg.history.txt
diff --git a/audit/apps/docs/src/components/Layout.tsx.history.txt b/archive/audit/apps/docs/src/components/Layout.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/Layout.tsx.history.txt
rename to archive/audit/apps/docs/src/components/Layout.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/badge.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/badge.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/badge.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/badge.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/button.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/button.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/button.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/button.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/card.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/card.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/card.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/card.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/separator.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/separator.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/separator.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/separator.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/tabs.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/tabs.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/tabs.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/tabs.tsx.history.txt
diff --git a/audit/apps/docs/src/index.css.history.txt b/archive/audit/apps/docs/src/index.css.history.txt
similarity index 100%
rename from audit/apps/docs/src/index.css.history.txt
rename to archive/audit/apps/docs/src/index.css.history.txt
diff --git a/audit/apps/docs/src/lib/utils.ts.history.txt b/archive/audit/apps/docs/src/lib/utils.ts.history.txt
similarity index 100%
rename from audit/apps/docs/src/lib/utils.ts.history.txt
rename to archive/audit/apps/docs/src/lib/utils.ts.history.txt
diff --git a/audit/apps/docs/src/main.tsx.history.txt b/archive/audit/apps/docs/src/main.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/main.tsx.history.txt
rename to archive/audit/apps/docs/src/main.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/GettingStarted.tsx.history.txt b/archive/audit/apps/docs/src/pages/GettingStarted.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/GettingStarted.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/GettingStarted.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/Landing.tsx.history.txt b/archive/audit/apps/docs/src/pages/Landing.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/Landing.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/Landing.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Context.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Context.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Context.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Context.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt b/archive/audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt b/archive/audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt
diff --git a/audit/apps/docs/tsconfig.app.json.history.txt b/archive/audit/apps/docs/tsconfig.app.json.history.txt
similarity index 100%
rename from audit/apps/docs/tsconfig.app.json.history.txt
rename to archive/audit/apps/docs/tsconfig.app.json.history.txt
diff --git a/audit/apps/docs/tsconfig.json.history.txt b/archive/audit/apps/docs/tsconfig.json.history.txt
similarity index 100%
rename from audit/apps/docs/tsconfig.json.history.txt
rename to archive/audit/apps/docs/tsconfig.json.history.txt
diff --git a/audit/apps/docs/tsconfig.node.json.history.txt b/archive/audit/apps/docs/tsconfig.node.json.history.txt
similarity index 100%
rename from audit/apps/docs/tsconfig.node.json.history.txt
rename to archive/audit/apps/docs/tsconfig.node.json.history.txt
diff --git a/audit/apps/docs/vite.config.ts.history.txt b/archive/audit/apps/docs/vite.config.ts.history.txt
similarity index 100%
rename from audit/apps/docs/vite.config.ts.history.txt
rename to archive/audit/apps/docs/vite.config.ts.history.txt
diff --git a/audit/capabilities.txt.history.txt b/archive/audit/capabilities.txt.history.txt
similarity index 100%
rename from audit/capabilities.txt.history.txt
rename to archive/audit/capabilities.txt.history.txt
diff --git a/audit/deployment_error.txt.history.txt b/archive/audit/deployment_error.txt.history.txt
similarity index 100%
rename from audit/deployment_error.txt.history.txt
rename to archive/audit/deployment_error.txt.history.txt
diff --git a/audit/docs/DRY_RUN.md.history.txt b/archive/audit/docs/DRY_RUN.md.history.txt
similarity index 100%
rename from audit/docs/DRY_RUN.md.history.txt
rename to archive/audit/docs/DRY_RUN.md.history.txt
diff --git a/audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt b/archive/audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt
similarity index 100%
rename from audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt
rename to archive/audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt
diff --git a/audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt b/archive/audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt
similarity index 100%
rename from audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt
rename to archive/audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt
diff --git a/audit/docs/architecture/RBAC_FLOW.md.history.txt b/archive/audit/docs/architecture/RBAC_FLOW.md.history.txt
similarity index 100%
rename from audit/docs/architecture/RBAC_FLOW.md.history.txt
rename to archive/audit/docs/architecture/RBAC_FLOW.md.history.txt
diff --git a/audit/docs/architecture/README.md.history.txt b/archive/audit/docs/architecture/README.md.history.txt
similarity index 100%
rename from audit/docs/architecture/README.md.history.txt
rename to archive/audit/docs/architecture/README.md.history.txt
diff --git a/audit/docs/architecture/STATE_LIFECYCLE.md.history.txt b/archive/audit/docs/architecture/STATE_LIFECYCLE.md.history.txt
similarity index 100%
rename from audit/docs/architecture/STATE_LIFECYCLE.md.history.txt
rename to archive/audit/docs/architecture/STATE_LIFECYCLE.md.history.txt
diff --git a/audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt b/archive/audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt
similarity index 100%
rename from audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt
rename to archive/audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt
diff --git a/audit/docs/architecture/TYPE_SAFETY.md.history.txt b/archive/audit/docs/architecture/TYPE_SAFETY.md.history.txt
similarity index 100%
rename from audit/docs/architecture/TYPE_SAFETY.md.history.txt
rename to archive/audit/docs/architecture/TYPE_SAFETY.md.history.txt
diff --git a/audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt b/archive/audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt
similarity index 100%
rename from audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt
rename to archive/audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt
diff --git a/audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt b/archive/audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt
similarity index 100%
rename from audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt
rename to archive/audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt
```

</details>

---

### Commit: `cb6732e`

**Message**: feat: Create @mset/client-core minimal package

```
Author: MSET Agent
Date: Sat Dec 27 23:05:08 2025 -0700

feat: Create @mset/client-core minimal package

New package for users who want minimal dependencies:

Dependencies (only 4):
- @mset/grants - Grant types and factories
- @mset/grants-info - Grant introspection
- @mset/context - Context creation
- @mset/agent-errors - Error handling

Does NOT include (opt-in via separate packages):
- Executors (add @mset/exec-real, @mset/exec-mock, etc.)
- Audit system (add @mset/audit)
- defineProvider (add @mset/contrib)

This provides a ~75% reduction in dependency footprint compared to @mset/client.

For batteries-included experience, still use @mset/client.


 packages/client-core/package.json       |  40 ++++++++++++
 packages/client-core/src/index.ts       | 106 ++++++++++++++++++++++++++++++++
 packages/client-core/tests/core.test.ts |  66 ++++++++++++++++++++
 packages/client-core/tsconfig.json      |  22 +++++++
 4 files changed, 234 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-core/package.json b/packages/client-core/package.json
new file mode 100644
index 0000000..f2e5652
--- /dev/null
+++ b/packages/client-core/package.json
@@ -0,0 +1,40 @@
+{
+    "name": "@mset/client-core",
+    "version": "0.1.0",
+    "description": "Minimal core client - only grants and context, no executors",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "mset",
+        "client",
+        "core",
+        "minimal"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/grants-info": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/agent-errors": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "tsup": "^8.3.5",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/client-core/src/index.ts b/packages/client-core/src/index.ts
new file mode 100644
index 0000000..3104ac4
--- /dev/null
+++ b/packages/client-core/src/index.ts
@@ -0,0 +1,106 @@
+/**
+ * @mset/client-core - Minimal Client Entry Point
+ * 
+ * This package provides the absolute minimum needed to start working with MSET:
+ * - Grant types and factories
+ * - Context creation and manipulation
+ * - Error handling
+ * 
+ * It does NOT include:
+ * - Executors (add via @mset/exec-* packages)
+ * - Audit system (add via @mset/audit)
+ * - Contrib/defineProvider (add via @mset/contrib)
+ * 
+ * For the full "batteries-included" experience, use @mset/client instead.
+ * 
+ * @example
+ * ```typescript
+ * import { createContext, capGrant, secGrant } from '@mset/client-core';
+ * 
+ * // Create a basic context with grants
+ * const ctx = await createContext()
+ *     .assertGrant(capGrant('trace'))
+ *     .assertGrant(secGrant('API_KEY'));
+ * ```
+ */
+
+// =============================================================================
+// Grant System (from @mset/grants)
+// =============================================================================
+
+export type {
+    Grant,
+    CapGrant,
+    SecGrant,
+    PlatGrant,
+    TopoGrant,
+    StateGrant,
+    ResourceGrant,
+    EnvGrant,
+    Has,
+    Gated,
+    ExtractGrants,
+} from '@mset/grants';
+
+export {
+    capGrant,
+    secGrant,
+    platGrant,
+    topoGrant,
+    stateGrant,
+    resourceGrant,
+    envGrant,
+} from '@mset/grants';
+
+// =============================================================================
+// Grant Introspection (from @mset/grants-info)
+// =============================================================================
+
+export {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants-info';
+
+// =============================================================================
+// Context System (from @mset/context)
+// =============================================================================
+
+export type {
+    IContext,
+    Observer,
+    IContextExtension,
+    IProvider,
+    SpawnOptions,
+    GrantStrategy,
+} from '@mset/context';
+
+export { createContext } from '@mset/context';
+
+// Branded types for type-safe IDs
+export type {
+    NodeId,
+    ContextId,
+    SecretName,
+    ContainerId,
+    Brand,
+} from '@mset/context';
+
+export {
+    nodeId,
+    contextId,
+    secretName,
+    containerId,
+    isNodeId,
+    isContextId,
+} from '@mset/context';
+
+// =============================================================================
+// Error Handling (from @mset/agent-errors)
+// =============================================================================
+
+export { AgentDiagnosticError } from '@mset/agent-errors';
+export type { AgentDiagnostics } from '@mset/agent-errors';
diff --git a/packages/client-core/tests/core.test.ts b/packages/client-core/tests/core.test.ts
new file mode 100644
index 0000000..56eab68
--- /dev/null
+++ b/packages/client-core/tests/core.test.ts
@@ -0,0 +1,66 @@
+/**
+ * Tests for @mset/client-core
+ */
+
+import { describe, it, expect } from 'vitest';
+
+describe('@mset/client-core', () => {
+    describe('exports', () => {
+        it('should export grant factories', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.capGrant).toBeDefined();
+            expect(mod.secGrant).toBeDefined();
+            expect(mod.platGrant).toBeDefined();
+            expect(mod.topoGrant).toBeDefined();
+            expect(mod.stateGrant).toBeDefined();
+            expect(mod.resourceGrant).toBeDefined();
+            expect(mod.envGrant).toBeDefined();
+        });
+
+        it('should export context factory', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.createContext).toBeDefined();
+        });
+
+        it('should export grant introspection functions', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.getTopologyPath).toBeDefined();
+            expect(mod.isAtLocation).toBeDefined();
+            expect(mod.getCapabilities).toBeDefined();
+            expect(mod.getSecrets).toBeDefined();
+        });
+
+        it('should export branded type factories', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.nodeId).toBeDefined();
+            expect(mod.contextId).toBeDefined();
+            expect(mod.secretName).toBeDefined();
+            expect(mod.containerId).toBeDefined();
+        });
+
+        it('should export AgentDiagnosticError', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.AgentDiagnosticError).toBeDefined();
+        });
+    });
+
+    describe('basic usage', () => {
+        it('should create context with grants', async () => {
+            const { createContext, capGrant, secGrant } = await import('../src/index.js');
+
+            const ctx = await createContext().assertGrant(capGrant('trace'));
+            expect(ctx.grants.length).toBeGreaterThanOrEqual(1);
+
+            const ctx2 = await ctx.assertGrant(secGrant('API_KEY'));
+            expect(ctx2.grants.length).toBeGreaterThan(ctx.grants.length);
+        });
+
+        it('should introspect grants', async () => {
+            const { createContext, capGrant, getCapabilities } = await import('../src/index.js');
+
+            const ctx = await createContext().assertGrant(capGrant('execute'));
+            const caps = getCapabilities(ctx.grants as any[]);
+            expect(caps).toContain('execute');
+        });
+    });
+});
diff --git a/packages/client-core/tsconfig.json b/packages/client-core/tsconfig.json
new file mode 100644
index 0000000..574bc2a
--- /dev/null
+++ b/packages/client-core/tsconfig.json
@@ -0,0 +1,22 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "strict": true,
+        "esModuleInterop": true,
+        "skipLibCheck": true,
+        "declaration": true,
+        "declarationMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src"
+    },
+    "include": [
+        "src/**/*"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
```

</details>

---

### Commit: `aa311d1`

**Message**: feat: Add audit evidence capture and 4 new providers

```
Author: MSET Agent
Date: Sat Dec 27 19:24:31 2025 -0700

feat: Add audit evidence capture and 4 new providers

Phase 3: Evidence Capture & Audit Trail
- Added EvidenceEventType with 9 event types
- Added captureEvidence() method to AuditCollector
- Updated tests (12 passing)

Phase 4: Missing Providers (16 tests total)
- provider-apt: update, install, remove, upgrade, isInstalled (4 tests)
- provider-caddy: version, reload, validate, status, start, stop (4 tests)
- provider-gist: get, getFile, create, update, list (5 tests)
- provider-interactive: shell, isPtySupported (3 tests)

All packages use defineProvider pattern with mock/real implementations.


 packages/audit/src/collector.ts                    |  82 ++++++++-
 packages/audit/src/index.ts                        |   2 +-
 packages/audit/src/types.ts                        |  34 +++-
 packages/audit/tests/collector.test.ts             |  38 +++++
 packages/provider-apt/package.json                 |  35 ++++
 packages/provider-apt/src/index.ts                 |   6 +
 packages/provider-apt/src/provider.ts              | 127 ++++++++++++++
 packages/provider-apt/tests/apt.test.ts            |  29 ++++
 packages/provider-apt/tsconfig.json                |  28 ++++
 packages/provider-caddy/package.json               |  35 ++++
 packages/provider-caddy/src/index.ts               |   6 +
 packages/provider-caddy/src/provider.ts            | 152 +++++++++++++++++
 packages/provider-caddy/tests/caddy.test.ts        |  28 ++++
 packages/provider-caddy/tsconfig.json              |  28 ++++
 packages/provider-gist/package.json                |  35 ++++
 packages/provider-gist/src/index.ts                |   6 +
 packages/provider-gist/src/provider.ts             | 183 +++++++++++++++++++++
 packages/provider-gist/tests/gist.test.ts          |  35 ++++
 packages/provider-gist/tsconfig.json               |  28 ++++
 packages/provider-interactive/package.json         |  36 ++++
 packages/provider-interactive/src/index.ts         |   6 +
 packages/provider-interactive/src/provider.ts      | 174 ++++++++++++++++++++
 .../provider-interactive/tests/interactive.test.ts |  28 ++++
 packages/provider-interactive/tsconfig.json        |  28 ++++
 24 files changed, 1186 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/audit/src/collector.ts b/packages/audit/src/collector.ts
index 9989a60..c13713b 100644
--- a/packages/audit/src/collector.ts
+++ b/packages/audit/src/collector.ts
@@ -3,7 +3,7 @@
  */
 
 import type { Grant } from '@mset/grants';
-import type { AuditEntry, AuditAction, AuditTrail } from './types.js';
+import type { AuditEntry, AuditAction, AuditTrail, EvidenceEventType, EvidenceEntry } from './types.js';
 
 /**
  * Generates unique IDs for audit entries
@@ -18,6 +18,86 @@ function generateId(): string {
  */
 export class AuditCollector implements AuditTrail {
     entries: AuditEntry[] = [];
+    evidence: EvidenceEntry[] = [];
+
+    /**
+     * Capture evidence for audit trail (StateGrant-style).
+     * 
+     * @example
+     * ```typescript
+     * ctx.audit.captureEvidence('secret:resolved', {
+     *     name: 'PROXMOX_API_TOKEN',
+     *     source: 'vault',
+     * });
+     * ```
+     */
+    captureEvidence(
+        eventType: EvidenceEventType,
+        data: Record<string, unknown>,
+        source?: string
+    ): EvidenceEntry {
+        const entry: EvidenceEntry = {
+            eventType,
+            timestamp: new Date(),
+            description: this.describeEvidenceEvent(eventType, data),
+            data,
+            source,
+        };
+        this.evidence.push(entry);
+
+        // Also record as an audit entry for unified trail
+        this.record(
+            'evidence',
+            source ?? 'system',
+            entry.description,
+            { evidence: entry }
+        );
+
+        return entry;
+    }
+
+    /**
+     * Generate human-readable description for evidence events.
+     */
+    private describeEvidenceEvent(eventType: EvidenceEventType, data: Record<string, unknown>): string {
+        switch (eventType) {
+            case 'secret:resolved':
+                return `Secret '${data.name ?? 'unknown'}' resolved from ${data.source ?? 'unknown'}`;
+            case 'secret:missed':
+                return `Secret '${data.name ?? 'unknown'}' was requested but not found`;
+            case 'provider:invoked':
+                return `Provider '${data.provider ?? 'unknown'}' method '${data.method ?? 'unknown'}' invoked`;
+            case 'command:executed':
+                return `Command executed: ${String(data.command ?? 'unknown').substring(0, 50)}`;
+            case 'lxc:entered':
+                return `Entered LXC container ${data.vmid ?? data.container ?? 'unknown'}`;
+            case 'ssh:connected':
+                return `SSH connected to ${data.host ?? 'unknown'}`;
+            case 'file:read':
+                return `File read: ${data.path ?? 'unknown'}`;
+            case 'file:written':
+                return `File written: ${data.path ?? 'unknown'}`;
+            case 'state:changed':
+                return `State changed: ${data.description ?? 'unknown operation'}`;
+            default:
+                return `Evidence: ${eventType}`;
+        }
+    }
+
+    /**
+     * Get all evidence entries.
+     */
+    getEvidence(): EvidenceEntry[] {
+        return this.evidence;
+    }
+
+    /**
+     * Get evidence by event type.
+     */
+    getEvidenceByType(eventType: EvidenceEventType): EvidenceEntry[] {
+        return this.evidence.filter(e => e.eventType === eventType);
+    }
+
 
     /**
      * Record an action
diff --git a/packages/audit/src/index.ts b/packages/audit/src/index.ts
index c501975..2b740b5 100644
--- a/packages/audit/src/index.ts
+++ b/packages/audit/src/index.ts
@@ -2,7 +2,7 @@
  * @mset/audit - Public API
  */
 
-export type { AuditEntry, AuditAction, AuditTrail } from './types.js';
+export type { AuditEntry, AuditAction, AuditTrail, EvidenceEventType, EvidenceEntry } from './types.js';
 export { AuditCollector, globalAudit } from './collector.js';
 export { AuditVisitor, createAuditVisitor } from './visitor.js';
 export type { Observer } from './visitor.js';
diff --git a/packages/audit/src/types.ts b/packages/audit/src/types.ts
index e7425f2..6be2b55 100644
--- a/packages/audit/src/types.ts
+++ b/packages/audit/src/types.ts
@@ -12,7 +12,38 @@ export type AuditAction =
     | 'assertGrant'    // Grant assertion
     | 'spawn'          // Context spawn
     | 'use'            // Provider attachment
-    | 'close';         // Context close
+    | 'close'          // Context close
+    | 'evidence';      // Evidence capture (StateGrant-style)
+
+/**
+ * Types of evidence events (inspired by historical StateGrant)
+ */
+export type EvidenceEventType =
+    | 'secret:resolved'     // Secret was accessed
+    | 'secret:missed'       // Secret was requested but not found
+    | 'provider:invoked'    // Provider method was called
+    | 'command:executed'    // Shell command was run
+    | 'lxc:entered'         // LXC container session started
+    | 'ssh:connected'       // SSH connection established
+    | 'file:read'           // File was read
+    | 'file:written'        // File was written
+    | 'state:changed';      // State-changing operation completed
+
+/**
+ * Evidence entry for detailed audit tracking
+ */
+export interface EvidenceEntry {
+    /** Type of evidence event */
+    eventType: EvidenceEventType;
+    /** Timestamp of the event */
+    timestamp: Date;
+    /** Human-readable description */
+    description: string;
+    /** Event-specific data */
+    data: Record<string, unknown>;
+    /** Source that generated this evidence (e.g., provider name) */
+    source?: string;
+}
 
 /**
  * A single audit log entry
@@ -44,6 +75,7 @@ export interface AuditEntry {
         result?: 'success' | 'failure';
         error?: string;
         durationMs?: number;
+        evidence?: EvidenceEntry;
     };
 
     /** Execution mode used */
diff --git a/packages/audit/tests/collector.test.ts b/packages/audit/tests/collector.test.ts
index 9179354..64a6bd3 100644
--- a/packages/audit/tests/collector.test.ts
+++ b/packages/audit/tests/collector.test.ts
@@ -77,6 +77,44 @@ describe('AuditCollector', () => {
             expect(json.entries[0]!.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/);
         });
     });
+
+    describe('captureEvidence()', () => {
+        it('should capture secret:resolved evidence', () => {
+            const evidence = collector.captureEvidence('secret:resolved', {
+                name: 'API_KEY',
+                source: 'vault',
+            }, 'provider-test');
+
+            expect(collector.evidence.length).toBe(1);
+            expect(evidence.eventType).toBe('secret:resolved');
+            expect(evidence.data.name).toBe('API_KEY');
+            expect(evidence.source).toBe('provider-test');
+        });
+
+        it('should generate description for evidence events', () => {
+            const evidence = collector.captureEvidence('command:executed', {
+                command: 'apt update',
+            });
+
+            expect(evidence.description).toContain('apt update');
+        });
+
+        it('should also create an audit entry for evidence', () => {
+            collector.captureEvidence('lxc:entered', { vmid: 100 });
+
+            expect(collector.entries.length).toBe(1);
+            expect(collector.entries[0]!.action).toBe('evidence');
+        });
+
+        it('should filter evidence by type', () => {
+            collector.captureEvidence('secret:resolved', { name: 'KEY1' });
+            collector.captureEvidence('command:executed', { command: 'ls' });
+            collector.captureEvidence('secret:resolved', { name: 'KEY2' });
+
+            const secrets = collector.getEvidenceByType('secret:resolved');
+            expect(secrets.length).toBe(2);
+        });
+    });
 });
 
 describe('globalAudit', () => {
diff --git a/packages/provider-apt/package.json b/packages/provider-apt/package.json
new file mode 100644
index 0000000..6e2d1e9
--- /dev/null
+++ b/packages/provider-apt/package.json
@@ -0,0 +1,35 @@
+{
+    "name": "@mset/provider-apt",
+    "version": "0.1.0",
+    "description": "APT package manager provider for MSET",
+    "type": "module",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run"
+    },
+    "dependencies": {
+        "@mset/contrib": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
+        "typescript": "^5.7.2",
+        "vitest": "^2.1.8"
+    },
+    "keywords": [
+        "mset",
+        "provider",
+        "apt",
+        "package-manager",
+        "linux"
+    ],
+    "license": "ISC"
+}
\ No newline at end of file
diff --git a/packages/provider-apt/src/index.ts b/packages/provider-apt/src/index.ts
new file mode 100644
index 0000000..158386f
--- /dev/null
+++ b/packages/provider-apt/src/index.ts
@@ -0,0 +1,6 @@
+/**
+ * @mset/provider-apt - Public API
+ */
+
+export { AptProvider } from './provider.js';
+export type { AptAPI, AptResult } from './provider.js';
diff --git a/packages/provider-apt/src/provider.ts b/packages/provider-apt/src/provider.ts
new file mode 100644
index 0000000..2553449
--- /dev/null
+++ b/packages/provider-apt/src/provider.ts
@@ -0,0 +1,127 @@
+/**
+ * @mset/provider-apt - APT Package Manager Provider
+ * 
+ * Provides APT operations for Debian/Ubuntu systems.
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant } from '@mset/grants';
+
+/**
+ * Result of an APT operation
+ */
+export interface AptResult {
+    success: boolean;
+    exitCode: number;
+    stdout: string;
+    stderr: string;
+}
+
+/**
+ * APT provider API
+ */
+export interface AptAPI {
+    /** Run apt-get update */
+    update(): Promise<AptResult>;
+    /** Install packages */
+    install(packages: string[]): Promise<AptResult>;
+    /** Remove packages */
+    remove(packages: string[]): Promise<AptResult>;
+    /** Upgrade all packages */
+    upgrade(): Promise<AptResult>;
+    /** Check if a package is installed */
+    isInstalled(packageName: string): Promise<boolean>;
+}
+
+/**
+ * Execute an apt command
+ */
+function execApt(args: string[]): Promise<AptResult> {
+    return new Promise((resolve) => {
+        const proc = spawn('apt-get', args, { shell: false });
+        let stdout = '';
+        let stderr = '';
+
+        proc.stdout.on('data', (data) => { stdout += data.toString(); });
+        proc.stderr.on('data', (data) => { stderr += data.toString(); });
+
+        proc.on('close', (code) => {
+            resolve({
+                success: code === 0,
+                exitCode: code ?? 1,
+                stdout,
+                stderr,
+            });
+        });
+
+        proc.on('error', (err) => {
+            resolve({
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message,
+            });
+        });
+    });
+}
+
+/**
+ * Create mock APT API
+ */
+function createMockAPI(): AptAPI {
+    return {
+        async update(): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: 'Hit:1 http://deb.debian.org/debian bookworm InRelease\nReading package lists... Done', stderr: '' };
+        },
+        async install(packages: string[]): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: `[MOCK] Installing: ${packages.join(', ')}`, stderr: '' };
+        },
+        async remove(packages: string[]): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: `[MOCK] Removing: ${packages.join(', ')}`, stderr: '' };
+        },
+        async upgrade(): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: '[MOCK] 0 upgraded, 0 newly installed, 0 to remove', stderr: '' };
+        },
+        async isInstalled(packageName: string): Promise<boolean> {
+            return packageName === 'curl' || packageName === 'wget';
+        },
+    };
+}
+
+/**
+ * Create real APT API
+ */
+function createRealAPI(): AptAPI {
+    return {
+        async update(): Promise<AptResult> {
+            return execApt(['update']);
+        },
+        async install(packages: string[]): Promise<AptResult> {
+            return execApt(['install', '-y', ...packages]);
+        },
+        async remove(packages: string[]): Promise<AptResult> {
+            return execApt(['remove', '-y', ...packages]);
+        },
+        async upgrade(): Promise<AptResult> {
+            return execApt(['upgrade', '-y']);
+        },
+        async isInstalled(packageName: string): Promise<boolean> {
+            const result = await new Promise<{ exitCode: number }>((resolve) => {
+                const proc = spawn('dpkg', ['-s', packageName]);
+                proc.on('close', (code) => resolve({ exitCode: code ?? 1 }));
+                proc.on('error', () => resolve({ exitCode: 1 }));
+            });
+            return result.exitCode === 0;
+        },
+    };
+}
+
+/**
+ * AptProvider - APT package management
+ */
+export const AptProvider = defineProvider('apt')
+    .requires(capGrant('execute'))
+    .withMock((): AptAPI => createMockAPI())
+    .withReal((): AptAPI => createRealAPI())
+    .build();
diff --git a/packages/provider-apt/tests/apt.test.ts b/packages/provider-apt/tests/apt.test.ts
new file mode 100644
index 0000000..22fb534
--- /dev/null
+++ b/packages/provider-apt/tests/apt.test.ts
@@ -0,0 +1,29 @@
+import { describe, it, expect } from 'vitest';
+import { AptProvider } from '../src/provider.js';
+
+describe('AptProvider Mock', () => {
+    it('should update package lists', async () => {
+        const api = AptProvider.createMock(undefined);
+        const result = await api.update();
+        expect(result.success).toBe(true);
+    });
+
+    it('should install packages', async () => {
+        const api = AptProvider.createMock(undefined);
+        const result = await api.install(['curl', 'wget']);
+        expect(result.success).toBe(true);
+        expect(result.stdout).toContain('curl');
+    });
+
+    it('should remove packages', async () => {
+        const api = AptProvider.createMock(undefined);
+        const result = await api.remove(['curl']);
+        expect(result.success).toBe(true);
+    });
+
+    it('should check if package is installed', async () => {
+        const api = AptProvider.createMock(undefined);
+        expect(await api.isInstalled('curl')).toBe(true);
+        expect(await api.isInstalled('nonexistent')).toBe(false);
+    });
+});
diff --git a/packages/provider-apt/tsconfig.json b/packages/provider-apt/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/provider-apt/tsconfig.json
@@ -0,0 +1,28 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "lib": [
+            "ES2022"
+        ],
+        "strict": true,
+        "declaration": true,
+        "declarationMap": true,
+        "sourceMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src",
+        "skipLibCheck": true,
+        "esModuleInterop": true,
+        "incremental": true,
+        "tsBuildInfoFile": "./.tsbuildinfo"
+    },
+    "include": [
+        "src/**/*"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/packages/provider-caddy/package.json b/packages/provider-caddy/package.json
new file mode 100644
index 0000000..defde63
--- /dev/null
+++ b/packages/provider-caddy/package.json
@@ -0,0 +1,35 @@
+{
+    "name": "@mset/provider-caddy",
+    "version": "0.1.0",
+    "description": "Caddy web server provider for MSET",
+    "type": "module",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run"
+    },
+    "dependencies": {
+        "@mset/contrib": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
```

</details>

---

### Commit: `cb86b2b`

**Message**: feat: add @mset/provider-registry and @mset/client-fluent packages

```
Author: vanderstack
Date: Sat Dec 27 15:35:36 2025 -0700

feat: add @mset/provider-registry and @mset/client-fluent packages

- @mset/provider-registry: Opt-in registry for IDE discoverability and tree-shaking
  - createRegistry() factory for building typed registries
  - Immutable add/merge operations
  - 10 passing unit tests

- @mset/client-fluent: DX-focused fluent API facade
  - FluentContext with chainable ssh(), exec(), shell() methods
  - FluentSshConnection for remote operations
  - unwrap() code generator to convert fluent chains to explicit code
  - Trace recording for unwrap support
  - 8 passing unit tests


 packages/client-fluent/package.json               |  43 +++++
 packages/client-fluent/src/fluent-context.ts      | 225 ++++++++++++++++++++++
 packages/client-fluent/src/index.ts               |  32 +++
 packages/client-fluent/src/unwrap.ts              | 212 ++++++++++++++++++++
 packages/client-fluent/tests/fluent.test.ts       |  72 +++++++
 packages/client-fluent/tsconfig.json              |  28 +++
 packages/provider-registry/package.json           |  38 ++++
 packages/provider-registry/src/index.ts           |   6 +
 packages/provider-registry/src/registry.ts        | 146 ++++++++++++++
 packages/provider-registry/tests/registry.test.ts | 127 ++++++++++++
 packages/provider-registry/tsconfig.json          |  28 +++
 11 files changed, 957 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
new file mode 100644
index 0000000..51fc549
--- /dev/null
+++ b/packages/client-fluent/package.json
@@ -0,0 +1,43 @@
+{
+    "name": "@mset/client-fluent",
+    "version": "0.1.0",
+    "description": "DX-focused fluent API facade for infrastructure workflows",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "fluent",
+        "api",
+        "infrastructure",
+        "dx",
+        "workflow"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/client": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/provider-registry": "workspace:*",
+        "@mset/provider-ssh": "workspace:*",
+        "@mset/provider-shell": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
new file mode 100644
index 0000000..b70dc4e
--- /dev/null
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -0,0 +1,225 @@
+/**
+ * @mset/client-fluent - Fluent Context Implementation
+ * 
+ * A DX-focused wrapper around IContext that provides chainable methods
+ * for common infrastructure operations.
+ */
+
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { createContext, capGrant } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+import type { SshConnection } from '@mset/provider-ssh';
+import { ShellProvider } from '@mset/provider-shell';
+import type { ShellAPI } from '@mset/provider-shell';
+
+/**
+ * Trace record for unwrap() code generation.
+ * Records operations performed on the fluent context.
+ */
+export interface FluentTraceRecord {
+    readonly operation: string;
+    readonly providerName: string;
+    readonly method: string;
+    readonly args: unknown[];
+    readonly timestamp: number;
+}
+
+/**
+ * Options for creating a fluent context.
+ */
+export interface FluentContextOptions {
+    /** Enable trace recording for unwrap() */
+    trace?: boolean;
+}
+
+/**
+ * FluentContext - A chainable wrapper around IContext.
+ * 
+ * Provides a DX-focused API for common infrastructure operations.
+ * Use this for quick prototyping and troubleshooting.
+ * 
+ * @example
+ * const ctx = createFluentContext();
+ * const result = await ctx.ssh('gateway').exec('uptime');
+ */
+export class FluentContext {
+    private readonly _ctx: IContext<Grant>;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    constructor(ctx: IContext<Grant>, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._ctx = ctx;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying IContext.
+     * Use this when you need to access the full context API.
+     */
+    get context(): IContext<Grant> {
+        return this._ctx;
+    }
+
+    /**
+     * Get the trace records for unwrap().
+     */
+    get trace(): readonly FluentTraceRecord[] {
+        return this._trace;
+    }
+
+    /**
+     * Assert a grant on the context.
+     * Returns a new FluentContext with the grant asserted.
+     */
+    async assertGrant(grant: Grant): Promise<FluentContext> {
+        this._recordTrace('context', 'assertGrant', [grant]);
+        const newCtx = await this._ctx.assertGrant(grant);
+        return new FluentContext(newCtx, this._options, this._trace);
+    }
+
+    /**
+     * Authorize for real execution.
+     * Convenience method for asserting the 'execute' capability.
+     */
+    async authorize(): Promise<FluentContext> {
+        return this.assertGrant(capGrant('execute'));
+    }
+
+    /**
+     * Connect to a remote host via SSH.
+     * Returns a FluentSshConnection for further operations.
+     */
+    async ssh(host: string): Promise<FluentSshConnection> {
+        this._recordTrace('ssh', 'connect', [host]);
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        const sshApi = this._ctx.use(SshProvider) as any;
+        const conn = await sshApi.connect(host);
+        return new FluentSshConnection(conn, this._options, this._trace);
+    }
+
+    /**
+     * Execute a shell command on the current context.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        this._recordTrace('shell', 'exec', [command]);
+        const shell = this._ctx.use(ShellProvider) as ShellAPI;
+        const result = await shell.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
+    }
+
+    /**
+     * Get the shell provider API for more complex operations.
+     */
+    shell(): ShellAPI {
+        this._recordTrace('shell', 'use', []);
+        return this._ctx.use(ShellProvider) as ShellAPI;
+    }
+
+    private _recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this._options.trace) {
+            this._trace.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
+    }
+}
+
+/**
+ * FluentSshConnection - A wrapper around an SSH connection.
+ * 
+ * Provides chainable methods for remote operations.
+ */
+export class FluentSshConnection {
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    private readonly _conn: any;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    constructor(conn: any, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._conn = conn;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying connection.
+     */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    get connection(): any {
+        return this._conn;
+    }
+
+    /**
+     * Get the host name.
+     */
+    get host(): string {
+        return this._conn.host;
+    }
+
+    /**
+     * Get a FluentContext for the remote host.
+     * Use this to chain further operations on the remote.
+     */
+    get remote(): FluentContext {
+        return new FluentContext(this._conn.context, this._options, this._trace);
+    }
+
+    /**
+     * Execute a command on the remote host.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number; host: string }> {
+        this._recordTrace('ssh', 'exec', [command]);
+        const result = await this._conn.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode, host: result.host };
+    }
+
+    /**
+     * Close the SSH connection.
+     */
+    async close(): Promise<void> {
+        this._recordTrace('ssh', 'close', []);
+        await this._conn.close();
+    }
+
+    private _recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this._options.trace) {
+            this._trace.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
+    }
+}
+
+/**
+ * Create a new FluentContext.
+ * 
+ * @param options - Configuration options
+ * @returns A new FluentContext ready for use
+ * 
+ * @example
+ * // Basic usage
+ * const ctx = createFluentContext();
+ * await ctx.authorize();
+ * await ctx.exec('echo hello');
+ * 
+ * @example
+ * // With tracing for unwrap()
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.ssh('gateway').exec('uptime');
+ * console.log(unwrap(ctx)); // Generates explicit code
+ */
+export function createFluentContext(options: FluentContextOptions = {}): FluentContext {
+    const ctx = createContext();
+    return new FluentContext(ctx as IContext<Grant>, options);
+}
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
new file mode 100644
index 0000000..4b2ece9
--- /dev/null
+++ b/packages/client-fluent/src/index.ts
@@ -0,0 +1,32 @@
+/**
+ * @mset/client-fluent - Public API
+ * 
+ * DX-focused fluent API for infrastructure workflows.
+ * Use this for quick prototyping and troubleshooting.
+ * 
+ * @example
+ * import { createFluentContext, unwrap } from '@mset/client-fluent';
+ * 
+ * // Quick prototyping
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.authorize();
+ * const conn = await ctx.ssh('gateway');
+ * await conn.exec('uptime');
+ * 
+ * // Generate explicit code for production
+ * console.log(unwrap(ctx));
+ */
+
+export {
+    FluentContext,
+    FluentSshConnection,
+    createFluentContext,
+} from './fluent-context.js';
+
+export type {
+    FluentContextOptions,
+    FluentTraceRecord,
+} from './fluent-context.js';
+
+export { unwrap } from './unwrap.js';
+export type { UnwrapOptions } from './unwrap.js';
diff --git a/packages/client-fluent/src/unwrap.ts b/packages/client-fluent/src/unwrap.ts
new file mode 100644
index 0000000..48640a0
--- /dev/null
+++ b/packages/client-fluent/src/unwrap.ts
@@ -0,0 +1,212 @@
+/**
+ * @mset/client-fluent - Unwrap Code Generator
+ * 
+ * Converts fluent API traces into explicit composition code.
+ * This is the "Pit of Success" feature - users learn the underlying API
+ * by seeing what their fluent code translates to.
+ */
+
+import type { FluentContext, FluentTraceRecord } from './fluent-context.js';
+
+/**
+ * Options for the unwrap() function.
+ */
+export interface UnwrapOptions {
+    /** Include comments explaining each step */
+    comments?: boolean;
+    /** Variable name for the initial context */
+    contextName?: string;
+    /** Whether to include imports */
+    includeImports?: boolean;
+}
+
+/**
+ * Generate explicit composition code from a FluentContext's trace.
+ * 
+ * This function takes a FluentContext that was created with `{ trace: true }`
+ * and generates the equivalent explicit composition code that would produce
+ * the same operations.
+ * 
+ * @param ctx - A FluentContext with tracing enabled
+ * @param options - Configuration for code generation
+ * @returns TypeScript code as a string
+ * 
+ * @example
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.authorize();
+ * const conn = await ctx.ssh('gateway');
+ * await conn.exec('uptime');
+ * 
+ * const code = unwrap(ctx);
+ * // Output:
+ * // import { createContext, capGrant } from '@mset/client';
+ * // import { SshProvider } from '@mset/provider-ssh';
+ * // 
+ * // const ctx = createContext();
+ * // const ctx1 = await ctx.assertGrant(capGrant('execute'));
+ * // const ssh = ctx1.use(SshProvider);
+ * // const conn = await ssh.connect('gateway');
+ * // await conn.exec('uptime');
+ */
+export function unwrap(ctx: FluentContext, options: UnwrapOptions = {}): string {
+    const {
+        comments = true,
+        contextName = 'ctx',
+        includeImports = true,
+    } = options;
+
+    const trace = ctx.trace;
+    if (trace.length === 0) {
+        return comments
+            ? '// No operations recorded. Make sure to create FluentContext with { trace: true }'
+            : '';
+    }
+
+    const lines: string[] = [];
+    const imports: Set<string> = new Set();
+    const providerImports: Map<string, string> = new Map();
+
+    // Collect required imports
+    for (const record of trace) {
+        if (record.providerName === 'context') {
+            imports.add('createContext');
+            if (record.method === 'assertGrant') {
+                imports.add('capGrant');
+            }
+        } else if (record.providerName === 'ssh') {
+            providerImports.set('@mset/provider-ssh', 'SshProvider');
+        } else if (record.providerName === 'shell') {
+            providerImports.set('@mset/provider-shell', 'ShellProvider');
+        }
+    }
+
+    // Generate imports
+    if (includeImports) {
+        if (imports.size > 0) {
+            lines.push(`import { ${Array.from(imports).join(', ')} } from '@mset/client';`);
+        }
+        for (const [pkg, provider] of providerImports) {
+            lines.push(`import { ${provider} } from '${pkg}';`);
+        }
+        if (imports.size > 0 || providerImports.size > 0) {
+            lines.push('');
+        }
+    }
+
+    // Track variable names
+    let ctxCounter = 0;
+    let currentContext = contextName;
+    const varNames: Map<string, string> = new Map();
+
+    // Generate context creation
+    if (comments) {
+        lines.push('// Create the initial context');
+    }
+    lines.push(`const ${contextName} = createContext();`);
+
+    // Generate operations
+    for (const record of trace) {
+        if (record.providerName === 'context') {
+            if (record.method === 'assertGrant') {
+                ctxCounter++;
+                const newCtx = `${contextName}${ctxCounter}`;
+                const grantArg = formatArg(record.args[0]);
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Assert grant for execution capability');
+                }
+                lines.push(`const ${newCtx} = await ${currentContext}.assertGrant(${grantArg});`);
+                currentContext = newCtx;
+            }
+        } else if (record.providerName === 'ssh') {
+            if (record.method === 'connect') {
+                const host = record.args[0] as string;
+                if (!varNames.has('ssh')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach SSH provider');
+                    }
+                    lines.push(`const ssh = ${currentContext}.use(SshProvider);`);
+                    varNames.set('ssh', 'ssh');
+                }
+                if (comments) {
+                    lines.push('');
+                    lines.push(`// Connect to remote host: ${host}`);
+                }
+                lines.push(`const conn = await ssh.connect('${host}');`);
+                varNames.set('conn', 'conn');
+            } else if (record.method === 'exec') {
+                const cmd = record.args[0] as string;
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Execute command on remote');
+                }
+                lines.push(`await conn.exec('${escapeString(cmd)}');`);
+            } else if (record.method === 'close') {
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Close the SSH connection');
+                }
+                lines.push('await conn.close();');
+            }
+        } else if (record.providerName === 'shell') {
+            if (record.method === 'use') {
+                if (!varNames.has('shell')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach Shell provider');
+                    }
+                    lines.push(`const shell = ${currentContext}.use(ShellProvider);`);
+                    varNames.set('shell', 'shell');
+                }
+            } else if (record.method === 'exec') {
+                const cmd = record.args[0] as string;
+                if (!varNames.has('shell')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach Shell provider');
+                    }
+                    lines.push(`const shell = ${currentContext}.use(ShellProvider);`);
+                    varNames.set('shell', 'shell');
+                }
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Execute shell command');
+                }
```

</details>

---

### Commit: `92c2c97`

**Message**: feat(docs): add Package Tour interactive visualization

```
Author: MSET Agent
Date: Sat Dec 27 11:47:54 2025 -0700

feat(docs): add Package Tour interactive visualization

- Added /package-tour route
- Implemented interactive package dependency graph
- Added detailed package metadata for all 33 packages
- Integrated into main navigation


 apps/docs/src/App.tsx                           |   2 +
 apps/docs/src/components/Layout.tsx             |   1 +
 apps/docs/src/pages/interactive/PackageTour.tsx | 198 ++++++++++++++++++++++++
 3 files changed, 201 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index fb49a6c..39a7277 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -26,6 +26,7 @@ import { AddingProviderGuidePage } from './pages/contributing/AddingProviderGuid
 import { AddingExtensionGuidePage } from './pages/contributing/AddingExtensionGuide'
 import { ArchitectureDecisionsPage } from './pages/contributing/ArchitectureDecisions'
 import { PlaygroundPage } from './pages/interactive/Playground'
+import { PackageTourPage } from './pages/interactive/PackageTour'
 
 function App() {
   return (
@@ -58,6 +59,7 @@ function App() {
           <Route path="contributing/new-extension" element={<AddingExtensionGuidePage />} />
           <Route path="contributing/decisions" element={<ArchitectureDecisionsPage />} />
           <Route path="playground" element={<PlaygroundPage />} />
+          <Route path="package-tour" element={<PackageTourPage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index bce57c9..57f5ec4 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -8,6 +8,7 @@ const navItems = [
     { path: '/architecture', label: 'Architecture' },
     { path: '/contributing', label: 'Contributing' },
     { path: '/playground', label: 'Playground' },
+    { path: '/package-tour', label: 'Package Tour' },
 ]
 
 const conceptItems = [
diff --git a/apps/docs/src/pages/interactive/PackageTour.tsx b/apps/docs/src/pages/interactive/PackageTour.tsx
new file mode 100644
index 0000000..4e202be
--- /dev/null
+++ b/apps/docs/src/pages/interactive/PackageTour.tsx
@@ -0,0 +1,198 @@
+import { useState } from 'react'
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+// ============================================================================
+// Data
+// ============================================================================
+
+type Layer = '0-primitives' | '1-execution' | '2-extensions' | '3-providers' | '4-client'
+
+interface PackageNode {
+    id: string
+    name: string
+    layer: Layer
+    description: string
+    dependencies: string[]
+}
+
+const packages: PackageNode[] = [
+    // Layer 4: Client (Top Level)
+    { id: 'client', name: '@mset/client', layer: '4-client', description: 'Batteries-included entry point', dependencies: ['context', 'grants', 'executor', 'exec-trace', 'exec-mock', 'exec-dryrun', 'exec-real', 'audit', 'contrib', 'extension-registry'] },
+
+    // Layer 3: Providers
+    { id: 'provider-ansible', name: '@mset/provider-ansible', layer: '3-providers', description: 'Ansible automation provider', dependencies: ['contrib'] },
+    { id: 'provider-kubernetes', name: '@mset/provider-kubernetes', layer: '3-providers', description: 'Kubernetes provider', dependencies: ['contrib'] },
+    { id: 'provider-terraform', name: '@mset/provider-terraform', layer: '3-providers', description: 'Terraform provider', dependencies: ['contrib'] },
+    { id: 'provider-docker-compose', name: '@mset/provider-docker-compose', layer: '3-providers', description: 'Docker Compose provider', dependencies: ['contrib'] },
+    { id: 'provider-fs', name: '@mset/provider-fs', layer: '3-providers', description: 'Filesystem provider', dependencies: ['contrib'] },
+    { id: 'provider-shell', name: '@mset/provider-shell', layer: '3-providers', description: 'Shell execution provider', dependencies: ['contrib'] },
+    { id: 'provider-ssh', name: '@mset/provider-ssh', layer: '3-providers', description: 'SSH provider', dependencies: ['contrib'] },
+    { id: 'provider-tailscale', name: '@mset/provider-tailscale', layer: '3-providers', description: 'Tailscale provider', dependencies: ['contrib'] },
+    { id: 'provider-satchel', name: '@mset/provider-satchel', layer: '3-providers', description: 'Satchel secret provider', dependencies: ['contrib'] },
+    { id: 'provider-json', name: '@mset/provider-json', layer: '3-providers', description: 'JSON manipulation provider', dependencies: ['contrib'] },
+
+    // Layer 2: Extensions & Core Features
+    { id: 'contrib', name: '@mset/contrib', layer: '2-extensions', description: 'Provider authoring kit', dependencies: ['context', 'grants'] },
+    { id: 'audit', name: '@mset/audit', layer: '2-extensions', description: 'Visitor-pattern auditing', dependencies: ['context'] },
+    { id: 'extension-registry', name: '@mset/extension-registry', layer: '2-extensions', description: 'Runtime extension discovery', dependencies: [] },
+    { id: 'prod-guard', name: '@mset/prod-guard', layer: '2-extensions', description: 'Production safety rails', dependencies: ['context'] },
+    { id: 'context-topology', name: '@mset/context-topology', layer: '2-extensions', description: 'Topology awareness', dependencies: ['context'] },
+    { id: 'context-secrets', name: '@mset/context-secrets', layer: '2-extensions', description: 'Secret resolution', dependencies: ['context'] },
+
+    // Layer 1: Execution Modes
+    { id: 'exec-trace', name: '@mset/exec-trace', layer: '1-execution', description: 'Safe tracing executor', dependencies: ['executor'] },
+    { id: 'exec-mock', name: '@mset/exec-mock', layer: '1-execution', description: 'Simulation executor', dependencies: ['executor'] },
+    { id: 'exec-dryrun', name: '@mset/exec-dryrun', layer: '1-execution', description: 'Dry-run verification', dependencies: ['executor'] },
+    { id: 'exec-real', name: '@mset/exec-real', layer: '1-execution', description: 'Real side-effect executor', dependencies: ['executor'] },
+
+    // Layer 0: Primitives
+    { id: 'context', name: '@mset/context', layer: '0-primitives', description: 'The core container', dependencies: ['grants', 'grants-info'] },
+    { id: 'grants', name: '@mset/grants', layer: '0-primitives', description: 'Phantom type system', dependencies: [] },
+    { id: 'grants-info', name: '@mset/grants-info', layer: '0-primitives', description: 'Runtime introspection', dependencies: ['grants'] },
+    { id: 'executor', name: '@mset/executor', layer: '0-primitives', description: 'Execution interface', dependencies: ['grants'] },
+    { id: 'agent-errors', name: '@mset/agent-errors', layer: '0-primitives', description: 'Diagnostic error system', dependencies: [] },
+]
+
+const layers = [
+    { id: '4-client', label: 'Client (Batteries Included)', color: 'bg-purple-500' },
+    { id: '3-providers', label: 'Providers', color: 'bg-blue-500' },
+    { id: '2-extensions', label: 'Extensions & Features', color: 'bg-emerald-500' },
+    { id: '1-execution', label: 'Execution Modes', color: 'bg-amber-500' },
+    { id: '0-primitives', label: 'Primitives', color: 'bg-slate-500' },
+]
+
+// ============================================================================
+// Component
+// ============================================================================
+
+export function PackageTourPage() {
+    const [selectedPkg, setSelectedPkg] = useState<PackageNode | null>(null)
+    const [hoveredPkg, setHoveredPkg] = useState<string | null>(null)
+
+    const getOpacity = (pkgId: string) => {
+        if (!hoveredPkg && !selectedPkg) return 1
+        const activeId = hoveredPkg || selectedPkg?.id
+        if (activeId === pkgId) return 1
+
+        // Check if connected
+        const activePkg = packages.find(p => p.id === activeId)
+        if (activePkg?.dependencies.includes(pkgId)) return 1 // Is dependency of active
+
+        // Check if active is dependency of this (reverse)
+        const thisPkg = packages.find(p => p.id === pkgId)
+        if (thisPkg?.dependencies.includes(activeId!)) return 1
+
+        return 0.3
+    }
+
+    return (
+        <div className="max-w-7xl mx-auto">
+            <div className="mb-8">
+                <Badge variant="secondary" className="mb-4 bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
+                    Architecture
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Package Tour</h1>
+                <p className="text-xl text-slate-400">
+                    Explore the 33 modular packages that make up the 01 Client.
+                    Click any node to see details.
+                </p>
+            </div>
+
+            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
+                {/* Left Column: Graph Visualization */}
+                <div className="lg:col-span-2 space-y-8">
+                    {layers.map(layer => (
+                        <div key={layer.id} className="relative">
+                            <div className="absolute -left-4 top-1/2 -translate-y-1/2 -translate-x-full">
+                                <div className={`text-xs font-mono uppercase tracking-wider px-2 py-1 rounded ${layer.color} bg-opacity-20 text-slate-300`}>
+                                    {layer.label}
+                                </div>
+                            </div>
+                            <div className="flex flex-wrap gap-3">
+                                {packages.filter(p => p.layer === layer.id).map(pkg => (
+                                    <button
+                                        key={pkg.id}
+                                        onClick={() => setSelectedPkg(pkg)}
+                                        onMouseEnter={() => setHoveredPkg(pkg.id)}
+                                        onMouseLeave={() => setHoveredPkg(null)}
+                                        className={`
+                      px-3 py-2 rounded border text-sm font-mono transition-all duration-200
+                      ${selectedPkg?.id === pkg.id
+                                                ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
+                                                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
+                                            }
+                    `}
+                                        style={{ opacity: getOpacity(pkg.id) }}
+                                    >
+                                        {pkg.name}
+                                    </button>
+                                ))}
+                            </div>
+                        </div>
+                    ))}
+                </div>
+
+                {/* Right Column: Inspector */}
+                <div className="lg:col-span-1">
+                    <div className="sticky top-8">
+                        {selectedPkg ? (
+                            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
+                                <CardHeader>
+                                    <div className="flex items-center justify-between mb-2">
+                                        <Badge variant="outline" className="font-mono text-xs text-slate-500">
+                                            {selectedPkg.layer}
+                                        </Badge>
+                                    </div>
+                                    <CardTitle className="font-mono text-lg text-indigo-300 break-all">
+                                        {selectedPkg.name}
+                                    </CardTitle>
+                                </CardHeader>
+                                <CardContent className="space-y-6">
+                                    <div>
+                                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Description</h4>
+                                        <p className="text-slate-300 leading-relaxed">
+                                            {selectedPkg.description}
+                                        </p>
+                                    </div>
+
+                                    <div>
+                                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Dependencies</h4>
+                                        {selectedPkg.dependencies.length > 0 ? (
+                                            <div className="flex flex-wrap gap-2">
+                                                {selectedPkg.dependencies.map(dep => (
+                                                    <Badge key={dep} variant="secondary" className="bg-slate-800 text-slate-400 hover:bg-slate-700 cursor-pointer" onClick={() => {
+                                                        const depPkg = packages.find(p => p.id === dep)
+                                                        if (depPkg) setSelectedPkg(depPkg)
+                                                    }}>
+                                                        {dep}
+                                                    </Badge>
+                                                ))}
+                                            </div>
+                                        ) : (
+                                            <span className="text-slate-600 italic">No internal dependencies</span>
+                                        )}
+                                    </div>
+
+                                    <div className="pt-4 border-t border-slate-800">
+                                        <a
+                                            href="#"
+                                            className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-2"
+                                            onClick={(e) => e.preventDefault()}
+                                        >
+                                            View Source Code ↗
+                                        </a>
+                                    </div>
+                                </CardContent>
+                            </Card>
+                        ) : (
+                            <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-800 rounded-lg text-slate-600">
+                                Select a package to view details
+                            </div>
+                        )}
+                    </div>
+                </div>
+            </div>
+        </div>
+    )
+}
```

</details>

---

### Commit: `b141bc1`

**Message**: docs: comprehensive package-level architecture diagrams

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:50:21 2025 +0000

docs: comprehensive package-level architecture diagrams


 docs/architecture/packages/CONTEXT_ENGINE.md     | 163 ++++++++++++++-------
 docs/architecture/packages/EXECUTION_PIPELINE.md | 171 ++++++++++++++++-------
 docs/architecture/packages/FOUNDATION.md         |  42 +++---
 docs/architecture/packages/PROVIDER_ECOSYSTEM.md |  94 +++++++------
 docs/architecture/packages/README.md             |   1 +
 5 files changed, 314 insertions(+), 157 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/packages/CONTEXT_ENGINE.md b/docs/architecture/packages/CONTEXT_ENGINE.md
index 242a633..e2db0e7 100644
--- a/docs/architecture/packages/CONTEXT_ENGINE.md
+++ b/docs/architecture/packages/CONTEXT_ENGINE.md
@@ -1,82 +1,151 @@
 # Context Engine Architecture
 
-The Context Engine manages state, configuration, and the extension lifecycle. It is the "spine" of the application.
+The Context Engine manages state, configuration, and the extension lifecycle.
 
-## Core Context (`context`)
+## 1. `context` (Core Implementation)
 
-The `IContext` is the primary interface passed around the system. It uses the **Visitor Pattern** for observation and the **Extension Pattern** for added functionality.
+**Role:** The main state container and API surface.
+**Dependencies:** `grants`, `spawn`, `extension-registry`.
+**Consumers:** `client`, `executor`.
 
 ```mermaid
 classDiagram
     class IContext {
         +assertGrant()
-        +use(Provider)
+        +use()
         +spawn()
-        +extend()
-        +registerVisitor()
     }
 
     class ContextImpl {
         -Grant[] grants
         -Visitor[] visitors
-        -Extension[] extensions
     }
 
-    class Observer {
-        <<Interface>>
-        +onAssertGrant()
-        +onSpawn()
-    }
-
-    class IContextExtension {
-        <<Interface>>
-        +onSpawnRequest()
-        +onSecretResolve()
+    class Spawn {
+        <<Package>>
+        @mset/spawn
     }
 
     IContext <|.. ContextImpl
-    ContextImpl o-- Observer
-    ContextImpl o-- IContextExtension
+    ContextImpl ..> Spawn : Uses for Process Control
 ```
 
-## Extensions & State
+## 2. `spawn` (Process Control)
 
-Specialized packages extend the core context to handle Secrets and Topology (Graph) data.
+**Role:** Low-level wrapper around `child_process` ensuring safety.
+**Dependencies:** None.
+**Consumers:** `context`, `exec-real`.
 
 ```mermaid
-flowchart TD
-    subgraph Core
-        Ctx[Context Core]
+flowchart LR
+    subgraph SpawnPkg["@mset/spawn"]
+        SpawnFn[spawn()]
+        Opts[SpawnOptions]
     end
 
-    subgraph Extensions
-        ExtReg[Extension Registry]
-        TopoExt[Topology Extension]
-        SecExt[Secrets Extension]
+    subgraph Node
+        CP[child_process]
     end
 
-    subgraph Data
-        TopoGraph[Topology Graph]
-        SecretStore[Secret Store]
-    end
+    SpawnFn -- "Sanitizes Args" --> CP
+    SpawnFn -- "Normalizes Signals" --> CP
+```
 
-    Ctx -- "Consults" --> ExtReg
-    ExtReg -- "Loads" --> TopoExt
-    ExtReg -- "Loads" --> SecExt
+## 3. `extension-registry` (Discovery)
 
-    TopoExt -- "Reads" --> TopoGraph
-    SecExt -- "Resolves" --> SecretStore
+**Role:** Global registry for finding Providers and Extensions by name.
+**Dependencies:** None.
+**Consumers:** `context`, `client`.
 
-    note right of TopoExt: Handles 'spawn("node-id")'
-    note right of SecExt: Handles 'resolveSecret("API_KEY")'
+```mermaid
+classDiagram
+    class ExtensionRegistry {
+        +registerProvider(meta)
+        +registerExtension(ext)
+        +getProvider(name)
+    }
+
+    class ProviderMeta {
+        +string name
+        +string package
+    }
+
+    ExtensionRegistry o-- ProviderMeta
 ```
 
-## Package Relationships
+## 4. `topology` (Graph Data)
+
+**Role:** Pure data structures representing infrastructure graphs.
+**Dependencies:** None.
+**Consumers:** `context-topology`.
+
+```mermaid
+classDiagram
+    class Graph {
+        +Node[] nodes
+        +Edge[] edges
+    }
+
+    class Node {
+        +string id
+        +Record metadata
+    }
+
+    Graph *-- Node
+```
 
-- **`context`**: Core implementation.
-- **`spawn`**: Low-level process spawning utilities used by Context.
-- **`extension-registry`**: Hub for finding available extensions.
-- **`topology`**: Pure data structures for infrastructure graphs.
-- **`secrets`**: Interfaces for secret management.
-- **`context-topology`**: Connects `context` + `topology`.
-- **`context-secrets`**: Connects `context` + `secrets`.
+## 5. `secrets` (Secret Management)
+
+**Role:** Interfaces for secret resolution.
+**Dependencies:** None.
+**Consumers:** `context-secrets`.
+
+```mermaid
+classDiagram
+    class ISecretStore {
+        <<Interface>>
+        +resolve(key)
+    }
+
+    class EnvStore {
+        +resolve(key)
+    }
+
+    ISecretStore <|.. EnvStore
+```
+
+## 6. `context-topology` (Topology Extension)
+
+**Role:** Bridges `context` and `topology` to allow spawning by Node ID.
+**Dependencies:** `context`, `topology`.
+**Consumers:** `client`.
+
+```mermaid
+sequenceDiagram
+    participant Ctx as Context
+    participant Ext as TopologyExtension
+    participant Graph as TopologyGraph
+
+    Ctx->>Ext: spawn("prod-db-1")
+    Ext->>Graph: findNode("prod-db-1")
+    Graph-->>Ext: NodeMetadata
+    Ext-->>Ctx: SpawnOptions (Grants)
+```
+
+## 7. `context-secrets` (Secrets Extension)
+
+**Role:** Bridges `context` and `secrets` to allow JIT secret resolution.
+**Dependencies:** `context`, `secrets`.
+**Consumers:** `client`.
+
+```mermaid
+sequenceDiagram
+    participant Ctx as Context
+    participant Ext as SecretsExtension
+    participant Store as SecretStore
+
+    Ctx->>Ext: resolveSecret("API_KEY")
+    Ext->>Store: fetch("API_KEY")
+    Store-->>Ext: "sk-12345"
+    Ext-->>Ctx: "sk-12345"
+```
diff --git a/docs/architecture/packages/EXECUTION_PIPELINE.md b/docs/architecture/packages/EXECUTION_PIPELINE.md
index 7684d6a..911dca3 100644
--- a/docs/architecture/packages/EXECUTION_PIPELINE.md
+++ b/docs/architecture/packages/EXECUTION_PIPELINE.md
@@ -1,77 +1,140 @@
 # Execution Pipeline Architecture
 
-The Execution Pipeline is responsible for actually running commands, or pretending to run them (DryRun/Mock).
+The Execution Pipeline orchestrates how commands are run, monitored, and audited.
 
-## Executor Strategy Pattern
+## 1. `executor` (Orchestrator)
 
-The `executor` package orchestrates the execution flow but delegates the actual work to "Strategies".
+**Role:** High-level API coordinating strategies, audits, and guards.
+**Dependencies:** `exec-*` strategies, `audit`, `prod-guard`.
+**Consumers:** `client`.
 
 ```mermaid
 classDiagram
     class Executor {
-        +exec(command)
+        +exec(cmd)
     }
-
-    class IExecutionStrategy {
+    class IStrategy {
         <<Interface>>
-        +execute(cmd, args)
+        +execute()
     }
 
-    class RealStrategy {
-        +spawnProcess()
-    }
-    class MockStrategy {
-        +matchPattern()
-        +returnFakeResult()
-    }
-    class DryRunStrategy {
-        +logIntent()
-    }
+    Executor o-- IStrategy
+```
+
+## 2. `exec-real` (Real Execution)
+
+**Role:** The strategy that actually runs commands on the OS.
+**Dependencies:** `@mset/spawn`.
+**Consumers:** `executor`.
+
+```mermaid
+flowchart TD
+    ExecReal["exec-real"] --> Spawn["@mset/spawn"]
+    Spawn --> OS["Operating System"]
+```
+
+## 3. `exec-mock` (Mock Execution)
+
+**Role:** Returns fake results based on pattern matching.
+**Dependencies:** None.
+**Consumers:** `executor` (in tests).
+
+```mermaid
+sequenceDiagram
+    participant Strategy as MockStrategy
+    participant Registry as PatternRegistry
+
+    Strategy->>Registry: match("ls -la")
+    Registry-->>Strategy: { stdout: "file1 file2" }
+    Strategy-->>Caller: Result
+```
+
+## 4. `exec-dryrun` (Dry Run)
+
+**Role:** Logs what would happen without doing it.
+**Dependencies:** None.
+**Consumers:** `executor` (user choice).
+
+```mermaid
+flowchart LR
+    Cmd["rm -rf /"] --> DryRun
+    DryRun -- "Console.log" --> Output["[DRYRUN] Would exec: rm -rf /"]
+    DryRun -- "Return Success" --> Result
+```
+
+## 5. `exec-trace` (Trace Recording)
+
+**Role:** Wraps another strategy to record a trace file for replay/debugging.
+**Dependencies:** Any `IStrategy`.
+**Consumers:** `executor`.
+
+```mermaid
+classDiagram
     class TraceStrategy {
-        +recordExecution()
+        -IStrategy inner
+        -TraceLog log
+        +execute(cmd)
     }
 
-    Executor --> IExecutionStrategy : Delegates to
-    IExecutionStrategy <|.. RealStrategy
-    IExecutionStrategy <|.. MockStrategy
-    IExecutionStrategy <|.. DryRunStrategy
-    IExecutionStrategy <|.. TraceStrategy
+    TraceStrategy ..> IStrategy : Decorates
 ```
 
-## Audit & Guardrails
+## 6. `audit` (Compliance Logging)
 
-The execution flow is intercepted by `audit` for compliance logging and `prod-guard` for safety checks.
+**Role:** Records structured logs of every action.
+**Dependencies:** None.
+**Consumers:** `executor`.
 
 ```mermaid
-sequenceDiagram
-    participant User
-    participant Executor
-    participant Guard as Prod-Guard
-    participant Strategy as Execution Strategy
-    participant Audit
-
-    User->>Executor: exec("rm -rf /")
-
-    Executor->>Guard: checkSafety(cmd)
-    alt Unsafe
-        Guard-->>Executor: Blocked!
-        Executor-->>User: Error
-    else Safe
-        Executor->>Audit: logStart(cmd)
-        Executor->>Strategy: execute(cmd)
-        Strategy-->>Executor: Result
-        Executor->>Audit: logEnd(Result)
-        Executor-->>User: Result
-    end
+flowchart LR
+    Exec[Executor] -- "Events" --> Auditor
+    Auditor -- "Writes" --> LogFile["audit.jsonl"]
+    Auditor -- "Streams" --> Stream[Stdout/Pipe]
+```
+
+## 7. `prod-guard` (Safety Interceptor)
+
+**Role:** Blocks dangerous commands in production environments.
+**Dependencies:** None.
+**Consumers:** `executor`.
+
+```mermaid
+flowchart TD
+    Cmd["DROP DATABASE"] --> Guard
+    Guard{Is Prod?}
+
+    Guard -- Yes --> Check{Is Whitelisted?}
+    Guard -- No --> Allow
+
+    Check -- Yes --> Allow
+    Check -- No --> Block["Error: Blocked by Policy"]
 ```
 
-## Package Breakdown
+## 8. `ccm` (Cloud Control)
 
-- **`executor`**: The high-level API.
-- **`exec-real`**: Runs actual node `child_process.spawn`.
-- **`exec-mock`**: Matches commands against pre-defined patterns (for testing).
-- **`exec-dryrun`**: Prints what *would* happen.
-- **`exec-trace`**: Wraps another strategy to record a trace file.
-- **`audit`**: Writes structured logs to disk/streams.
-- **`prod-guard`**: Prevents dangerous commands (e.g., `DROP TABLE`) in production contexts.
-- **`preflight`**: Runs connectivity/dependency checks before complex operations.
+**Role:** Cloud Control Manager - Abstraction for cloud primitives.
+**Dependencies:** Cloud Providers.
+**Consumers:** `executor`.
+
+```mermaid
+classDiagram
+    class CCM {
+        +reconcile()
+        +status()
+    }
+```
+
+## 9. `preflight` (Health Checks)
+
+**Role:** Runs dependency checks before execution.
+**Dependencies:** None.
+**Consumers:** `executor`, `client`.
+
+```mermaid
+flowchart LR
+    Preflight -- "Check" --> Docker[Docker Running?]
+    Preflight -- "Check" --> Net[Internet Access?]
+    Preflight -- "Check" --> Auth[Valid Creds?]
+
+    Docker & Net & Auth --> Report[Health Report]
+```
diff --git a/docs/architecture/packages/FOUNDATION.md b/docs/architecture/packages/FOUNDATION.md
index 385557f..b535d3f 100644
--- a/docs/architecture/packages/FOUNDATION.md
+++ b/docs/architecture/packages/FOUNDATION.md
@@ -4,7 +4,9 @@ This document covers the core type system and error handling primitives that und
 
 ## 1. `grants` (The Phantom Type System)
 
-The `grants` package defines the compile-time permissions that enforce security. It uses "Phantom Types" to track capabilities without runtime overhead.
+**Role:** Defines the compile-time permissions that enforce security.
+**Dependencies:** None (Pure Types).
+**Consumers:** `context`, `executor`, `client`, `contrib`.
 
 ```mermaid
 classDiagram
@@ -33,27 +35,33 @@ classDiagram
 
 ## 2. `grants-info` (Runtime Metadata)
 
-Since `grants` are erased at runtime, `grants-info` provides the runtime descriptions needed for error messages, UI, and serialization.
+**Role:** Provides runtime descriptions for grants (which are erased).
+**Dependencies:** `grants` (Types).
+**Consumers:** `agent-errors`, `context`.
 
 ```mermaid
-classDiagram
-    class GrantInfo {
-        +string kind
-        +string name
-        +string description
-    }
+flowchart LR
+    subgraph GrantsInfo["@mset/grants-info"]
+        Reg[Registry]
+        Schema[Zod Schemas]
+    end
 
-    class Registry {
-        +register(GrantInfo)
-        +describe(Grant)
-    }
+    subgraph External
+        Err["@mset/agent-errors"]
+        Ctx["@mset/context"]
+    end
 
-    Registry --> GrantInfo : Manages
+    Reg -- "Provides Metadata" --> Err
+    Reg -- "Validates JSON" --> Ctx
+
+    Schema -- "Defines Structure" --> Reg
 ```
 
 ## 3. `agent-errors` (Diagnostic System)
 
-Provides rich, actionable errors for the Agent.
+**Role:** Provides rich, actionable errors for the Agent.
+**Dependencies:** `grants-info` (For describing missing grants).
+**Consumers:** `context`, `executor`.
 
 ```mermaid
 classDiagram
@@ -68,11 +76,13 @@ classDiagram
         +Instruction[] fixInstructions
     }
     class MissingGrantError {
-        +Grant missingGrant
-        +Context currentContext
+        +GrantInfo missingGrant
+        +string contextId
     }
 
     Error <|-- AgentError
     AgentError <|-- DiagnosticError
     DiagnosticError <|-- MissingGrantError
+
+    MissingGrantError ..> "Uses" GrantInfo : From @mset/grants-info
 ```
diff --git a/docs/architecture/packages/PROVIDER_ECOSYSTEM.md b/docs/architecture/packages/PROVIDER_ECOSYSTEM.md
index 3b0e5c9..a76f043 100644
--- a/docs/architecture/packages/PROVIDER_ECOSYSTEM.md
+++ b/docs/architecture/packages/PROVIDER_ECOSYSTEM.md
@@ -1,62 +1,76 @@
 # Provider Ecosystem Architecture
 
-Providers are stateless adapters that enable the shell to talk to specific technologies (AWS, Docker, SSH). They all implement a common contract.
+Providers allow the shell to interact with external systems.
 
-## The Provider Contract
+## 1. `contrib` (Provider SDK)
 
-Defined in `@mset/context` (and helped by `@mset/contrib`), the `IProvider` interface ensures consistency.
+**Role:** Utilities and base classes for building providers.
+**Dependencies:** `grants`, `context`.
+**Consumers:** All `provider-*` packages.
 
 ```mermaid
 classDiagram
```

</details>

---

### Commit: `0b3a0b7`

**Message**: docs: add comprehensive architecture diagrams for all packages

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:38:10 2025 +0000

docs: add comprehensive architecture diagrams for all packages


 docs/architecture/packages/CLIENT_ASSEMBLY.md    | 40 ++++++++++++
 docs/architecture/packages/CONTEXT_ENGINE.md     | 82 ++++++++++++++++++++++++
 docs/architecture/packages/EXECUTION_PIPELINE.md | 77 ++++++++++++++++++++++
 docs/architecture/packages/FOUNDATION.md         | 78 ++++++++++++++++++++++
 docs/architecture/packages/OVERVIEW.md           | 55 ++++++++++++++++
 docs/architecture/packages/PROVIDER_ECOSYSTEM.md | 62 ++++++++++++++++++
 docs/architecture/packages/README.md             | 52 +++++++++++++++
 7 files changed, 446 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/packages/CLIENT_ASSEMBLY.md b/docs/architecture/packages/CLIENT_ASSEMBLY.md
new file mode 100644
index 0000000..832ecee
--- /dev/null
+++ b/docs/architecture/packages/CLIENT_ASSEMBLY.md
@@ -0,0 +1,40 @@
+# Client Assembly Architecture
+
+The `@mset/client` package is the "batteries-included" entry point. It aggregates the core, executor, and standard providers into a single usable SDK.
+
+## Composition Root
+
+The client initializes the default environment, registering standard extensions and configuring the default executor.
+
+```mermaid
+flowchart TD
+    subgraph ClientPackage["@mset/client"]
+        Entry[index.ts]
+        Defaults[Default Config]
+    end
+
+    subgraph Dependencies
+        Context["@mset/context"]
+        Executor["@mset/executor"]
+        Registry["@mset/extension-registry"]
+        StdProv["Standard Providers"]
+    end
+
+    Entry --> Defaults
+    Defaults -- "Creates" --> Context
+    Defaults -- "Configures" --> Executor
+    Defaults -- "Registers" --> Registry
+
+    Registry -.-> StdProv
+```
+
+## User Experience
+
+The user imports everything from `client` rather than individual internal packages.
+
+```typescript
+// User Code
+import { createContext, ShellProvider } from '@mset/client';
+
+const ctx = createContext(); // Ready to go with defaults
+```
diff --git a/docs/architecture/packages/CONTEXT_ENGINE.md b/docs/architecture/packages/CONTEXT_ENGINE.md
new file mode 100644
index 0000000..242a633
--- /dev/null
+++ b/docs/architecture/packages/CONTEXT_ENGINE.md
@@ -0,0 +1,82 @@
+# Context Engine Architecture
+
+The Context Engine manages state, configuration, and the extension lifecycle. It is the "spine" of the application.
+
+## Core Context (`context`)
+
+The `IContext` is the primary interface passed around the system. It uses the **Visitor Pattern** for observation and the **Extension Pattern** for added functionality.
+
+```mermaid
+classDiagram
+    class IContext {
+        +assertGrant()
+        +use(Provider)
+        +spawn()
+        +extend()
+        +registerVisitor()
+    }
+
+    class ContextImpl {
+        -Grant[] grants
+        -Visitor[] visitors
+        -Extension[] extensions
+    }
+
+    class Observer {
+        <<Interface>>
+        +onAssertGrant()
+        +onSpawn()
+    }
+
+    class IContextExtension {
+        <<Interface>>
+        +onSpawnRequest()
+        +onSecretResolve()
+    }
+
+    IContext <|.. ContextImpl
+    ContextImpl o-- Observer
+    ContextImpl o-- IContextExtension
+```
+
+## Extensions & State
+
+Specialized packages extend the core context to handle Secrets and Topology (Graph) data.
+
+```mermaid
+flowchart TD
+    subgraph Core
+        Ctx[Context Core]
+    end
+
+    subgraph Extensions
+        ExtReg[Extension Registry]
+        TopoExt[Topology Extension]
+        SecExt[Secrets Extension]
+    end
+
+    subgraph Data
+        TopoGraph[Topology Graph]
+        SecretStore[Secret Store]
+    end
+
+    Ctx -- "Consults" --> ExtReg
+    ExtReg -- "Loads" --> TopoExt
+    ExtReg -- "Loads" --> SecExt
+
+    TopoExt -- "Reads" --> TopoGraph
+    SecExt -- "Resolves" --> SecretStore
+
+    note right of TopoExt: Handles 'spawn("node-id")'
+    note right of SecExt: Handles 'resolveSecret("API_KEY")'
+```
+
+## Package Relationships
+
+- **`context`**: Core implementation.
+- **`spawn`**: Low-level process spawning utilities used by Context.
+- **`extension-registry`**: Hub for finding available extensions.
+- **`topology`**: Pure data structures for infrastructure graphs.
+- **`secrets`**: Interfaces for secret management.
+- **`context-topology`**: Connects `context` + `topology`.
+- **`context-secrets`**: Connects `context` + `secrets`.
diff --git a/docs/architecture/packages/EXECUTION_PIPELINE.md b/docs/architecture/packages/EXECUTION_PIPELINE.md
new file mode 100644
index 0000000..7684d6a
--- /dev/null
+++ b/docs/architecture/packages/EXECUTION_PIPELINE.md
@@ -0,0 +1,77 @@
+# Execution Pipeline Architecture
+
+The Execution Pipeline is responsible for actually running commands, or pretending to run them (DryRun/Mock).
+
+## Executor Strategy Pattern
+
+The `executor` package orchestrates the execution flow but delegates the actual work to "Strategies".
+
+```mermaid
+classDiagram
+    class Executor {
+        +exec(command)
+    }
+
+    class IExecutionStrategy {
+        <<Interface>>
+        +execute(cmd, args)
+    }
+
+    class RealStrategy {
+        +spawnProcess()
+    }
+    class MockStrategy {
+        +matchPattern()
+        +returnFakeResult()
+    }
+    class DryRunStrategy {
+        +logIntent()
+    }
+    class TraceStrategy {
+        +recordExecution()
+    }
+
+    Executor --> IExecutionStrategy : Delegates to
+    IExecutionStrategy <|.. RealStrategy
+    IExecutionStrategy <|.. MockStrategy
+    IExecutionStrategy <|.. DryRunStrategy
+    IExecutionStrategy <|.. TraceStrategy
+```
+
+## Audit & Guardrails
+
+The execution flow is intercepted by `audit` for compliance logging and `prod-guard` for safety checks.
+
+```mermaid
+sequenceDiagram
+    participant User
+    participant Executor
+    participant Guard as Prod-Guard
+    participant Strategy as Execution Strategy
+    participant Audit
+
+    User->>Executor: exec("rm -rf /")
+
+    Executor->>Guard: checkSafety(cmd)
+    alt Unsafe
+        Guard-->>Executor: Blocked!
+        Executor-->>User: Error
+    else Safe
+        Executor->>Audit: logStart(cmd)
+        Executor->>Strategy: execute(cmd)
+        Strategy-->>Executor: Result
+        Executor->>Audit: logEnd(Result)
+        Executor-->>User: Result
+    end
+```
+
+## Package Breakdown
+
+- **`executor`**: The high-level API.
+- **`exec-real`**: Runs actual node `child_process.spawn`.
+- **`exec-mock`**: Matches commands against pre-defined patterns (for testing).
+- **`exec-dryrun`**: Prints what *would* happen.
+- **`exec-trace`**: Wraps another strategy to record a trace file.
+- **`audit`**: Writes structured logs to disk/streams.
+- **`prod-guard`**: Prevents dangerous commands (e.g., `DROP TABLE`) in production contexts.
+- **`preflight`**: Runs connectivity/dependency checks before complex operations.
diff --git a/docs/architecture/packages/FOUNDATION.md b/docs/architecture/packages/FOUNDATION.md
new file mode 100644
index 0000000..385557f
--- /dev/null
+++ b/docs/architecture/packages/FOUNDATION.md
@@ -0,0 +1,78 @@
+# Foundation Architecture
+
+This document covers the core type system and error handling primitives that underpin the entire Project-MSET 01 ecosystem.
+
+## 1. `grants` (The Phantom Type System)
+
+The `grants` package defines the compile-time permissions that enforce security. It uses "Phantom Types" to track capabilities without runtime overhead.
+
+```mermaid
+classDiagram
+    class Grant {
+        <<Union Type>>
+    }
+    class CapGrant {
+        <<Phantom>>
+        symbol __cap
+    }
+    class SecGrant {
+        <<Phantom>>
+        symbol __sec
+    }
+    class PlatGrant {
+        <<Phantom>>
+        symbol __plat
+    }
+
+    Grant <|-- CapGrant
+    Grant <|-- SecGrant
+    Grant <|-- PlatGrant
+
+    note for Grant "Types are erased at runtime.\nUsed only for TS compiler checks."
+```
+
+## 2. `grants-info` (Runtime Metadata)
+
+Since `grants` are erased at runtime, `grants-info` provides the runtime descriptions needed for error messages, UI, and serialization.
+
+```mermaid
+classDiagram
+    class GrantInfo {
+        +string kind
+        +string name
+        +string description
+    }
+
+    class Registry {
+        +register(GrantInfo)
+        +describe(Grant)
+    }
+
+    Registry --> GrantInfo : Manages
+```
+
+## 3. `agent-errors` (Diagnostic System)
+
+Provides rich, actionable errors for the Agent.
+
+```mermaid
+classDiagram
+    class Error {
+        <<Builtin>>
+    }
+    class AgentError {
+        +string code
+        +string suggestion
+    }
+    class DiagnosticError {
+        +Instruction[] fixInstructions
+    }
+    class MissingGrantError {
+        +Grant missingGrant
+        +Context currentContext
+    }
+
+    Error <|-- AgentError
+    AgentError <|-- DiagnosticError
+    DiagnosticError <|-- MissingGrantError
+```
diff --git a/docs/architecture/packages/OVERVIEW.md b/docs/architecture/packages/OVERVIEW.md
new file mode 100644
index 0000000..efe39ef
--- /dev/null
+++ b/docs/architecture/packages/OVERVIEW.md
@@ -0,0 +1,55 @@
+# The Project-MSET 01 Universe Map
+
+This diagram illustrates how all package groups interact to form the complete system.
+
+```mermaid
+flowchart TB
+    subgraph Client["Client Entry Point"]
+        C["@mset/client"]
+    end
+
+    subgraph Foundation["Foundation"]
+        Grants["@mset/grants"]
+        Errors["@mset/agent-errors"]
+    end
+
+    subgraph ContextEngine["Context Engine"]
+        Context["@mset/context"]
+        ExtReg["@mset/extension-registry"]
+        Secrets["@mset/secrets"]
+        Topo["@mset/topology"]
+    end
+
+    subgraph Execution["Execution Pipeline"]
+        Executor["@mset/executor"]
+        Strategies["Strategies (Real/Mock/DryRun)"]
+        Audit["@mset/audit"]
+        Guard["@mset/prod-guard"]
+    end
+
+    subgraph Providers["Providers"]
+        CoreProvs["Core (Shell, FS, SSH)"]
+        CloudProvs["Cloud (Terraform, K8s)"]
+    end
+
+    %% Client Setup
+    C --> Context
+    C --> Executor
+    C --> ExtReg
+
+    %% Context Flow
+    Context -.-> |"Enforces"| Grants
+    Context -.-> |"Uses"| Secrets
+    Context -.-> |"Uses"| Topo
+
+    %% Execution Flow
+    Context -- "Delegates Command" --> Executor
+    Executor --> Guard
+    Guard --> Audit
+    Audit --> Strategies
+
+    %% Provider Flow
+    ExtReg -- "Discovers" --> Providers
+    Providers -- "Implements" --> Context
+    Providers -- "Uses" --> Executor
+```
diff --git a/docs/architecture/packages/PROVIDER_ECOSYSTEM.md b/docs/architecture/packages/PROVIDER_ECOSYSTEM.md
new file mode 100644
index 0000000..3b0e5c9
--- /dev/null
+++ b/docs/architecture/packages/PROVIDER_ECOSYSTEM.md
@@ -0,0 +1,62 @@
+# Provider Ecosystem Architecture
+
+Providers are stateless adapters that enable the shell to talk to specific technologies (AWS, Docker, SSH). They all implement a common contract.
+
+## The Provider Contract
+
+Defined in `@mset/context` (and helped by `@mset/contrib`), the `IProvider` interface ensures consistency.
+
+```mermaid
+classDiagram
+    class IProvider~API, Req~ {
+        <<Interface>>
+        +Req _requiresMarker
+        +attach(context): API
+    }
+
+    class ShellProvider {
+        +requires: CapGrant<'execute'>
+        +attach(): IShell
+    }
+
+    class SSHProvider {
+        +requires: CapGrant<'network'>
+        +attach(): ISSH
+    }
+
+    class FSProvider {
+        +requires: CapGrant<'fs'>
+        +attach(): IFileSystem
+    }
+
+    IProvider <|.. ShellProvider
+    IProvider <|.. SSHProvider
+    IProvider <|.. FSProvider
+```
+
+## Provider Categories
+
+```mermaid
+mindmap
+  root((Providers))
+    System
+      Shell (Local Exec)
+      FS (File System)
+      SSH (Remote Exec)
+    Cloud
+      Terraform
+      Ansible
+      Kubernetes
+    Services
+      Tailscale
+      Docker
+    AI
+      Claude (Agent)
+```
+
+## `contrib` Package
+
+The `contrib` package provides base classes and utilities to make writing providers easier.
+
+- **`ProviderBuilder`**: Fluent API for creating providers.
+- **`SchemaValidator`**: Zod schemas for provider configuration.
diff --git a/docs/architecture/packages/README.md b/docs/architecture/packages/README.md
new file mode 100644
index 0000000..cf80e2d
--- /dev/null
+++ b/docs/architecture/packages/README.md
@@ -0,0 +1,52 @@
+# Package Architecture Checklist
+
+This document tracks the architectural documentation for every package in the Project-MSET 01 monorepo.
+
+**[View the "Universe Map" (Big Picture)](./OVERVIEW.md)**
+
+## 1. The Foundation (Types & Grants)
+*See [FOUNDATION.md](./FOUNDATION.md)*
+- [x] `grants` - The Phantom Type System
+- [x] `grants-info` - Runtime Metadata for Grants
+- [x] `agent-errors` - Diagnostic Error System
+
+## 2. The Context Engine (State & Extensions)
+*See [CONTEXT_ENGINE.md](./CONTEXT_ENGINE.md)*
+- [x] `context` - The Core Context Implementation
+- [x] `spawn` - Process Spawning Logic
+- [x] `extension-registry` - Discovery Mechanism
+- [x] `topology` - Graph Data Structures
+- [x] `secrets` - Secret Management Interfaces
+- [x] `context-topology` - Context Topology Extension
+- [x] `context-secrets` - Context Secrets Extension
+
+## 3. The Execution Pipeline (Runtime)
+*See [EXECUTION_PIPELINE.md](./EXECUTION_PIPELINE.md)*
+- [x] `executor` - Main Execution Logic
+- [x] `exec-real` - Real Execution Strategy
+- [x] `exec-dryrun` - Dry Run Strategy
+- [x] `exec-mock` - Mock Strategy
+- [x] `exec-trace` - Trace Recording Strategy
+- [x] `audit` - Audit Logging System
+- [x] `prod-guard` - Production Safety Interceptors
+- [x] `ccm` - Cloud Control Manager
+- [x] `preflight` - Pre-execution Checks
+
+## 4. The Provider Ecosystem (Adapters)
+*See [PROVIDER_ECOSYSTEM.md](./PROVIDER_ECOSYSTEM.md)*
+- [x] `contrib` - Provider SDK & Helpers
+- [x] `provider-fs`
+- [x] `provider-shell`
+- [x] `provider-ssh`
+- [x] `provider-tailscale`
+- [x] `provider-json`
+- [x] `provider-docker-compose`
+- [x] `provider-kubernetes`
+- [x] `provider-terraform`
+- [x] `provider-ansible`
+- [x] `provider-claude`
+- [x] `provider-satchel`
+
+## 5. The Client Assembly
+*See [CLIENT_ASSEMBLY.md](./CLIENT_ASSEMBLY.md)*
+- [x] `client` - The "Batteries Included" Entry Point
```

</details>

---

### Commit: `c887dee`

**Message**: feat: add provider packages for aws, github, and postgres

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:15:56 2025 +0000

feat: add provider packages for aws, github, and postgres

- Implemented `provider-aws` for AWS CLI interaction
- Implemented `provider-github` for GitHub CLI interaction
- Implemented `provider-postgres` for PostgreSQL client interaction
- Added Gherkin feature files for each provider
- Added tests aligned with Gherkin scenarios
- Ensured secure command execution using argument arrays


 packages/provider-aws/features/aws.feature         |  21 +++
 packages/provider-aws/package.json                 |  32 ++++
 packages/provider-aws/src/index.ts                 |   2 +
 packages/provider-aws/src/provider.ts              | 150 ++++++++++++++++++
 packages/provider-aws/src/types.ts                 |  44 ++++++
 packages/provider-aws/tests/provider.test.ts       |  97 ++++++++++++
 packages/provider-aws/tsconfig.json                |  28 ++++
 packages/provider-aws/vitest.config.ts             |   8 +
 packages/provider-github/features/github.feature   |  26 +++
 packages/provider-github/package.json              |  32 ++++
 packages/provider-github/src/index.ts              |   2 +
 packages/provider-github/src/provider.ts           | 175 +++++++++++++++++++++
 packages/provider-github/src/types.ts              |  55 +++++++
 packages/provider-github/tests/provider.test.ts    | 110 +++++++++++++
 packages/provider-github/tsconfig.json             |  28 ++++
 packages/provider-github/vitest.config.ts          |   8 +
 .../provider-postgres/features/postgres.feature    |  16 ++
 packages/provider-postgres/package.json            |  32 ++++
 packages/provider-postgres/src/index.ts            |   2 +
 packages/provider-postgres/src/provider.ts         | 166 +++++++++++++++++++
 packages/provider-postgres/src/types.ts            |  41 +++++
 packages/provider-postgres/tests/provider.test.ts  |  75 +++++++++
 packages/provider-postgres/tsconfig.json           |  28 ++++
 packages/provider-postgres/vitest.config.ts        |   8 +
 pnpm-lock.yaml                                     |  57 +++++++
 25 files changed, 1243 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-aws/features/aws.feature b/packages/provider-aws/features/aws.feature
new file mode 100644
index 0000000..60eb0bb
--- /dev/null
+++ b/packages/provider-aws/features/aws.feature
@@ -0,0 +1,21 @@
+Feature: AWS Provider
+
+  Scenario: List S3 buckets
+    Given the AWS provider is initialized
+    When I list S3 buckets
+    Then I should see a list of buckets
+
+  Scenario: List S3 objects
+    Given the AWS provider is initialized
+    When I list objects in bucket "my-bucket-1"
+    Then I should see a list of objects in "my-bucket-1"
+
+  Scenario: List EC2 instances
+    Given the AWS provider is initialized
+    When I list EC2 instances in region "us-east-1"
+    Then I should see a list of instances
+
+  Scenario: Get Caller Identity
+    Given the AWS provider is initialized
+    When I get the caller identity
+    Then I should see the identity details
diff --git a/packages/provider-aws/package.json b/packages/provider-aws/package.json
new file mode 100644
index 0000000..4558360
--- /dev/null
+++ b/packages/provider-aws/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/provider-aws",
+    "version": "0.1.0",
+    "description": "AWS provider - cloud infrastructure management",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*"
+    },
+    "devDependencies": {
+        "@mset/context": "workspace:*",
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
diff --git a/packages/provider-aws/src/index.ts b/packages/provider-aws/src/index.ts
new file mode 100644
index 0000000..5b313a1
--- /dev/null
+++ b/packages/provider-aws/src/index.ts
@@ -0,0 +1,2 @@
+export * from './provider.js';
+export * from './types.js';
diff --git a/packages/provider-aws/src/provider.ts b/packages/provider-aws/src/provider.ts
new file mode 100644
index 0000000..79b027c
--- /dev/null
+++ b/packages/provider-aws/src/provider.ts
@@ -0,0 +1,150 @@
+/**
+ * AWSProvider - Cloud infrastructure management
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/grants';
+import type {
+    AWSAPI,
+    AWSS3ListOptions,
+    AWSEC2ListOptions,
+} from './types.js';
+
+// =============================================================================
+// Command Execution Helper
+// =============================================================================
+
+function execCommand(file: string, args: string[]): Promise<string> {
+    return new Promise((resolve, reject) => {
+        // shell: false is default, which prevents shell injection
+        const child = spawn(file, args, {
+            shell: false,
+        });
+
+        let stdout = '';
+        let stderr = '';
+
+        child.stdout.on('data', (data) => { stdout += data.toString(); });
+        child.stderr.on('data', (data) => { stderr += data.toString(); });
+
+        child.on('close', (code) => {
+            if (code === 0) {
+                resolve(stdout.trim());
+            } else {
+                reject(new Error(`Command failed (exit ${code}): ${stderr || stdout}`));
+            }
+        });
+
+        child.on('error', (err) => {
+            reject(err);
+        });
+    });
+}
+
+// =============================================================================
+// Command Builders (Pure Functions)
+// =============================================================================
+
+export function buildS3ListBucketsCommand(): string[] {
+    return ['s3', 'ls'];
+}
+
+export function buildS3ListObjectsCommand(bucket: string, options?: AWSS3ListOptions): string[] {
+    const args = ['s3', 'ls', `s3://${bucket}`];
+    if (options?.prefix) {
+        // aws s3 ls s3://bucket/prefix
+        // If prefix is provided, it's usually appended to the s3 uri or passed as separate arg?
+        // `aws s3 ls s3://bucket/prefix` is correct.
+        args[2] = `s3://${bucket}/${options.prefix}`;
+    }
+    return args;
+}
+
+export function buildEC2ListInstancesCommand(options?: AWSEC2ListOptions): string[] {
+    const args = [
+        'ec2', 'describe-instances',
+        '--query', 'Reservations[*].Instances[*].[InstanceId,State.Name,PrivateIpAddress]',
+        '--output', 'text'
+    ];
+
+    if (options?.region) {
+        args.push('--region', options.region);
+    }
+
+    if (options?.state) {
+        args.push('--filters', `Name=instance-state-name,Values=${options.state}`);
+    }
+
+    return args;
+}
+
+export function buildGetCallerIdentityCommand(): string[] {
+    return ['sts', 'get-caller-identity'];
+}
+
+
+// =============================================================================
+// Mock Data
+// =============================================================================
+
+const MOCK_BUCKETS = `
+2024-01-01 12:00:00 my-bucket-1
+2024-01-01 12:00:00 my-bucket-2
+`;
+
+const MOCK_INSTANCES = `
+i-1234567890abcdef0 running  10.0.0.1
+i-0987654321fedcba0 stopped  10.0.0.2
+`;
+
+const MOCK_IDENTITY = `
+{
+    "UserId": "AIDASAMPLEUSERID",
+    "Account": "123456789012",
+    "Arn": "arn:aws:iam::123456789012:user/MyUser"
+}
+`;
+
+// =============================================================================
+// Provider Definition
+// =============================================================================
+
+export const AWSProvider = defineProvider('aws')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux')) // Assuming AWS CLI runs in linux env
+    .withMock((): AWSAPI => ({
+        async s3ListBuckets(): Promise<string> {
+            return `[MOCK] aws ${buildS3ListBucketsCommand().join(' ')}\n${MOCK_BUCKETS.trim()}`;
+        },
+
+        async s3ListObjects(bucket: string, options?: AWSS3ListOptions): Promise<string> {
+            return `[MOCK] aws ${buildS3ListObjectsCommand(bucket, options).join(' ')}\nPRE folder/\nfile1.txt\nfile2.txt`;
+        },
+
+        async ec2ListInstances(options?: AWSEC2ListOptions): Promise<string> {
+            return `[MOCK] aws ${buildEC2ListInstancesCommand(options).join(' ')}\n${MOCK_INSTANCES.trim()}`;
+        },
+
+        async getCallerIdentity(): Promise<string> {
+            return `[MOCK] aws ${buildGetCallerIdentityCommand().join(' ')}\n${MOCK_IDENTITY.trim()}`;
+        }
+    }))
+    .withReal((ctx): AWSAPI => ({
+        async s3ListBuckets(): Promise<string> {
+            return execCommand('aws', buildS3ListBucketsCommand());
+        },
+
+        async s3ListObjects(bucket: string, options?: AWSS3ListOptions): Promise<string> {
+            return execCommand('aws', buildS3ListObjectsCommand(bucket, options));
+        },
+
+        async ec2ListInstances(options?: AWSEC2ListOptions): Promise<string> {
+            return execCommand('aws', buildEC2ListInstancesCommand(options));
+        },
+
+        async getCallerIdentity(): Promise<string> {
+            return execCommand('aws', buildGetCallerIdentityCommand());
+        }
+    }))
+    .build();
diff --git a/packages/provider-aws/src/types.ts b/packages/provider-aws/src/types.ts
new file mode 100644
index 0000000..33f76e9
--- /dev/null
+++ b/packages/provider-aws/src/types.ts
@@ -0,0 +1,44 @@
+/**
+ * AWS Provider Types
+ */
+
+// =============================================================================
+// Options
+// =============================================================================
+
+export interface AWSS3ListOptions {
+    prefix?: string;
+    limit?: number;
+}
+
+export interface AWSEC2ListOptions {
+    region?: string;
+    state?: 'running' | 'stopped' | 'terminated' | 'pending';
+    tags?: Record<string, string>;
+}
+
+// =============================================================================
+// API Interface
+// =============================================================================
+
+export interface AWSAPI {
+    /**
+     * List S3 buckets
+     */
+    s3ListBuckets(): Promise<string>;
+
+    /**
+     * List objects in an S3 bucket
+     */
+    s3ListObjects(bucket: string, options?: AWSS3ListOptions): Promise<string>;
+
+    /**
+     * List EC2 instances
+     */
+    ec2ListInstances(options?: AWSEC2ListOptions): Promise<string>;
+
+    /**
+     * Get identity info (sts get-caller-identity)
+     */
+    getCallerIdentity(): Promise<string>;
+}
diff --git a/packages/provider-aws/tests/provider.test.ts b/packages/provider-aws/tests/provider.test.ts
new file mode 100644
index 0000000..484b039
--- /dev/null
+++ b/packages/provider-aws/tests/provider.test.ts
@@ -0,0 +1,97 @@
+import { describe, it, expect } from 'vitest';
+import {
+    AWSProvider,
+    buildS3ListBucketsCommand,
+    buildS3ListObjectsCommand,
+    buildEC2ListInstancesCommand,
+    buildGetCallerIdentityCommand
+} from '../src/provider.js';
+
+// Simple Gherkin-like test runner or mapping
+
+describe('Feature: AWS Provider', () => {
+    describe('Scenario: List S3 buckets', () => {
+        it('should list buckets', async () => {
+            // Given the AWS provider is initialized (Mock mode)
+            const aws = AWSProvider.createMock(undefined);
+
+            // When I list S3 buckets
+            const result = await aws.s3ListBuckets();
+
+            // Then I should see a list of buckets
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('aws s3 ls');
+            expect(result).toContain('my-bucket-1');
+        });
+
+        it('should build correct command', () => {
+            expect(buildS3ListBucketsCommand()).toEqual(['s3', 'ls']);
+        });
+    });
+
+    describe('Scenario: List S3 objects', () => {
+        it('should list objects in a bucket', async () => {
+            // Given
+            const aws = AWSProvider.createMock(undefined);
+
+            // When
+            const result = await aws.s3ListObjects('my-bucket-1');
+
+            // Then
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('aws s3 ls s3://my-bucket-1');
+            expect(result).toContain('file1.txt');
+        });
+
+        it('should build correct command', () => {
+            expect(buildS3ListObjectsCommand('my-bucket', { prefix: 'foo' }))
+                .toEqual(['s3', 'ls', 's3://my-bucket/foo']);
+        });
+    });
+
+    describe('Scenario: List EC2 instances', () => {
+        it('should list instances', async () => {
+            // Given
+            const aws = AWSProvider.createMock(undefined);
+
+            // When
+            const result = await aws.ec2ListInstances({ region: 'us-east-1' });
+
+            // Then
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('aws ec2 describe-instances');
+            expect(result).toContain('--region us-east-1');
+            expect(result).toContain('i-1234567890abcdef0');
+        });
+
+        it('should build correct command', () => {
+            expect(buildEC2ListInstancesCommand({ region: 'us-west-2', state: 'running' }))
+                .toEqual([
+                    'ec2', 'describe-instances',
+                    '--query', 'Reservations[*].Instances[*].[InstanceId,State.Name,PrivateIpAddress]',
+                    '--output', 'text',
+                    '--region', 'us-west-2',
+                    '--filters', 'Name=instance-state-name,Values=running'
+                ]);
+        });
+    });
+
+    describe('Scenario: Get Caller Identity', () => {
+        it('should return identity', async () => {
+            // Given
+            const aws = AWSProvider.createMock(undefined);
+
+            // When
+            const result = await aws.getCallerIdentity();
+
+            // Then
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('aws sts get-caller-identity');
+            expect(result).toContain('AIDASAMPLEUSERID');
+        });
+
+        it('should build correct command', () => {
+            expect(buildGetCallerIdentityCommand()).toEqual(['sts', 'get-caller-identity']);
+        });
+    });
+});
diff --git a/packages/provider-aws/tsconfig.json b/packages/provider-aws/tsconfig.json
new file mode 100644
index 0000000..fa67d78
--- /dev/null
+++ b/packages/provider-aws/tsconfig.json
@@ -0,0 +1,28 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "ESNext",
+    "moduleResolution": "bundler",
+    "lib": [
+      "ES2022"
+    ],
+    "strict": true,
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "skipLibCheck": true,
+    "esModuleInterop": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/provider-aws/vitest.config.ts b/packages/provider-aws/vitest.config.ts
new file mode 100644
index 0000000..4dea435
--- /dev/null
+++ b/packages/provider-aws/vitest.config.ts
@@ -0,0 +1,8 @@
+import { defineConfig } from 'vitest/config';
+
+export default defineConfig({
+    test: {
+        include: ['tests/**/*.test.ts'],
+        environment: 'node',
+    },
+});
diff --git a/packages/provider-github/features/github.feature b/packages/provider-github/features/github.feature
new file mode 100644
index 0000000..c4eb2c5
--- /dev/null
+++ b/packages/provider-github/features/github.feature
@@ -0,0 +1,26 @@
+Feature: GitHub Provider
+
+  Scenario: List repositories
+    Given the GitHub provider is initialized
+    When I list repositories for organization "mset"
+    Then I should see a list of repositories
+
+  Scenario: List issues
+    Given the GitHub provider is initialized
+    When I list issues in "mset/repo-1"
+    Then I should see a list of issues
+
+  Scenario: Create issue
+    Given the GitHub provider is initialized
+    When I create an issue in "mset/repo-1" with title "Bug" and body "Fix it"
+    Then I should see the new issue URL
+
+  Scenario: List Pull Requests
+    Given the GitHub provider is initialized
+    When I list pull requests in "mset/repo-1"
+    Then I should see a list of PRs
+
+  Scenario: Check Auth Status
+    Given the GitHub provider is initialized
+    When I check authentication status
+    Then I should see that I am logged in
diff --git a/packages/provider-github/package.json b/packages/provider-github/package.json
new file mode 100644
index 0000000..b0dacd4
--- /dev/null
+++ b/packages/provider-github/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/provider-github",
+    "version": "0.1.0",
+    "description": "GitHub provider - repository and issue management",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*"
+    },
+    "devDependencies": {
+        "@mset/context": "workspace:*",
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
```

</details>

---

### Commit: `6265cd2`

**Message**: docs: add architecture section - @mset/client entry + package graph

```
Author: MSET Agent
Date: Sat Dec 27 09:48:45 2025 -0700

docs: add architecture section - @mset/client entry + package graph

Architecture documentation for contributors/architects:
- @mset/client entry point: 4 export layers, auto-configuration, philosophy
- Package dependency graph: ASCII diagram, 33 packages, opt-in rules
- Navigation updated with Architecture section + sidebar

Each page follows structure: philosophy, visual, technical detail


 apps/docs/src/App.tsx                             |   6 +
 apps/docs/src/components/Layout.tsx               |  24 +-
 apps/docs/src/pages/architecture/Architecture.tsx |  64 ++++++
 apps/docs/src/pages/architecture/ClientEntry.tsx  | 260 ++++++++++++++++++++++
 apps/docs/src/pages/architecture/PackageGraph.tsx | 181 +++++++++++++++
 5 files changed, 529 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 5d53758..ea6e0f6 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -7,6 +7,9 @@ import { ContextPage } from './pages/concepts/Context'
 import { GrantsPage } from './pages/concepts/Grants'
 import { ProvidersPage } from './pages/concepts/Providers'
 import { ExecutionModesPage } from './pages/concepts/ExecutionModes'
+import { ArchitecturePage } from './pages/architecture/Architecture'
+import { ClientEntryPage } from './pages/architecture/ClientEntry'
+import { PackageGraphPage } from './pages/architecture/PackageGraph'
 
 function App() {
   return (
@@ -20,6 +23,9 @@ function App() {
           <Route path="concepts/grants" element={<GrantsPage />} />
           <Route path="concepts/providers" element={<ProvidersPage />} />
           <Route path="concepts/execution-modes" element={<ExecutionModesPage />} />
+          <Route path="architecture" element={<ArchitecturePage />} />
+          <Route path="architecture/client" element={<ClientEntryPage />} />
+          <Route path="architecture/packages" element={<PackageGraphPage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 938e7ec..93fa62e 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -5,6 +5,7 @@ import { Separator } from '@/components/ui/separator'
 const navItems = [
     { path: '/getting-started', label: 'Getting Started' },
     { path: '/concepts', label: 'Concepts' },
+    { path: '/architecture', label: 'Architecture' },
 ]
 
 const conceptItems = [
@@ -14,10 +15,20 @@ const conceptItems = [
     { path: '/concepts/execution-modes', label: 'Execution Modes' },
 ]
 
+const architectureItems = [
+    { path: '/architecture/client', label: '@mset/client' },
+    { path: '/architecture/packages', label: 'Package Graph' },
+]
+
 export function Layout() {
     const location = useLocation()
     const isLanding = location.pathname === '/'
     const isConcepts = location.pathname.startsWith('/concepts')
+    const isArchitecture = location.pathname.startsWith('/architecture')
+
+    const sidebarItems = isConcepts ? conceptItems : isArchitecture ? architectureItems : []
+    const sidebarTitle = isConcepts ? 'Core Concepts' : isArchitecture ? 'Architecture' : ''
+    const showSidebar = isConcepts || isArchitecture
 
     return (
         <div className="min-h-screen bg-slate-950 text-white">
@@ -49,18 +60,18 @@ export function Layout() {
 
             {/* Main content */}
             <div className="flex">
-                {/* Sidebar for concepts */}
-                {isConcepts && (
+                {/* Sidebar */}
+                {showSidebar && (
                     <aside className="w-64 border-r border-slate-800 p-6 sticky top-16 h-[calc(100vh-4rem)]">
-                        <h3 className="text-sm font-semibold text-slate-400 mb-4">Core Concepts</h3>
+                        <h3 className="text-sm font-semibold text-slate-400 mb-4">{sidebarTitle}</h3>
                         <nav className="space-y-1">
-                            {conceptItems.map((item) => (
+                            {sidebarItems.map((item) => (
                                 <Link
                                     key={item.path}
                                     to={item.path}
                                     className={`block px-3 py-2 rounded-md text-sm transition-colors ${location.pathname === item.path
-                                            ? 'bg-emerald-500/10 text-emerald-400'
-                                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
+                                        ? 'bg-emerald-500/10 text-emerald-400'
+                                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                         }`}
                                 >
                                     {item.label}
@@ -88,3 +99,4 @@ export function Layout() {
         </div>
     )
 }
+
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
new file mode 100644
index 0000000..a00e793
--- /dev/null
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -0,0 +1,64 @@
+import { Link } from 'react-router-dom'
+import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+const sections = [
+    {
+        title: '@mset/client Entry Point',
+        path: '/architecture/client',
+        tagline: 'Batteries included',
+        description: 'How the main package auto-configures the best experience, and the 4 export layers.',
+    },
+    {
+        title: 'Package Dependency Graph',
+        path: '/architecture/packages',
+        tagline: '33 packages, 4 layers',
+        description: 'Visual overview of all packages and their relationships, plus the opt-in rules.',
+    },
+    {
+        title: 'Grants Deep Dive',
+        path: '/architecture/grants',
+        tagline: 'Coming soon',
+        description: 'The type-state foundation — phantom types for compile-time permissions.',
+    },
+    {
+        title: 'Context Deep Dive',
+        path: '/architecture/context',
+        tagline: 'Coming soon',
+        description: 'The execution environment — immutable, accumulable, extensible.',
+    },
+]
+
+export function ArchitecturePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    For Contributors
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Architecture</h1>
+                <p className="text-xl text-slate-400">
+                    Deep dives into how the system works. For contributors, library authors, and architects.
+                </p>
+            </div>
+
+            <div className="grid gap-6">
+                {sections.map((section) => (
+                    <Link key={section.path} to={section.path}>
+                        <Card className="bg-slate-900/30 border-slate-800 hover:border-blue-500/30 transition-colors">
+                            <CardHeader>
+                                <div className="flex items-center justify-between">
+                                    <CardTitle className="text-xl text-slate-200">{section.title}</CardTitle>
+                                    <span className="text-sm text-blue-400">{section.tagline}</span>
+                                </div>
+                                <CardDescription className="text-slate-400 text-base">
+                                    {section.description}
+                                </CardDescription>
+                            </CardHeader>
+                        </Card>
+                    </Link>
+                ))}
+            </div>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/ClientEntry.tsx b/apps/docs/src/pages/architecture/ClientEntry.tsx
new file mode 100644
index 0000000..ed8fb27
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ClientEntry.tsx
@@ -0,0 +1,260 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
+
+export function ClientEntryPage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Architecture
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/client — The Entry Point</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Batteries included, configured by default
+                </p>
+                <p className="text-xl text-slate-400">
+                    For most users, this is the only package you need to import.
+                    It auto-configures the best experience.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "The default path is the best path. Everything is configured correctly
+                    unless you explicitly need something different."
+                </blockquote>
+                <p className="text-slate-300">
+                    When you import from <code className="text-blue-400">@mset/client</code>,
+                    several things happen automatically:
+                </p>
+                <ul className="mt-4 space-y-2 text-slate-400">
+                    <li className="flex items-start gap-3">
+                        <span className="text-blue-400">●</span>
+                        Built-in extensions are registered for discovery
+                    </li>
+                    <li className="flex items-start gap-3">
+                        <span className="text-blue-400">●</span>
+                        All common functionality is re-exported in one place
+                    </li>
+                    <li className="flex items-start gap-3">
+                        <span className="text-blue-400">●</span>
+                        Rich error handling with agent-friendly diagnostics is available
+                    </li>
+                </ul>
+            </section>
+
+            {/* Auto-Configuration */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">What Gets Auto-Configured</h2>
+                <Card className="bg-slate-900/50 border-slate-800 mb-6">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`// When you import from @mset/client, this runs automatically:
+
+import { registerExtension } from '@mset/extension-registry';
+
+// Built-in extensions are registered
+registerExtension({
+  name: 'topology',
+  description: 'Resolves spawn requests via topology graph',
+  package: '@mset/context-topology',
+  handles: ['spawn'],
+});
+
+registerExtension({
+  name: 'secrets',
+  description: 'Resolves secrets via configured providers',
+  package: '@mset/context-secrets',
+  handles: ['secret'],
+});
+
+registerExtension({
+  name: 'prod-guard',
+  description: 'Blocks dangerous operations in production',
+  package: '@mset/prod-guard',
+  handles: ['beforeUse'],
+});`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+                <p className="text-slate-400">
+                    This means <code className="text-blue-400">listExtensions()</code> returns
+                    useful information immediately, and agents can discover available features
+                    programmatically.
+                </p>
+            </section>
+
+            {/* The Four Layers */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">The Four Export Layers</h2>
+                <Tabs defaultValue="layer0" className="w-full">
+                    <TabsList className="bg-slate-900 border border-slate-800 w-full justify-start">
+                        <TabsTrigger value="layer0">Layer 0</TabsTrigger>
+                        <TabsTrigger value="layer1">Layer 1</TabsTrigger>
+                        <TabsTrigger value="layer2">Layer 2</TabsTrigger>
+                        <TabsTrigger value="layer3">Layer 3</TabsTrigger>
+                    </TabsList>
+
+                    <TabsContent value="layer0">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-blue-400">Layer 0: Primitives</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">The foundational building blocks.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Grant types and factories
+export { capGrant, secGrant, platGrant, topoGrant, ... };
+export type { Grant, CapGrant, SecGrant, Has, Gated };
+
+// Context
+export { createContext, ContextImpl };
+export type { IContext, IContextExtension, IProvider };
+
+// Executor
+export { registerExecutor, selectExecutor };
+export type { IExecutor, ExecutorResult };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/grants, @mset/context, @mset/executor, @mset/grants-info
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="layer1">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-purple-400">Layer 1: Execution Modes</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Different ways to run operations.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Trace (default - logs only)
+export { TraceExecutor, traceExecutor };
+
+// Mock (predictable test responses)
+export { MockExecutor, mockExecutor, configureMock };
+
+// DryRun (validate without executing)
+export { DryRunExecutor, dryRunExecutor };
+
+// Real (actually execute)
+export { RealExecutor, realExecutor };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/exec-trace, @mset/exec-mock, @mset/exec-dryrun, @mset/exec-real
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="layer2">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-yellow-400">Layer 2: Extensions</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Opt-in features that extend core.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Audit (via Visitor pattern)
+export { AuditCollector, AuditVisitor, globalAudit };
+export type { AuditEntry, AuditTrail };
+
+// Provider building (contrib)
+export { defineProvider, authorize, authorizeMock };
+export type { ProviderDefinition, MockFactory };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/audit, @mset/contrib
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="layer3">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">Layer 3: Agent-First</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Features designed for AI agent ergonomics.</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                                    <code>{`// Rich diagnostic errors
+export { AgentDiagnosticError };
+export type { AgentDiagnostics };
+
+// Extension discovery
+export { registerExtension, listExtensions };
+export { describeExtension, hasExtension };
+export type { ExtensionMeta };`}</code>
+                                </pre>
+                                <p className="mt-4 text-sm text-slate-500">
+                                    Packages: @mset/agent-errors, @mset/extension-registry
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+                </Tabs>
+            </section>
+
+            {/* When to NOT use @mset/client */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">When NOT To Use @mset/client</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">
+                            Use individual packages directly when:
+                        </p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-yellow-400">⚠</span>
+                                <span>You need <strong>absolute minimal bundle size</strong> and only use a few features</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-yellow-400">⚠</span>
+                                <span>You're <strong>building a library</strong> that shouldn't auto-register extensions</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-yellow-400">⚠</span>
+                                <span>You want to <strong>control exactly what gets configured</strong></span>
+                            </li>
+                        </ul>
+                        <pre className="mt-6 text-sm bg-slate-950 p-4 rounded-lg">
+                            <code>{`// Minimal imports (no auto-configuration)
+import { createContext } from '@mset/context';
+import { capGrant } from '@mset/grants';
+import { AgentDiagnosticError } from '@mset/agent-errors';`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Summary */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Summary</h2>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-blue-400">@mset/client</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Batteries included. Extensions pre-registered. Best for most users.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-400">Individual packages</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Minimal. No side effects. Best for library authors.
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/PackageGraph.tsx b/apps/docs/src/pages/architecture/PackageGraph.tsx
new file mode 100644
index 0000000..24e4d7c
--- /dev/null
+++ b/apps/docs/src/pages/architecture/PackageGraph.tsx
@@ -0,0 +1,181 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function PackageGraphPage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Architecture
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Package Dependency Graph</h1>
+                <p className="text-xl text-slate-400">
+                    33 packages organized into layers. Core has zero optional dependencies.
+                </p>
+            </div>
+
+            {/* The Graph */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">The Dependency Structure</h2>
+                <Card className="bg-slate-950 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-xs md:text-sm overflow-x-auto text-slate-300 leading-relaxed">
+                            <code>{`
+┌─────────────────────────────────────────────────────────────────────────────┐
+│                           @mset/client                                      │
+│                   (batteries included, auto-configures)                     │
+└───────────────────────────────┬─────────────────────────────────────────────┘
+                                │ re-exports all layers
+        ┌───────────────────────┼───────────────────────┬─────────────────────┐
+        │                       │                       │                     │
+        ▼                       ▼                       ▼                     ▼
+┌───────────────┐  ┌────────────────────┐  ┌─────────────────────┐  ┌─────────────────┐
+│   LAYER 0     │  │     LAYER 1        │  │      LAYER 2        │  │    LAYER 3      │
+│  PRIMITIVES   │  │ EXECUTION MODES    │  │    EXTENSIONS       │  │  AGENT-FIRST    │
+├───────────────┤  ├────────────────────┤  ├─────────────────────┤  ├─────────────────┤
+│ @mset/grants  │  │ @mset/exec-trace   │  │ @mset/audit         │  │ @mset/agent-    │
+│ @mset/context │  │ @mset/exec-mock    │  │ @mset/contrib       │  │   errors        │
+│ @mset/executor│  │ @mset/exec-dryrun  │  │ @mset/context-      │  │ @mset/extension-│
+│ @mset/grants- │  │ @mset/exec-real    │  │   topology          │  │   registry      │
+│   info        │  │                    │  │ @mset/context-      │  │                 │
+│               │  │                    │  │   secrets           │  │                 │
+│               │  │                    │  │ @mset/prod-guard    │  │                 │
+└───────┬───────┘  └────────────────────┘  └─────────────────────┘  └─────────────────┘
+        │
+        │ depended on by
+        ▼
+┌─────────────────────────────────────────────────────────────────────────────┐
+│                        PROVIDERS (@mset/provider-*)                         │
+├─────────────────────────────────────────────────────────────────────────────┤
+│ shell │ ssh │ ansible │ docker-compose │ kubernetes │ terraform │          │
+│ tailscale │ satchel │ fs │ json │ claude                                   │
+└─────────────────────────────────────────────────────────────────────────────┘
+                                │
+                                │ also depends on
+                                ▼
+┌─────────────────────────────────────────────────────────────────────────────┐
+│                           SUPPORTING PACKAGES                               │
+├─────────────────────────────────────────────────────────────────────────────┤
+│ @mset/topology │ @mset/secrets │ @mset/spawn │ @mset/preflight │ @mset/ccm │
+└─────────────────────────────────────────────────────────────────────────────┘
+`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Layer Descriptions */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">Layer Descriptions</h2>
+                <div className="space-y-4">
+                    <Card className="bg-slate-900/30 border-l-4 border-l-emerald-400 border-slate-800">
```

</details>

---

### Commit: `949b680`

**Message**: docs: Add core library package audit

```
Author: MSET Agent
Date: Fri Dec 26 10:18:11 2025 -0700

docs: Add core library package audit

Comprehensive analysis of 14 core packages (~3,381 LOC)

## Key Findings
- grants package bloated (538 LOC) - introspection should be separate
- context has hard dependency on audit - should be injectable
- spawn package overlaps with context.spawn() - clarify purpose
- preflight/secrets/topology are isolated (0 deps) - integration gap

## Recommendations
1. HIGH: Decouple audit from context (make injectable)
2. HIGH: Extract introspection from grants
3. MEDIUM: Clarify spawn package relationship
4. MEDIUM: Implement integration layer per R-INTG-*

No critical blockers - micro-package philosophy largely intact.


 docs/research/core-library-audit.md | 278 ++++++++++++++++++++++++++++++++++++
 1 file changed, 278 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/core-library-audit.md b/docs/research/core-library-audit.md
new file mode 100644
index 0000000..5b34058
--- /dev/null
+++ b/docs/research/core-library-audit.md
@@ -0,0 +1,278 @@
+# Core Library Package Audit
+
+**Date:** 2025-12-26
+**Scope:** Core library packages (non-provider) from clean slate through current state
+**Clean Slate Commit:** `8ffd40e` (2025-12-24)
+
+---
+
+## Executive Summary
+
+The core library consists of **14 packages** totaling **~3,381 lines of code**. While the micro-package philosophy has been largely maintained, the audit identified several areas for improvement:
+
+| Finding | Severity | Recommendation |
+|---------|----------|----------------|
+| `@mset/grants` is too large (538 LOC) | Medium | Extract introspection to separate package |
+| `@mset/context` depends on `@mset/audit` | Medium | Remove coupling, inject via options |
+| `@mset/spawn` overlaps with `@mset/context` | Low | Consider merge or clear separation |
+| Isolated packages need integration | Design Gap | Plan integration layer per R-INTG-* |
+| No bloat detected in individual packages | Positive | Current LOC is appropriate |
+
+---
+
+## Package Inventory
+
+### Layer 0: Primitives
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/grants` | 538 | None | Grant types, factories, introspection | ⚠️ **Too large** |
+
+**@mset/grants Analysis:**
+
+```
+src/
+├── types.ts       (~100 LOC) - 7 grant types
+├── helpers.ts     (~55 LOC)  - Has, Gated type helpers
+├── factories.ts   (~85 LOC)  - Factory functions
+├── registry.ts    (~35 LOC)  - Grant category registration
+├── introspection.ts (~260 LOC) - Runtime grant analysis ← CONCERN
+└── index.ts       (~65 LOC)  - Exports
+```
+
+**Issue:** The `introspection.ts` file (260 LOC) is runtime behavior that doesn't belong in a types-focused package. It includes:
+- Type guard functions (`isCapGrant`, etc.)
+- Value extractors (`getCapValue`, etc.)
+- High-level helpers (`getTopologyPath`, `isAtLocation`)
+
+**Recommendation:** Extract `@mset/grants-introspect` or merge into a different runtime package.
+
+---
+
+### Layer 0/1: Context & Execution
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/context` | 469 | grants, **audit** | IContext implementation | ⚠️ **Coupled** |
+| `@mset/executor` | 187 | grants | Executor interface + registry | ✅ Correct |
+| `@mset/exec-mock` | 86 | grants, executor | Mock executor | ✅ Correct |
+| `@mset/exec-dryrun` | 49 | grants, executor, exec-mock | Dry-run executor | ✅ Correct |
+| `@mset/exec-real` | 75 | grants, executor | Real executor | ✅ Correct |
+
+**@mset/context Analysis:**
+
+```
+src/
+├── types.ts   (~75 LOC)  - IContext, IProvider, SpawnOptions
+├── impl.ts    (~177 LOC) - ContextImpl ← Contains audit integration
+├── spawn.ts   (~80 LOC)  - Strategy application
+├── factory.ts (~68 LOC)  - createContext()
+└── index.ts   (~70 LOC)  - Exports
+```
+
+**Issue:** Context has a hard dependency on `@mset/audit`:
+```typescript
+// impl.ts line 17
+import { AuditCollector, type AuditTrail } from '@mset/audit';
+```
+
+This violates the micro-package principle. Audit should be optional/injectable.
+
+**Recommendation:** Make audit injection-based:
+```typescript
+createContext({ audit: myAuditCollector })  // Optional
+```
+
+---
+
+### Layer 2: Extensions
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/audit` | 218 | grants | Audit trail recording | ✅ Correct |
+| `@mset/contrib` | 186 | grants, context, executor | defineProvider() builder | ✅ Correct |
+| `@mset/spawn` | 200 | grants, context | Cast-free spawn helpers | ⚠️ **Overlap** |
+
+**@mset/spawn Analysis:**
+
+```
+src/
+├── types.ts    (~50 LOC)  - Spawn configuration types
+├── helpers.ts  (~110 LOC) - spawnWith(), withGrants()
+└── index.ts    (~40 LOC)  - Exports
+```
+
+**Issue:** This package provides spawn helpers, but `@mset/context` already has `ctx.spawn()`. The relationship is unclear:
+- Is this a higher-level abstraction?
+- Is this replacing context spawn?
+- Why not in context?
+
+**Recommendation:** Either:
+1. Merge into `@mset/context` as additional helpers
+2. Rename to `@mset/context-helpers` and clarify as ergonomic layer
+3. Document when to use each approach
+
+---
+
+### Layer 2: Feature Packages (Isolated)
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/preflight` | 380 | **None** | Fast validation | ⚠️ **Isolated** |
+| `@mset/secrets` | 380 | **None** | Secret resolution | ⚠️ **Isolated** |
+| `@mset/topology` | 377 | **None** | BFS pathfinding | ⚠️ **Isolated** |
+| `@mset/prod-guard` | 236 | grants, context | Production safety | ✅ Correct |
+
+**Isolation Analysis:**
+
+These three packages have **zero dependencies** on core packages. This is unusual for a library that should be integrated.
+
+```
+preflight  → Needs context integration for validation during spawn
+secrets    → Needs context integration for resolveSecret()
+topology   → Needs context integration for spawn-by-node-id
+```
+
+**Current state:** These are standalone utilities with no connection to the grant/context system.
+
+**Per requirements R-INTG-01 through R-INTG-32:** All three need context integration.
+
+**Recommendation:** Create an integration layer (Phase 1 of integration requirements) that:
+1. Adds `withTopology()` to context
+2. Adds `withSecretChain()` to context
+3. Creates preflight validators that work with context
+
+---
+
+### Consumer Facade
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/client` | 64 | 5+ packages | Re-export facade | ✅ Correct |
+
+---
+
+## Evolution Since Clean Slate
+
+From commit `8ffd40e` (clean slate, 9 packages) to current:
+
+| Date | Commit | Change | Impact |
+|------|--------|--------|--------|
+| 2025-12-25 | `08090ba` | Add topology introspection to grants | 🟡 Grew grants package |
+| 2025-12-25 | `96c6621` | Add audit to context | 🔴 Created coupling |
+| 2025-12-25 | `33f6a89` | Add preflight package | ✅ New isolated package |
+| 2025-12-25 | `4182d9e` | Add spawn package | 🟡 Overlap with context |
+| 2025-12-26 | `c25b9da` | Add secrets + topology | ✅ New isolated packages |
+| 2025-12-26 | `93be95b` | Add prod-guard | ✅ Proper dependencies |
+| 2025-12-26 | `024486c` | Add SatchelSecretProvider | ✅ Extension |
+
+**Pattern observed:** Package additions are correct, but integrations (audit→context, introspection→grants) increased coupling.
+
+---
+
+## Dependency Graph
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│                           Current Dependency Graph                       │
+├─────────────────────────────────────────────────────────────────────────┤
+│                                                                          │
+│   grants (538 LOC)  ← Contains introspection (should be separate)        │
+│       ↑                                                                  │
+│   ┌───┴───────────────────────────────────────────────────┐              │
+│   │                       │                               │              │
+│ audit (218)          executor (187)               context (469)          │
+│   │                       ↑                          ↑  ↑                │
+│   │                   ┌───┴───┐                      │  └─ DEPENDS ON    │
+│   │               exec-*  (~210)                     │     audit ⚠️      │
+│   │                                                  │                   │
+│   └──────────── COUPLED TO ─────────────────────────►│                   │
+│                                                      │                   │
+│                   ┌──────────────────────────────────┘                   │
+│                   │                                                      │
+│               contrib (186)                     spawn (200) ← overlap?   │
+│                   │                                                      │
+│                   └──────────────────────────────────────────────────────│
+│                                                                          │
+│   ┌──────────────────────────────────────────────────────────────────┐   │
+│   │                    ISOLATED PACKAGES                              │   │
+│   │   preflight (380)    secrets (380)    topology (377)             │   │
+│   │   (No deps)          (No deps)        (No deps)                  │   │
+│   └──────────────────────────────────────────────────────────────────┘   │
+│                                                                          │
+│   prod-guard (236) - Proper deps on grants+context ✅                    │
+│                                                                          │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## Recommendations
+
+### High Priority (Decoupling)
+
+1. **Decouple audit from context**
+   - Make `AuditCollector` injectable via options
+   - Default to no-op audit if not provided
+   - Estimated effort: ~30 minutes
+
+```typescript
+// Before
+import { AuditCollector } from '@mset/audit';
+
+// After
+interface ContextOptions {
+    audit?: AuditTrail;  // Optional
+}
+```
+
+2. **Extract introspection from grants**
+   - Create `@mset/grants-introspect` or move to context
+   - Keep `@mset/grants` as pure types + factories
+   - Estimated effort: ~1 hour
+
+### Medium Priority (Clarification)
+
+3. **Clarify spawn package purpose**
+   - Document relationship to context.spawn()
+   - Consider merge or rename
+   - Estimated effort: ~30 minutes
+
+4. **Create integration layer**
+   - Implement R-INTG-01 through R-INTG-05
+   - Connect preflight, secrets, topology to context
+   - Estimated effort: ~4 hours
+
+### Low Priority (Future)
+
+5. **Consider merging exec-* packages**
+   - Combined LOC is only ~210
+   - Could be 3 files in one package
+   - Trade-off: Simplicity vs granularity
+
+---
+
+## Metrics Summary
+
+| Metric | Value | Assessment |
+|--------|-------|------------|
+| Total core packages | 14 | Appropriate |
+| Total core LOC | ~3,381 | ✅ Within bounds |
+| Average LOC per package | 242 | ✅ Small packages |
+| Largest package | grants (538 LOC) | ⚠️ Consider split |
+| Packages with 0 deps | 3 | ⚠️ Integration gap |
+| Coupling issues | 2 | context→audit, introspection in grants |
+
+---
+
+## Conclusion
+
+The micro-package philosophy is **largely intact** with appropriate package sizes. The main concerns are:
+
+1. **Premature coupling** between context and audit
+2. **Introspection bloat** in the grants package
+3. **Integration gap** for preflight, secrets, and topology
+
+None of these are critical blockers, but addressing them before the integration phase (R-INTG-*) will make that work cleaner.
+
+**Recommended immediate action:** Decouple context from audit before implementing integration requirements.
```

</details>

---

