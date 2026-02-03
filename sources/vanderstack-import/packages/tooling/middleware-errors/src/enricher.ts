/**
 * Error enrichment logic - converts plain errors to AgentDiagnosticError
 */

import { AgentDiagnosticError } from '@mset/agent-errors';
import type { ErrorSession, ErrorPattern } from './types.js';

/**
 * Error pattern names as constants for programmatic access
 * 
 * @example
 * ```typescript
 * if (error.matchedPattern === ERROR_PATTERNS.K3S_CGROUP_ERROR) {
 *   // Handle K3s cgroup specifically
 * }
 * ```
 */
export const ERROR_PATTERNS = {
    // SSH Patterns
    SSH_KEY_NOT_FOUND: 'SSH_KEY_NOT_FOUND',
    SSH_AUTH_FAILED: 'SSH_AUTH_FAILED',
    SSH_HOST_KEY_FAILED: 'SSH_HOST_KEY_FAILED',
    SSH_CONNECTION_REFUSED: 'SSH_CONNECTION_REFUSED',
    SSH_CONNECTION_TIMEOUT: 'SSH_CONNECTION_TIMEOUT',
    // Timeout Patterns (Error-as-Guidance)
    COMMAND_TIMEOUT: 'COMMAND_TIMEOUT',
    LARGE_TRANSFER_TIMEOUT: 'LARGE_TRANSFER_TIMEOUT',
    // Proxmox/LXC Patterns
    PCT_TEMPLATE_NOT_FOUND: 'PCT_TEMPLATE_NOT_FOUND',
    PCT_PERMISSION_DENIED: 'PCT_PERMISSION_DENIED',
    LXC_START_FAILED: 'LXC_START_FAILED',
    // K3s/Kubernetes Patterns
    K3S_CGROUP_ERROR: 'K3S_CGROUP_ERROR',
    K3S_ACTIVATING: 'K3S_ACTIVATING',
    KUBECTL_NO_CONFIG: 'KUBECTL_NO_CONFIG',
    KUBECTL_CONNECTION_REFUSED: 'KUBECTL_CONNECTION_REFUSED',
    // Docker Patterns
    DOCKER_PERMISSION_DENIED: 'DOCKER_PERMISSION_DENIED',
    DOCKER_NOT_RUNNING: 'DOCKER_NOT_RUNNING',
    // Topology/Grants Patterns
    TOPOLOGY_NO_PATH: 'TOPOLOGY_NO_PATH',
    SECRET_GRANT_MISSING: 'SECRET_GRANT_MISSING',
    FORK_NO_HANDLER: 'FORK_NO_HANDLER',
    // Network Patterns
    NETWORK_UNREACHABLE: 'NETWORK_UNREACHABLE',
    SSH_DIRECT_UNREACHABLE: 'SSH_DIRECT_UNREACHABLE',
    DNS_RESOLUTION_FAILED: 'DNS_RESOLUTION_FAILED',
    // General Patterns
    COMMAND_NOT_FOUND: 'COMMAND_NOT_FOUND',
    FILE_NOT_FOUND: 'FILE_NOT_FOUND',
    DISK_SPACE_LOW: 'DISK_SPACE_LOW',
} as const;

export type ErrorPatternName = typeof ERROR_PATTERNS[keyof typeof ERROR_PATTERNS];

/**
 * Built-in error patterns for common failure scenarios
 */
