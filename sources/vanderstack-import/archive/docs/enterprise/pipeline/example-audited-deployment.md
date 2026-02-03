# Example Runbook: Audited Deployment Pipeline

> **Complete example showing audit trail from start to finish**

This example demonstrates a production deployment with full audit capture.

---

## Scenario

Deploy an application update to a Proxmox LXC container via SSH, with:

1. Tailscale network traversal
2. SSH key authentication
3. Container operations
4. Audit trail export

---

## Full Implementation

```typescript
import { 
    setupDefaults, 
    createContext, 
    capGrant, 
    secGrant,
    stateGrant,
    PipelineExtension,
    AuditVisitor,
    globalAudit,
} from '@mset/client';
import { TailscaleProvider } from '@mset/provider-tailscale';
import { SshProvider } from '@mset/provider-ssh';
import { PctProvider } from '@mset/provider-pct';

// ===========================================================================
// 1. SETUP - Initialize defaults and create audited context
// ===========================================================================

setupDefaults();  // Registers pipeline, audit, and other extensions

async function deployWithAudit() {
    // Create context with audit visitor for runtime logging
    const ctx = createContext()
        .registerVisitor(new AuditVisitor());

    // Get pipeline for explicit state tracking
    const pipelineExt = ctx.getExtension<PipelineExtension>('pipeline');
    const pipeline = pipelineExt?.getPipeline();

    try {
        // ===================================================================
        // 2. NETWORK - Resolve Tailscale IP
        // ===================================================================
        
        console.log('📡 Resolving Tailscale IP...');
        
        const ctxWithTailscale = await ctx
            .assertGrant(capGrant('execute'))
            .then(c => c.assertGrant(secGrant('TAILSCALE_AUTH_KEY')));
        
        const tailscale = TailscaleProvider.attach(ctxWithTailscale);
        const nodeIp = await tailscale.getDeviceIp('prod-web-1');
        
        // Explicit state capture
        pipeline?.set('tailscale:device-ip', nodeIp, 'TailscaleProvider');
        console.log(`  ✅ Resolved: ${nodeIp}`);

        // ===================================================================
        // 3. SSH - Connect and authenticate
        // ===================================================================
        
        console.log('🔐 Establishing SSH connection...');
        
        const ctxWithSsh = await ctxWithTailscale
            .assertGrant(secGrant('SSH_KEY'));
        
        const ssh = SshProvider.attach(ctxWithSsh);
        const session = await ssh.connect({
            host: nodeIp,
            username: 'root',
        });
        
        // Consume Tailscale IP (creates dependency)
        pipeline?.get('tailscale:device-ip', 'SshProvider');
        pipeline?.set('ssh:session-id', session.id, 'SshProvider');
        console.log(`  ✅ Connected: session ${session.id}`);

        // ===================================================================
        // 4. CONTAINER - Enter LXC and deploy
        // ===================================================================
        
        console.log('📦 Entering container...');
        
        const pct = PctProvider.attach(ctxWithSsh);
        const container = await pct.enter(100);  // VMID 100
        
        pipeline?.get('ssh:session-id', 'PctProvider');
        pipeline?.set('lxc:container-id', '100', 'PctProvider');
        console.log(`  ✅ Entered container 100`);

        console.log('🚀 Deploying application...');
        
        const deployResult = await container.exec('deploy-app.sh --production');
        
        pipeline?.get('lxc:container-id', 'DeploymentStep');
        pipeline?.set('deployment:result', {
            success: deployResult.exitCode === 0,
            output: deployResult.stdout,
            timestamp: new Date().toISOString(),
        }, 'DeploymentStep');

        if (deployResult.exitCode !== 0) {
            throw new Error(`Deployment failed: ${deployResult.stderr}`);
        }

        console.log(`  ✅ Deployment complete`);

        // ===================================================================
        // 5. CLEANUP - Close connections
        // ===================================================================
        
        await container.exit();
        await ssh.disconnect();

        // ===================================================================
        // 6. AUDIT - Export trace
        // ===================================================================
        
        return {
            success: true,
            trace: pipelineExt?.exportTrace(),
            runtimeAudit: globalAudit.toJSON(),
        };

    } catch (error) {
        // Capture error in audit
        pipeline?.set('deployment:error', {
            message: (error as Error).message,
            timestamp: new Date().toISOString(),
        }, 'ErrorHandler');

        return {
            success: false,
            error: (error as Error).message,
            trace: pipelineExt?.exportTrace(),
            runtimeAudit: globalAudit.toJSON(),
        };
    }
}

// ===========================================================================
// 7. EXECUTE AND REPORT
// ===========================================================================

async function main() {
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  AUDITED DEPLOYMENT PIPELINE');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');

    const result = await deployWithAudit();

    console.log('');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  AUDIT TRAIL');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');

    if (result.trace) {
        console.log('📊 DEPENDENCY GRAPH:');
        console.log(JSON.stringify(result.trace.dependencies, null, 2));
        console.log('');

        console.log('📝 EVENTS:');
        for (const event of result.trace.events) {
            const ts = event.timestamp.toISOString().substring(11, 19);
            if (event.type === 'VALUE_SET') {
                console.log(`  [${ts}] SET ${event.key} by ${event.source}`);
            } else if (event.type === 'VALUE_READ') {
                console.log(`  [${ts}] GET ${event.key} by ${(event as any).consumer}`);
            }
        }
        console.log('');

        console.log('📈 SUMMARY:');
        console.log(`  Total events: ${result.trace.summary.totalEvents}`);
        console.log(`  Unique keys: ${result.trace.summary.uniqueKeys}`);
        console.log(`  Producers: ${result.trace.summary.producers.join(', ')}`);
        console.log(`  Consumers: ${result.trace.summary.consumers.join(', ')}`);
    }

    // Persist for compliance
    const complianceReport = {
        executionId: `deploy-${Date.now()}`,
        result: result.success ? 'SUCCESS' : 'FAILED',
        timestamp: new Date().toISOString(),
        audit: result.trace,
    };

    console.log('');
    console.log('📁 COMPLIANCE EXPORT:');
    console.log(JSON.stringify(complianceReport, null, 2));
}

main().catch(console.error);
```

