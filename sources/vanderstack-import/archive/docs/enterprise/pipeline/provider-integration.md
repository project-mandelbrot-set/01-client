# Provider Integration: State Auditing

> **How provider authors can participate in state auditing**

This guide explains how provider authors can enhance their providers with explicit state tracking for enterprise audit requirements.

---

## Overview

The Pipeline Auditing system has two levels of capture:

| Level | Burden | Coverage |
|-------|--------|----------|
| **Automatic** | Zero | Provider usage, secrets, grants, spawns |
| **Explicit** | Opt-in | Custom state values produced by your provider |

**Most providers need no changes.** Explicit integration is only for providers that:

1. Produce values other providers consume (IP addresses, tokens, session IDs)
2. Have specific audit requirements for their domain
3. Want compile-time safety for state dependencies

---

## When to Integrate

### ✅ Good Candidates

- **Network providers** (Tailscale, VPN): Produce IP addresses
- **Auth providers**: Produce tokens or sessions
- **Discovery providers**: Produce endpoints or configurations
- **Orchestration providers**: Produce job IDs, task statuses

### ❌ Not Necessary

- **Utility providers**: Input/output only, no produced state
- **Simple wrappers**: Just call external APIs
- **One-shot providers**: No state passed to other providers

---

## Integration Steps

### Step 1: Declare StateRegistry Keys

In your provider's types file, declare what state keys your provider produces:

```typescript
// src/types.ts

// Augment the global StateRegistry
declare module '@mset/types' {
    interface StateRegistry {
        // Keys your provider SETS
        'myservice:auth-token': string;
        'myservice:session-id': string;
        'myservice:endpoint-url': string;
        
        // Complex types are fine
        'myservice:connection-info': {
            host: string;
            port: number;
            encrypted: boolean;
        };
    }
}

// Export types for consumers
export interface MyServiceConnectionInfo {
    host: string;
    port: number;
    encrypted: boolean;
}
```

### Step 2: Import PipelineExtension

```typescript
// src/provider.ts
import { 
    defineProvider, 
    capGrant, 
    secGrant,
    type PipelineExtension,
} from '@mset/contrib';
```

### Step 3: Capture State in Provider Methods

```typescript
export const MyServiceProvider = defineProvider<{ apiUrl: string }>('myservice')
    .requires(capGrant('execute'), secGrant('API_KEY'))
    .withAutoMock()
    .withReal((ctx, config) => {
        // Get pipeline extension (may not be present in all contexts)
        const getPipeline = () => 
            ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
        
        return {
            /**
             * Authenticate and return a token.
             * Captures: myservice:auth-token
             */
            authenticate: async (): Promise<string> => {
                const apiKey = await ctx.getSecret('API_KEY');
                const response = await fetch(`${config.apiUrl}/auth`, {
                    headers: { 'X-API-Key': apiKey },
                });
                const { token } = await response.json();
                
                // Capture for audit
                getPipeline()?.set('myservice:auth-token', token, 'MyServiceProvider');
                
                return token;
            },
            
            /**
             * Connect to the service.
             * Consumes: myservice:auth-token
             * Captures: myservice:connection-info
             */
            connect: async (): Promise<MyServiceConnectionInfo> => {
                const pipeline = getPipeline();
                
                // Get token from pipeline (if available)
                // This creates a dependency edge in the audit graph
                let token: string | undefined;
                if (pipeline?.has('myservice:auth-token')) {
                    token = pipeline.get('myservice:auth-token', 'MyServiceProvider');
                }
                
                const info: MyServiceConnectionInfo = {
                    host: config.apiUrl,
                    port: 443,
                    encrypted: true,
                };
                
                // Capture connection info
                pipeline?.set('myservice:connection-info', info, 'MyServiceProvider');
                
                return info;
            },
        };
    })
    .build();
```

### Step 4: Document State Contracts

Add JSDoc comments explaining what state your provider produces and consumes:

```typescript
/**
 * MyService Provider
 * 
 * @requires capGrant('execute') - For making HTTP requests
 * @requires secGrant('API_KEY') - API authentication key
 * 
 * @produces myservice:auth-token - Authentication token after authenticate()
 * @produces myservice:connection-info - Connection details after connect()
 * 
 * @consumes myservice:auth-token - Connect uses auth token if available
 */
export const MyServiceProvider = defineProvider('myservice')
    // ...
```

