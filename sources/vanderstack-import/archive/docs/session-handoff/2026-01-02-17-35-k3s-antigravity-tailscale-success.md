# Deep Context Handoff: K3s Antigravity Deployment SUCCESS

**Session Date**: 2026-01-02
**Time**: 17:35 MST (00:35 UTC+1)
**Status**: ✅ **SESSION COMPLETE - SUCCESS**

---

## A. The Epistemic State

### What We Were Working On

**Primary Objective**: Deploy Antigravity (WebRTC remote desktop container) to a K3s cluster on Proxmox LXC containers, accessible via Tailscale from any device on the tailnet.

**Final Status**: 🎉 **SUCCESS** - Antigravity confirmed accessible from mobile device on cellular network via Tailscale.

**Domain**: `https://antigravity-antigravity-ingress-ingress.fossa-panga.ts.net`

### Build/Test Status

- **Build**: ✅ GREEN - `pnpm build` succeeds
- **Pre-commit**: ✅ GREEN - All checks pass
- **K3s Cluster**: ✅ HEALTHY - 3 nodes (server-1, agent-1, agent-2)
- **Antigravity Pod**: ✅ RUNNING on k3s-server-1
- **Tailscale Ingress**: ✅ REGISTERED and accessible

### Files Currently Modified/Open

```
/config/Antigravity/project-mset-01-client/
├── packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md  # HEAVILY MODIFIED - main case study
├── examples/
│   ├── deploy-antigravity-simple.ts    # Working deployment script
│   ├── fix-antigravity-ingress.ts      # Working ingress fix script
│   ├── get-real-antigravity-config.ts  # Extracts Docker config from CT100
│   └── ~30 other debug/test scripts created this session
```

### Last Commits

```
b214f53 - docs: K3s Antigravity SUCCESS - mobile access via Tailscale
c3401b2 - docs: Update K3s case study Phase 4.3-4.5 with 28 discoveries
```

---

## B. Anti-Patterns & Foot Guns (CRITICAL)

### ❌ DO NOT ATTEMPT THE FOLLOWING

#### 1. kubectl apply with temp files across SSH sessions

**What Failed**:
```typescript
// Session 1: Creates file
await chain.exec('echo "yaml" > /tmp/manifest.yaml');
// Session 2: File doesn't exist!
await chain.exec('kubectl apply -f /tmp/manifest.yaml');
// Error: the path "/tmp/manifest.yaml" does not exist
```

**Why**: Each `mset().exec()` call is a new SSH session. No state persists between sessions.

**Workaround**:
```typescript
// Use kubectl create + patch + set env instead
await runOnP2CT200('kubectl create deployment antigravity --image=antigravity:alpha-4 -n antigravity');
await runOnP2CT200('kubectl patch deployment antigravity -n antigravity --type=json -p=\'[{"op":"add","path":"/spec/template/spec/containers/0/securityContext","value":{"privileged":true}}]\'');
await runOnP2CT200('kubectl set env deployment/antigravity -n antigravity DISPLAY=:1 SELKIES_ENCODER=vah264enc ...');
```

#### 2. Tailscale ingress on k3s-agent-1

**What Failed**:
```
x509: certificate is not valid for any names, 
but wanted to match controlplane.tailscale.com
```

**Why**: k3s-agent-1 (on Proxmox 4) has a node-specific network issue - likely a proxy or stale CA certs at the hypervisor level. The clock was correct (NTP synced).

**Workaround**:
```bash
# Cordon agent-1 BEFORE creating ingress
kubectl cordon k3s-agent-1
kubectl create ingress foo-ingress --class=tailscale ...
# Wait for pod to land on agent-2 or server-1
kubectl uncordon k3s-agent-1
```

#### 3. FsProvider base64 for large files

**What Failed**:
```
E2BIG: argument list too long
```

**Why**: `FsProvider.write()` uses base64-encoded shell arguments. A 3.3GB file encoded to base64 exceeds shell argument limits.

**Workaround**: Use SSH ProxyJump with agent forwarding and pipes:
```bash
cat /path/to/large-file | ssh -A -J root@proxmox-1 root@proxmox-2 'cat > /tmp/file'
```

#### 4. Assuming `sed`, `jq`, etc. exist in containers

**What Failed**:
```bash
kubectl create deployment ... --dry-run=client -o yaml | sed 's/Always/Never/' | kubectl apply -f -
# bash: sed: command not found
```

**Why**: K3s LXC container is minimal - doesn't have common utilities.

**Workaround**: Use kubectl native flags or multi-step patching.

#### 5. Direct P1 → P2 SSH

**What Failed**:
```
Permission denied (publickey,password)
```

**Why**: The SSH key on P1 is not authorized on P2. Only the local client's key is authorized on both.

