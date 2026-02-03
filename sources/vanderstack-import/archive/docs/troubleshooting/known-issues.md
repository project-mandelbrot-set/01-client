# Known Issues & Solutions Reference

> **Purpose**: Quick reference for agents and developers encountering common infrastructure errors. Each issue includes symptoms, root cause, and copy-paste solutions.

---

## K3s on LXC Containers

### Cgroup Errors

**Symptoms**:
```
open /sys/fs/cgroup/k8s.io/.../cpu.weight: no such file or directory
failed to find cpu cgroup (v2)
cgroup.subtree_control: no such file or directory
```

**Root Cause**: LXC containers share the host kernel with restricted `/proc/sys` access. K3s kubelet requires write access to kernel parameters and proper cgroup controller delegation.

**Solution**:

1. **LXC Configuration** (add to `/etc/pve/lxc/<vmid>.conf`):
```
lxc.apparmor.profile: unconfined
lxc.cgroup.devices.allow: a
lxc.cap.drop:
lxc.mount.auto: "proc:rw sys:rw"
```

2. **Container Features** (in pct create):
```bash
--features nesting=1,fuse=1,mknod=1,keyctl=1
--unprivileged 0
```

3. **Inside Container** (run after start, before K3s):
```bash
[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg
mount --make-rshared /
```

4. **K3s Install Flags**:
```bash
--kubelet-arg="feature-gates=KubeletInUserNamespace=true"
```

**References**: [triangletodd's Gist](https://gist.github.com/triangletodd/e89c2d67880f94dfec8e28b2d153df9b), [rwgb/terraform-lxc-k3-cluster](https://github.com/rwgb/terraform-lxc-k3-cluster)

---

### K3s Stuck in "Activating" State

**Symptoms**:
```
k3s.service: activating (auto-restart)
k3s-agent.service is activating
```

**Root Cause**: `mount --make-rshared /` was not run, or wasn't run before K3s started.

**Solution**:
```bash
# Run this FIRST
mount --make-rshared /

# Then restart
systemctl restart k3s  # or k3s-agent
```

**Persistence**: Add to `/etc/rc.local` or create a systemd unit that runs before K3s.

---

## Proxmox Template Errors

### Template Not Found (Exit 255)

**Symptoms**:
```
pct create failed with exit code 255
unable to open file 'local:vztmpl/alpine-3.22-default_...'
```

**Root Cause**: Template file doesn't exist in storage.

**Solution**:

1. **List available templates**:
```bash
pveam list local
```

2. **Download if missing**:
```bash
# Common templates
pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst
pveam download local alpine-3.21-default_20241217_amd64.tar.xz
pveam download local debian-12-standard_12.7-1_amd64.tar.zst
```

3. **Check available downloads**:
```bash
pveam available
```

---

## SSH Connection Errors

### Permission Denied (publickey)

**Symptoms**:
```
Permission denied (publickey,password).
```

**Checklist**:
1. Key is correct format: `ssh-keygen -l -f /path/to/key`
2. Key permissions: `chmod 600 /path/to/key`
3. Key authorized on target: `cat ~/.ssh/authorized_keys`
4. Correct user: Check `User` in ssh command

### Host Key Verification Failed

**Symptoms**:
```
Host key verification failed.
REMOTE HOST IDENTIFICATION HAS CHANGED
```

**Solution**:
```bash
# Remove old host key
ssh-keygen -R <hostname>
ssh-keygen -R <ip-address>

# Or for automation, disable checking (less secure)
ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null user@host
```

### Connection Refused

**Symptoms**:
```
ssh: connect to host X port 22: Connection refused
```

**Checklist**:
1. SSH service running: `systemctl status sshd`
2. Port open: `ss -tlnp | grep 22`
3. Firewall: `iptables -L -n | grep 22`
4. Host reachable: `ping <host>`

### Connection Timeout

**Symptoms**:
```
ssh: Connection timed out
Operation timed out
```

**Checklist**:
1. Network path: `traceroute <host>`
2. Port accessible: `nc -zv <host> 22`
3. ISP/firewall blocking
4. Host overloaded

---

## Network Stability Issues

### Large File Transfer Failures

**Symptoms**:
- Downloads timeout after partial completion
- `wget`/`curl` stalls then fails
- SSH hangs during large transfers

**Diagnosis**:
```bash
# Check interface stats
ip -s link show <interface>

# Look for increasing errors
watch -n1 "ip -s link show <interface> | grep -E 'errors|dropped|missed'"

# Check dmesg for driver issues
dmesg | grep -iE "r8169|eth|link|drop|error"
```

**Workarounds**:
- Use internal LAN transfer instead of WAN
- rsync with resume: `rsync --partial --progress`
- Split into smaller chunks

---

## Vault/Secrets Errors

### SSH Key Secret Not Found

**Symptoms**:
```
SSH Key Secret 'WRONG_KEY' not found in resolved secrets.
```

**Solution**:
1. Check vault is loaded: `.vault()` before `.ssh()`
2. List available keys: Check `secrets.enc.json`
3. Use recommended key: `FLEET_SSH_PRIVATE_KEY` (works across all hosts)

---

## Command Not Found in Containers

**Symptoms**:
```
bash: jq: command not found
sh: curl: not found
```

**Solution by package manager**:
```bash
# Debian/Ubuntu
apt-get update && apt-get install -y curl jq

# Alpine
apk add --no-cache curl jq

# RHEL/CentOS
yum install -y curl jq
```

---

## 01 Client Specific Gotchas

### Each exec() is a New Session

**Problem**: Working directory and environment don't persist between calls.

```typescript
// This DOES NOT work:
await chain.exec('cd /foo');
await chain.exec('cat bar.txt');  // NOT in /foo!

// Do this instead:
await chain.exec('cd /foo && cat bar.txt');
```

### Files Don't Persist Between exec()

**Problem**: Files created in one exec() don't exist in the next.

```typescript
// This DOES NOT work:
await chain.exec('echo "content" > /tmp/file.txt');
await chain.exec('kubectl apply -f /tmp/file.txt');  // File gone!

// Workaround - use base64:
await chain.exec(`echo "${btoa(content)}" | base64 -d | kubectl apply -f -`);
```

### Multi-hop Streaming Limitation

**Problem**: `execStream()` only works for local execution, not through SSH chains.

**Workaround**: Use regular `exec()` with manual output capture for now.

---

*Last Updated: 2026-01-02*
*Source: K3s Homelab Journey case study and implementation journey documents*