---

## Patterns

### Pattern 1: Graceful Degradation

Always handle the case where pipeline extension isn't present:

```typescript
// ✅ Good: Optional capture
const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
pipeline?.set('key', value, 'Provider');  // No-op if undefined

// ❌ Bad: Assumes extension exists
const pipeline = ctx.getExtension<PipelineExtension>('pipeline')!.getPipeline();
pipeline.set('key', value, 'Provider');  // Throws if undefined
```

### Pattern 2: Lazy Pipeline Access

Create a helper to avoid repeated lookups:

```typescript
.withReal((ctx, config) => {
    // Cached pipeline accessor
    let _pipeline: AuditedPipeline<any> | undefined;
    const pipeline = () => _pipeline ??= 
        ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
    
    return {
        methodA: async () => {
            pipeline()?.set('key', value, 'Provider');
        },
        methodB: async () => {
            pipeline()?.set('other', value, 'Provider');
        },
    };
})
```

### Pattern 3: Factory Function

For providers with many methods, create a capture helper:

```typescript
.withReal((ctx) => {
    const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
    
    // Helper function
    const capture = <K extends StateKey>(key: K, value: StateValue<K>) => {
        pipeline?.set(key, value, 'MyProvider');
    };
    
    return {
        methodA: async () => {
            const result = await doWork();
            capture('my:result-a', result);
            return result;
        },
        methodB: async () => {
            const result = await doOtherWork();
            capture('my:result-b', result);
            return result;
        },
    };
})
```

### Pattern 4: Consuming Upstream State

When your provider depends on state from another provider:

```typescript
.withReal((ctx) => {
    const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
    
    return {
        deploy: async () => {
            // Get upstream state if available
            let targetIp: string | undefined;
            if (pipeline?.has('tailscale:device-ip')) {
                targetIp = pipeline.get('tailscale:device-ip', 'DeployProvider');
            } else {
                // Fallback: get from config or error
                targetIp = process.env.TARGET_IP;
            }
            
            // Proceed with deployment
            const result = await deployTo(targetIp);
            pipeline?.set('deploy:result', result, 'DeployProvider');
            return result;
        },
    };
})
```

---

## Testing with Mock Pipelines

Test explicit state capture in isolation:

```typescript
import { describe, it, expect } from 'vitest';
import { createPipeline, AuditedPipeline } from '@mset/pipeline';

describe('MyServiceProvider state capture', () => {
    it('should capture auth token after authenticate', async () => {
        // Create test pipeline
        const pipeline = createPipeline();
        
        // Mock context that returns our pipeline
        const mockPipelineExt = {
            getPipeline: () => pipeline,
        };
        const mockCtx = {
            getExtension: (name: string) => 
                name === 'pipeline' ? mockPipelineExt : undefined,
            getSecret: async () => 'test-api-key',
        };
        
        // Create provider with mock context
        const provider = MyServiceProvider.createReal(mockCtx as any, {
            apiUrl: 'https://api.test',
        });
        
        // Call method
        await provider.authenticate();
        
        // Verify state was captured
        expect(pipeline.has('myservice:auth-token')).toBe(true);
        
        // Verify audit trail
        const trace = pipeline.exportTrace();
        expect(trace.events).toContainEqual(
            expect.objectContaining({
                type: 'VALUE_SET',
                key: 'myservice:auth-token',
                source: 'MyServiceProvider',
            })
        );
    });
});
```

---

## Checklist

Before publishing your integrated provider:

- [ ] StateRegistry keys declared with proper types
- [ ] JSDoc documents @produces and @consumes
- [ ] Graceful handling when pipeline extension not present
- [ ] Tests verify state capture
- [ ] README documents state contract
- [ ] No breaking changes to existing API

---

## FAQ

### Q: Does this add runtime overhead?

A: Minimal. Pipeline operations are O(1) map operations. If the extension isn't present, operations are no-ops.

### Q: What if the consumer doesn't use pipeline?

A: No impact. Your provider works identically. State capture is purely additive.

### Q: Can I make state capture mandatory?

A: Not recommended. It violates the "pit of success" philosophy. Keep it optional.

### Q: How do I test without the extension?

A: Just don't register the extension. `getExtension()` returns undefined, and all `?.` calls are no-ops.

---

*Last updated: 2025-12-31*