**Workaround**: SSH ProxyJump with agent forwarding (`ssh -A -J`).

---

## C. Architectural Discovery & Nuance

### K3s on Proxmox LXC Requirements

| Requirement | Value |
|-------------|-------|
| Privileged container | Yes |
| Nesting enabled | Yes |
| `mount --make-rshared /` | Required at boot (add to systemd) |
| FUSE support | Yes |
| Kernel modules | keyctl, fuse |

### Antigravity Container Requirements (from Docker inspect)

```yaml
privileged: true
devices:
  - /dev/dri  # Intel GPU
shm_size: 2GB
env:
  SELKIES_ENCODER: vah264enc
  SELKIES_GPU_TYPE: intel
  LIBVA_DRIVER_NAME: iHD
  DISPLAY: ":1"
  PUID: "1000"
  PGID: "1000"
  TZ: America/Phoenix
  START_DOCKER: "false"  # No DinD in K8s
```

### Tailscale Operator Behavior

- Creates StatefulSet pod for each Ingress: `ts-{ingress-name}-{hash}-0`
- Pod must connect to Tailscale control plane (needs working TLS)
- Device name format: `{namespace}-{ingress-name}-ingress.{tailnet}.ts.net`
- IP allocated by Tailscale (100.x.x.x range)

### 01 Client Session Model

Each `.exec()` is a completely new SSH connection:
- Working directory resets to home
- Environment variables not preserved
- Temp files not accessible
- No shell session state

This is by design (stateless orchestration) but creates friction for K8s workflows that expect file-based manifest application.

### Hidden Dependencies

1. **Tailscale Operator v1.92.4** - Uses images that may have stale CA certs in certain network conditions
2. **K3s containerd** - Uses `k3s ctr` not `ctr` directly
3. **LXC bind propagation** - `mount --make-rshared /` required for K3s to work

---

## D. The "To-Do" Stack

### ✅ Completed This Session

1. ✅ nginx ground truth test (HTTP 200 via Tailscale)
2. ✅ Antigravity deployment with proper config
3. ✅ Tailscale ingress working
4. ✅ Case study updated (Phase 5-6 + friction catalog)
5. ✅ All changes committed and pushed

### Next Steps (For Future Sessions)

1. **Fix k3s-agent-1 TLS issue** - Investigate Proxmox 4 network, check for proxy/firewall intercepting HTTPS

2. **Add GPU passthrough to K3s** - Current deployment has privileged=true but /dev/dri not mounted. For hardware acceleration:
   ```yaml
   volumes:
   - name: dri
     hostPath:
       path: /dev/dri
   volumeMounts:
   - name: dri
     mountPath: /dev/dri
   ```

3. **Create PersistentVolumeClaim for /config** - Current deployment uses emptyDir (ephemeral)

4. **Implement 01 client improvements**:
   - `writeFile(path, content)` method
   - `relay(from, to)` for cross-host transfer
   - Session persistence option

### Technical Debt Introduced

| Debt | Location | Priority |
|------|----------|----------|
| ~30 debug scripts in examples/ | `/examples/*.ts` | Low - can clean up later |
| k3s-agent-1 still has cert issue | Proxmox 4 | Medium - investigate root cause |
| No persistent storage for Antigravity | K8s deployment | Medium - add PVC |
| Hardcoded ClusterIPs in some scripts | `/examples/*.ts` | Low - scripts are one-off |

---

## E. Key Files & Artifacts

### Primary Documentation

```
/config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
```

This is the **canonical case study** with all discoveries (31 total), Phase 1-6, friction catalog, and final architecture.

### Working Scripts

```
examples/deploy-antigravity-simple.ts    # kubectl create + patch workflow
examples/fix-antigravity-ingress.ts      # Cordon agent-1, recreate ingress
examples/get-real-antigravity-config.ts  # Extract Docker config from CT100
examples/k3s-phase6-ingress.ts           # Full ingress setup script
```

### Environment & Secrets

All secrets in Vault (`secrets.enc.json`):
- `PROXMOX_HOST_1` - IP of Proxmox 1
- `PROXMOX_HOST_2` - IP of Proxmox 2  
- `FLEET_SSH_PRIVATE_KEY` - SSH key for all hosts
- `TAILSCALE_API_KEY` - For device listing API

---

## F. Verification Commands

### Check Antigravity Status

```bash
pnpm tsx examples/test-antigravity-http.ts
```

### Check All Tailscale Ingresses

```bash
pnpm tsx examples/k3s-phase6-ingress.ts
```

### Fix Ingress if on Wrong Node

```bash
pnpm tsx examples/fix-antigravity-ingress.ts
```

---

*Generated: 2026-01-02T17:35 MST*
*Session Duration: ~6 hours*
*Outcome: SUCCESS*
