# Archaeology Review: provider-docker-compose

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-docker-compose` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-docker-compose-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-docker-compose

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-docker-compose`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-docker-compose`

```
f427a8b docs(provider-docker-compose): add comprehensive container orchestration guide
789a380 feat: Add @mset/provider-docker-compose
6a3c3d9 feat(experiments): add Terraform provider + delete docker-compose from main
f67b5e1 feat(experiments): add missing DockerCompose build steps for 100% coverage
c8f39cf feat(experiments): add DockerCompose provider module + remove deprecated providers
```

---

## Commit Details

### Commit: `f427a8b`

**Message**: docs(provider-docker-compose): add comprehensive container orchestration guide

```
Author: Shadow Runner
Date: Tue Dec 30 21:06:20 2025 -0700

docs(provider-docker-compose): add comprehensive container orchestration guide

Create exceptional README for @mset/provider-docker-compose:

Why This Provider:
- Type-safe Docker Compose operations
- Consistent interface for mock and real execution
- Platform-aware with platGrant('linux')

DockerComposeAPI Interface:
- up: Start containers with build/recreate options
- down: Stop with volume/image cleanup
- restart: Service restart
- ps: List containers
- logs: View with tail/timestamps
- exec: Run commands in containers
- build: Build images with cache options
- pull: Pull images

Options Types:
- DockerComposeUpOptions (forceRecreate, build, env, services)
- DockerComposeDownOptions (removeOrphans, volumes, rmi)
- DockerComposeLogsOptions (tail, follow, timestamps)
- DockerComposeBuildOptions (noCache, pull)

Mock Implementation:
- Realistic ps output with multiple services
- Sample logs output
- Command echo in mock mode

Module Augmentation:
- docker-compose:up, docker-compose:down, docker-compose:exec

Patterns:
- Blue-green deployment
- Development workflow
- Database migration
- Service health check
- Rolling restart
- Remote compose with SSH

