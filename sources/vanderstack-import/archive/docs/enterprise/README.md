# Enterprise Features

> **Governance, compliance, and audit capabilities for regulated environments**

MSET 01 Client provides enterprise-grade features for organizations with compliance, audit, and governance requirements.

---

## Pipeline Auditing

**Compile-time state dependency tracking with audit trails**

Track data flow through your infrastructure operations with:

- **Compile-time safety**: TypeScript prevents accessing unset values
- **Automatic capture**: Zero-code event logging via context hooks
- **Dependency graphs**: Know exactly which component produced which value
- **Compliance export**: JSON format for SOC2, HIPAA, PCI-DSS, and more

### Documentation

| Document | Description |
|----------|-------------|
| [Enterprise Guide](pipeline/README.md) | Complete guide to pipeline auditing |
| [Compliance Mapping](pipeline/compliance-mapping.md) | SOC2, HIPAA, ISO 27001, PCI-DSS, FedRAMP, GDPR |
| [Example Runbook](pipeline/example-audited-deployment.md) | Full deployment with audit trail |
| [Provider Integration](pipeline/provider-integration.md) | How providers can participate |

### Quick Start

```typescript
import { setupDefaults, createContext, PipelineExtension } from '@mset/client';

// Enable auto-wiring
setupDefaults();

// All operations captured automatically
const ctx = createContext();
const ssh = SshProvider.attach(ctx);       // Captured
await ctx.getSecret('SSH_KEY');            // Captured

// Export audit trail
const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
```

---

## Coming Soon

- **Policy Engine**: Declarative authorization policies
- **Secrets Governance**: Key rotation and access policies
- **Topology Guardrails**: Environment-aware restrictions

---

*Last updated: 2025-12-31*
