# Gap Analysis: Migration to Ultra-Modular Architecture

**Date:** 2025-12-26
**To:** Engineering Team
**From:** Jules (Code Archaeologist)
**Subject:** Missing Functionality for Legacy Capability Migration

## Executive Summary

To recreate the historical test cases (Proxmox Jump Box, Caddy, Ephemeral LXC, Tailnet Ping) within the modern Ultra-Modular architecture (`@mset/client`, `@mset/provider-*`), several specific gaps must be addressed. While the core "Provider Factory" pattern is robust, we are missing specific domain providers and higher-level orchestration logic that previously existed in the monolithic `client-impl`.

---

## 1. Missing Domain Providers

The following providers existed in the legacy `client-impl` (or "experiments") but are **completely absent** in the current `packages/` directory:

| Missing Provider | Required For | Historical Reference |
|------------------|--------------|----------------------|
| **ProxmoxProvider** | Creating ephemeral LXC containers; Managing jump box connections. | `client-impl/src/providers/proxmox-*` |
| **CaddyProvider** | Configuring Caddy reverse proxies on remote hosts. | `client-impl/src/providers/caddy-*` |
| **DockerProvider** | Managing individual containers (not Compose). *Note: `@mset/provider-docker-compose` exists, but pure Docker support is missing.* | `client-impl/src/providers/docker-*` |

### Impact
Without `ProxmoxProvider`, we cannot provision the "Ephemeral LXC" required for the connectivity test. Without `CaddyProvider`, the web stack deployment scenarios cannot be migrated.

---

## 2. Missing Secret & Key Management Logic

**Gap:** The historical "Jump Box" capability relied on an `SSHKeyManager` to handle key retrieval and forwarding. The modern `SshProvider` (`packages/provider-ssh`) supports `keyPath` but lacks the higher-level logic to **retrieve** keys from a secure store (like Vault) and orchestrate the jump connection automatically.

*   **Current State:** `SshProvider` is a low-level wrapper around the `ssh` CLI.
*   **Missing Component:** An "Orchestration Layer" or "Step Definition" that ties `@mset/provider-satchel` (secrets) to `@mset/provider-ssh`.
*   **Recommendation:** Logic previously in `ssh-key-manager.ts` needs to be adapted into a reusable "Action" or "Task" within the new client.

---

## 3. Orchestration & Step Definitions

**Gap:** The specific Gherkin step definitions that glued these providers together (e.g., `Given "proxmox-1" as the jump box to "proxmox-2"`) were deleted with `client-impl`.

*   **Current State:** We have the Gherkin *feature files* (recovered in the Archaeology Report), but no code to execute them.
*   **Missing Component:** A new `@mset/runbooks` or `@mset/steps` package is needed to house the glue code. This package should use the `@mset/client` façade to compose providers.

---

## 4. Connectivity Verification

**Gap:** The "Tailnet Ping" test requires verifying connectivity *between* two remote nodes managed by the agent.

*   **Current State:** `@mset/provider-tailscale` exists and has a `ping()` method.
*   **Missing Logic:** The specific workflow to:
    1.  Provision Node A (LXC) via Proxmox (Missing Provider).
    2.  Provision Node B (LXC) via Proxmox (Missing Provider).
    3.  Auth both to Tailscale (Supported by `TailscaleProvider`).
    4.  Execute `ping` from Node A targeting Node B.

## Summary of Action Items

1.  **Create `@mset/provider-proxmox`**: Port legacy logic for LXC management.
2.  **Create `@mset/provider-caddy`**: Port legacy logic for Caddyfile management.
3.  **Create `@mset/provider-docker`**: (Optional, if `docker-compose` isn't sufficient for single container tests).
4.  **Re-implement Step Definitions**: Create a new home for the Gherkin glue code, rewriting it to use the new `@mset/client` API.