const builtInPatterns: ErrorPattern[] = [
    {
        name: 'SSH_KEY_NOT_FOUND',
        match: /SSH Key Secret '([^']+)' not found/i,
        suggest: (error, session) => {
            const suggestions: string[] = [];
            const match = error.message.match(/SSH Key Secret '([^']+)'/);
            const requestedKey = match?.[1];

            // Check secrets map size
            const secretsSize = session.secretsMap?.size ?? 0;
            if (secretsSize === 0) {
                suggestions.push('Secrets map is empty - ensure vault secrets are loaded before execution');
                suggestions.push('If using fluent API, call .vault() before .ssh()');
            }

            // List available SSH keys from vault
            if (session.vault) {
                const allKeys = session.vault.listKeys();
                const sshKeys = allKeys.filter(k =>
                    k.toLowerCase().includes('key') ||
                    k.toLowerCase().includes('ssh') ||
                    k.toLowerCase().includes('private')
                );

                if (sshKeys.length > 0) {
                    suggestions.push(`Available SSH keys: ${sshKeys.join(', ')}`);
                }

                // Recommend FLEET key if available
                if (allKeys.includes('FLEET_SSH_PRIVATE_KEY')) {
                    suggestions.push(`Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts`);
                }

                // Fuzzy match suggestion
                if (requestedKey) {
                    const suffix = requestedKey.split('_').pop()?.toLowerCase();
                    const similar = allKeys.find(k => k.toLowerCase().includes(suffix || ''));
                    if (similar && similar !== requestedKey) {
                        suggestions.push(`Did you mean: '${similar}'?`);
                    }
                }
            }

            return suggestions;
        },
    },
    {
        name: 'SSH_AUTH_FAILED',
        match: /Permission denied \(publickey/i,
        suggest: () => [
            'SSH key was presented but rejected by host',
            'Verify the key is authorized on target host (check ~/.ssh/authorized_keys)',
            'Check key fingerprint: ssh-keygen -l -f /path/to/key',
            'Ensure key permissions are 600: chmod 600 /path/to/key',
        ],
    },
    {
        name: 'TOPOLOGY_NO_PATH',
        match: /No path found|no route to/i,
        suggest: (_, session) => [
            `Topology graph doesn't contain a route to target '${session.target || 'unknown'}'`,
            'Check graph.addNode() and graph.addEdge() calls',
            'Verify node IDs match exactly (case-sensitive)',
        ],
    },
    {
        name: 'SECRET_GRANT_MISSING',
        match: /SecGrant.*not in session/i,
        suggest: (error) => {
            const match = error.message.match(/SecGrant<'([^']+)'>/);
            const secretName = match?.[1] || 'SECRET';
            return [
                `Call claim(secGrant('${secretName}')) before using this secret`,
                `Check that the provider requires this secret with .requires(secGrant('${secretName}'))`,
            ];
        },
    },
    {
        name: 'FORK_NO_HANDLER',
        match: /No extension handled fork/i,
        suggest: () => [
            'Ensure a TopologyExtension is registered with session.extend()',
            'Verify the topology graph includes the requested node',
        ],
    },
    // === SSH Connection Patterns ===
    {
        name: 'SSH_HOST_KEY_FAILED',
        match: /Host key verification failed|REMOTE HOST IDENTIFICATION HAS CHANGED/i,
        suggest: (error, session) => [
            'The remote host key has changed or is not trusted',
            `Remove old key: ssh-keygen -R ${session.target || '<host>'}`,
            'Or connect once manually to accept the new key',
            'For automation, use: -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null',
        ],
    },
    {
        name: 'SSH_CONNECTION_REFUSED',
        match: /Connection refused|connect to host .* port .*: Connection refused/i,
        suggest: (error, session) => [
            `SSH connection refused to ${session.target || 'host'}`,
            'Check if SSH service is running: systemctl status sshd',
            'Verify firewall allows port 22: iptables -L -n | grep 22',
            'Confirm host is reachable: ping <host>',
        ],
    },
    {
        name: 'SSH_CONNECTION_TIMEOUT',
        match: /Connection timed out|Operation timed out|ssh_exchange_identification/i,
        suggest: (error, session) => [
            `SSH connection timed out to ${session.target || 'host'}`,
            'Check network connectivity: ping <host>',
            'Verify no firewall blocking the connection',
            'Check if SSH is listening: nc -zv <host> 22',
            'May indicate network instability or high host load',
        ],
    },
    // === Proxmox/LXC Patterns ===
    {
        name: 'PCT_TEMPLATE_NOT_FOUND',
        match: /exit code 255|storage .* does not exist|unable to open file|no such file or directory.*vztmpl/i,
        suggest: (error) => {
            const templateMatch = error.message.match(/vztmpl\/([^\s'"]+)/);
            const template = templateMatch?.[1] || 'template';
            return [
                `Template '${template}' not found in storage`,
                'List available templates: pveam list local',
                'Download template: pveam download local <template-name>',
                'Common templates: ubuntu-22.04-standard_22.04-1_amd64.tar.zst, alpine-3.21-default_20241217_amd64.tar.xz',
                'Use templates.ensure() to auto-download if missing',
            ];
        },
    },
    {
        name: 'LXC_START_FAILED',
        match: /container .* start failed|CT \d+ start failed|lxc-start:/i,
        suggest: () => [
            'LXC container failed to start',
            'Check container config: pct config <vmid>',
            'Review host dmesg: dmesg | tail -50',
            'Check Proxmox journal: journalctl -e | grep lxc',
            'Common issues: invalid mount entries, missing features, kernel compatibility',
        ],
    },
    // === K3s/Kubernetes Patterns ===
    {
        name: 'K3S_CGROUP_ERROR',
        match: /cgroup.*no such file|cpu\.weight.*no such file|cgroup\.subtree_control|failed to find.*cgroup/i,
        suggest: () => [
            '🔴 K3s cgroup error detected - common in LXC containers',
            '',
            '📋 Required LXC config:',
            '  lxc.apparmor.profile: unconfined',
            '  lxc.cgroup.devices.allow: a',
            '  lxc.cap.drop:',
            '  lxc.mount.auto: "proc:rw sys:rw"',
            '',
            '📋 Required container commands:',
            '  ln -s /dev/console /dev/kmsg',
            '  mount --make-rshared /',
            '',
            '📋 K3s install flags:',
            '  --kubelet-arg="feature-gates=KubeletInUserNamespace=true"',
            '',
            '📚 Reference: triangletodd gist + rwgb/terraform-lxc-k3-cluster',
        ],
    },
    {
        name: 'K3S_ACTIVATING',
        match: /k3s.*activating|k3s-agent.*activating/i,
        suggest: () => [
            'K3s service stuck in "activating" state',
            'Most common fix: mount --make-rshared /',
            'This must be run AFTER container start, BEFORE k3s starts',
            'For persistence, add to /etc/rc.local or a systemd unit',
            'Then restart: systemctl restart k3s (or k3s-agent)',
        ],
    },
    // === General Patterns ===
    {
        name: 'COMMAND_NOT_FOUND',
        match: /command not found|bash:.*not found|sh:.*not found/i,
        suggest: (error) => {
            const cmdMatch = error.message.match(/(?:bash|sh):\s*(\w+):\s*(?:command )?not found/i);
            const cmd = cmdMatch?.[1] || 'command';
            return [
                `Command '${cmd}' not found on remote host`,
                `Install package containing '${cmd}':`,
                `  apt: apt-get install -y ${cmd}`,
                `  apk: apk add --no-cache ${cmd}`,
                `  yum: yum install -y ${cmd}`,
                'Use ensureCommands() to auto-detect and install (planned feature)',
            ];
        },
    },
    {
        name: 'FILE_NOT_FOUND',
        match: /No such file or directory|ENOENT/i,
        suggest: (error) => {
            const pathMatch = error.message.match(/['"]([^'"]+)['"]/);
            const path = pathMatch?.[1] || '<path>';
            return [
                `File or directory not found: ${path}`,
                `Check if path exists: ls -la ${path}`,
                'Verify working directory is correct',
                'For remote files, use writeFile() to create first',
            ];
        },
    },
    // === PCT/Proxmox Patterns ===
    {
        name: 'PCT_PERMISSION_DENIED',
        match: /pct.*permission denied|unable to create CT|only root can/i,
        suggest: () => [
            'Permission denied for PCT operation',
            'Ensure running as root on Proxmox host',
            'Check if user is member of the pve group',
            'Verify storage permissions allow CT creation',
        ],
    },
    // === Kubectl Patterns ===
    {
        name: 'KUBECTL_NO_CONFIG',
        match: /KUBECONFIG.*not found|The connection to the server localhost:8080 was refused|no configuration has been provided/i,
        suggest: () => [
            'kubectl cannot find cluster configuration',
            'K3s creates config at: /etc/rancher/k3s/k3s.yaml',
            'Set KUBECONFIG: export KUBECONFIG=/etc/rancher/k3s/k3s.yaml',
            'Or use: kubectl --kubeconfig=/etc/rancher/k3s/k3s.yaml',
            'For K3s agent nodes, kubectl is typically run from the server node',
        ],
    },
    {
        name: 'KUBECTL_CONNECTION_REFUSED',
        match: /connection to the server .* was refused|Unable to connect to the server/i,
        suggest: () => [
            'kubectl cannot connect to Kubernetes API',
            'Check if K3s/K8s is running: systemctl status k3s',
            'Verify KUBECONFIG points to correct server',
            'From agent nodes, ensure server is reachable on port 6443',
        ],
    },
    // === Docker Patterns ===
    {
        name: 'DOCKER_PERMISSION_DENIED',
        match: /docker.*permission denied|cannot connect to the Docker daemon|dial unix.*docker\.sock.*permission/i,
        suggest: () => [
            'Docker permission denied',
            'Add user to docker group: sudo usermod -aG docker $USER',
            'For LXC containers, ensure socket mount: lxc.mount.entry = /var/run/docker.sock',
            'Or run as root: sudo docker ...',
        ],
    },
    {
        name: 'DOCKER_NOT_RUNNING',
        match: /docker daemon is not running|Cannot connect to the Docker daemon|Is the docker daemon running/i,
        suggest: () => [
            'Docker daemon is not running',
            'Start docker: systemctl start docker',
            'Enable on boot: systemctl enable docker',
            'Check logs: journalctl -u docker -n 50',
        ],
    },
    // === Network Patterns ===
    {
        name: 'NETWORK_UNREACHABLE',
        match: /Network is unreachable|No route to host|ENETUNREACH/i,
        suggest: (_, session) => [
            `Network unreachable to ${session.target || 'host'}`,
            'Check IP configuration: ip addr',
            'Check routing table: ip route',
            'Verify gateway is correct: ip route | grep default',
            'In LXC, verify network mode: cat /etc/pve/lxc/<VMID>.conf | grep net',
        ],
    },
    {
        name: 'SSH_DIRECT_UNREACHABLE',
        // More specific match: only when ssh/scp/rsync is in the error message
        match: /(?:ssh|scp|rsync).*(?:Connection timed out|Connection refused)|(?:Connection timed out|Connection refused).*(?:ssh|scp|rsync)/i,
        suggest: () => [
            '🔴 Direct SSH connection failed between hosts',
            '',
            '💡 Check your network topology configuration:',
            '   - Ensure both hosts are members of a shared network',
            '   - Verify the network type has directSSH: true in topology',
            '',
            '📋 Solutions:',
            '   1. Use transferViaHttp() if directSSH is unavailable',
            '   2. Use checkTransferConnectivity() to auto-select method',
            '   3. Add hosts to a network with direct connectivity',
            '',
            '💡 Example topology fix:',
            '   networks: {',
            '     "office-lan": {',
            '       type: "lan",',
            '       members: ["host-a", "host-b"],',
            '     }',
            '   }',
        ],
    },
    {
        name: 'DNS_RESOLUTION_FAILED',
        match: /Could not resolve host|Name or service not known|Temporary failure in name resolution/i,
        suggest: () => [
            'DNS resolution failed',
            'Check /etc/resolv.conf has valid nameservers',
            'Test DNS: dig example.com or nslookup example.com',
            'Common fixes: echo "nameserver 8.8.8.8" >> /etc/resolv.conf',
            'For LXC, verify nameserver setting in container config',
        ],
    },
    // === Disk Space Patterns ===
    {
        name: 'DISK_SPACE_LOW',
        match: /No space left on device|Disk quota exceeded|ENOSPC/i,
        suggest: () => [
            'Disk space exhausted',
            'Check usage: df -h',
            'Find large files: du -sh /* 2>/dev/null | sort -rh | head -10',
            'Clean package cache: apt clean or apk cache clean',
            'Remove old logs: journalctl --vacuum-time=3d',
        ],
    },
    // === Timeout Patterns (Error-as-Guidance) ===
    {
        name: 'COMMAND_TIMEOUT',
        match: /SIGTERM|SIGKILL|timed? ?out|exit.*code.*124/i,
        suggest: (error) => {
            const suggestions: string[] = [
                '⏱️ Command was killed due to timeout',
                '',
            ];

            // Detect session from error message
            const isInstall = /install|curl.*sh|apt|build|compile|k3s/i.test(error.message);
            const isTransfer = /scp|rsync|transfer|\.(tar|gz|zip)|image|docker.*save/i.test(error.message);

            if (isTransfer) {
                suggestions.push(
                    '💡 Large file transfers should use rsync with resume support:',
                    '',
                    '  // rsync pattern (when available)',
                    '  await mset().ssh(host).exec(`rsync -avz --partial --progress /src /dest`);',
                    '',
                    '  // Or increase timeout for exec():',
                    '  await mset().ssh(host).exec(cmd, { timeoutMs: 600000 }); // 10 min',
                );
            } else if (isInstall) {
                suggestions.push(
                    '💡 Long-running commands should use nohup + polling pattern:',
                    '',
                    '  // Start in background',
                    '  await chain.exec(`nohup ./install.sh > /tmp/install.log 2>&1 &`);',
                    '',
                    '  // Poll for completion',
                    '  await chain.waitFor(`grep -q COMPLETE /tmp/install.log`, { timeoutMs: 3600000 });',
                    '',
                    '  // Or use Ansible async/poll pattern (recommended for >5min operations)',
                );
            } else {
                suggestions.push(
                    '💡 Increase timeout or use background execution:',
                    '',
                    '  // Increase timeout',
                    '  await chain.exec(cmd, { timeoutMs: 600000 }); // 10 min',
                    '',
                    '  // Or background with nohup',
                    '  await chain.exec(`nohup ${cmd} > /tmp/out.log 2>&1 &`);',
                );
            }

            return suggestions;
        },
    },
    {
        name: 'LARGE_TRANSFER_TIMEOUT',
        match: /exit.*255.*\.(tar|gz|zip|image)|timeout.*transfer|scp.*exit/i,
        suggest: () => [
            '⏱️ Large file transfer timed out',
            '',
            '💡 Use rsync with resume support instead of scp/cat pipe:',
            '',
            '  // rsync with partial (resume) support',
            '  rsync -avz --partial --progress -e ssh /local/file.tar user@host:/remote/',
            '',
            '  // Or use the nohup + poll pattern for multi-hop:',
            '  // 1. Start transfer in background on source host',
            '  await srcChain.exec(`nohup scp file.tar dest:/path/ > /tmp/scp.log 2>&1 &`);',
            '  // 2. Poll until file appears on destination',
            '  await destChain.waitFor(`stat /path/file.tar`, { timeoutMs: 1800000 });',
        ],
    },
];

/**
 * Enrich an error with sessionual diagnostics
 */
export function enrichError(
    error: Error,
    session: ErrorSession,
    customPatterns: ErrorPattern[] = []
): AgentDiagnosticError {
    const suggestions: string[] = [];
    const sessionData: Record<string, unknown> = {};

    // Add basic session
    if (session.target) {
        sessionData.target = session.target;
    }
    if (session.secretsMap) {
        sessionData.secretsMapSize = session.secretsMap.size;
    }
    if (session.vault) {
        sessionData.availableKeys = session.vault.listKeys();
    }

    // Try all patterns (custom first, then built-in)
    const allPatterns = [...customPatterns, ...builtInPatterns];

    for (const pattern of allPatterns) {
        if (pattern.match.test(error.message)) {
            const patternSuggestions = pattern.suggest(error, session);
            suggestions.push(...patternSuggestions);
            break; // Use first matching pattern
        }
    }

    // If no pattern matched, add generic suggestions
    if (suggestions.length === 0) {
        suggestions.push('Check the error message for details');
        if (session.vault) {
            suggestions.push(`Vault contains ${session.vault.listKeys().length} keys`);
        }
    }

    // Truncate command for display
    const commandPreview = session.command.length > 50
        ? session.command.slice(0, 50) + '...'
        : session.command;

    return new AgentDiagnosticError(error.message, {
        operation: `Execute: ${commandPreview}`,
        attempted: session.target ? [session.target] : [],
        suggestions,
        session: sessionData,
    });
}