---

## Expected Output

```
═══════════════════════════════════════════════════════════
  AUDITED DEPLOYMENT PIPELINE
═══════════════════════════════════════════════════════════

📡 Resolving Tailscale IP...
  ✅ Resolved: 100.64.0.1
🔐 Establishing SSH connection...
  ✅ Connected: session ssh-12345
📦 Entering container...
  ✅ Entered container 100
🚀 Deploying application...
  ✅ Deployment complete

═══════════════════════════════════════════════════════════
  AUDIT TRAIL
═══════════════════════════════════════════════════════════

📊 DEPENDENCY GRAPH:
{
  "SshProvider": ["TailscaleProvider"],
  "PctProvider": ["SshProvider"],
  "DeploymentStep": ["PctProvider"]
}

📝 EVENTS:
  [12:00:01] SET tailscale:device-ip by TailscaleProvider
  [12:00:02] GET tailscale:device-ip by SshProvider
  [12:00:02] SET ssh:session-id by SshProvider
  [12:00:03] GET ssh:session-id by PctProvider
  [12:00:03] SET lxc:container-id by PctProvider
  [12:00:04] GET lxc:container-id by DeploymentStep
  [12:00:05] SET deployment:result by DeploymentStep

📈 SUMMARY:
  Total events: 7
  Unique keys: 4
  Producers: TailscaleProvider, SshProvider, PctProvider, DeploymentStep
  Consumers: SshProvider, PctProvider, DeploymentStep
```

---

## Mermaid Dependency Graph

```mermaid
graph LR
    TailscaleProvider --> SshProvider
    SshProvider --> PctProvider
    PctProvider --> DeploymentStep
```

---

## Key Points

1. **Zero code changes for auto-capture**: Context events (grants, secrets, providers) captured automatically
2. **Explicit state for custom values**: IP addresses, session IDs, results tracked with `set()`/`get()`
3. **Dependency graph reveals data flow**: Clear chain from Tailscale → SSH → PCT → Deploy
4. **Error handling includes audit**: Even failures capture evidence
5. **Export for compliance**: JSON format ready for SIEM/compliance tools

---

## StateRegistry Declaration

For this example to compile, declare the state keys:

```typescript
// types.ts
declare module '@mset/types' {
    interface StateRegistry {
        'tailscale:device-ip': string;
        'ssh:session-id': string;
        'lxc:container-id': string;
        'deployment:result': {
            success: boolean;
            output: string;
            timestamp: string;
        };
        'deployment:error': {
            message: string;
            timestamp: string;
        };
    }
}
```

---

*Last updated: 2025-12-31*
