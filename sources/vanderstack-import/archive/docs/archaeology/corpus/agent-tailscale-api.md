# Archaeology Review: agent-tailscale-api

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `agent-tailscale-api` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/agent-tailscale-api-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: agent-tailscale-api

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
5. **Focus on your domain**: Only analyze patterns relevant to `agent-tailscale-api`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `agent-tailscale-api`

```
82439cc feat: Jules API and Tailscale API clients
```

---

## Commit Details

### Commit: `82439cc`

**Message**: feat: Jules API and Tailscale API clients

```
Author: MSET Agent
Date: Sun Dec 21 16:30:32 2025 -0700

feat: Jules API and Tailscale API clients

Agent orchestration module complete:
- JulesClient: Source, Session, Activity management
  - listSources(), createSession(), listActivities()
  - waitForCompletion(), startTask()
- TailscaleClient: Ephemeral auth key generation
  - createAgentAuthKey() with tags and expiry
  - listDevices(), waitForDevice()
- Both clients support dry-run mode for testing

All 5 agent orchestration tests passing:
  ✓ Create passphrase-based satchel
  ✓ Unlock satchel with correct passphrase
  ✓ Fail to unlock with wrong passphrase
  ✓ Generate ephemeral Tailscale auth key
  ✓ Create Jules task request


 packages/client-impl/src/agent/index.ts            |  21 ++
 packages/client-impl/src/agent/jules-client.ts     | 341 +++++++++++++++++++++
 packages/client-impl/src/agent/tailscale-client.ts | 289 +++++++++++++++++
 .../step-definitions/agent-orchestration.steps.ts  |  84 +++--
 4 files changed, 709 insertions(+), 26 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/agent/index.ts b/packages/client-impl/src/agent/index.ts
new file mode 100644
index 0000000..6b9aa09
--- /dev/null
+++ b/packages/client-impl/src/agent/index.ts
@@ -0,0 +1,21 @@
+/**
+ * Agent Module
+ * 
+ * Tools for orchestrating AI coding agents.
+ */
+
+export { AgentSatchel, SatchelData, SatchelOptions } from './satchel';
+export {
+    JulesClient,
+    JulesClientOptions,
+    JulesSource,
+    JulesSession,
+    JulesActivity,
+    CreateSessionRequest
+} from './jules-client';
+export {
+    TailscaleClient,
+    TailscaleClientOptions,
+    TailscaleAuthKey,
+    TailscaleDevice
+} from './tailscale-client';
diff --git a/packages/client-impl/src/agent/jules-client.ts b/packages/client-impl/src/agent/jules-client.ts
new file mode 100644
index 0000000..d18b0bd
--- /dev/null
+++ b/packages/client-impl/src/agent/jules-client.ts
@@ -0,0 +1,341 @@
+/**
+ * Jules API Client
+ * 
+ * Programmatic access to Google Jules AI coding agent.
+ * 
+ * API Reference: https://jules.google/docs/api
+ * Base URL: https://jules.googleapis.com/v1alpha
+ * 
+ * Core Concepts:
+ * - Source: A GitHub repository (must have Jules GitHub app installed)
+ * - Session: A continuous unit of work (like a chat session)
+ * - Activity: Individual steps/events within a session
+ */
+
+const JULES_API_BASE = 'https://jules.googleapis.com/v1alpha';
+
+// ==================== Types ====================
+
+export interface JulesSource {
+    name: string;           // e.g., "sources/abc123"
+    displayName: string;    // e.g., "myorg/myrepo"
+    repository: string;     // Full GitHub URL
+}
+
+export interface JulesSession {
+    name: string;           // e.g., "sources/abc123/sessions/xyz789"
+    state: 'ACTIVE' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
+    createTime: string;
+    updateTime: string;
+    title?: string;
+}
+
+export interface JulesActivity {
+    name: string;
+    type: 'PLAN' | 'MESSAGE' | 'CODE_CHANGE' | 'COMMIT' | 'PULL_REQUEST';
+    content: string;
+    createTime: string;
+    actor: 'USER' | 'AGENT';
+}
+
+export interface CreateSessionRequest {
+    sourceId: string;       // Source ID (from listSources)
+    prompt: string;         // Initial task description
+    branch?: string;        // Target branch (optional)
+}
+
+export interface CreateSessionResponse {
+    session: JulesSession;
+}
+
+export interface ListActivitiesResponse {
+    activities: JulesActivity[];
+    nextPageToken?: string;
+}
+
+export interface JulesClientOptions {
+    apiKey: string;
+    dryRun?: boolean;
+    verbose?: boolean;
+}
+
+// ==================== Client ====================
+
+export class JulesClient {
+    private apiKey: string;
+    private dryRun: boolean;
+    private verbose: boolean;
+
+    constructor(options: JulesClientOptions) {
+        this.apiKey = options.apiKey;
+        this.dryRun = options.dryRun ?? false;
+        this.verbose = options.verbose ?? false;
+    }
+
+    private log(message: string): void {
+        if (this.verbose) {
+            console.log(`[JulesClient] ${message}`);
+        }
+    }
+
+    private async request<T>(
+        method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
+        path: string,
+        body?: object
+    ): Promise<T> {
+        const url = `${JULES_API_BASE}${path}`;
+
+        if (this.dryRun) {
+            this.log(`[DRY RUN] ${method} ${url}`);
+            if (body) this.log(`  Body: ${JSON.stringify(body)}`);
+            return {} as T;
+        }
+
+        this.log(`${method} ${url}`);
+
+        const response = await fetch(url, {
+            method,
+            headers: {
+                'X-Goog-Api-Key': this.apiKey,
+                'Content-Type': 'application/json'
+            },
+            body: body ? JSON.stringify(body) : undefined
+        });
+
+        if (!response.ok) {
+            const error = await response.text();
+            throw new Error(`Jules API error (${response.status}): ${error}`);
+        }
+
+        return response.json() as T;
+    }
+
+    // ==================== Sources ====================
+
+    /**
+     * List all connected GitHub repositories.
+     */
+    async listSources(): Promise<JulesSource[]> {
+        this.log('Listing sources...');
+
+        if (this.dryRun) {
+            return [{
+                name: 'sources/mock-source-id',
+                displayName: 'mock-org/mock-repo',
+                repository: 'https://github.com/mock-org/mock-repo'
+            }];
+        }
+
+        const response = await this.request<{ sources: JulesSource[] }>('GET', '/sources');
+        return response.sources || [];
+    }
+
+    /**
+     * Find a source by repository name.
+     */
+    async findSource(repoName: string): Promise<JulesSource | null> {
+        const sources = await this.listSources();
+        return sources.find(s =>
+            s.displayName === repoName ||
+            s.repository.includes(repoName)
+        ) || null;
+    }
+
+    // ==================== Sessions ====================
+
+    /**
+     * Create a new coding session.
+     */
+    async createSession(request: CreateSessionRequest): Promise<JulesSession> {
+        this.log(`Creating session for source ${request.sourceId}...`);
+
+        if (this.dryRun) {
+            return {
+                name: `sources/${request.sourceId}/sessions/mock-session-${Date.now()}`,
+                state: 'ACTIVE',
+                createTime: new Date().toISOString(),
+                updateTime: new Date().toISOString(),
+                title: request.prompt.slice(0, 50)
+            };
+        }
+
+        const response = await this.request<CreateSessionResponse>(
+            'POST',
+            `/sources/${request.sourceId}/sessions`,
+            {
+                prompt: request.prompt,
+                branch: request.branch
+            }
+        );
+
+        return response.session;
+    }
+
+    /**
+     * Get session details.
+     */
+    async getSession(sessionName: string): Promise<JulesSession> {
+        this.log(`Getting session ${sessionName}...`);
+
+        if (this.dryRun) {
+            return {
+                name: sessionName,
+                state: 'ACTIVE',
+                createTime: new Date().toISOString(),
+                updateTime: new Date().toISOString()
+            };
+        }
+
+        return this.request<JulesSession>('GET', `/${sessionName}`);
+    }
+
+    /**
+     * List all sessions for a source.
+     */
+    async listSessions(sourceId: string): Promise<JulesSession[]> {
+        this.log(`Listing sessions for source ${sourceId}...`);
+
+        if (this.dryRun) {
+            return [];
+        }
+
+        const response = await this.request<{ sessions: JulesSession[] }>(
+            'GET',
+            `/sources/${sourceId}/sessions`
+        );
+
+        return response.sessions || [];
+    }
+
+    // ==================== Activities ====================
+
+    /**
+     * List activities in a session.
+     */
+    async listActivities(sessionName: string): Promise<JulesActivity[]> {
+        this.log(`Listing activities for ${sessionName}...`);
+
+        if (this.dryRun) {
+            return [{
+                name: `${sessionName}/activities/mock-1`,
+                type: 'PLAN',
+                content: 'Mock plan generated',
+                createTime: new Date().toISOString(),
+                actor: 'AGENT'
+            }];
+        }
+
+        const response = await this.request<ListActivitiesResponse>(
+            'GET',
+            `/${sessionName}/activities`
+        );
+
+        return response.activities || [];
+    }
+
+    /**
+     * Send a message to the agent.
+     */
+    async sendMessage(sessionName: string, message: string): Promise<JulesActivity> {
+        this.log(`Sending message to ${sessionName}...`);
+
+        if (this.dryRun) {
+            return {
+                name: `${sessionName}/activities/mock-msg-${Date.now()}`,
+                type: 'MESSAGE',
+                content: message,
+                createTime: new Date().toISOString(),
+                actor: 'USER'
+            };
+        }
+
+        return this.request<JulesActivity>(
+            'POST',
+            `/${sessionName}/activities`,
+            { message }
+        );
+    }
+
+    /**
+     * Approve a plan generated by the agent.
+     */
+    async approvePlan(sessionName: string): Promise<void> {
+        this.log(`Approving plan for ${sessionName}...`);
+
+        if (this.dryRun) {
+            return;
+        }
+
+        await this.request<void>(
+            'POST',
+            `/${sessionName}:approvePlan`,
+            {}
+        );
+    }
+
+    // ==================== Convenience Methods ====================
+
+    /**
+     * Wait for a session to complete or fail.
+     */
+    async waitForCompletion(
+        sessionName: string,
+        options: { timeoutMs?: number; pollIntervalMs?: number } = {}
+    ): Promise<JulesSession> {
+        const { timeoutMs = 300000, pollIntervalMs = 5000 } = options;
+        const startTime = Date.now();
+
+        this.log(`Waiting for session ${sessionName} to complete...`);
+
+        while (Date.now() - startTime < timeoutMs) {
+            const session = await this.getSession(sessionName);
+
+            if (session.state === 'COMPLETED' || session.state === 'FAILED' || session.state === 'CANCELLED') {
+                this.log(`Session ${session.state}`);
+                return session;
+            }
+
+            await new Promise(resolve => setTimeout(resolve, pollIntervalMs));
+        }
+
+        throw new Error(`Session ${sessionName} did not complete within ${timeoutMs}ms`);
+    }
+
+    /**
+     * Create a session and wait for initial plan.
+     */
+    async startTask(
+        repoName: string,
+        prompt: string,
+        options: { branch?: string; autoApprove?: boolean } = {}
+    ): Promise<{ session: JulesSession; activities: JulesActivity[] }> {
+        // Find the source
+        const source = await this.findSource(repoName);
+        if (!source) {
+            throw new Error(`Repository "${repoName}" not found. Is the Jules GitHub app installed?`);
+        }
+
+        const sourceId = source.name.replace('sources/', '');
+
+        // Create session
+        const session = await this.createSession({
+            sourceId,
+            prompt,
+            branch: options.branch
+        });
+
+        // Wait for initial activities (plan generation)
+        await new Promise(resolve => setTimeout(resolve, 3000));
+        const activities = await this.listActivities(session.name);
+
+        // Auto-approve if requested
+        if (options.autoApprove) {
+            const planActivity = activities.find(a => a.type === 'PLAN');
+            if (planActivity) {
+                await this.approvePlan(session.name);
+            }
+        }
+
+        return { session, activities };
+    }
+}
diff --git a/packages/client-impl/src/agent/tailscale-client.ts b/packages/client-impl/src/agent/tailscale-client.ts
new file mode 100644
index 0000000..c528e1d
--- /dev/null
+++ b/packages/client-impl/src/agent/tailscale-client.ts
@@ -0,0 +1,289 @@
+/**
+ * Tailscale API Client
+ * 
+ * Generate ephemeral auth keys for AI agents to join the tailnet.
+ * 
+ * API Reference: https://tailscale.com/api
+ */
+
+const TAILSCALE_API_BASE = 'https://api.tailscale.com/api/v2';
+
+// ==================== Types ====================
+
+export interface TailscaleAuthKey {
+    id: string;
+    key: string;
+    created: string;
+    expires: string;
+    revoked: string;
+    capabilities: {
+        devices: {
+            create: {
+                reusable: boolean;
+                ephemeral: boolean;
+                preauthorized: boolean;
+                tags: string[];
+            };
+        };
+    };
+}
+
+export interface CreateAuthKeyRequest {
+    capabilities: {
+        devices: {
+            create: {
+                reusable?: boolean;
+                ephemeral?: boolean;
+                preauthorized?: boolean;
+                tags?: string[];
+            };
+        };
+    };
+    expirySeconds?: number;
+    description?: string;
+}
+
+export interface TailscaleDevice {
+    id: string;
+    name: string;
+    hostname: string;
+    addresses: string[];
+    authorized: boolean;
+    tags: string[];
+    lastSeen: string;
+    os: string;
+}
+
+export interface TailscaleClientOptions {
+    apiKey: string;
+    tailnet?: string;  // Default: "-" (auto-detect)
+    dryRun?: boolean;
+    verbose?: boolean;
+}
+
+// ==================== Client ====================
+
+export class TailscaleClient {
+    private apiKey: string;
+    private tailnet: string;
+    private dryRun: boolean;
+    private verbose: boolean;
+
+    constructor(options: TailscaleClientOptions) {
+        this.apiKey = options.apiKey;
+        this.tailnet = options.tailnet ?? '-';
+        this.dryRun = options.dryRun ?? false;
+        this.verbose = options.verbose ?? false;
+    }
+
+    private log(message: string): void {
+        if (this.verbose) {
+            console.log(`[TailscaleClient] ${message}`);
+        }
+    }
+
+    private async request<T>(
+        method: 'GET' | 'POST' | 'DELETE',
+        path: string,
+        body?: object
+    ): Promise<T> {
+        const url = `${TAILSCALE_API_BASE}${path}`;
+
+        if (this.dryRun) {
+            this.log(`[DRY RUN] ${method} ${url}`);
+            if (body) this.log(`  Body: ${JSON.stringify(body)}`);
+            return {} as T;
+        }
+
+        this.log(`${method} ${url}`);
+
+        const response = await fetch(url, {
+            method,
+            headers: {
+                'Authorization': `Bearer ${this.apiKey}`,
+                'Content-Type': 'application/json'
+            },
+            body: body ? JSON.stringify(body) : undefined
+        });
+
+        if (!response.ok) {
+            const error = await response.text();
+            throw new Error(`Tailscale API error (${response.status}): ${error}`);
+        }
+
+        return response.json() as T;
+    }
+
+    // ==================== Auth Keys ====================
+
+    /**
+     * Create an ephemeral auth key for agent use.
```

</details>

---