Pitfalls:
- workDir requirements
- String return values
- exec requires running container
- Platform grant required
- No TTY for exec
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-docker-compose/README.md b/packages/providers/provider-docker-compose/README.md
new file mode 100644
index 0000000..a9e5b0d
--- /dev/null
+++ b/packages/providers/provider-docker-compose/README.md
@@ -0,0 +1,700 @@
+# @mset/provider-docker-compose
+
+> **Container orchestration with Docker Compose**
+
+The Docker Compose provider delivers a **complete interface** for managing multi-container applications. It wraps all common `docker compose` commands with type-safe options and consistent error handling.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The DockerComposeProvider](#the-dockercomposeprovider)
+- [DockerComposeAPI Interface](#dockercomposeapi-interface)
+- [Stack Lifecycle](#stack-lifecycle)
+- [Container Operations](#container-operations)
+- [Image Operations](#image-operations)
+- [Execution](#execution)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Docker Compose is the standard for multi-container development and deployment. This provider gives you:
+
+| Feature | Benefit |
+|---------|---------|
+| **Type-safe options** | IDE autocomplete for all flags |
+| **Consistent interface** | Same API for mock and real execution |
+| **Error handling** | Throws on non-zero exit codes |
+| **Platform-aware** | Requires `platGrant('linux')` |
+| **Audit integration** | Automatic event logging |
+
+```typescript
+const compose = DockerComposeProvider.attach(ctx);
+
+// Start your stack
+await compose.up('/app/stack', { build: true });
+
+// Check status
+console.log(await compose.ps('/app/stack'));
+
+// Clean up
+await compose.down('/app/stack', { volumes: true });
+```
+
+---
+
+## Quick Start
+
+### Basic Usage
+
+```typescript
+import { createContext, capGrant, platGrant } from '@mset/client';
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(platGrant('linux'));
+
+const compose = DockerComposeProvider.attach(ctx);
+
+// Deploy a stack
+await compose.up('/home/deploy/myapp');
+
+// View logs
+const logs = await compose.logs('/home/deploy/myapp', 'web');
+console.log(logs);
+```
+
+### With SSH (Remote Deployment)
+
+```typescript
+import { mset } from '@mset/client';
+
+// Deploy to remote server
+const result = await mset()
+    .vault()
+    .ssh('docker-host', { keySecret: 'DEPLOY_KEY' })
+    .exec('cd /app && docker compose up -d --build');
+```
+
+---
+
+## The DockerComposeProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const DockerComposeProvider = defineProvider('docker-compose')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withAutoMock({ overrides: { ... } })
+    .withReal((ctx): DockerComposeAPI => ({ ... }))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `platGrant('linux')` | Requires Linux platform |
+
+---
+
+## DockerComposeAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface DockerComposeAPI {
+    // Stack Lifecycle
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+    restart(workDir: string, service?: string): Promise<string>;
+    
+    // Container Operations
+    ps(workDir: string): Promise<string>;
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+    exec(workDir: string, service: string, command: string): Promise<string>;
+    
+    // Image Operations
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+    pull(workDir: string, service?: string): Promise<string>;
+}
+```
+
+**Important**: All methods require a `workDir` containing `docker-compose.yml`.
+
+---
+
+## Stack Lifecycle
+
+### up
+
+Start containers with `docker compose up -d`:
+
+```typescript
+// Start all services
+await compose.up('/app/stack');
+
+// With build
+await compose.up('/app/stack', { build: true });
+
+// Force recreate
+await compose.up('/app/stack', { forceRecreate: true });
+
+// Start specific services only
+await compose.up('/app/stack', { services: ['web', 'db'] });
+
+// With environment variables
+await compose.up('/app/stack', {
+    env: { NODE_ENV: 'production' },
+});
+```
+
+### DockerComposeUpOptions
+
+```typescript
+interface DockerComposeUpOptions {
+    forceRecreate?: boolean;          // --force-recreate
+    build?: boolean;                   // --build
+    env?: Record<string, string>;      // Environment variables
+    services?: string[];               // Specific services
+}
+```
+
+---
+
+### down
+
+Stop and remove containers with `docker compose down`:
+
+```typescript
+// Stop all services
+await compose.down('/app/stack');
+
+// Remove volumes too
+await compose.down('/app/stack', { volumes: true });
+
+// Remove images
+await compose.down('/app/stack', { rmi: 'local' });
+
+// Full cleanup
+await compose.down('/app/stack', {
+    volumes: true,
+    removeOrphans: true,
+    rmi: 'all',
+});
+```
+
+### DockerComposeDownOptions
+
+```typescript
+interface DockerComposeDownOptions {
+    removeOrphans?: boolean;           // --remove-orphans
+    volumes?: boolean;                 // --volumes
+    rmi?: 'local' | 'all';            // --rmi local|all
+}
+```
+
+---
+
+### restart
+
+Restart containers:
+
+```typescript
+// Restart all services
+await compose.restart('/app/stack');
+
+// Restart specific service
+await compose.restart('/app/stack', 'web');
+```
+
+---
+
+## Container Operations
+
+### ps
+
+List containers:
+
+```typescript
+const status = await compose.ps('/app/stack');
+console.log(status);
+// NAME                COMMAND             SERVICE    STATUS    PORTS
+// app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+// app-db-1            "postgres ..."      db         Up        5432/tcp
+```
+
+---
+
+### logs
+
+View container logs:
+
+```typescript
+// All services
+const logs = await compose.logs('/app/stack');
+
+// Specific service
+const webLogs = await compose.logs('/app/stack', 'web');
+
+// With options
+const logs = await compose.logs('/app/stack', 'web', {
+    tail: 100,           // Last 100 lines
+    timestamps: true,    // Show timestamps
+});
+```
+
+### DockerComposeLogsOptions
+
+```typescript
+interface DockerComposeLogsOptions {
+    tail?: number;         // --tail N
+    follow?: boolean;      // --follow (not recommended for non-interactive)
+    timestamps?: boolean;  // --timestamps
+}
+```
+
+---
+
+### exec
+
+Execute command in a running container:
+
+```typescript
+// Run a command
+const result = await compose.exec('/app/stack', 'web', 'nginx -t');
+
+// Database migration
+await compose.exec('/app/stack', 'app', 'npm run migrate');
+
+// Shell command
+const output = await compose.exec('/app/stack', 'db', 'psql -U postgres -c "SELECT 1"');
+```
+
+**Note**: Uses `-T` flag (no TTY) for non-interactive execution.
+
+---
+
+## Image Operations
+
+### build
+
+Build images:
+
+```typescript
+// Build all services
+await compose.build('/app/stack');
+
+// Build specific service
+await compose.build('/app/stack', 'web');
+
+// Build without cache
+await compose.build('/app/stack', 'web', { noCache: true });
+
+// Always pull base images
+await compose.build('/app/stack', undefined, { pull: true });
+```
+
+### DockerComposeBuildOptions
+
+```typescript
+interface DockerComposeBuildOptions {
+    noCache?: boolean;     // --no-cache
+    pull?: boolean;        // --pull
+}
+```
+
+---
+
+### pull
+
+Pull images:
+
+```typescript
+// Pull all images
+await compose.pull('/app/stack');
+
+// Pull specific service
+await compose.pull('/app/stack', 'web');
+```
+
+---
+
+## Mock Implementation
+
+The provider uses `withAutoMock` with realistic overrides:
+
+### Mock PS Output
+
+```
+NAME                COMMAND             SERVICE    STATUS    PORTS
+app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+app-db-1            "postgres ..."      db         Up        5432/tcp
+app-redis-1         "redis-server"      redis      Up        6379/tcp
+```
+
+### Mock Logs Output
+
+```
+web-1    | [2024-01-01 12:00:00] Server started on port 80
+web-1    | [2024-01-01 12:00:01] Ready to accept connections
+db-1     | [2024-01-01 12:00:00] PostgreSQL started
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+describe('DockerComposeProvider', () => {
+    it('returns mock ps output', async () => {
+        const compose = DockerComposeProvider.createMock();
+        
+        const output = await compose.ps('/app/stack');
+        
+        expect(output).toContain('web');
+        expect(output).toContain('Up');
+    });
+    
+    it('mocks up command', async () => {
+        const compose = DockerComposeProvider.createMock();
+        
+        const output = await compose.up('/app/stack', { build: true });
+        
+        expect(output).toContain('[MOCK]');
+        expect(output).toContain('--build');
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with Docker Compose audit events:
+
+```typescript
+declare module '@mset/types' {
+    interface AuditEvents {
+        'docker-compose:up': { workDir: string; services?: string[] };
+        'docker-compose:down': { workDir: string; volumes?: boolean };
+        'docker-compose:exec': { workDir: string; service: string; command: string };
+    }
+}
+```
+
+### Using in Audit
+
+```typescript
+import { AuditCollector } from '@mset/client';
+import '@mset/provider-docker-compose';  // Load augmentation
+
+const audit = new AuditCollector();
+
+// Events are automatically tracked
+audit.record('docker-compose:up', ctx.id, {
+    workDir: '/app/stack',
+    services: ['web', 'db'],
+});
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Blue-Green Deployment
+
+```typescript
+async function blueGreenDeploy(compose: DockerComposeAPI, appDir: string) {
+    const blueDir = `${appDir}/blue`;
+    const greenDir = `${appDir}/green`;
+    
+    // Determine active environment
+    const blueStatus = await compose.ps(blueDir);
+    const isBlueActive = blueStatus.includes('Up');
+    
+    const inactiveDir = isBlueActive ? greenDir : blueDir;
+    const activeDir = isBlueActive ? blueDir : greenDir;
+    
+    // Deploy to inactive
+    console.log('Building new version...');
+    await compose.build(inactiveDir, undefined, { pull: true });
+    await compose.up(inactiveDir);
+    
+    // Verify health
+    console.log('Verifying health...');
+    await compose.exec(inactiveDir, 'web', 'curl -f http://localhost/health');
+    
+    // Switch (update load balancer)
+    console.log('Switching traffic...');
+    // ... load balancer update here
+    
+    // Stop old
+    console.log('Stopping old version...');
+    await compose.down(activeDir);
+}
+```
+
+### Pattern 2: Development Workflow
+
+```typescript
+async function devUp(compose: DockerComposeAPI, projectDir: string) {
+    console.log('Starting development environment...');
+    
+    // Start with build
+    await compose.up(projectDir, {
+        build: true,
+        forceRecreate: true,
+    });
+    
+    // Show status
+    console.log('\nServices:');
+    console.log(await compose.ps(projectDir));
+    
+    // Show logs
+    console.log('\nRecent logs:');
+    console.log(await compose.logs(projectDir, undefined, { tail: 20 }));
+}
+
+async function devDown(compose: DockerComposeAPI, projectDir: string) {
+    console.log('Cleaning up development environment...');
+    
+    await compose.down(projectDir, {
+        volumes: true,
+        removeOrphans: true,
+    });
+    
+    console.log('Done!');
+}
+```
+
+### Pattern 3: Database Migration
+
+```typescript
+async function runMigrations(
+    compose: DockerComposeAPI,
+    workDir: string
+): Promise<void> {
+    console.log('Running database migrations...');
+    
+    // Ensure db is running
+    await compose.up(workDir, { services: ['db'] });
+    
+    // Wait for db to be ready
+    let ready = false;
+    for (let i = 0; i < 30; i++) {
```

</details>

---

### Commit: `789a380`

**Message**: feat: Add @mset/provider-docker-compose

```
Author: MSET Agent
Date: Fri Dec 26 09:20:08 2025 -0700

feat: Add @mset/provider-docker-compose

Container orchestration with Docker Compose (13 tests)

## DockerComposeProvider API
- up(workDir, options?) - Start containers
- down(workDir, options?) - Stop and remove containers
- logs(workDir, service?, options?) - View container logs
- build(workDir, service?, options?) - Build images
- ps(workDir) - List containers
- restart(workDir, service?) - Restart containers/services
- pull(workDir, service?) - Pull images
- exec(workDir, service, command) - Execute in container

## Options support
- DockerComposeUpOptions: forceRecreate, build, services[]
- DockerComposeDownOptions: removeOrphans, volumes, rmi
- DockerComposeLogsOptions: tail, follow, timestamps
- DockerComposeBuildOptions: noCache, pull

Uses defineProvider pattern with mock and real implementations.
Requires: execute + linux platform.

Total: 21 packages, 240+ tests


 packages/provider-docker-compose/package.json      |  32 +++
 packages/provider-docker-compose/src/index.ts      |  23 ++
 packages/provider-docker-compose/src/provider.ts   | 235 +++++++++++++++++++++
 packages/provider-docker-compose/src/types.ts      | 120 +++++++++++
 .../provider-docker-compose/tests/provider.test.ts | 143 +++++++++++++
 packages/provider-docker-compose/tsconfig.json     |  26 +++
 packages/provider-docker-compose/vitest.config.ts  |   9 +
 pnpm-lock.yaml                                     |  19 ++
 8 files changed, 607 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-docker-compose/package.json b/packages/provider-docker-compose/package.json
new file mode 100644
index 0000000..30c65b4
--- /dev/null
+++ b/packages/provider-docker-compose/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/provider-docker-compose",
+    "version": "0.1.0",
+    "description": "Docker Compose provider - container orchestration",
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
\ No newline at end of file
diff --git a/packages/provider-docker-compose/src/index.ts b/packages/provider-docker-compose/src/index.ts
new file mode 100644
index 0000000..0c749de
--- /dev/null
+++ b/packages/provider-docker-compose/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/provider-docker-compose
+ * 
+ * Container orchestration with Docker Compose.
+ * 
+ * @example
+ * import { DockerComposeProvider } from '@mset/provider-docker-compose';
+ * 
+ * const compose = ctx.use(DockerComposeProvider);
+ * await compose.up('/app/stack', { build: true });
+ * await compose.ps('/app/stack');
+ * await compose.down('/app/stack');
+ */
+
+export { DockerComposeProvider } from './provider.js';
+
+export type {
+    DockerComposeAPI,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions,
+} from './types.js';
diff --git a/packages/provider-docker-compose/src/provider.ts b/packages/provider-docker-compose/src/provider.ts
new file mode 100644
index 0000000..1044fc5
--- /dev/null
+++ b/packages/provider-docker-compose/src/provider.ts
@@ -0,0 +1,235 @@
+/**
+ * DockerComposeProvider - Container orchestration with docker compose
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/grants';
+import type {
+    DockerComposeAPI,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions,
+} from './types.js';
+
+// =============================================================================
+// Command Execution Helper
+// =============================================================================
+
+/**
+ * Execute a shell command and return stdout
+ */
+function execCommand(command: string, cwd?: string): Promise<string> {
+    return new Promise((resolve, reject) => {
+        const child = spawn(command, {
+            shell: true,
+            cwd,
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
+// Command Builders
+// =============================================================================
+
+function buildUpCommand(workDir: string, options?: DockerComposeUpOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml up -d`;
+
+    if (options?.forceRecreate) {
+        cmd += ' --force-recreate';
+    }
+    if (options?.build) {
+        cmd += ' --build';
+    }
+    if (options?.services && options.services.length > 0) {
+        cmd += ' ' + options.services.join(' ');
+    }
+
+    return cmd;
+}
+
+function buildDownCommand(workDir: string, options?: DockerComposeDownOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml down`;
+
+    if (options?.removeOrphans) {
+        cmd += ' --remove-orphans';
+    }
+    if (options?.volumes) {
+        cmd += ' --volumes';
+    }
+    if (options?.rmi) {
+        cmd += ` --rmi ${options.rmi}`;
+    }
+
+    return cmd;
+}
+
+function buildLogsCommand(workDir: string, service?: string, options?: DockerComposeLogsOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml logs`;
+
+    if (options?.tail !== undefined) {
+        cmd += ` --tail ${options.tail}`;
+    }
+    if (options?.timestamps) {
+        cmd += ' --timestamps';
+    }
+    if (service) {
+        cmd += ` ${service}`;
+    }
+
+    return cmd;
+}
+
+function buildBuildCommand(workDir: string, service?: string, options?: DockerComposeBuildOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml build`;
+
+    if (options?.noCache) {
+        cmd += ' --no-cache';
+    }
+    if (options?.pull) {
+        cmd += ' --pull';
+    }
+    if (service) {
+        cmd += ` ${service}`;
+    }
+
+    return cmd;
+}
+
+// =============================================================================
+// Mock Data
+// =============================================================================
+
+const MOCK_PS_OUTPUT = `NAME                COMMAND             SERVICE    STATUS    PORTS
+app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+app-db-1            "postgres ..."      db         Up        5432/tcp
+app-redis-1         "redis-server"      redis      Up        6379/tcp`;
+
+const MOCK_LOGS_OUTPUT = `web-1    | [2024-01-01 12:00:00] Server started on port 80
+web-1    | [2024-01-01 12:00:01] Ready to accept connections
+db-1     | [2024-01-01 12:00:00] PostgreSQL started`;
+
+// =============================================================================
+// Provider Definition
+// =============================================================================
+
+/**
+ * DockerComposeProvider - Container orchestration
+ * 
+ * @example
+ * ```typescript
+ * const compose = ctx.use(DockerComposeProvider);
+ * 
+ * // Start stack
+ * await compose.up('/app/stack', { build: true });
+ * 
+ * // Check status
+ * console.log(await compose.ps('/app/stack'));
+ * 
+ * // View logs
+ * console.log(await compose.logs('/app/stack', 'web'));
+ * 
+ * // Stop stack
+ * await compose.down('/app/stack', { volumes: true });
+ * ```
+ */
+export const DockerComposeProvider = defineProvider('docker-compose')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withMock((): DockerComposeAPI => ({
+        async up(workDir: string, options?: DockerComposeUpOptions): Promise<string> {
+            const cmd = buildUpCommand(workDir, options);
+            return `[MOCK] ${cmd}\nCreating network "app_default" with the default driver\nCreating app-web-1 ... done\nCreating app-db-1  ... done`;
+        },
+
+        async down(workDir: string, options?: DockerComposeDownOptions): Promise<string> {
+            const cmd = buildDownCommand(workDir, options);
+            return `[MOCK] ${cmd}\nStopping app-web-1 ... done\nStopping app-db-1  ... done\nRemoving app-web-1 ... done\nRemoving app-db-1  ... done`;
+        },
+
+        async logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string> {
+            return MOCK_LOGS_OUTPUT;
+        },
+
+        async build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string> {
+            const cmd = buildBuildCommand(workDir, service, options);
+            return `[MOCK] ${cmd}\nBuilding web\nStep 1/3 : FROM nginx:alpine\n ---> Using cache\nSuccessfully built abc123`;
+        },
+
+        async ps(workDir: string): Promise<string> {
+            return MOCK_PS_OUTPUT;
+        },
+
+        async restart(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml restart${svc}\nRestarting app-web-1 ... done`;
+        },
+
+        async pull(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml pull${svc}\nPulling web ... done`;
+        },
+
+        async exec(workDir: string, service: string, command: string): Promise<string> {
+            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml exec ${service} ${command}\nmock-output`;
+        },
+    }))
+    .withReal((ctx): DockerComposeAPI => ({
+        async up(workDir: string, options?: DockerComposeUpOptions): Promise<string> {
+            const cmd = buildUpCommand(workDir, options);
+            return execCommand(cmd);
+        },
+
+        async down(workDir: string, options?: DockerComposeDownOptions): Promise<string> {
+            const cmd = buildDownCommand(workDir, options);
+            return execCommand(cmd);
+        },
+
+        async logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string> {
+            const cmd = buildLogsCommand(workDir, service, options);
+            return execCommand(cmd);
+        },
+
+        async build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string> {
+            const cmd = buildBuildCommand(workDir, service, options);
+            return execCommand(cmd);
+        },
+
+        async ps(workDir: string): Promise<string> {
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml ps`);
+        },
+
+        async restart(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml restart${svc}`);
+        },
+
+        async pull(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml pull${svc}`);
+        },
+
+        async exec(workDir: string, service: string, command: string): Promise<string> {
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml exec -T ${service} ${command}`);
+        },
+    }))
+    .build();
diff --git a/packages/provider-docker-compose/src/types.ts b/packages/provider-docker-compose/src/types.ts
new file mode 100644
index 0000000..bd1997b
--- /dev/null
+++ b/packages/provider-docker-compose/src/types.ts
@@ -0,0 +1,120 @@
+/**
+ * Docker Compose Provider Types
+ */
+
+// =============================================================================
+// Options
+// =============================================================================
+
+/**
+ * Options for `docker compose up`
+ */
+export interface DockerComposeUpOptions {
+    /** Force recreate containers */
+    forceRecreate?: boolean;
+    /** Build images before starting */
+    build?: boolean;
+    /** Environment variables to pass */
+    env?: Record<string, string>;
+    /** Specific services to start (default: all) */
+    services?: string[];
+}
+
+/**
+ * Options for `docker compose down`
+ */
+export interface DockerComposeDownOptions {
+    /** Remove orphan containers */
+    removeOrphans?: boolean;
+    /** Remove volumes */
+    volumes?: boolean;
+    /** Remove images ('local' or 'all') */
+    rmi?: 'local' | 'all';
+}
+
+/**
+ * Options for `docker compose logs`
+ */
+export interface DockerComposeLogsOptions {
+    /** Number of lines to show from end */
+    tail?: number;
+    /** Follow log output */
+    follow?: boolean;
+    /** Show timestamps */
+    timestamps?: boolean;
+}
+
+/**
+ * Options for `docker compose build`
+ */
+export interface DockerComposeBuildOptions {
+    /** Build without cache */
+    noCache?: boolean;
+    /** Always pull images */
+    pull?: boolean;
+}
+
+// =============================================================================
+// API Interface
+// =============================================================================
+
+/**
+ * Docker Compose operations interface.
+ * 
+ * All methods require a workDir containing docker-compose.yml.
+ */
+export interface DockerComposeAPI {
+    /**
+     * Start containers with `docker compose up -d`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+
+    /**
+     * Stop and remove containers with `docker compose down`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+
+    /**
+     * Show container logs with `docker compose logs`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+
+    /**
+     * Build images with `docker compose build`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+
+    /**
+     * List containers with `docker compose ps`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    ps(workDir: string): Promise<string>;
+
+    /**
+     * Restart containers with `docker compose restart`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    restart(workDir: string, service?: string): Promise<string>;
+
+    /**
+     * Pull images with `docker compose pull`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    pull(workDir: string, service?: string): Promise<string>;
+
+    /**
+     * Execute command in container with `docker compose exec`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Service name
+     * @param command - Command to execute
+     */
+    exec(workDir: string, service: string, command: string): Promise<string>;
+}
diff --git a/packages/provider-docker-compose/tests/provider.test.ts b/packages/provider-docker-compose/tests/provider.test.ts
new file mode 100644
index 0000000..33f299c
--- /dev/null
+++ b/packages/provider-docker-compose/tests/provider.test.ts
@@ -0,0 +1,143 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '@mset/context';
+import { capGrant, platGrant } from '@mset/grants';
+import { DockerComposeProvider } from '../src/index.js';
+
+describe('DockerComposeProvider', () => {
+    describe('mock mode', () => {
+        it('should have name "docker-compose"', () => {
+            expect(DockerComposeProvider.name).toBe('docker-compose');
+        });
+
+        it('should require execute and linux grants', () => {
+            expect(DockerComposeProvider.requiredGrants.length).toBe(2);
+        });
+
+        it('up() should return mock output with command', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.up('/app/stack');
+
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('docker compose');
+            expect(result).toContain('/app/stack/docker-compose.yml');
+            expect(result).toContain('up -d');
+        });
+
+        it('up() should include options in command', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.up('/app/stack', {
+                forceRecreate: true,
+                build: true,
+                services: ['web', 'db'],
+            });
+
+            expect(result).toContain('--force-recreate');
+            expect(result).toContain('--build');
+            expect(result).toContain('web db');
+        });
+
+        it('down() should return mock output', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.down('/app/stack');
+
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('down');
+            expect(result).toContain('Stopping');
+        });
+
+        it('down() should include volume/orphans options', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.down('/app/stack', {
+                volumes: true,
+                removeOrphans: true,
+                rmi: 'local',
+            });
+
```

</details>

---

### Commit: `6a3c3d9`

**Message**: feat(experiments): add Terraform provider + delete docker-compose from main

```
Author: MSET Agent
Date: Mon Dec 22 17:23:33 2025 -0700

feat(experiments): add Terraform provider + delete docker-compose from main

- Delete deprecated docker-compose.ts from main
- Create providers/terraform/ with modular structure
- Add types.ts with ITerraform interface (8 methods)
- Add provider.ts using defineProvider() pattern
- Add steps/mutating/infra.steps.ts (11 steps)
- Add terraform.feature with 7 scenarios
- Remove terraform.ts from main
- Update exports in main providers/index.ts


 .../experiments/src/providers/terraform/index.ts   |   4 +
 .../src/providers/terraform/provider.ts            |  67 ++++++++++
 .../src/providers/terraform/steps/index.ts         |   5 +
 .../terraform/steps/mutating/infra.steps.ts        | 104 +++++++++++++++
 .../experiments/src/providers/terraform/types.ts   |  61 +++++++++
 .../test/features/providers/terraform.feature      |  53 ++++++++
 .../client-impl/src/providers/docker-compose.ts    | 140 ---------------------
 packages/client-impl/src/providers/index.ts        |   3 +-
 packages/client-impl/src/providers/terraform.ts    |  46 -------
 9 files changed, 296 insertions(+), 187 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/terraform/index.ts b/packages/client-impl/experiments/src/providers/terraform/index.ts
new file mode 100644
index 0000000..6433df0
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/index.ts
@@ -0,0 +1,4 @@
+/**
+ * Terraform Provider - Public Exports
+ */
+export { TerraformProvider, ITerraform } from './provider';
diff --git a/packages/client-impl/experiments/src/providers/terraform/provider.ts b/packages/client-impl/experiments/src/providers/terraform/provider.ts
new file mode 100644
index 0000000..6909bf6
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/provider.ts
@@ -0,0 +1,67 @@
+/**
+ * Terraform Provider
+ * 
+ * Provides Terraform CLI operations with type safety.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import { ITerraform } from './types';
+
+/**
+ * Terraform provider for infrastructure as code.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * - Platform: linux
+ * 
+ * @example
+ * ```typescript
+ * const tf = linuxNode.use(TerraformProvider);
+ * await tf.init('/infra/env/prod');
+ * await tf.plan('/infra/env/prod');
+ * await tf.apply('/infra/env/prod');
+ * ```
+ */
+export const TerraformProvider = defineProvider<ITerraform, 'execute', never, 'linux'>({
+    name: 'terraform',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'linux'
+    },
+    create: (node) => ({
+        init: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} init`);
+        },
+
+        plan: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} plan`);
+        },
+
+        apply: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} apply -auto-approve`);
+        },
+
+        destroy: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} destroy -auto-approve`);
+        },
+
+        output: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} output -json`);
+        },
+
+        version: async () => {
+            return node.exec('terraform version');
+        },
+
+        validate: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} validate`);
+        },
+
+        fmt: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} fmt`);
+        }
+    })
+});
+
+// Re-export types
+export type { ITerraform } from './types';
diff --git a/packages/client-impl/experiments/src/providers/terraform/steps/index.ts b/packages/client-impl/experiments/src/providers/terraform/steps/index.ts
new file mode 100644
index 0000000..6f0e55e
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/steps/index.ts
@@ -0,0 +1,5 @@
+/**
+ * Terraform Provider - Step Registration
+ */
+
+import './mutating/infra.steps';
diff --git a/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts b/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts
new file mode 100644
index 0000000..95b4374
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts
@@ -0,0 +1,104 @@
+/**
+ * Terraform Provider - Mutating Steps
+ * 
+ * Steps for Terraform infrastructure management.
+ * Capability: 'execute'
+ * Platform: 'linux'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { TerraformProvider } from '../..';
+
+// ============================================================
+// INITIALIZATION
+// ============================================================
+
+defineWhen('I initialize Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.init(dir);
+    console.log(`[Terraform] Initialized: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I validate Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.validate(dir);
+    console.log(`[Terraform] Validated: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I format Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    await tf.fmt(dir);
+    console.log(`[Terraform] Formatted: ${dir}`);
+});
+
+// ============================================================
+// PLANNING & APPLYING
+// ============================================================
+
+defineWhen('I plan Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.plan(dir);
+    console.log(`[Terraform] Planned: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfPlan: output } };
+});
+
+defineWhen('I apply Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.apply(dir);
+    console.log(`[Terraform] Applied: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I destroy Terraform resources in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    await tf.destroy(dir);
+    console.log(`[Terraform] Destroyed: ${dir}`);
+});
+
+// ============================================================
+// OUTPUTS
+// ============================================================
+
+defineWhen('I get Terraform outputs from {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.output(dir);
+    console.log(`[Terraform] Got outputs`);
+    return { ...state, evidence: { ...state.evidence, tfOutputs: JSON.parse(output) } };
+});
+
+defineWhen('I check Terraform version', 'active', async (state) => {
+    const tf = state.node.use(TerraformProvider);
+    const version = await tf.version();
+    console.log(`[Terraform] Version: ${version.split('\n')[0]}`);
+    return { ...state, evidence: { ...state.evidence, tfVersion: version } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('I can attach the terraform provider', 'active', async (state) => {
+    state.node.use(TerraformProvider);
+    console.log('[Terraform] Provider attached');
+});
+
+defineThen('Terraform should be installed', 'active', async (state) => {
+    const version = state.evidence?.tfVersion as string | undefined;
+    if (!version || !version.includes('Terraform')) {
+        throw new Error('Terraform is not installed or version not checked');
+    }
+    console.log('[Terraform] Is installed');
+});
+
+defineThen('the plan should show {string}', 'active', async (state, expected: string) => {
+    const plan = state.evidence?.tfPlan as string | undefined;
+    if (!plan) {
+        throw new Error('No plan in evidence. Run "I plan Terraform" first.');
+    }
+    if (!plan.includes(expected)) {
+        throw new Error(`Expected "${expected}" in plan`);
+    }
+    console.log(`[Terraform] Plan contains "${expected}"`);
+});
diff --git a/packages/client-impl/experiments/src/providers/terraform/types.ts b/packages/client-impl/experiments/src/providers/terraform/types.ts
new file mode 100644
index 0000000..fb731bf
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/types.ts
@@ -0,0 +1,61 @@
+/**
+ * Terraform Provider Types
+ */
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Terraform CLI operations interface.
+ */
+export interface ITerraform {
+    /**
+     * Initialize a Terraform working directory.
+     * @param dir - Directory containing .tf files
+     */
+    init(dir: string): Promise<string>;
+
+    /**
+     * Generate an execution plan.
+     * @param dir - Directory containing .tf files
+     */
+    plan(dir: string): Promise<string>;
+
+    /**
+     * Apply changes to reach desired state.
+     * Auto-approves for automation.
+     * @param dir - Directory containing .tf files
+     */
+    apply(dir: string): Promise<string>;
+
+    /**
+     * Destroy all managed infrastructure.
+     * Auto-approves for automation.
+     * @param dir - Directory containing .tf files
+     */
+    destroy(dir: string): Promise<string>;
+
+    /**
+     * Show output values as JSON.
+     * @param dir - Directory containing .tf files
+     */
+    output(dir: string): Promise<string>;
+
+    /**
+     * Show Terraform version.
+     */
+    version(): Promise<string>;
+
+    /**
+     * Validate configuration files.
+     * @param dir - Directory containing .tf files
+     */
+    validate(dir: string): Promise<string>;
+
+    /**
+     * Format configuration files.
+     * @param dir - Directory containing .tf files
+     */
+    fmt(dir: string): Promise<string>;
+}
diff --git a/packages/client-impl/experiments/test/features/providers/terraform.feature b/packages/client-impl/experiments/test/features/providers/terraform.feature
new file mode 100644
index 0000000..60b7dea
--- /dev/null
+++ b/packages/client-impl/experiments/test/features/providers/terraform.feature
@@ -0,0 +1,53 @@
+@terraform
+Feature: Terraform Provider
+  As a DevOps engineer
+  I want to manage infrastructure as code
+  So that I can provision and modify resources consistently
+
+  Background:
+    Given I have a fresh node
+    When I connect to "infra-host" via SSH
+    And I authorize with execute capability
+
+  # ============================================================
+  # PROVIDER ATTACHMENT
+  # ============================================================
+
+  Scenario: Attach Terraform provider
+    Then I can attach the terraform provider
+
+  # ============================================================
+  # INITIALIZATION
+  # ============================================================
+
+  Scenario: Check Terraform version
+    When I check Terraform version
+    Then Terraform should be installed
+
+  Scenario: Initialize and validate
+    When I initialize Terraform in "/infra/env/dev"
+    And I validate Terraform in "/infra/env/dev"
+
+  # ============================================================
+  # PLAN & APPLY
+  # ============================================================
+
+  Scenario: Plan infrastructure changes
+    When I initialize Terraform in "/infra/env/dev"
+    And I plan Terraform in "/infra/env/dev"
+    Then the plan should show "to add"
+
+  Scenario: Apply infrastructure
+    When I initialize Terraform in "/infra/env/dev"
+    And I apply Terraform in "/infra/env/dev"
+
+  Scenario: Get outputs after apply
+    When I apply Terraform in "/infra/env/dev"
+    And I get Terraform outputs from "/infra/env/dev"
+
+  # ============================================================
+  # CLEANUP
+  # ============================================================
+
+  Scenario: Destroy infrastructure
+    When I destroy Terraform resources in "/infra/env/dev"
diff --git a/packages/client-impl/src/providers/docker-compose.ts b/packages/client-impl/src/providers/docker-compose.ts
deleted file mode 100644
index bbe7a98..0000000
--- a/packages/client-impl/src/providers/docker-compose.ts
+++ /dev/null
@@ -1,140 +0,0 @@
-/**
- * DockerComposeProvider - Typed Provider for Docker Compose Operations
- * 
- * Ports the high-level orchestration logic from project-mset-alpha's DeployStackCommand.
- */
-
-import {
-    INodeBuilderRaw,
-    ITypedProvider,
-    Capability,
-    ExecOptions,
-    HasCapability
-} from '@mset/client-api';
-
-export interface IDockerComposeOperations {
-    /**
-     * Run `docker compose up -d`
-     */
-    up(workDir: string, options?: { forceRecreate?: boolean, build?: boolean, env?: Record<string, string> }): Promise<string>;
-
-    /**
-     * Run `docker compose down`
-     */
-    down(workDir: string, options?: { removeOrphans?: boolean }): Promise<string>;
-
-    /**
-     * Run `docker compose logs`
-     */
-    logs(workDir: string, service?: string, options?: { tail?: number, follow?: boolean }): Promise<string>;
-
-    /**
-     * Run `docker compose build`
-     */
-    build(workDir: string, service?: string, options?: { noCache?: boolean }): Promise<string>;
-
-    /**
-     * Wait for a specific log pattern in a container/service logs.
-     * Useful for health checks.
-     */
-    waitForLog(workDir: string, service: string, pattern: string, timeoutSeconds?: number): Promise<void>;
-}
-
-/**
- * Helper to cast operations to the conditional return type.
- */
-function asConditionalReturn<T, C extends Capability>(
-    ops: T
-): HasCapability<C, 'execute'> extends true ? T : never {
-    return ops as HasCapability<C, 'execute'> extends true ? T : never;
-}
-
-export class DockerComposeProvider implements ITypedProvider<IDockerComposeOperations, 'execute'> {
-    readonly name = 'docker-compose';
-    readonly requiredCapabilities: ('execute')[] = ['execute'];
-    readonly requiredSecrets: [] = [];
-
-    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? IDockerComposeOperations : never {
-        const authorized = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const operations: IDockerComposeOperations = {
-            up: async (workDir, options = {}) => {
-                const flags = [
-                    '-d',
-                    options.forceRecreate ? '--force-recreate' : '',
-                    options.build ? '--build' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose up ${flags}'`;
-                return authorized.exec(cmd, { env: options.env });
-            },
-
-            down: async (workDir, options = {}) => {
-                const flags = [
-                    options.removeOrphans ? '--remove-orphans' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose down ${flags}'`;
-                return authorized.exec(cmd);
-            },
-
-            logs: async (workDir, service = '', options = {}) => {
-                const flags = [
-                    options.tail ? `--tail ${options.tail}` : '',
-                    options.follow ? '-f' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose logs ${flags} ${service}'`;
-                return authorized.exec(cmd);
-            },
-
-            build: async (workDir, service = '', options = {}) => {
-                const flags = [
-                    options.noCache ? '--no-cache' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose build ${flags} ${service}'`;
-                return authorized.exec(cmd);
-            },
-
-            waitForLog: async (workDir, service, pattern, timeoutSeconds = 30) => {
-                return new Promise((resolve, reject) => {
-                    let found = false;
-                    const timeout = setTimeout(() => {
-                        if (!found) {
-                            reject(new Error(`Timeout waiting for log pattern "${pattern}" in service "${service}"`));
-                        }
-                    }, timeoutSeconds * 1000);
-
-                    // Stream logs
-                    const cmd = `sh -c 'cd ${workDir} && docker compose logs -f --tail 100 ${service}'`;
-
-                    authorized.execStream(cmd, {
-                        onStdout: (line) => {
-                            if (found) return;
-                            if (line.includes(pattern)) {
-                                found = true;
-                                clearTimeout(timeout);
-                                resolve();
-                            }
-                        },
-                        onStderr: () => { } // Ignore stderr
-                    }).catch(err => {
-                        if (!found) {
-                            // If stream fails (e.g. container dies), we might want to reject
-                            // But for now let's just log or ignore?
-                            // If we reject here, we might race with the timeout.
-                            // Let's rely on timeout.
-                        }
-                    });
-                });
-            }
-        };
-
-        return asConditionalReturn<IDockerComposeOperations, C>(operations);
-    }
-}
-
-export function DockerCompose(): DockerComposeProvider {
-    return new DockerComposeProvider();
-}
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index a104ac1..46942b1 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -1,6 +1,5 @@
 // Active Providers
 export * from './proxmox-provider';
-export * from './docker-compose';
 export * from './terraform';
 export * from './satchel-provider';
 
@@ -8,5 +7,7 @@ export * from './satchel-provider';
 // - ansible -> @experiments/providers/ansible
 // - tailscale -> @experiments/providers/tailscale
 // - kubernetes -> @experiments/providers/kubernetes
+// - docker-compose -> @experiments/providers/docker-compose
+
 
 
diff --git a/packages/client-impl/src/providers/terraform.ts b/packages/client-impl/src/providers/terraform.ts
deleted file mode 100644
index 7a6ce0d..0000000
--- a/packages/client-impl/src/providers/terraform.ts
+++ /dev/null
```

</details>

---

### Commit: `f67b5e1`

**Message**: feat(experiments): add missing DockerCompose build steps for 100% coverage

```
Author: MSET Agent
Date: Mon Dec 22 17:15:47 2025 -0700

feat(experiments): add missing DockerCompose build steps for 100% coverage

- Add 'I build images in {string}' step
- Add 'I build service {string} in {string}' step
- Add 'I build service {string} in {string} with no cache' step
- All 4 providers now have 100% step coverage


 .../docker-compose/steps/mutating/stack.steps.ts       | 18 ++++++++++++++++++
 1 file changed, 18 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
index b9ed79c..926489f 100644
--- a/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
+++ b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
@@ -39,6 +39,24 @@ defineWhen('I restart service {string} in {string}', 'active', async (state, ser
     console.log(`[DockerCompose] Service restarted: ${service}`);
 });
 
+defineWhen('I build images in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.build(workDir);
+    console.log(`[DockerCompose] Images built: ${workDir}`);
+});
+
+defineWhen('I build service {string} in {string}', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.build(workDir, service);
+    console.log(`[DockerCompose] Service ${service} built in ${workDir}`);
+});
+
+defineWhen('I build service {string} in {string} with no cache', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.build(workDir, service, { noCache: true });
+    console.log(`[DockerCompose] Service ${service} built (no cache)`);
+});
+
 // ============================================================
 // INSPECTION
 // ============================================================
```

</details>

---

### Commit: `c8f39cf`

**Message**: feat(experiments): add DockerCompose provider module + remove deprecated providers

```
Author: MSET Agent
Date: Mon Dec 22 16:59:25 2025 -0700

feat(experiments): add DockerCompose provider module + remove deprecated providers

- Remove deprecated ansible.ts and tailscale-provider.ts from main
- Update providers/index.ts exports
- Add providers/docker-compose/ with modular structure
- DockerCompose: up, down, logs, build, ps, restart methods
- Add docker-compose.feature with 6 scenarios


 .../src/providers/docker-compose/index.ts          | 11 +++
 .../src/providers/docker-compose/provider.ts       | 90 ++++++++++++++++++++
 .../src/providers/docker-compose/steps/index.ts    |  5 ++
 .../docker-compose/steps/mutating/stack.steps.ts   | 78 +++++++++++++++++
 .../src/providers/docker-compose/types.ts          | 81 ++++++++++++++++++
 .../test/features/providers/docker-compose.feature | 46 ++++++++++
 packages/client-impl/src/providers/ansible.ts      | 31 -------
 packages/client-impl/src/providers/index.ts        |  8 +-
 .../src/providers/tailscale-provider.ts            | 99 ----------------------
 9 files changed, 315 insertions(+), 134 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/index.ts b/packages/client-impl/experiments/src/providers/docker-compose/index.ts
new file mode 100644
index 0000000..8f47010
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/index.ts
@@ -0,0 +1,11 @@
+/**
+ * Docker Compose Provider - Public Exports
+ */
+export {
+    DockerComposeProvider,
+    IDockerCompose,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions
+} from './provider';
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/provider.ts b/packages/client-impl/experiments/src/providers/docker-compose/provider.ts
new file mode 100644
index 0000000..8b020c8
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/provider.ts
@@ -0,0 +1,90 @@
+/**
+ * Docker Compose Provider
+ * 
+ * Orchestrates Docker Compose stacks with type safety.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import {
+    IDockerCompose,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions
+} from './types';
+
+/**
+ * Docker Compose provider for managing multi-container applications.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * - Platform: linux
+ * 
+ * @example
+ * ```typescript
+ * const compose = linuxNode.use(DockerComposeProvider);
+ * await compose.up('/app/stack');
+ * await compose.logs('/app/stack', 'api');
+ * await compose.down('/app/stack');
+ * ```
+ */
+export const DockerComposeProvider = defineProvider<IDockerCompose, 'execute', never, 'linux'>({
+    name: 'docker-compose',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'linux'
+    },
+    create: (node) => ({
+        up: async (workDir: string, options: DockerComposeUpOptions = {}) => {
+            const flags = [
+                '-d',
+                options.forceRecreate ? '--force-recreate' : '',
+                options.build ? '--build' : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose up ${flags}'`);
+        },
+
+        down: async (workDir: string, options: DockerComposeDownOptions = {}) => {
+            const flags = [
+                options.removeOrphans ? '--remove-orphans' : '',
+                options.volumes ? '-v' : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose down ${flags}'`);
+        },
+
+        logs: async (workDir: string, service = '', options: DockerComposeLogsOptions = {}) => {
+            const flags = [
+                options.tail ? `--tail ${options.tail}` : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose logs ${flags} ${service}'`);
+        },
+
+        build: async (workDir: string, service = '', options: DockerComposeBuildOptions = {}) => {
+            const flags = [
+                options.noCache ? '--no-cache' : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose build ${flags} ${service}'`);
+        },
+
+        ps: async (workDir: string) => {
+            return node.exec(`sh -c 'cd ${workDir} && docker compose ps'`);
+        },
+
+        restart: async (workDir: string, service = '') => {
+            return node.exec(`sh -c 'cd ${workDir} && docker compose restart ${service}'`);
+        }
+    })
+});
+
+// Re-export types
+export type {
+    IDockerCompose,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions
+} from './types';
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts b/packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts
new file mode 100644
index 0000000..c43d1e4
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts
@@ -0,0 +1,5 @@
+/**
+ * Docker Compose Provider - Step Registration
+ */
+
+import './mutating/stack.steps';
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
new file mode 100644
index 0000000..b9ed79c
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
@@ -0,0 +1,78 @@
+/**
+ * Docker Compose Provider - Mutating Steps
+ * 
+ * Steps for managing Docker Compose stacks.
+ * Capability: 'execute'
+ * Platform: 'linux'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { DockerComposeProvider } from '../..';
+
+// ============================================================
+// STACK LIFECYCLE
+// ============================================================
+
+defineWhen('I deploy stack in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.up(workDir);
+    console.log(`[DockerCompose] Stack deployed: ${workDir}`);
+    return { ...state, evidence: { ...state.evidence, composeOutput: output } };
+});
+
+defineWhen('I deploy stack in {string} with build', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.up(workDir, { build: true });
+    console.log(`[DockerCompose] Stack deployed with build: ${workDir}`);
+    return { ...state, evidence: { ...state.evidence, composeOutput: output } };
+});
+
+defineWhen('I tear down stack in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.down(workDir);
+    console.log(`[DockerCompose] Stack torn down: ${workDir}`);
+});
+
+defineWhen('I restart service {string} in {string}', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.restart(workDir, service);
+    console.log(`[DockerCompose] Service restarted: ${service}`);
+});
+
+// ============================================================
+// INSPECTION
+// ============================================================
+
+defineWhen('I check stack status in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.ps(workDir);
+    console.log(`[DockerCompose] Stack status checked`);
+    return { ...state, evidence: { ...state.evidence, stackStatus: output } };
+});
+
+defineWhen('I get logs from {string} in {string}', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.logs(workDir, service, { tail: 100 });
+    console.log(`[DockerCompose] Got logs for ${service}`);
+    return { ...state, evidence: { ...state.evidence, serviceLogs: output } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('the stack should be running', 'active', async (state) => {
+    const status = state.evidence?.stackStatus as string | undefined;
+    if (!status) {
+        throw new Error('No stack status in evidence. Run "I check stack status" first.');
+    }
+    if (!status.includes('running')) {
+        throw new Error('Stack is not running');
+    }
+    console.log('[DockerCompose] Stack is running');
+});
+
+defineThen('I can attach the docker-compose provider', 'active', async (state) => {
+    state.node.use(DockerComposeProvider);
+    console.log('[DockerCompose] Provider attached');
+});
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/types.ts b/packages/client-impl/experiments/src/providers/docker-compose/types.ts
new file mode 100644
index 0000000..fee24bc
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/types.ts
@@ -0,0 +1,81 @@
+/**
+ * Docker Compose Provider Types
+ */
+
+// ============================================================
+// OPTIONS
+// ============================================================
+
+export interface DockerComposeUpOptions {
+    /** Force recreate containers */
+    forceRecreate?: boolean;
+    /** Build images before starting */
+    build?: boolean;
+    /** Environment variables */
+    env?: Record<string, string>;
+}
+
+export interface DockerComposeDownOptions {
+    /** Remove orphan containers */
+    removeOrphans?: boolean;
+    /** Remove volumes */
+    volumes?: boolean;
+}
+
+export interface DockerComposeLogsOptions {
+    /** Number of lines to show from end of logs */
+    tail?: number;
+}
+
+export interface DockerComposeBuildOptions {
+    /** Build without cache */
+    noCache?: boolean;
+}
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Docker Compose operations interface.
+ */
+export interface IDockerCompose {
+    /**
+     * Run `docker compose up -d`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+
+    /**
+     * Run `docker compose down`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+
+    /**
+     * Run `docker compose logs`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional service name
+     */
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+
+    /**
+     * Run `docker compose build`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional service name
+     */
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+
+    /**
+     * Run `docker compose ps`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    ps(workDir: string): Promise<string>;
+
+    /**
+     * Run `docker compose restart`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional service name
+     */
+    restart(workDir: string, service?: string): Promise<string>;
+}
diff --git a/packages/client-impl/experiments/test/features/providers/docker-compose.feature b/packages/client-impl/experiments/test/features/providers/docker-compose.feature
new file mode 100644
index 0000000..afdde10
--- /dev/null
+++ b/packages/client-impl/experiments/test/features/providers/docker-compose.feature
@@ -0,0 +1,46 @@
+@docker-compose
+Feature: Docker Compose Provider
+  As a DevOps engineer
+  I want to manage Docker Compose stacks
+  So that I can deploy multi-container applications
+
+  Background:
+    Given I have a fresh node
+    When I connect to "docker-host" via SSH
+    And I authorize with execute capability
+
+  # ============================================================
+  # PROVIDER ATTACHMENT
+  # ============================================================
+
+  Scenario: Attach Docker Compose provider
+    Then I can attach the docker-compose provider
+
+  # ============================================================
+  # STACK LIFECYCLE
+  # ============================================================
+
+  Scenario: Deploy a stack
+    When I deploy stack in "/app/my-stack"
+    And I check stack status in "/app/my-stack"
+    Then the stack should be running
+
+  Scenario: Deploy a stack with build
+    When I deploy stack in "/app/my-stack" with build
+    Then the stack should be running
+
+  Scenario: Tear down a stack
+    When I deploy stack in "/app/my-stack"
+    And I tear down stack in "/app/my-stack"
+
+  # ============================================================
+  # SERVICE MANAGEMENT
+  # ============================================================
+
+  Scenario: Restart a service
+    When I deploy stack in "/app/my-stack"
+    And I restart service "api" in "/app/my-stack"
+
+  Scenario: Get service logs
+    When I deploy stack in "/app/my-stack"
+    And I get logs from "api" in "/app/my-stack"
diff --git a/packages/client-impl/src/providers/ansible.ts b/packages/client-impl/src/providers/ansible.ts
deleted file mode 100644
index 0a2db3b..0000000
--- a/packages/client-impl/src/providers/ansible.ts
+++ /dev/null
@@ -1,31 +0,0 @@
-import { ITypedProvider, INodeBuilderRaw, Capability, ProviderSecretRequirement, ExecOptions, HasCapability } from '@mset/client-api';
-
-export interface AnsibleClient {
-    playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string>;
-    syntaxCheck(playbookPath: string, inventoryPath: string): Promise<string>;
-    ping(inventoryPath: string): Promise<string>;
-}
-
-export class AnsibleProvider implements ITypedProvider<AnsibleClient, 'execute'> {
-    public readonly name = 'ansible';
-    public readonly requiredSecrets: ProviderSecretRequirement[] = [];
-    public readonly requiredCapabilities: ('execute')[] = ['execute'];
-
-    public attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? AnsibleClient : never {
-        const executor = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const client: AnsibleClient = {
-            async playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string> {
-                return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath}`, options);
-            },
-            async syntaxCheck(playbookPath: string, inventoryPath: string): Promise<string> {
-                return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath} --syntax-check`);
-            },
-            async ping(inventoryPath: string): Promise<string> {
-                return executor.exec(`ansible all -i ${inventoryPath} -m ping`);
-            }
-        };
-
-        return client as (HasCapability<C, 'execute'> extends true ? AnsibleClient : never);
-    }
-}
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index 09b16d0..0a4ed91 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -1,11 +1,11 @@
 // Active Providers
 export * from './proxmox-provider';
-export * from './tailscale-provider';
 export * from './docker-compose';
 export * from './terraform';
-export * from './ansible';
 export * from './kubernetes';
 export * from './satchel-provider';
 
-// Experimental providers are in ./experimental/ and not exported by default
-// To use them, import directly: import { AnsibleProvider } from '@mset/client-impl/providers/experimental/ansible';
+// Migrated to experiments (type-safe implementations):
+// - ansible -> @experiments/providers/ansible
+// - tailscale -> @experiments/providers/tailscale
+
diff --git a/packages/client-impl/src/providers/tailscale-provider.ts b/packages/client-impl/src/providers/tailscale-provider.ts
deleted file mode 100644
index 6094221..0000000
--- a/packages/client-impl/src/providers/tailscale-provider.ts
+++ /dev/null
@@ -1,99 +0,0 @@
-/**
- * TailscaleProvider - Tailscale operations
- */
-
-import {
-    INodeBuilderRaw,
-    ITypedProvider,
-    Capability,
-    ProviderSecretRequirement,
-    ITailscaleOperations,
-    TailscaleStatus,
-    HasCapability
-} from '@mset/client-api';
-
-
-
-/**
- * Helper to cast operations to the conditional return type.
- * This is safe because requiredCapabilities is checked before attachTyped is called.
- */
-function asConditionalReturn<T, C extends Capability>(
-    ops: T
-): HasCapability<C, 'execute'> extends true ? T : never {
-    return ops as HasCapability<C, 'execute'> extends true ? T : never;
-}
-
-export class TailscaleProvider implements ITypedProvider<ITailscaleOperations, 'execute', 'linux'> {
-    readonly name = 'tailscale';
-    readonly requiredSecrets: ProviderSecretRequirement[] = [];
-    readonly requiredCapabilities: ('execute')[] = ['execute'];
-
-    constructor(private config: { socketPath?: string } = {}) { }
-
-    attachTyped<C extends Capability>(node: INodeBuilderRaw<C, any, any, 'linux'>): HasCapability<C, 'execute'> extends true ? ITailscaleOperations : never {
-        // Safe cast: requiredCapabilities ensures 'execute' is present
-        const authorized = node as unknown as INodeBuilderRaw<'execute', any, any, 'linux'>;
-
-        const socketArg = this.config.socketPath ? `--socket=${this.config.socketPath}` : '';
-
-        const operations: ITailscaleOperations = {
-            status: async () => {
-                const json = await authorized.exec(`tailscale ${socketArg} status --json`);
-                const status = JSON.parse(json);
-                return {
-                    ipv4: status.TailscaleIPs?.[0] || '',
-                    hostname: status.Self?.HostName || '',
-                    backendState: status.BackendState
-                };
-            },
-
-            install: async (options?: { userspace?: boolean }) => {
-                if (options?.userspace) {
-                    await authorized.exec('curl -fsSL https://tailscale.com/install.sh | sh');
-                } else {
-                    await authorized.exec('curl -fsSL https://tailscale.com/install.sh | sh');
-                }
-            },
-
-            up: async (options: { authKey: string; hostname?: string; tags?: string[] }) => {
-                const tags = options.tags ? `--advertise-tags=${options.tags.join(',')}` : '';
-                const hostname = options.hostname ? `--hostname=${options.hostname}` : '';
-                await authorized.exec(`tailscale ${socketArg} up --authkey=${options.authKey} ${tags} ${hostname} --accept-routes`);
-            },
-
-            waitForHealthy: async (timeoutMs = 30000) => {
-                const startTime = Date.now();
-                while (Date.now() - startTime < timeoutMs) {
-                    try {
-                        const json = await authorized.exec(`tailscale ${socketArg} status --json`);
-                        const status = JSON.parse(json);
-                        if (status.BackendState === 'Running') {
-                            return {
-                                ipv4: status.TailscaleIPs?.[0] || '',
-                                hostname: status.Self?.HostName || '',
-                                backendState: status.BackendState
-                            };
-                        }
-                    } catch {
-                        // Ignore
-                    }
-                    await new Promise(r => setTimeout(r, 1000));
-                }
-                throw new Error('Tailscale failed to become healthy');
-            },
-
-            ping: async (ip: string) => {
-                try {
-                    await authorized.exec(`tailscale ${socketArg} ping -c 1 ${ip}`);
-                    return { reachable: true };
-                } catch {
```

</details>

---

