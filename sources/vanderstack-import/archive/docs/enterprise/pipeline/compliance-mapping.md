# Compliance Mapping: Pipeline Auditing

> **How @mset/pipeline addresses regulatory requirements**

This document maps MSET Pipeline features to common compliance frameworks.

---

## SOC 2 Type II Mapping

SOC 2 focuses on five Trust Services Criteria. The Pipeline addresses several key controls.

### CC6 - Logical and Physical Access Controls

| Control | Requirement | Pipeline Feature |
|---------|-------------|------------------|
| **CC6.1** | Logical access security | Grant assertions captured with `onAssertGrant` hook |
| **CC6.2** | Access modification | State changes logged with source and timestamp |
| **CC6.3** | Access removal | Context close events tracked via `onClose` |

**Evidence Export:**

```typescript
const trace = pipeline.exportTrace();
const accessEvents = trace.events.filter(e => 
    e.type === 'VALUE_SET' && e.key.startsWith('_internal:grant:')
);
```

### CC7 - System Operations

| Control | Requirement | Pipeline Feature |
|---------|-------------|------------------|
| **CC7.1** | Detect anomalies | Dependency graph reveals unexpected flows |
| **CC7.2** | Monitor operations | All operations timestamped and logged |
| **CC7.3** | Evaluate events | `exportTrace()` for analysis |
| **CC7.4** | Respond to issues | Evidence capture supports incident response |

**Evidence Export:**

```typescript
const trace = pipeline.exportTrace();
const operations = trace.events.filter(e => 
    e.type === 'VALUE_SET' && e.key.startsWith('_internal:provider:')
);

// Generate operations report
const report = {
    period: { start: operations[0]?.timestamp, end: operations.at(-1)?.timestamp },
    totalOperations: operations.length,
    uniqueProviders: [...new Set(operations.map(e => e.source))],
};
```

### CC8 - Change Management

| Control | Requirement | Pipeline Feature |
|---------|-------------|------------------|
| **CC8.1** | Infrastructure changes | State changes with producer tracking |

**Evidence Export:**

```typescript
const trace = pipeline.exportTrace();
const stateChanges = trace.events.filter(e => e.type === 'VALUE_SET');

// Change log
const changeLog = stateChanges.map(e => ({
    timestamp: e.timestamp,
    key: e.key,
    source: e.source,
    description: `${e.source} set ${e.key}`,
}));
```

---

## HIPAA Security Rule Mapping

### §164.312 Technical Safeguards

| Requirement | Implementation Standard | Pipeline Feature |
|-------------|------------------------|------------------|
| **§164.312(a)(1)** | Access Control | Grant assertions captured |
| **§164.312(b)** | Audit Controls | Complete event log with `exportTrace()` |
| **§164.312(c)(1)** | Integrity | Immutable events, no modification after creation |
| **§164.312(d)** | Person/Entity Auth | Source tracking on every `set()` |
| **§164.312(e)(1)** | Transmission Security | Secret resolution captured (not values) |

### Audit Control Implementation (§164.312(b))

```typescript
// HIPAA-compliant audit export
interface HIPAAAuditEntry {
    timestamp: string;
    userId: string;       // From source field
    action: string;       // Event type
    resource: string;     // Key accessed
    outcome: 'success';   // All recorded events succeeded
}

function toHIPAAAudit(trace: AuditTrace): HIPAAAuditEntry[] {
    return trace.events.map(event => ({
        timestamp: event.timestamp.toISOString(),
        userId: event.type === 'VALUE_SET' ? event.source : event.consumer,
        action: event.type,
        resource: event.key,
        outcome: 'success',
    }));
}

// Export for compliance system
const hipaaLog = toHIPAAAudit(pipeline.exportTrace());
await hipaaLogger.ingest(hipaaLog);
```

---

## ISO 27001 Mapping

### A.12 Operations Security

| Control | Requirement | Pipeline Feature |
|---------|-------------|------------------|
| **A.12.4.1** | Event logging | All events logged automatically |
| **A.12.4.2** | Log protection | Events immutable after creation |
| **A.12.4.3** | Admin/operator logs | Source tracking identifies operators |
| **A.12.4.4** | Clock synchronization | JavaScript Date for timestamps |

### A.14 System Development

| Control | Requirement | Pipeline Feature |
|---------|-------------|------------------|
| **A.14.2.2** | System change control | Dependency graph shows data flow changes |
| **A.14.2.3** | Review after changes | `exportTrace()` for post-change audit |

---

## PCI DSS Mapping

### Requirement 10 - Track Access

