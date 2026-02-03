# Troubleshooting Guide

This guide is compiled from real-world debugging sessions ("the trenches"). It covers common issues you might encounter when using the MSET 01 Client.

## 1. SSH & Connectivity

### "I can't connect to the host"

**Symptoms**: Timeouts, "Connection refused", or hanging.

**Diagnosis**:
1.  **Check Routing**: Are you trying to reach a private IP (`192.168.x.x`) without a jump host?
    ```typescript
    // ❌ Direct connection to private IP fails
    mset().ssh('192.168.1.69');
    
    // ✅ Use the topology graph to find the path
    // (Ensure you have a jump host configured in your graph)
    mset().ssh('jump-host').ssh('192.168.1.69');
    ```
2.  **Check Hostname**: Verify where you actually are.
    ```typescript
    await ctx.use(ShellProvider).exec('hostname && hostname -I');
    ```

### "Host key verification failed"

**Symptoms**: SSH errors about "man-in-the-middle" or key changes.

**Fix**:
The client uses `StrictHostKeyChecking=no` and `/dev/null` for known_hosts by default in `RealExecutor` to avoid this in dynamic environments. If you are seeing this, you might be using a custom SSH config or a strict environment.

## 2. K3s & Containers

### "K3s isn't starting"

**Symptoms**: `kubectl` commands fail or timeout.

**Diagnosis**:
1.  **Check the Service**:
    ```typescript
    await ssh.exec('systemctl status k3s');
    ```
2.  **Check the Logs**:
    ```typescript
    await ssh.exec('journalctl -u k3s -n 50 --no-pager');
    ```
3.  **Check Process**:
    ```typescript
    await ssh.exec('ps aux | grep k3s');
    ```

### "I can't access the cluster from my machine"

**Symptoms**: `kubectl` works on the server but not locally.

**Fix**:
The `kubeconfig` on the server uses `127.0.0.1`. You must replace it with the server's external IP.

```typescript
const config = await ssh.exec('cat /etc/rancher/k3s/k3s.yaml');
const localConfig = config.stdout.replace(/127\.0\.0\.1/g, serverIp);
```

## 3. Environment Flakiness

### "Apt is locked"

**Symptoms**: `E: Could not get lock /var/lib/dpkg/lock`

**Cause**: Automatic updates or a previous failed run left the lock held.

**Fix**:
You may need to forcefully clear the locks if the process is truly stuck.

```typescript
// The "Nuclear Option"
await ssh.exec('killall apt apt-get dpkg || true');
await ssh.exec('rm /var/lib/apt/lists/lock || true');
await ssh.exec('dpkg --configure -a');
```

## 4. Secrets

### "Secret not found"

**Symptoms**: `Error: Secret 'SSH_KEY' not found`.

**Diagnosis**:
1.  **Check the Vault**: List keys to see if you have a typo.
    ```typescript
    const vault = new VaultSecretProvider();
    console.log(vault.listKeys());
    ```
2.  **Check the Name**: Secret names are case-sensitive. `ssh_key` != `SSH_KEY`.
