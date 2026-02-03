# A3 Agent Foundation - Implementation Gap Assessment

> **Status**: CRITICAL GAP - Battle-tested implementations missing
>
> — *Re-assessment after methodology update*

---

## Summary

Group A3 (Agent Foundation) was initially marked as "preserved" based on documentation existing in `agent-bootstrap.md`. Deep comparison reveals that **the actual implementations are missing or proof-of-concept only**.

---

## JulesClient: 100% MISSING

The historical `JulesClient` (commit 82439cc) was a **complete, battle-tested API client**:

### Historical Implementation (341 lines)

| Method | Description | Status |
|--------|-------------|--------|
| `listSources()` | List connected GitHub repos | ❌ MISSING |
| `findSource(repoName)` | Find repo by name | ❌ MISSING |
| `createSession(request)` | Start coding session | ❌ MISSING |
| `getSession(sessionName)` | Get session details | ❌ MISSING |
| `listSessions(sourceId)` | List all sessions | ❌ MISSING |
| `listActivities(sessionName)` | Get session activities | ❌ MISSING |
| `sendMessage(sessionName, msg)` | Send message to agent | ❌ MISSING |
| `approvePlan(sessionName)` | Approve generated plan | ❌ MISSING |
| `waitForCompletion(sessionName)` | Poll for completion | ❌ MISSING |
| `startTask(repoName, prompt)` | Complete E2E task flow | ❌ MISSING |

### Key Patterns Missing

```typescript
// Error handling pattern (from 82439cc)
if (!response.ok) {
    const error = await response.text();
    throw new Error(`Jules API error (${response.status}): ${error}`);
}

// Dry-run mode (from 82439cc)
if (this.dryRun) {
    this.log(`[DRY RUN] ${method} ${url}`);
    return {} as T;
}

// Verbose logging pattern
private log(message: string): void {
    if (this.verbose) {
        console.log(`[JulesClient] ${message}`);
    }
}
```

### Extraction Command

```bash
git show 82439cc:packages/client-impl/src/agent/jules-client.ts > jules-client.ts
```

---

## TailscaleClient: API-Level Operations MISSING

Current `@mset/provider-tailscale` works at **CLI level** (`tailscale status`, `tailscale ssh`).
Historical `TailscaleClient` worked at **API level** for agent orchestration.

### Missing API Operations

| Method | Description | Status |
|--------|-------------|--------|
| `createAgentAuthKey(options)` | Generate ephemeral auth key | ❌ MISSING |
| `listAuthKeys()` | List all auth keys | ❌ MISSING |
| `revokeAuthKey(keyId)` | Revoke auth key | ❌ MISSING |
| `listDevices()` | List all devices (API) | ❌ MISSING |
| `findDevicesByTag(tag)` | Find devices by tag | ❌ MISSING |
| `deleteDevice(deviceId)` | Delete a device | ❌ MISSING |
| `waitForDevice(hostname)` | Wait for device to join | ❌ MISSING |

### What Current Provider HAS

- `status()` - via `tailscale status --json`
- `peers()` - parsed from status
- `ssh(target, cmd)` - via `tailscale ssh`
- `ping(target)` - via `tailscale ping`
- `install()` - via package manager
- `up(options)` - via `tailscale up`
- `down()` - via `tailscale down`
- `waitForPeer()` - CLI-based polling

### Critical Insight

You cannot orchestrate AI agents without API-level auth key management. The CLI commands require an already-authenticated machine. The historical implementation used the Tailscale Admin API to:
1. Generate ephemeral auth keys
2. Pass them to agents via Gist Drop
3. Wait for agents to join
4. Revoke keys after completion

### Extraction Command

```bash
git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts > tailscale-client.ts
```

---

## AgentOrchestrator: Proof-of-Concept Only

The historical `AgentOrchestrator` (commit d07d327) had a complete lifecycle:

| Phase | Method | Status |
|-------|--------|--------|
| Prepare | `prepareTask()` | ❌ NOT BATTLE-TESTED |
| Dispatch | `dispatchTask()` | ❌ NOT BATTLE-TESTED |
| Monitor | `monitorTask()` | ❌ NOT BATTLE-TESTED |
| Cleanup | `cleanupTask()` | ❌ NOT BATTLE-TESTED |
| E2E | `runTask()` | ❌ NOT BATTLE-TESTED |

This depends on JulesClient and TailscaleClient API operations which are missing.

### Extraction Command

```bash
git show d07d327:packages/client-impl/src/agent/orchestrator.ts > orchestrator.ts
```

---

## Recommendations

### Option 1: Create Jules Provider (Recommended)

Create `@mset/provider-jules` using the battle-tested patterns:

```typescript
export const JulesProvider = defineProvider('jules')
    .requires(capGrant('admin'))
    .requires(secGrant('JULES_API_KEY'))
    .withMock((): JulesAPI => createMockJulesAPI())
    .withReal((): JulesAPI => createRealJulesAPI())
    .build();
```

### Option 2: Extend TailscaleProvider

Add API-level operations to existing provider for auth key management.

### Option 3: Document as Out-of-Scope

If Jules API integration is not needed for launch, document this explicitly.

---

## Files to Extract

| File | Commit | Lines |
|------|--------|-------|
| `jules-client.ts` | 82439cc | 341 |
| `tailscale-client.ts` | 82439cc | 289 |
| `orchestrator.ts` | d07d327 | 294 |
| `satchel.ts` | 83815b5 | 146 |

Total: ~1,070 lines of battle-tested agent orchestration code.