| Requirement | Implementation | Pipeline Feature |
|-------------|----------------|------------------|
| **10.1** | Audit trail linking | Context ID + parent lineage |
| **10.2.1** | User access to data | `VALUE_READ` events |
| **10.2.2** | Actions by admins | Source tracking on `VALUE_SET` |
| **10.2.5** | Identification changes | Grant assertion events |
| **10.3** | Audit trail attributes | Timestamp, user, action, outcome |

### Audit Trail Attributes (10.3)

```typescript
interface PCIAuditEntry {
    // 10.3.1 - User identification
    userId: string;
    // 10.3.2 - Event type
    eventType: 'access' | 'action' | 'change';
    // 10.3.3 - Date and time
    timestamp: string;
    // 10.3.4 - Success/failure
    outcome: 'success';
    // 10.3.5 - Origin
    origin: string;
    // 10.3.6 - Resource affected
    resource: string;
}

function toPCIAudit(trace: AuditTrace): PCIAuditEntry[] {
    return trace.events.map(event => ({
        userId: event.type === 'VALUE_SET' ? event.source : (event as any).consumer,
        eventType: event.type === 'VALUE_SET' ? 'action' : 'access',
        timestamp: event.timestamp.toISOString(),
        outcome: 'success',
        origin: 'mset-pipeline',
        resource: event.key,
    }));
}
```

---

## FedRAMP Mapping

### AU - Audit and Accountability

| Control | Description | Pipeline Feature |
|---------|-------------|------------------|
| **AU-2** | Audit Events | Configurable via event types |
| **AU-3** | Content of Audit Records | Full event data captured |
| **AU-6** | Audit Review | `exportTrace()` for analysis |
| **AU-9** | Audit Protection | Immutable event recording |
| **AU-12** | Audit Generation | Automatic via hooks |

---

## GDPR Mapping

### Article 30 - Records of Processing

| Requirement | Pipeline Feature |
|-------------|------------------|
| Processing activities | `VALUE_SET` and `VALUE_READ` events |
| Categories of data | Key names indicate data type |
| Recipients | Consumer tracking on `get()` |

### Article 33 - Breach Notification

The dependency graph helps identify data flow for breach impact analysis:

```typescript
// After breach detection, analyze what was affected
const trace = pipeline.exportTrace();
const affectedConsumers = trace.dependencies['compromised:source'] || [];
console.log('Components that consumed compromised data:', affectedConsumers);
```

---

## Compliance Report Template

```typescript
async function generateComplianceReport(pipeline: AuditedPipeline<any>): Promise<ComplianceReport> {
    const trace = pipeline.exportTrace();
    
    return {
        generatedAt: new Date().toISOString(),
        framework: 'SOC2', // or 'HIPAA', 'PCI-DSS', etc.
        period: {
            start: trace.events[0]?.timestamp.toISOString(),
            end: trace.events.at(-1)?.timestamp.toISOString(),
        },
        summary: {
            totalEvents: trace.summary.totalEvents,
            uniqueDataFlows: trace.summary.uniqueKeys,
            producers: trace.summary.producers,
            consumers: trace.summary.consumers,
        },
        dependencyGraph: trace.dependencies,
        events: trace.events.map(e => ({
            ...e,
            timestamp: e.timestamp.toISOString(),
        })),
    };
}

interface ComplianceReport {
    generatedAt: string;
    framework: string;
    period: { start?: string; end?: string };
    summary: {
        totalEvents: number;
        uniqueDataFlows: number;
        producers: string[];
        consumers: string[];
    };
    dependencyGraph: Record<string, string[]>;
    events: object[];
}
```

---

## Auditor Guidance

### What Auditors Can Expect

1. **Complete Event Log**: Every state change and access recorded
2. **Causality Chain**: Dependency graph shows producer→consumer relationships
3. **Timestamps**: ISO 8601 format for all events
4. **Source Attribution**: Every change attributed to a component

### Common Auditor Questions

| Question | Answer / Evidence |
|----------|-------------------|
| "How do you track data access?" | `VALUE_READ` events in trace |
| "Who changed this configuration?" | `source` field on `VALUE_SET` events |
| "What was the sequence of operations?" | Events array in chronological order |
| "What systems received this data?" | `dependencies` graph in trace |

### Evidence Retention

```typescript
// Persist traces for retention period
async function persistAuditTrace(trace: AuditTrace, retentionYears: number): Promise<void> {
    const record = {
        trace,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + retentionYears * 365 * 24 * 60 * 60 * 1000).toISOString(),
    };
    
    await complianceStorage.store(record);
}
```

---

*Last updated: 2025-12-31*
