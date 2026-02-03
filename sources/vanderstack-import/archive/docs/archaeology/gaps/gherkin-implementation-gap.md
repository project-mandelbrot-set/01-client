# Gherkin Implementation Gap Assessment

> **Status**: CRITICAL GAP - Philosophy documented, implementation ~99% missing
>
> — *Assessed during archaeology A4-A5 review*

---

## Peak State (December 21-24, 2025)

From `gherkin-philosophy.md` and commit history:

| Metric | Peak Value |
|--------|------------|
| Feature Files | 17 |
| Total Scenarios | 120+ |
| Step Definitions | 100+ |
| Lines of Test Code | ~15,000 |

### Feature Coverage at Peak

| Feature File | Scenarios |
|--------------|-----------|
| `agent-orchestration.feature` | 55 |
| `docker-compose-deployment.feature` | 18 |
| `docker-deployment.feature` | 14 |
| `caddy-deployment.feature` | 11 |
| `orphan-cleanup.feature` | 11 |
| `end-to-end-stack.feature` | 10 |
| `ephemeral-lxc.feature` | 9 |
| `jump-box-ssh.feature` | 7 |
| `log-streaming.feature` | 6 |
| `secret-rotation.feature` | 6 |
| *(7 more)* | ~13 |

---

## Current State

| Metric | Current Value | Gap |
|--------|---------------|-----|
| Feature Files | 2 | -15 (88% lost) |
| Total Scenarios | 2 | -118 (98% lost) |
| Step Definitions | ~15 | -85 (85% lost) |

### What Exists

- `@mset/runbook` package with DSL: `defineGiven`, `defineWhen`, `defineThen`
- `RunbookState<P>` branded type system
- `ssh-chaining.feature` (1 scenario)
- `ccm.feature` (1 scenario for CCM tooling)
- Basic step definitions: `common.steps.ts`, `ssh.steps.ts`, `ssh-derived.steps.ts`

### What's Missing

1. **Feature Files** (15 deleted):
   - `agent-orchestration.feature`
   - `docker-compose-deployment.feature`
   - `docker-deployment.feature`
   - `caddy-deployment.feature`
   - `orphan-cleanup.feature`
   - `end-to-end-stack.feature`
   - `ephemeral-lxc.feature`
   - `log-streaming.feature`
   - `secret-rotation.feature`
   - *(and more)*

2. **Step Catalog**:
   - `docs/step-catalog/` (deleted)
   - `generate-step-catalog.ts` script (deleted)

3. **Modular Provider Ecosystem**:
   - Co-located step definitions per provider (e.g., `apt/steps.ts`, `tailscale/steps.ts`)
   - Self-contained provider modules with tests

4. **Guards with Stakeholder-Friendly Errors** (`guards.ts`)

---

## Recommendations

### Option 1: Accept the Gap
The Gherkin paradigm was an experiment. The current TypeScript/Vitest approach is more maintainable.

### Option 2: Selective Recovery
Recover the most valuable patterns:
- [ ] Restore `step-catalog` documentation
- [ ] Restore core feature files as examples
- [ ] Restore `guards.ts` for stakeholder-friendly errors

### Option 3: Full Recovery
Extract and modernize the entire Gherkin test suite:
- [ ] Extract all 17 feature files from `23a508f^`
- [ ] Adapt step definitions to new provider architecture
- [ ] Restore modular provider ecosystem

---

## Philosophy Status

| Aspect | Status |
|--------|--------|
| Core philosophy | ✅ Documented in `gherkin-philosophy.md` |
| DSL patterns | ✅ Implemented in `@mset/runbook` |
| Phase model | ✅ Implemented (`pending`, `authorized`, `escalated`) |
| Step library | ❌ 85% missing |
| Feature coverage | ❌ 98% missing |
| Step catalog docs | ❌ Deleted |
| Modular ecosystem | ❌ Not rebuilt |

---

## Extraction Commands

```bash
# View peak Gherkin state
git show 23a508f^:packages/client-impl/tests/features/ | head -50

# Extract specific feature file
git show 23a508f^:packages/client-impl/tests/features/agent-orchestration.feature > agent-orchestration.feature

# List all step definitions at peak
git ls-tree -r --name-only 23a508f^ | grep "steps.ts"
```
