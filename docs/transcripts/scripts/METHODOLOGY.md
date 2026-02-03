# Transcript Summary Methodology

Guidelines for creating comprehensive session summaries that preserve historical context, technical insights, and user ethos.

---

## Purpose

These summaries serve as **historical records** for understanding:
- What design decisions were made and why
- User ethos and philosophy statements (verbatim)
- Technical architecture evolution
- Pain points and friction identified
- Patterns to embrace vs. anti-patterns to avoid

---

## What Makes a BAD Summary

❌ **Generic single-sentence summaries** that lose all detail:
```markdown
### Summarize Planner Response
- The planner reviewed the documentation to understand the architecture.
```

❌ **Missing technical specifics** — no mention of actual concepts like grants, modes, providers

❌ **No verbatim user quotes** — the user's exact words carry design intent

❌ **No tables or structure** — dense prose is hard to scan later

❌ **Stripping context** — removing the "why" behind decisions

---

## What Makes a GOOD Summary

✅ **Preserve technical concepts** mentioned:
```markdown
### Summarize Planner Response

The planner examined the core extensibility interfaces:
- **`IContextExtension`** — Primary extensibility contract in `@mset/core/context`
- **`defineProvider()`** — Pattern in `@mset/contrib` for grant-aware providers
- **`TopologyExtension`** — Adds `netGrants` and `nodeGrants` through extension

**Critical Insight:** Providers should receive full `IContext` access, not an impoverished interface.
```

✅ **Include verbatim user ethos quotes** with blockquotes:
```markdown
> *"I want to make it 'feel wrong' to try to recreate the god object paradigm."*
```

✅ **Use tables for structured information**:
```markdown
| Mode | Purpose | Use Case |
|------|---------|----------|
| `trace` | Default. Record what WOULD happen | Development, CI preview |
| `mock` | Execute against mock implementations | Testing |
```

✅ **Document decisions AND rationale**:
```markdown
**Recommendation: Build from Ground Up** — No golden restore point exists because FluentChainBuilder was built *parallel* to the correct foundation, not *on top of* it.
```

---

## Summary Structure Template

```markdown
# Summary: [Session Title]

Note: _Comprehensive summary preserving technical insights, user ethos, and historical learnings._

---

### User Input
- [Keep the original user input exactly as-is]

### Summarize Planner Response

[Multi-paragraph response with:]
- What was examined/reviewed
- Key findings with bullet points
- Technical concepts discovered (bold key terms)
- Tables for structured data
- Implications and decisions made

[Repeat for each User Input / Summarize Planner Response pair]

---

## Key Verbatim User Ethos Statements

> *"Direct quote from user expressing design philosophy"*

> *"Another important quote"*

---

## Files Viewed
- [file.md](file:///path/to/file.md)
```

---

## Criteria Checklist

Before completing a summary, verify:

- [ ] **All "Summarize Planner Response" blocks expanded** — no single-sentence summaries remain
- [ ] **Technical terms preserved** — grants, modes, providers, extensions, topology, etc.
- [ ] **User ethos captured verbatim** — blockquoted direct statements
- [ ] **Tables used where appropriate** — for comparisons, feature lists, evolution data
- [ ] **Historical warnings documented** — anti-patterns, pitfalls, warning sirens
- [ ] **Files Viewed section present** — with proper file links
- [ ] **Decisions include rationale** — not just "what" but "why"

---

## Input File Format

The input files are `.cleaned.md` transcripts with this structure:
- `### User Input` — User's request (keep as-is)
- `### Summarize Planner Response` — Brief summary to REPLACE with comprehensive version
- `### Detailed Planner Response` — Full response (can reference for details)

The goal is to replace the brief "Summarize Planner Response" blocks with comprehensive versions that capture everything important from the detailed response.

## Pipeline Workflow

This is a **multi-step process**. Cleaned files are **immutable** after generation; only raw files move through the pipeline.

```
transcripts/
├── [raw exports]           ← Drop new exports here (from Antigravity panel)
├── processing/             ← Raw files move here after cleaning (awaiting summary)
├── complete/               ← Raw files move here after summary is done
├── cleaned/                ← Cleaned transcripts (immutable reference)
├── summaries/              ← Completed summaries
└── scripts/                ← Scripts and documentation (this folder)
    ├── clean_transcripts.py
    ├── build_session_index.py
    ├── METHODOLOGY.md
    ├── SESSION_CATALOG.md
    └── SESSION_INDEX.md
```

**File flow:**
- **Raw:** `transcripts/` → `processing/` → `complete/`
- **Cleaned:** Generated in `cleaned/`, stays forever (delete + regenerate if needed)

### Step 1: Clean Raw Transcripts

```bash
cd docs/transcripts/scripts
python3 clean_transcripts.py
```

This:
- Cleans all `*.md` files in the parent transcripts folder
- Saves cleaned versions to `../cleaned/` (immutable)
- Moves raw files to `../processing/` (awaiting summarization)

### Step 2: Create Comprehensive Summary

1. Open a cleaned transcript from `cleaned/`
2. Follow the template and guidelines above
3. Save the summary to `summaries/[Session Name].summary.md`

### Step 3.5: Document in Session Catalog

Add an entry to `SESSION_CATALOG.md` with:
- **Date** and **Conversation ID**
- **Session Summary** — 2-3 sentence human-written overview
- **Key Topics** — Main concepts discussed
- **Key User Ethos Captured** — Verbatim quotes that express design philosophy
- **Artifacts Produced** — Any documents created during the session
- **Links** — To transcript and summary files

Move the session from "Pending Summarization" to "Completed Sessions".

### Step 4: Mark Complete

After catalog entry is written, move the **raw file only**:

```bash
mv processing/"Session Name.md" complete/
```

The cleaned file stays in `cleaned/` as an immutable reference.

### Step 5: Rebuild Index

```bash
cd docs/transcripts/scripts
python3 build_session_index.py
```

---

## Key Concepts to Always Capture

When these appear in transcripts, ensure they're preserved:

| Concept | Why Important |
|---------|---------------|
| **Grants** (`CapGrant`, `SecGrant`, `PlatGrant`, `TopoGrant`) | Core type-safety mechanism |
| **Grants-as-Index pattern** | Auditable lookup vs. encoded data |
| **Execution modes** (`trace`, `mock`, `readOnly`, `real`) | Safety-by-default philosophy |
| **Mode promotion** (`promoteTo('real')`) | Enterprise authorization integration |
| **Frozen kernel** | Minimal core preventing God objects |
| **Provider-first design** | Everything beyond state+use() is a provider |
| **Profile system** | Primary consumption mechanism |
| **TDD cycle** | red → commit → green → commit → iterate |
| **Pit of Success philosophy** | Make correct path easy, wrong path hard |
| **Progressive enhancement** | Level 5 never adds friction to Level 1 |

---

## Bad Examples Reference

Examples of what NOT to do are preserved in:
```
project-mset-01-client/docs/transcripts/summaries-bad/
```

These demonstrate the loss of detail that occurs with generic single-sentence summaries.
