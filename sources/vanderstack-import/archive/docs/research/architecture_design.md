# Architecture Design: Antigravity Fleet on Kubernetes

## 1. Executive Summary
This document outlines the architecture for migrating the Antigravity workloads from standalone Docker containers to a managed **Kubernetes (K3s)** fleet running on the existing Proxmox hardware. This shift enables dynamic resource scheduling, declarative fleet management, and industry-standard scalability.

## 2. Hardware & Infrastructure Layer
**Hardware**: 4x Intel N100/N150 Nodes (Proxmox VE).

### The "Hybrid" Topology
We will treat Proxmox as the "Infrastructure Provider" (like AWS EC2) and Kubernetes as the "Platform" running on top.

**Recommendation: K3s inside LXC Containers (High Density)**
While VMs are the standard for isolation, the Intel N100/N150 chips have limited resources. Running K3s inside **privileged LXC containers** offers:
-   **Near-native performance**: No virtualization overhead.
-   **Easy GPU Sharing**: The Intel iGPU (`/dev/dri`) can be easily mapped to multiple LXC containers, whereas VM passthrough often locks the GPU to a single VM (unless using complex SR-IOV setups which might not be fully supported on N100).
-   **Efficiency**: Shared kernel allows for higher density of Antigravity instances.

*Trade-off*: Requires specific cgroup/kernel configurations on the Proxmox host to allow K3s to manage pods correctly.

## 3. The Kubernetes Layer (K3s)
-   **Distribution**: **K3s** (Lightweight Kubernetes).
-   **Topology**:
    -   1x **Server Node** (Control Plane) on the node with 32GB RAM.
    -   3x **Agent Nodes** (Workers) on the remaining nodes.
-   **Networking**: **Flannel** (Default CNI) or **Cilium** (Advanced). For simplicity and low overhead, Flannel is sufficient.
-   **Ingress**: **Traefik** (Default) or **Caddy Ingress Controller**. Given our success with Caddy, using the Caddy Ingress Controller would align with our existing knowledge base.

## 4. Resource Management (The "25%" Goal)
Kubernetes excels here. We will define a `ResourceQuota` and `LimitRange` for the Antigravity namespace.

```yaml
resources:
  requests:
    cpu: "100m"  # Reserve 10% of a core
    memory: "2Gi"
  limits:
    cpu: "1000m" # Hard cap at 1 core (or 250m for 25%)
    memory: "4Gi"
```

## 5. GPU Acceleration Strategy
To allow Kubernetes to schedule pods based on GPU availability:
-   **Intel Device Plugin for Kubernetes**: A daemonset that runs on each node, detects the `/dev/dri` devices, and advertises them as schedulable resources (e.g., `gpu.intel.com/i915: 1`).
-   Antigravity pods will request `gpu.intel.com/i915: 1`.

## 6. Storage Strategy (Abstraction)
We will use **StorageClasses** to abstract the underlying disk.

-   **Phase 1: Local Path (Immediate)**
    -   Use `rancher.io/local-path`.
    -   Data is stored on the node's local NVMe/SSD.
    -   *Pros*: Fast, simple. *Cons*: Pod is pinned to the node; if node dies, data is inaccessible until node returns.
-   **Phase 2: Network Storage (Future)**
    -   Migrate to `nfs-client` or `longhorn`.
    -   Point the StorageClass to the Unraid/NAS server.
    -   *Migration*: Kubernetes allows volume snapshots and cloning, making migration feasible.

## 7. Toolchain & Workflow
We will build a "GitOps" style workflow using industry-standard tools.

1.  **Provisioning (Terraform)**:
    -   Use the `bpg/proxmox` provider to declaratively create the 4 LXC containers for the K3s cluster.
    -   Configure boot order, resource limits, and GPU mapping in Terraform code.
2.  **Configuration (Ansible)**:
    -   Playbook to install K3s on the leader.
    -   Playbook to join the workers.
    -   Playbook to install system dependencies (Intel drivers).
3.  **Deployment (Helm)**:
    -   Package the Antigravity artifacts (Deployment, Service, Ingress, PVC) into a **Helm Chart**.
    -   Deploy the fleet with `helm install antigravity-fleet ./charts/antigravity --set replicas=4`.

## 8. Proposed Next Steps
1.  **Prototype**: Create a Terraform script to spin up a test LXC on Proxmox 1.
2.  **Bootstrap**: Use Ansible to install K3s on that test LXC.
3.  **Verify**: Deploy a dummy pod and check CPU limits and GPU access.
