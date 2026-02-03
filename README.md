# MSET 01 Client

> *"You only see what you can do."*

**MSET 01 Client** is a TypeScript implementation of the [MSET Protocol](../protocol/) for **Infrastructure Orchestration**. It provides capability-gated composition of infrastructure tools—SSH, Terraform, Docker, Ansible—with compile-time safety guarantees.

---

## What This Is

This repository contains:

| Path | Contents |
|------|----------|
| `sources/vanderstack-import/` | Raw implementation import (pre-refactor state) |
| `docs/` | Design documents, case studies, philosophy |

> [!NOTE]
> The implementation in `sources/` is a **raw import** from development history. It represents the working state of the system but may contain artifacts from iterative development. Future work will restructure this into a cleaner public API.

---

## The Problem

Infrastructure tools are excellent individually:

```bash
ssh prod-server "terraform apply"
ansible-playbook deploy.yml --limit prod
docker compose up -d
```

But combining them is:
- **Untyped** — Bash doesn't distinguish production from dev
- **Unsafe** — No guardrails prevent dangerous operations
- **Error-prone** — Wrong host, wrong order, wrong secrets

---

## The MSET Solution

MSET inverts the traditional model. Instead of checking permissions at runtime:

**Traditional:** *"Can I do X?"* → Check → Allow/Deny  
**MSET:** *You only see actions you can perform. Unavailable actions don't exist.*

This is **structural absence**—the wrong path has no representation.

```typescript
// You cannot formulate dangerous calls without elevation
const session = mset();
// session.exec(...) // ❌ Compile error: Missing 'execute' grant

const elevated = await session.claim(capGrant('execute'));
await elevated.exec('ls -la'); // ✅ Capability proven
```

---

## Key Concepts

| MSET Primitive | 01 Client Implementation |
|----------------|--------------------------|
| **Session** | Execution context tracking location, grants, state |
| **Grant** | Type-level capability (`SecGrant`, `ExecGrant`, `TopologyGrant`) |
| **Claim** | Runtime proof that a grant is satisfied |
| **Observer** | Chain state—secrets resolved, hosts known, executors available |
| **Executor** | The actual execution backend (SSH, local, mock) |

---

## Documentation

| Document | Purpose |
|----------|---------|
| [Why 01 Client?](./docs/why-01-client.md) | Philosophy: orchestration layer, not replacement |
| [Design](./docs/design.md) | Architecture and patterns |
| [Case Studies](./docs/case-study-navigation-protocol.md) | Real-world usage patterns |

---

## Relationship to MSET Protocol

This is one **implementation** of the MSET Protocol:

```
MSET Protocol (language-agnostic specification)
    ├── MSET Origin        — Agent Coordination
    └── MSET 01 Client     — Infrastructure Orchestration ← You are here
```

The protocol defines primitives and patterns. This implementation realizes them in TypeScript for infrastructure use cases.

---

## License

MIT — Created through human-AI collaboration.

---

*The protocol is the substrate. This implementation is one projection.*
